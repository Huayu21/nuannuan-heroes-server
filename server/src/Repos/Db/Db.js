import pg from "pg";
import { AsyncLocalStorage } from "node:async_hooks";

/*
 * The database over the PostgreSQL protocol: pglite-socket now, a PostgreSQL server later (same code, another connection
 * string). Reads go through Db; a service method that writes opens a Trans and hands it to the repos:
 *
 *   const trans = await db.beginAsync();
 *   try {
 *       await userRepo.updateUserAsync(trans, user);
 *       await trans.commitAsync();
 *   } catch (error) {
 *       await trans.rollbackAsync();
 *       throw error;
 *   }
 *
 * pglite-socket runs one backend: while a transaction is open every other connection waits. So a service reads before
 * it begins, and inside a transaction every query goes through the Trans.
 */

const INT8 = 20;

// bigint columns come back as BigInt (pg's default is a string); every other type keeps pg's parser
const types = {
    getTypeParser(oid, format) {
        if (oid === INT8) return value => BigInt(value);
        return pg.types.getTypeParser(oid, format);
    },
};

export class Db {
    // P1-16: a transaction open longer than this many ms logs one slow-transaction line on its commit/rollback
    static SLOW_TRANSACTION_MS = 200;

    /**
     * @param {string} connectionString postgres://user@host:port/database
     * @param {{ maxConnections: number, logger?: object, slowTransactionMs?: number }} options maxConnections: at most what the server accepts (pglite-socket: 1 by default)
     * @returns {Db}
     */
    static connect(connectionString, { maxConnections, logger, slowTransactionMs }) {
        // idleTimeoutMillis 0: the one connection stays open (pglite-socket refuses a second one while the old is closing)
        return new Db(new pg.Pool({ connectionString, max: maxConnections, idleTimeoutMillis: 0, types }), { logger, slowTransactionMs });
    }

    constructor(pool, { logger, slowTransactionMs } = {}) {
        this._pool = pool;
        this._logger = logger ?? null;
        this._slowTransactionMs = slowTransactionMs ?? Db.SLOW_TRANSACTION_MS;
        // P2-05: the read batch scope of the current async chain (withReadBatchAsync); no store = no batching
        this._readBatchStorage = new AsyncLocalStorage();
        // P2-08: the time a char write entered its char queue (withQueueWaitAsync); the first transaction of the turn starts there
        this._queueWaitStorage = new AsyncLocalStorage();
    }

    /** @param {(error: Error) => void} listener @returns {() => void} unsubscribe */
    onConnectionError(listener) {
        this._pool.on("error", listener);
        return () => this._pool.off("error", listener);
    }

    /**
     * P2-05: runs fn inside a read batch scope. Inside it a read-only query with the same SQL and the same params is
     * sent to the database once and the later awaits of the scope get copies of that first result. The scope ends with
     * fn (nothing is kept after it, so this is not a cross-request cache), each call runs its own scope, and writes
     * (Trans) never go through here.
     * @template T
     * @param {() => Promise<T>} fn
     * @returns {Promise<T>}
     */
    withReadBatchAsync(fn) {
        return this._readBatchStorage.run(new Map(), fn);
    }

    /**
     * P2-08: runs fn with the monotonic time its char write entered the char queue. The first transaction opened inside
     * (beginAsync) starts its elapsed time there, so the P1-16 slow-transaction line includes the queue wait; the later
     * transactions of the same turn keep their own start. Nothing is kept after fn ends.
     * @template T
     * @param {number} enqueuedAt performance.now() when the write entered the queue
     * @param {() => Promise<T>} fn
     * @returns {Promise<T>}
     */
    withQueueWaitAsync(enqueuedAt, fn) {
        return this._queueWaitStorage.run({ enqueuedAt, used: false }, fn);
    }

    /** @param {string} sql @param {Array} [params] @returns {Promise<pg.QueryResult>} */
    async queryAsync(sql, params) {
        const batch = this._readBatchStorage.getStore();
        if (batch === undefined || !Db._isBatchableRead(sql)) return await this._pool.query(sql, params);
        const key = Db._batchKey(sql, params);
        let pending = batch.get(key);
        if (pending === undefined) {
            pending = this._pool.query(sql, params);
            batch.set(key, pending);
            // a failed read is not kept: the next await of the same query sends it again
            pending.catch(() => {
                if (batch.get(key) === pending) batch.delete(key);
            });
            return await pending;
        }
        const result = await pending;
        // each await gets its own rows array and row objects (the values inside a row are the same immutable ones)
        return { ...result, rows: result.rows.map(row => ({ ...row })) };
    }

