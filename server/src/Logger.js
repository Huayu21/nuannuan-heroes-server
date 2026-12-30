import fs from "node:fs";
import path from "node:path";
import { AsyncLocalStorage } from "node:async_hooks";

// debug = the DEBUG-prefixed lane (per-frame IO lines and the per-action chatter) is written; plain log() lines
// (connect / disconnect / login / state changes / errors) are always written
export class Logger {
    constructor(logDirectory, { debug }) {
        this._logDirectory = logDirectory;
        this._debug = debug;
        this._tcpRequest = new AsyncLocalStorage();
    }

    log(message) {
        this._append(message);
    }

    debug(message) {
        if (this._debug) this._append(`DEBUG ${message}`);
    }

    logError(message, error, input) {
        const detail = error instanceof Error ? error.stack || `${error.name}: ${error.message}` : String(error ?? "");
        const request = this._tcpRequest.getStore();
        const io = request?.active
            ? [request.label, `input=${request.input.toString("hex")}`, `output=${request.outputs.map(({ bytes }) => bytes.toString("hex")).join(",")}`]
            : input === undefined ? [] : [`input=${input.toString("hex")}`];
        this._append(["ERROR", String(message ?? "").trim(), detail, ...io].filter(Boolean).join(" | "));
    }

    traceTcp(label, input, action) {
        const request = { label, input, outputs: [], active: true };
        return this._tcpRequest.run(request, () => {
            if (this._debug) this.debug(`${label} len=${input.length} input=${input.toString("hex")}`);
            let result;
            try {
                result = action();
            } catch (error) {
                this._finishTcp(request);
                throw error;
            }
            if (result instanceof Promise) return result.finally(() => this._finishTcp(request));
            this._finishTcp(request);
            return result;
        });
    }

    // an output sent after its request completed (a push the handler did not wait for) still names that request
    recordTcpOutput(label, bytes) {
        const request = this._tcpRequest.getStore();
        if (request?.active) request.outputs.push({ label, bytes });
        else if (this._debug) this.debug(`${label}${request ? ` request=[${request.label}]` : ""} len=${bytes.length} output=${bytes.toString("hex")}`);
    }

    _finishTcp(request) {
        request.active = false;
        if (this._debug) {
            for (const { label, bytes } of request.outputs) this.debug(`${label} request=[${request.label}] len=${bytes.length} output=${bytes.toString("hex")}`);
            this.debug(`${request.label} complete outputs=${request.outputs.length}`);
        }
        request.outputs.length = 0;
        request.input = null;
    }

    _append(message) {
        fs.mkdirSync(this._logDirectory, { recursive: true });
        const now = new Date();
        const two = (value) => String(value).padStart(2, "0");
        const date = `${String(now.getFullYear()).slice(-2)}${two(now.getMonth() + 1)}${two(now.getDate())}`;
        const time = `${two(now.getHours())}${two(now.getMinutes())}${two(now.getSeconds())}`;
        const line = `[${date}_${time}] ${String(message).replace(/\s+/g, " ").trim()}\n`;
        fs.appendFileSync(path.join(this._logDirectory, `${date}.log`), line, "utf8");
    }
}
