import pg from "pg";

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
    }

    /** @param {(error: Error) => void} listener @returns {() => void} unsubscribe */
    onConnectionError(listener) {
        this._pool.on("error", listener);
        return () => this._pool.off("error", listener);
    }

    /** @param {string} sql @param {Array} [params] @returns {Promise<pg.QueryResult>} */
    async queryAsync(sql, params) {
        return await this._pool.query(sql, params);
    }

    /** @returns {Promise<Trans>} */
    async beginAsync() {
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
        return new Trans(client, forwardClientError, { logger: this._logger, slowTransactionMs: this._slowTransactionMs });
    }

    async closeAsync() {
        await this._pool.end();
    }
}

export class Trans {
    constructor(client, forwardClientError, { logger = null, slowTransactionMs = Db.SLOW_TRANSACTION_MS } = {}) {
        this._client = client;
        this._forwardClientError = forwardClientError;
        this._logger = logger;
        this._slowTransactionMs = slowTransactionMs;
        // P1-16: the monotonic start of the transaction, read again on its commit/rollback
        this._startedAt = performance.now();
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
