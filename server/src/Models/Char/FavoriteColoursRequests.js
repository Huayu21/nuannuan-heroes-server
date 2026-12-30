import { FavoriteColoursRequest } from "../Tags/Requests/FavoriteColoursRequest.js";
import { FavoriteColoursSaveRequest } from "../Tags/Requests/FavoriteColoursSaveRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

export class FavoriteColoursRequests {
    static TOKEN = Object.freeze({
        QUERY: FavoriteColoursRequest.GUID,
        SAVE: FavoriteColoursSaveRequest.GUID,
    });
    static BARE_ASK_BYTES = 17;

    /** [token][01] — the dress room's favourite colours asked @param {Buffer} body */
    static query2(body) {
        if (!WorldWire.readPresence(body, 16) || body.length !== FavoriteColoursRequests.BARE_ASK_BYTES) throw new Error(`favourite colours: ${body.length} bytes`);
    }

    /** [token][01][cp n+1] n x [u32 0x00RRGGBB] — the favourite colours saved @param {Buffer} body @returns {{ colours: number[] }} */
    static save2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("favourite colours save: no request");
        const count = WorldWire.readCp(body, 17);
        const colours = [];
        let at = count.end;
        for (let n = 0; n < count.value - 1; n += 1, at += 4) colours.push(body.readUInt32BE(at));
        if (at !== body.length) throw new Error(`favourite colours save: ${body.length - at} trailing bytes`);
        return { colours };
    }
}
