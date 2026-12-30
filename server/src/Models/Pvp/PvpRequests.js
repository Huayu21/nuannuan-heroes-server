import { PvpQueryChannelListRequest } from "../Tags/Requests/PvpQueryChannelListRequest.js";
import { PvpQueryStateRequest } from "../Tags/Requests/PvpQueryStateRequest.js";
import { PvpRegisterRequest } from "../Tags/Requests/PvpRegisterRequest.js";
import { PvpRequestsRegisterGameWaitingQueue } from "../Tags/Requests/PvpRequestsRegisterGameWaitingQueue.js";
import { PvpRequestsUnregisterGameWaitingQueue } from "../Tags/Requests/PvpRequestsUnregisterGameWaitingQueue.js";
import { PvpRow1160Request } from "../Tags/Requests/PvpRow1160Request.js";
import { PvpUnregisterRequest } from "../Tags/Requests/PvpUnregisterRequest.js";
import { PvpReportMessage } from "../Tags/Requests/PvpReportMessage.js";
import { WorldWire } from "../Wires/WorldWire.js";

/*
 * c2s PvP requests on the world leg: [16B class GUID][01][fields] (routed by the GUID; the GUID does not have to be in
 * the banner). Senders = engine PvP interface slots or the client's ArenaDialog. Field names by order. ConfirmJoin (death match only)
 * is not routed here (only the Arena mode is served).
 */
export class PvpRequests {
    static TOKEN = Object.freeze({
        // ConCommand `pvp_query_channel <a> <b>`, e.g. "p05", "Arena"
        QUERY_CHANNEL_LIST: PvpQueryChannelListRequest.GUID,
        // ConCommand `pvp_query_state <modeKey>` — a mode dialog's first ask (the god match dialog), before its register
        QUERY_STATE: PvpQueryStateRequest.GUID,
        // slot 2, `register_pvp <mode> [channel]` (cheat 0) / `register_pvp_cheat` (cheat 3)
        REGISTER: PvpRegisterRequest.GUID,
        // slot 3, `unregister_pvp` (class name by command name)
        UNREGISTER: PvpUnregisterRequest.GUID,
        // slot 5, `pvp_report <ev> <subj> <obj> <arg>` (player-host case)
        REPORT: PvpReportMessage.GUID,
        // no client caller (name unknown, candidate PvpPenalty {PlayerIndex})
        ROW_1160: PvpRow1160Request.GUID,
        // not in the banner; ArenaDialog FSCommand OnRegisterWaitingQueue
        REGISTER_GAME_WAITING_QUEUE: PvpRequestsRegisterGameWaitingQueue.GUID,
        // not in the banner; ArenaDialog FSCommand OnUnregisterWaitingQueue
        UNREGISTER_GAME_WAITING_QUEUE: PvpRequestsUnregisterGameWaitingQueue.GUID,
    });

    static isPvpToken(token) {
        return Object.values(PvpRequests.TOKEN).includes(token);
    }

    static _checkPresent2(body) {
        if (body[16] !== 1) throw new Error(`pvp request: message presence byte ${body[16]}`);
    }

    /** a channel list query @param {Buffer} body @returns {{ pvpMode: string, key: string }} */
    static channelQuery2(body) {
        PvpRequests._checkPresent2(body);
        const pvpMode = WorldWire.readStr(body, 17);
        const key = WorldWire.readStr(body, pvpMode.end);
        if (key.end !== body.length) throw new Error(`channel query: ${body.length - key.end} trailing bytes`);
        return { pvpMode: pvpMode.text, key: key.text };
    }

    /** the mode key a state query carries @param {Buffer} body @returns {string} */
    static queryState2(body) {
        PvpRequests._checkPresent2(body);
        const modeKey = WorldWire.readStr(body, 17);
        if (modeKey.end !== body.length) throw new Error(`query state: ${body.length - modeKey.end} trailing bytes`);
        return modeKey.text;
    }

    /** a registration: the cheat word in front of the channel is not read @param {Buffer} body @returns {{ pvpMode: string, channelId: number }} */
    static register2(body) {
        PvpRequests._checkPresent2(body);
        const pvpMode = WorldWire.readStr(body, 17);
        const end = pvpMode.end + 8;
        if (end !== body.length) throw new Error(`register: ${body.length - end} trailing bytes`);
        return { pvpMode: pvpMode.text, channelId: body.readUInt32BE(pvpMode.end + 4) };
    }

    /** the arena of an ArenaDialog queue request @param {Buffer} body @returns {number} */
    static gameIndex2(body) {
        PvpRequests._checkPresent2(body);
        if (body.length !== 21) throw new Error(`waiting queue: ${body.length} bytes`);
        return body.readUInt32BE(17);
    }
}