    // P2-05: only a single plain SELECT / WITH read can be reused: no locking clause, no second statement
    static _isBatchableRead(sql) {
        if (typeof sql !== "string") return false;
        const text = sql.trim();
        if (!/^(select|with)\b/i.test(text)) return false;
        if (/\bfor\s+(update|share|no\s+key\s+update|key\s+share)\b/i.test(text)) return false;
        return !(text.endsWith(";") ? text.slice(0, -1) : text).includes(";");
    }

    static _batchKey(sql, params) {
        if (params === undefined || params === null || params.length === 0) return sql;
        return `${sql}\u0000${Db._paramsKey(params)}`;
    }

    // type-tagged so that [1n], ["1"], [1] and [true] never share a key
    static _paramsKey(value) {
        if (value === null) return "n";
        if (Array.isArray(value)) return `a${value.length}[${value.map(item => Db._paramsKey(item)).join(",")}]`;
        const type = typeof value;
        if (type === "bigint") return `i${value}`;
        if (type === "string") return `s${value.length}:${value}`;
        if (type === "number") return `f${value}`;
        if (type === "boolean") return `b${value}`;
        if (value instanceof Date) return `d${value.getTime()}`;
        if (Buffer.isBuffer(value)) return `x${value.toString("base64")}`;
        return `o${JSON.stringify(value)}`;
    }

    /** @returns {Promise<Trans>} */
    async beginAsync() {
        // P2-05: a transaction may write, so what an enclosing read batch scope has read so far is dropped
        this._readBatchStorage.getStore()?.clear();
        const client = await this._pool.connect();
        const forwardClientError = (error) => this._pool.emit("error", error, client);
        client.on("error", forwardClientError);
        try {
            await client.query("begin");
        } catch (error) {
            client.off("error", forwardClientError);
            client.release(error);
            throw error;
        }
        // P2-08: the first transaction of a queued char write counts the queue wait in its elapsed time
        const queueWait = this._queueWaitStorage.getStore();
        let startedAt;
        if (queueWait !== undefined && !queueWait.used) {
            queueWait.used = true;
            startedAt = queueWait.enqueuedAt;
        }
        return new Trans(client, forwardClientError, { logger: this._logger, slowTransactionMs: this._slowTransactionMs, startedAt });
    }

    async closeAsync() {
        await this._pool.end();
    }
}

export class Trans {
    constructor(client, forwardClientError, { logger = null, slowTransactionMs = Db.SLOW_TRANSACTION_MS, startedAt } = {}) {
        this._client = client;
        this._forwardClientError = forwardClientError;
        this._logger = logger;
        this._slowTransactionMs = slowTransactionMs;
        // P1-16: the monotonic start of the transaction, read again on its commit/rollback (P2-08: may be the queue entry time)
        this._startedAt = startedAt ?? performance.now();
    }

    /** @param {string} sql @param {Array} [params] @returns {Promise<pg.QueryResult>} */
    async queryAsync(sql, params) {
        return await this._client.query(sql, params);
    }

    async commitAsync() {
        await this._endAsync("commit");
    }

    // a failed commit has already ended the transaction; rollback then does nothing
    async rollbackAsync() {
        if (this._client !== null) await this._endAsync("rollback");
    }

    async _endAsync(command) {
        const client = this._client;
        this._client = null;
        try {
            await client.query(command);
            this._logSlowTransaction(command, null);
        } catch (error) {
            this._logSlowTransaction(command, error);
            throw error;
        } finally {
            client.off("error", this._forwardClientError);
            client.release();
        }
    }

    // P1-16: over the threshold, one line with the elapsed ms, the commit/rollback outcome and one caller frame; the
    // stack is captured only here so the normal path pays nothing
    _logSlowTransaction(command, error) {
        if (this._logger === null) return;
        const elapsedMs = performance.now() - this._startedAt;
        if (elapsedMs <= this._slowTransactionMs) return;
        const result = error === null ? `${command} ok` : `${command} failed: ${error instanceof Error ? error.message : String(error)}`;
        this._logger.log(`slow transaction: ${elapsedMs.toFixed(1)}ms ${result} (threshold ${this._slowTransactionMs}ms) at ${Trans._callerFrame()}`);
    }

    // the first stack frame outside this file and outside node internals (the await resume shows up as
    // processTicksAndRejections before the async caller frames): the service call that committed or rolled back
    static _callerFrame() {
        const stack = new Error().stack ?? "";
        const lines = stack.split("\n").slice(1).map(line => line.trim());
        const skip = line => line.includes("/Repos/Db/Db.js") || line.includes("\\Repos\\Db\\Db.js") || line.includes("node:internal");
        return lines.find(line => line.length > 0 && !skip(line)) ?? "unknown";
    }
}
