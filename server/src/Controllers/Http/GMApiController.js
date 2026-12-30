import { BadRequestError } from "../../Models/Errors/BadRequestError.js";
import { ForbiddenError } from "../../Models/Errors/ForbiddenError.js";
import { NotFoundError } from "../../Models/Errors/NotFoundError.js";
import { ConflictError } from "../../Models/Errors/ConflictError.js";
import { Activity } from "../../Models/Activity/Activity.js";
import { EventSchema } from "../../Models/Activity/EventSchema.js";
/** @import { GmService } from "../../Services/Gm/GmService.js" */

const API_PATH = "/api/gm/";
const PAGE_PATH = "/gm/";
const SCRIPT_PATH = "/gm/js";
const SOURCE_ROOT = new URL("../../", import.meta.url);
const AsyncFunction = (async () => {}).constructor;
const SERVER_PC = "127.0.0.1";
// P1-18: POST /gm/js runs arbitrary code in this process, so the caller must confirm explicitly with this header
const SCRIPT_CONFIRM_HEADER = "x-gm-confirm";
const SCRIPT_CONFIRM_VALUE = "EXECUTE";
const JSON_CONTENT_TYPE = "application/json; charset=utf-8";
const BODY_METHODS = new Set(["POST", "PUT"]);
// [error class, HTTP status]: the error's kind in the answer is its class name; any other error is UNKNOWN_ERROR
const ERROR_STATUSES = [
    [BadRequestError, 400],
    [ForbiddenError, 403],
    [NotFoundError, 404],
    [ConflictError, 409],
];
const UNKNOWN_ERROR = "UnknownError";
const UNKNOWN_ERROR_STATUS = 500;

