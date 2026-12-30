import { RankingListRequest } from "../Tags/Requests/RankingListRequest.js";
import { RankingSubscribeRequest } from "../Tags/Requests/RankingSubscribeRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

// World c2s requests of the quest ranking (payload after the 16-byte token, starting with [01])
export class RankingRequests {
    static TOKEN = Object.freeze({
        SUBSCRIBE: RankingSubscribeRequest.GUID,
        LIST: RankingListRequest.GUID,
    });

    /** [token][01][u32 category][str server] @param {Buffer} body @returns {{ category: number, serverName: string | null }} */
    static subscribe2(body) {
        const { text: serverName, end } = WorldWire.readStr(body, 21);
        if (end !== body.length) throw new Error(`ranking subscribe: ${body.length - end} trailing bytes`);
        return { category: body.readUInt32BE(17), serverName };
    }

    /**
     * [token][01][u32 unknownA][u32 category][str server][u32 rowCount]
     * @param {Buffer} body @returns {{ unknownA: number, category: number, serverName: string | null, rowCount: number }}
     */
    static list2(body) {
        const { text: serverName, end } = WorldWire.readStr(body, 25);
        if (end + 4 !== body.length) throw new Error(`ranking list: ${body.length - end - 4} trailing bytes`);
        return { unknownA: body.readUInt32BE(17), category: body.readUInt32BE(21), serverName, rowCount: body.readUInt32BE(end) };
    }
}
