import { AsyncLocalStorage } from "node:async_hooks";

/*
 * P2-08: per-character serial executor for the write entries of CharService.
 *
 * One queue per char id (bigint): the entries of the same char run one after the other in arrival order; a different
 * char has its own queue and is not held behind another char's pending entries. Only the entry call is queued; what the
 * entry does (reads before its transaction, the transaction, the answer frames) stays unchanged.
 *
 * Reentrancy: a wrapped entry called from inside the running turn of the same char (pushHeroPathClaimAsync awaits
 * endHeroPathAsync) runs at once instead of queueing behind itself (a queue behind itself would never start). The turn
 * is tracked through AsyncLocalStorage and marked finished when the entry settles, so a timer callback created inside
 * the turn is queued normally again when it fires later.
 *
 * A full queue rejects at once with an Error carrying code CHAR_WRITE_QUEUE_FULL; a write still waiting after
 * waitWarnMs logs one line. The queue entry time is handed to queueWaitScope (Db.withQueueWaitAsync) so the first
 * transaction of the turn counts the queue wait in the P1-16 slow-transaction line.
 */
export class CharWriteQueue {
    static MAX_PENDING = 64;
    static WAIT_WARN_MS = 1000;
    static FULL_CODE = "CHAR_WRITE_QUEUE_FULL";

    /**
     * @param {{ logger?: object | null, maxPending?: number, waitWarnMs?: number, queueWaitScope?: ((enqueuedAt: number, task: () => Promise<any>) => Promise<any>) | null }} [options]
     */
    constructor({ logger = null, maxPending = CharWriteQueue.MAX_PENDING, waitWarnMs = CharWriteQueue.WAIT_WARN_MS, queueWaitScope = null } = {}) {
        this._logger = logger;
        this._maxPending = maxPending;
        this._waitWarnMs = waitWarnMs;
        this._queueWaitScope = queueWaitScope;
        // char id -> { tail: Promise, waiting: number }; waiting = entries queued and not started yet (one entry may be running)
        this._queues = new Map();
        this._turn = new AsyncLocalStorage();
        this._stats = { enqueued: 0, rejected: 0, waitWarnings: 0 };
    }

    /** chars with a live queue (running or waiting entries) */
    get activeChars() {
        return this._queues.size;
    }

    /** entries of the char queued and not started yet @param {bigint} charId */
    pendingOf(charId) {
        return this._queues.get(charId)?.waiting ?? 0;
    }

    stats() {
        return { ...this._stats, activeChars: this._queues.size };
    }

    /**
     * runs task in the char's queue turn (FIFO per char); a call inside the running turn of the same char runs at once
     * @template T
     * @param {bigint | null | undefined} charId
     * @param {string} label the entry name (log lines)
     * @param {() => Promise<T>} task
     * @returns {Promise<T>}
     */
    runAsync(charId, label, task) {
        if (charId === null || charId === undefined) return task();
        const turn = this._turn.getStore();
        if (turn !== undefined && turn.active && turn.chars.has(charId)) return task();
        return this._enqueueAsync(charId, label, task);
    }

    _enqueueAsync(charId, label, task) {
        let state = this._queues.get(charId);
        if (state === undefined) {
            state = { tail: Promise.resolve(), waiting: 0 };
            this._queues.set(charId, state);
        }
        if (state.waiting >= this._maxPending) {
            this._stats.rejected += 1;
            const error = new Error(`char write queue full: ${label} (char ${charId}, pending ${state.waiting}, limit ${this._maxPending})`);
            error.code = CharWriteQueue.FULL_CODE;
            return Promise.reject(error);
        }
        state.waiting += 1;
        this._stats.enqueued += 1;
        const enqueuedAt = performance.now();
        let started = false;
        let waitTimer = null;
        if (this._logger !== null && this._waitWarnMs > 0) {
            waitTimer = setTimeout(() => {
                if (started) return;
                this._stats.waitWarnings += 1;
                try {
                    this._logger.log(`char write queue wait: ${label} waited over ${this._waitWarnMs}ms (char ${charId}, pending ${state.waiting})`);
                } catch {
                    // a failing log must not take the queue down
                }
            }, this._waitWarnMs);
            waitTimer.unref?.();
        }
        const runAsync = async () => {
            started = true;
            if (waitTimer !== null) clearTimeout(waitTimer);
            state.waiting -= 1;
            const outer = this._turn.getStore();
            const chars = new Set(outer !== undefined && outer.active ? outer.chars : []);
            chars.add(charId);
            const turn = { chars, active: true };
            return await this._turn.run(turn, async () => {
                try {
                    const run = () => task();
                    return await (this._queueWaitScope === null ? run() : this._queueWaitScope(enqueuedAt, run));
                } finally {
                    turn.active = false;
                }
            });
        };
        const previous = state.tail;
        // .then is called here, inside the caller's async context: the turn keeps a read batch scope that wraps the entry
        const current = previous.then(runAsync);
        const tail = current.then(() => {}, () => {});
        state.tail = tail;
        tail.then(() => {
            if (state.waiting === 0 && this._queues.get(charId) === state) this._queues.delete(charId);
        });
        return current;
    }
}
