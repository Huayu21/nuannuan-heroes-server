import fs from "node:fs";
import { createHash } from "node:crypto";
import { JsonText } from "../../Utils/JsonText.js";
import { PurchaseRequests } from "../../Models/Shop/PurchaseRequests.js";

/** P2-03: single-range requests on a resource's wire bytes: "bytes=a-b", "bytes=a-", "bytes=-n" */
export class HttpRange {
    /** fs.createReadStream options for a range (empty when no range) */
    static optionsOf(range) {
        return range === null || range === undefined ? {} : { start: range.start, end: range.end };
    }

    /** the bytes of a buffer in a range (the whole buffer when no range) */
    static slice(buffer, range) {
        return range === null || range === undefined ? buffer : buffer.subarray(range.start, range.end + 1);
    }

    /**
     * @param {string | undefined} header the Range header @param {number} total the wire body length
     * @returns {{ start: number, end: number } | null} the inclusive range, null = not satisfiable (malformed, multi-range, start > end, start past the end)
     */
    static parse(header, total) {
        const match = /^bytes=(\d*)-(\d*)$/.exec(String(header ?? "").trim());
        if (match === null) return null;
        const [, first, last] = match;
        if (first === "" && last === "") return null;
        let start;
        let end;
        if (first === "") {
            const suffix = Number(last);
            if (!Number.isSafeInteger(suffix) || suffix <= 0) return null;
            start = Math.max(0, total - suffix);
            end = total - 1;
        } else {
            start = Number(first);
            end = last === "" ? total - 1 : Math.min(Number(last), total - 1);
            if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end)) return null;
        }
        if (start > end || start >= total) return null;
        return { start, end };
    }

    /** whether an If-None-Match header names this ETag ("*", exact, or the weak form) */
    static matches(header, etag) {
        if (header === undefined) return false;
        return String(header).split(",").some(token => {
            const value = token.trim();
            return value === "*" || value === etag || value === `W/${etag}`;
        });
    }
}

export class HttpController {
    // the crash reporter of a client CTD POSTs its dump zip to cr-<region>.nexon.co.kr/?projectname=<project> (an unknown
    // endpoint, 404); the body is saved to .log/crashdumps/ (covered by the .log/ gitignore)
    static CRASH_QUERY = "projectname=";
    static CRASH_DUMP_DIRECTORY = new URL("../../../.log/crashdumps/", import.meta.url);
    static SQL_PATH = "/sql";
    static LOCALIZED_TEXT_PATH = "/image/LocalizedText/LocalizedText_taiwan.txt";
    // the launcher update: GET /api/files/manifest -> {version, language, files:[{path,size,sha256,gzip}]}; GET /api/files/<dst> -> the wire bytes (gzip when gzip)
    static MANIFEST_PATH = "/api/files/manifest";
    static FILE_PREFIX = "/api/files/";
    // the web shop purchase answer: 200, body "0"; the refused purchase answer is a placeholder (the same answer,
    // the client then finds no new storage row)
    static PURCHASE_ANSWER = Object.freeze({ status: 200, body: "0" });
    static PURCHASE_REFUSED_ANSWER = Object.freeze({ status: 200, body: "0" });
    static PURCHASE_CONTENT_TYPE = "text/html; charset=utf-8";
    static PURCHASE_HEADERS = Object.freeze({ "Cache-Control": "private", "Date": () => new Date().toUTCString() });
    // 404 responses are aggregated per path: the first hit of a window is logged at once, further hits in the same
    // window only count, and one summary line (window count + total count) is written when the window closes;
    // beyond NOT_FOUND_MAX_PATHS distinct paths the rest shares the "other" bucket
    static NOT_FOUND_WINDOW_MS = 60000;
    static NOT_FOUND_MAX_PATHS = 512;
    static NOT_FOUND_OTHER_KEY = "(other)";

    constructor({ logger, runtime, certificatePem, version, worldPort, userService, shareService }) {
        this._logger = logger;
        this._userService = userService;
        this._shareService = shareService;
        this._runtime = runtime;
        this._worldPort = worldPort;
        this._certificatePem = certificatePem;
        this._version = version;
        this._notFound = new Map();
    }

    _send(response, status, contentType, body, extraHeaders) {
        const headers = {};
        if (contentType !== null && !("Content-Type" in extraHeaders)) headers["Content-Type"] = contentType;
        for (const [name, value] of Object.entries(extraHeaders)) headers[name] = typeof value === "function" ? value() : value;
        headers["Content-Length"] = body.length;
        response.writeHead(status, headers);
        response.end(body);
    }