// [method, path after /api/gm/, answer, status]: the pattern's groups are the answer's arguments after the request parts
const ROUTES = [
    ["GET", /^sns$/, ({ gm, query }) => gm.accountsAsync(query.get("limit")), 200],
    ["POST", /^sns$/, ({ gm, body }) => gm.addAccountAsync(body), 201],
    ["PUT", /^sns$/, ({ gm, body }) => gm.editAccountAsync(body.sn, body), 200],
    ["GET", /^sns\/(\d{9})$/, ({ gm }, sn) => gm.accountAsync(sn), 200],
    ["PUT", /^sns\/(\d{9})$/, ({ gm, body }, sn) => gm.editAccountAsync(sn, body), 200],
    ["GET", /^sns\/(\d{9})\/chars$/, async ({ gm }, sn) => (await gm.accountAsync(sn)).chars, 200],
    ["POST", /^sns\/(\d{9})\/chars$/, ({ gm, body }, sn) => gm.addCharAsync(sn, body), 201],
    ["GET", /^sns\/(\d{9})\/mails$/, ({ gm }, sn) => gm.accountMailsAsync(sn), 200],
    ["GET", /^sns\/(\d{9})\/items$/, ({ gm }, sn) => gm.sharedItemsAsync(sn), 200],
    ["PUT", /^sns\/(\d{9})\/items\/([^/]+)$/, ({ gm, body }, sn, itemId) => gm.editSharedItemAsync(sn, itemId, body), 200],
    ["DELETE", /^sns\/(\d{9})\/items\/([^/]+)$/, ({ gm }, sn, itemId) => gm.deleteSharedItemAsync(sn, itemId), 200],
    ["GET", /^chars$/, ({ gm, query }) => gm.findCharsAsync(query.get("name") ?? ""), 200],
    ["GET", /^chars\/([^/]+)$/, ({ gm }, charId) => gm.charAsync(charId), 200],
    ["PUT", /^chars\/([^/]+)$/, ({ gm, body }, charId) => gm.editCharAsync(charId, body), 200],
    ["DELETE", /^chars\/([^/]+)$/, ({ gm }, charId) => gm.deleteCharAsync(charId), 200],
    ["POST", /^chars\/([^/]+)\/grants\/([^/]+)$/, ({ gm }, charId, grant) => gm.applyCharGrantAsync(charId, grant), 200],
    ["POST", /^chars\/([^/]+)\/emotion-trigger$/, ({ gm, body }, charId) => gm.emotionTriggerAsync(charId, body), 200],
    ["POST", /^guild-feather-revive$/, ({ gm, body }) => gm.reviveByGuildFeatherAsync(body), 200],
    ["GET", /^chars\/([^/]+)\/mails$/, ({ gm }, charId) => gm.charMailsAsync(charId), 200],
    ["GET", /^chars\/([^/]+)\/base-items$/, ({ gm }, charId) => gm.baseItemsAsync(charId), 200],
    ["PUT", /^chars\/([^/]+)\/base-items\/([^/]+)$/, ({ gm, body }, charId, itemId) => gm.editBaseItemAsync(charId, itemId, body), 200],
    ["GET", /^chars\/([^/]+)\/items$/, ({ gm }, charId) => gm.charItemsAsync(charId), 200],
    ["POST", /^chars\/([^/]+)\/items$/, ({ gm, body }, charId) => gm.addCharItemsAsync(charId, body), 201],
    ["PUT", /^chars\/([^/]+)\/items\/([^/]+)$/, ({ gm, body }, charId, itemId) => gm.editCharItemAsync(charId, itemId, body), 200],
    ["DELETE", /^chars\/([^/]+)\/items\/([^/]+)$/, ({ gm }, charId, itemId) => gm.deleteCharItemAsync(charId, itemId), 200],
    ["POST", /^mails$/, ({ gm, body }) => gm.sendMailAsync(body), 201],
    ["DELETE", /^mails\/([^/]+)$/, ({ gm }, mailId) => gm.deleteMailAsync(mailId), 200],
    ["PUT", /^mails\/([^/]+)\/items\/([^/]+)$/, ({ gm, body }, mailId, itemId) => gm.editMailItemAsync(mailId, itemId, body), 200],
    ["DELETE", /^mails\/([^/]+)\/items\/([^/]+)$/, ({ gm }, mailId, itemId) => gm.deleteMailItemAsync(mailId, itemId), 200],
    ["POST", /^chat\/say$/, ({ gm, body }) => gm.sayAsync(body), 200],
    ["POST", /^chat\/whisper$/, ({ gm, body }) => gm.whisperAsync(body), 200],
    ["POST", /^chat\/channel-megaphone$/, ({ gm, body }) => gm.channelMegaphoneAsync(body), 200],
    ["POST", /^chat\/world-megaphone$/, ({ gm, body }) => gm.worldMegaphoneAsync(body), 200],
    ["POST", /^broadcast\/notice$/, ({ gm, body }) => gm.systemNoticeAsync(body), 200],
    ["POST", /^chat\/emote$/,({ gm, body }) => gm.emoteAsync(body), 200],
    ["POST", /^hot-spring\/pour$/, ({ gm, body }) => gm.pourHotSpringAsync(body), 200],
    ["GET", /^guilds$/, ({ gm }) => gm.guildsAsync(), 200],
    ["GET", /^chars\/([^/]+)\/guild$/, ({ gm }, charId) => gm.charGuildAsync(charId), 200],
    ["POST", /^chars\/([^/]+)\/guild$/, ({ gm, body }, charId) => gm.joinGuildAsync(charId, body), 201],
    ["GET", /^items$/, ({ gm, query }) => gm.findItemClasses(query.get("query") ?? "", query.get("category")), 200],
    ["GET", /^meta$/, ({ gm, query }) => gm.metaAsync(query.get("classId")), 200],
    ["DELETE", /^activities\/day$/, ({ gm }) => gm.resetActivityAsync(Activity.DAY), 200],
    ["DELETE", /^activities\/week$/, ({ gm }) => gm.resetActivityAsync(Activity.WEEK), 200],
    ["DELETE", /^activities\/month$/, ({ gm }) => gm.resetActivityAsync(Activity.MONTH), 200],
    ["DELETE", /^activities\/other$/, ({ gm }) => gm.resetActivityAsync(Activity.OTHER), 200],
    ["DELETE", /^events\/vending$/, ({ gm }) => gm.resetEventAsync(EventSchema.VENDING), 200],
    ["DELETE", /^events\/feeding$/, ({ gm }) => gm.resetEventAsync(EventSchema.FEEDING), 200],
    ["DELETE", /^events\/battle_pass$/, ({ gm }) => gm.resetEventAsync(EventSchema.BATTLE_PASS), 200],
    ["DELETE", /^events\/attendance_race$/, ({ gm }) => gm.resetEventAsync(EventSchema.ATTENDANCE_RACE), 200],
    ["GET", /^activity-periods$/, ({ gm }) => gm.activityPeriodsAsync(), 200],
    ["POST", /^activity-periods$/, ({ gm, body }) => gm.addActivityPeriodAsync(body), 201],
    ["PUT", /^activity-periods\/([^/]+)$/, ({ gm, body }, periodId) => gm.editActivityPeriodAsync(periodId, body), 200],
    ["DELETE", /^activity-periods\/([^/]+)$/, ({ gm }, periodId) => gm.deleteActivityPeriodAsync(periodId), 200],
];

// The GM page (/gm/...) and the GM API (/api/gm/..., REST over JSON), only from the server PC itself. Char, item and mail ids
// are decimal strings.
export class GMApiController {
    /** @param {{ logger: object, gmService: GmService }} deps */
    constructor({ logger, gmService }) {
        this._logger = logger;
        this._gmService = gmService;
    }

    /** whether the request is for the GM page or the GM API */
    handles(req) {
        const pathname = req.url.split("?")[0];
        return pathname.startsWith(API_PATH) || pathname.startsWith(PAGE_PATH);
    }

    /**
     * ForbiddenError from anywhere but 127.0.0.1, BadRequestError for POST /gm/js without the confirm header, NotFoundError
     * for an unknown path, BadRequestError for a body that is not a JSON object; every error is answered as
     * { error: <kind>, message } with the status ERROR_STATUSES maps its class to, any other error as UnknownError 500
     * (logged with its stack)
     */
    async answerAsync(req, res) {
        try {
            if (req.socket.remoteAddress !== SERVER_PC) throw new ForbiddenError("only from 127.0.0.1");
            const url = new URL(req.url, "http://gm");
            if (req.method === "POST" && url.pathname === SCRIPT_PATH) {
                // P1-18: check the confirmation before the body is read: unconfirmed requests run nothing and log no source
                if (req.headers[SCRIPT_CONFIRM_HEADER] !== SCRIPT_CONFIRM_VALUE) throw new BadRequestError(`POST ${SCRIPT_PATH} requires the header X-GM-Confirm: ${SCRIPT_CONFIRM_VALUE}`);
                return this._sendJson(res, 200, await this._runScriptAsync(await GMApiController._textBodyAsync(req)));
            }
            if (url.pathname.startsWith(PAGE_PATH)) return await this._answerPageAsync(req, res, url.pathname);
            const route = ROUTES.map(([method, pattern, answer, status]) => ({ method, match: pattern.exec(url.pathname.slice(API_PATH.length)), answer, status }))
                .find(({ method, match }) => method === req.method && match !== null);
            if (route === undefined) throw new NotFoundError(`no route ${req.method} ${url.pathname}`);
            const body = BODY_METHODS.has(req.method) ? await GMApiController._jsonBodyAsync(req) : null;
            const parts = { gm: this._gmService, query: url.searchParams, body };
            this._sendJson(res, route.status, await route.answer(parts, ...route.match.slice(1)));
        } catch (error) {
            this._sendError(req, res, error);
        }
    }

    _sendError(req, res, error) {
        const known = ERROR_STATUSES.find(([errorClass]) => error instanceof errorClass);
        if (known !== undefined) {
            const [errorClass, status] = known;
            return this._sendJson(res, status, { error: errorClass.name, message: error.message });
        }
        this._logger.logError(`http ${req.method} ${req.url} failed`, error);
        this._sendJson(res, UNKNOWN_ERROR_STATUS, { error: UNKNOWN_ERROR, message: error.message });
    }

    async _answerPageAsync(req, res, pathname) {
        const content = req.method === "GET" ? await this._gmService.pageContentAsync(pathname) : null;
        if (content === null) throw new NotFoundError(`no page ${req.method} ${pathname}`);
        res.writeHead(200, { "Content-Type": content.content_type, "Content-Length": content.content.length });
        res.end(content.content);
    }

    /**
     * the body is the body of an async function run in this process with (importModule, reloadAsync), the running
     * Program at globalThis.program; importModule(path under src/) = the live module the server runs;
     * reloadAsync(path under src/) = the file read again from disk and every exported class's static and prototype
     * members copied onto the live class, so the running server uses the new code; the answer is { result }
     * @param {string} source
     */
    async _runScriptAsync(source) {
        const moduleUrl = relativePath => new URL(relativePath, SOURCE_ROOT).href;
        const importModule = relativePath => import(moduleUrl(relativePath));
        const reloadAsync = async relativePath => {
            const live = await importModule(relativePath);
            const fresh = await import(`${moduleUrl(relativePath)}?reload=${Date.now()}`);
            const patched = [];
            for (const [name, liveExport] of Object.entries(live)) {
                const freshExport = fresh[name];
                if (typeof liveExport !== "function" || typeof freshExport !== "function") continue;
                GMApiController._copyMembers(liveExport, freshExport, new Set(["length", "name", "prototype"]));
                GMApiController._copyMembers(liveExport.prototype, freshExport.prototype, new Set(["constructor"]));
                patched.push(name);
            }
            return patched;
        };
        this._logger.log(`gm js: ${source}`);
        const result = await new AsyncFunction("importModule", "reloadAsync", source)(importModule, reloadAsync);
        try {
            return JSON.parse(JSON.stringify({ result }, (key, value) => (typeof value === "bigint" ? value.toString() : value)) ?? "{}");
        } catch {
            return { result: String(result) };
        }
    }

    static _copyMembers(target, source, skipped) {
        if (target === undefined || source === undefined) return;
        for (const key of Reflect.ownKeys(source)) {
            if (skipped.has(key)) continue;
            Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
        }
    }

    static async _textBodyAsync(req) {
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        return Buffer.concat(chunks).toString("utf8");
    }

    static async _jsonBodyAsync(req) {
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        let body;
        try {
            body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
        } catch {
            throw new BadRequestError("the body is not JSON");
        }
        if (body === null || typeof body !== "object" || Array.isArray(body)) throw new BadRequestError("the body must be a JSON object");
        return body;
    }

    _sendJson(res, status, value) {
        const body = Buffer.from(JSON.stringify(value), "utf8");
        res.writeHead(status, { "Content-Type": JSON_CONTENT_TYPE, "Content-Length": body.length });
        res.end(body);
    }
}