    _sendStatus(response, status) {
        response.writeHead(status, { "Content-Length": 0 });
        response.end();
    }

    handle() {
        const host = this._runtime.bootHost();
        // KeyValues: the client connects to the first "<host>" "<port>" pair of the ip block.
        const endPoint = Buffer.from([
            "\"address\"",
            "{",
            "        \"TW-Live\"",
            "        {",
            "               platform_server_code   \"1\"",
            "               servername                     \"TW-Live\"",
            "               ip",
            "               {",
            `                    "${host}"      "${this._worldPort}"`,
            "               }",
            "        }",
            "}",
        ].join("\r\n"), "utf8");
        const country = Buffer.from(JSON.stringify({ ip: host, "country-code": "TW" }), "utf8");

        return (req, res) => {
            if (req.method === "POST" && req.url.split("?")[0] === HttpController.SQL_PATH) return void this._answerSqlAsync(req, res);
            const sn = /^\/sn\/(\d{9})$/.exec(req.url.split("?")[0])?.[1];
            if (sn !== undefined) return void this._answerSnAsync(res, sn);
            if (req.url.split("?")[0] === HttpController.LOCALIZED_TEXT_PATH) return void this._answerLocalizedTextAsync(res);
            if (req.url.split("?")[0] === HttpController.MANIFEST_PATH) return void this._answerManifest(req, res);
            if (req.method === "GET" && req.url.split("?")[0] === PurchaseRequests.PATH) return void this._answerPurchaseAsync(req, res);
            if (req.url.split("?")[0].startsWith(HttpController.FILE_PREFIX)) return void this._answerResourceFile(req, res);
            return void this._answerAsync(req, res, host, endPoint, country);
        };
    }

    // GET /sn/<9-digit sn> of an existing account -> the heroes_x64.exe launch arguments (passport tail = 275 chars); 404 otherwise
    async _answerSnAsync(res, sn) {
        try {
            if (!(await this._userService.hasAccountAsync(sn))) return this._sendStatus(res, 404);
            this._send(res, 200, "text/plain; charset=utf-8", Buffer.from(`-nexonsn ${sn} -sessionid 00000000-0000-0000-0000-${sn.padStart(12, "0")} -passport NP12:tw:0:${sn}:${sn.padStart(275, "0")} -noupdate`, "utf8"), {});
        } catch (error) {
            this._logger.logError(`http /sn/${sn} failed`, error);
            this._sendStatus(res, 500);
        }
    }

    async _answerLocalizedTextAsync(res) {
        try {
            this._send(res, 200, "text/plain", await this._shareService.localizedTextFileAsync(), {});
        } catch (error) {
            this._logger.logError(`http ${HttpController.LOCALIZED_TEXT_PATH} failed`, error);
            this._sendStatus(res, 500);
        }
    }

    // GET /villains/manifest -> the launcher update manifest {version, language, files:[{path,size,sha256,gzip}]};
    // P2-03: ETag = the sha256 of the manifest body, If-None-Match matching it -> 304
    _answerManifest(req, res) {
        try {
            const body = Buffer.from(JSON.stringify(this._shareService.manifest()), "utf8");
            const etag = `"${createHash("sha256").update(body).digest("hex")}"`;
            if (HttpRange.matches(req.headers["if-none-match"], etag)) {
                res.writeHead(304, { ETag: etag });
                return res.end();
            }
            this._send(res, 200, "application/json; charset=utf-8", body, { ETag: etag });
        } catch (error) {
            this._logger.logError(`http ${HttpController.MANIFEST_PATH} failed`, error);
            this._sendStatus(res, 500);
        }
    }

    // GET /api/files/<dst> -> that resource's wire bytes (gzip when the manifest says gzip), P2-02: opened on demand and
    // streamed (file / db3 gzip cache / rendered template), 404 when it is not a known resource;
    // P2-03: ETag = the resource's unpacked sha256 (quoted), If-None-Match -> 304, single Range -> 206 (416 when not
    // satisfiable, Content-Range bytes */total), Accept-Ranges: bytes; unconditional requests are unchanged but for the two headers
    async _answerResourceFile(req, res) {
        try {
            const pathname = decodeURIComponent(req.url.split("?")[0].slice(HttpController.FILE_PREFIX.length));
            const file = pathname === "" ? null : this._shareService.resourceFile(pathname);
            if (file === null) return this._sendStatus(res, 404);
            const etag = `"${file.sha256}"`;
            if (HttpRange.matches(req.headers["if-none-match"], etag)) {
                res.writeHead(304, { ETag: etag });
                return res.end();
            }
            const total = await file.wireSizeAsync();
            const contentType = file.isGzip ? "application/gzip" : "application/octet-stream";
            if (req.headers.range !== undefined) {
                const range = HttpRange.parse(req.headers.range, total);
                if (range === null) {
                    res.writeHead(416, { ETag: etag, "Accept-Ranges": "bytes", "Content-Range": `bytes */${total}`, "Content-Length": 0 });
                    return res.end();
                }
                const stream = await file.openWireAsync(range);
                res.writeHead(206, {
                    "Content-Type": contentType, "Content-Length": range.end - range.start + 1,
                    "Content-Range": `bytes ${range.start}-${range.end}/${total}`, "Accept-Ranges": "bytes", ETag: etag,
                });
                this._pipeResource(res, stream);
                return;
            }
            const stream = await file.openWireAsync(null);
            res.writeHead(200, { "Content-Type": contentType, "Content-Length": total, "Accept-Ranges": "bytes", ETag: etag });
            this._pipeResource(res, stream);
        } catch (error) {
            this._logger.logError(`http ${HttpController.FILE_PREFIX} failed`, error);
            if (res.headersSent) res.destroy();
            else this._sendStatus(res, 500);
        }
    }

    _pipeResource(res, stream) {
        stream.on("error", (error) => {
            this._logger.logError(`http ${HttpController.FILE_PREFIX} stream failed`, error);
            res.destroy();
        });
        res.on("close", () => stream.destroy());
        stream.pipe(res);
    }

    // GET Purchase.aspx: the purchase made by the share service, then the purchase answer (or the refused placeholder)
    async _answerPurchaseAsync(req, res) {
        try {
            const purchase = PurchaseRequests.purchase2(req.url.slice(req.url.indexOf("?") + 1));
            const isBought = await this._shareService.purchaseAsync(purchase);
            const answer = isBought ? HttpController.PURCHASE_ANSWER : HttpController.PURCHASE_REFUSED_ANSWER;
            this._logger.log(`http <- purchase of product ${purchase.productNo} x${purchase.quantity} paid with ${purchase.paymentType} (sn=${purchase.sn}) -> ${isBought ? "bought" : "refused"}`);
            this._send(res, answer.status, HttpController.PURCHASE_CONTENT_TYPE, Buffer.from(answer.body, "utf8"), HttpController.PURCHASE_HEADERS);
        } catch (error) {
            this._logger.logError(`http ${PurchaseRequests.PATH} failed`, error);
            this._sendStatus(res, 500);
        }
    }

    // answers the pg result as json ({ command, rowCount, rows }, an array of them for several statements); 403 from another PC,
    // 400 with the error message when the SQL fails
    async _answerSqlAsync(req, res) {
        try {
            if (req.socket.remoteAddress !== req.socket.localAddress) return this._sendStatus(res, 403);
            const chunks = [];
            for await (const chunk of req) chunks.push(chunk);
            const answer = await this._shareService.runSqlAsync(Buffer.concat(chunks).toString("utf8"));
            this._send(res, 200, "application/json; charset=utf-8", Buffer.from(JsonText.stringify(answer.length === 1 ? answer[0] : answer), "utf8"), {});
        } catch (error) {
            this._logger.logError("http /sql failed", error);
            this._send(res, 400, "text/plain; charset=utf-8", Buffer.from(error.message, "utf8"), {});
        }
    }

    async _answerAsync(req, res, host, endPoint, country) {
        try {
            this._answerPath(req, res, host, endPoint, country, await this._shareService.staticContentAsync(req.url.split("?")[0]));
        } catch (error) {
            this._logger.logError(`http ${req.url} failed`, error);
            res.writeHead(500);
            res.end();
        }
    }

    _answerPath(req, res, host, endPoint, country, staticContent) {
        const pathname = req.url.split("?")[0];
        if (staticContent !== null) return this._send(res, staticContent.status ?? 200, staticContent.content_type, staticContent.content, staticContent.headers ?? {});
        switch (pathname) {
            case "/cert.pem": return this._send(res, 200, "application/x-pem-file", this._certificatePem, {});
            case "/villains/version": return this._send(res, 200, "text/plain; charset=utf-8", Buffer.from(this._version, "utf8"), {});
            case "/Config/EndPoint.txt": return this._send(res, 200, "text/plain", endPoint, {});
            case "/toy/v2/country": return this._send(res, 200, "application/json", country, {});
            case "/v2/configurations/na_time_sync": return this._send(res, 200, "application/json; charset=utf-8", Buffer.from(JSON.stringify({ "log-server": host, "nxlog-flag": "true", "ip-address": host, time: this._runtime.nowUtcTextWithMicroseconds() }), "utf8"), {});
            case "/stream-processor-proxy/ap-northeast-1/client.all.secure": return this._send(res, 200, null, Buffer.alloc(0), {});

            default:
                if (HttpController._isCrashReport(req)) this._saveCrashDump(req);
                this._logNotFound(pathname);
                return this._sendStatus(res, 404);
        }
    }

    _logNotFound(pathname) {
        const now = Date.now();
        let key = pathname;
        let entry = this._notFound.get(key);
        if (entry === undefined && this._notFound.size >= HttpController.NOT_FOUND_MAX_PATHS) {
            key = HttpController.NOT_FOUND_OTHER_KEY;
            entry = this._notFound.get(key);
        }
        if (entry === undefined) {
            entry = { key, windowStart: now, windowCount: 0, total: 0, timer: null };
            this._notFound.set(key, entry);
        } else if (now - entry.windowStart >= HttpController.NOT_FOUND_WINDOW_MS) {
            this._flushNotFound(entry, now);
        }
        entry.windowCount += 1;
        entry.total += 1;
        if (entry.windowCount !== 1) return;
        this._logger.log(`http <- ${entry.key} -> no such endpoint, 404`);
        entry.timer = setTimeout(() => {
            entry.timer = null;
            this._flushNotFound(entry, Date.now());
        }, HttpController.NOT_FOUND_WINDOW_MS);
        if (typeof entry.timer.unref === "function") entry.timer.unref();
    }

    _flushNotFound(entry, now) {
        if (entry.timer !== null) {
            clearTimeout(entry.timer);
            entry.timer = null;
        }
        if (entry.windowCount > 1) {
            const seconds = Math.round(HttpController.NOT_FOUND_WINDOW_MS / 1000);
            this._logger.log(`http <- ${entry.key} -> no such endpoint, 404 (${entry.windowCount} requests in ${seconds}s window, total ${entry.total})`);
        }
        entry.windowStart = now;
        entry.windowCount = 0;
    }

    static _isCrashReport(req) {
        return req.method === "POST" && req.url.includes(HttpController.CRASH_QUERY);
    }

    // every body chunk is kept and written at the end of the request; close covers the reporter dying mid-send (the 404
    // of an unknown endpoint is answered before the body finishes, so the response cannot carry the write)
    _saveCrashDump(req) {
        const chunks = [];
        let saved = false;
        const save = () => {
            if (saved) return;
            saved = true;
            try {
                const now = new Date();
                const two = (value) => String(value).padStart(2, "0");
                const stamp = `${now.getFullYear()}${two(now.getMonth() + 1)}${two(now.getDate())}_${two(now.getHours())}${two(now.getMinutes())}${two(now.getSeconds())}`;
                const host = (req.headers.host ?? "").replace(/[^A-Za-z0-9.-]/g, "_");
                const name = `${stamp}_${host || HttpController._crashProjectName(req)}.bin`;
                fs.mkdirSync(HttpController.CRASH_DUMP_DIRECTORY, { recursive: true });
                const body = Buffer.concat(chunks);
                fs.writeFileSync(new URL(name, HttpController.CRASH_DUMP_DIRECTORY), body);
                this._logger.log(`http <- crash report saved: crashdumps/${name}, ${body.length}B`);
            } catch (error) {
                this._logger.logError("http crash report save failed", error);
            }
        };
        req.on("data", (chunk) => chunks.push(chunk));
        req.on("end", save);
        req.on("close", save);
    }

    static _crashProjectName(req) {
        return (new URLSearchParams(req.url.split("?")[1]).get("projectname") ?? "").replace(/[^A-Za-z0-9._-]/g, "_");
    }
}
