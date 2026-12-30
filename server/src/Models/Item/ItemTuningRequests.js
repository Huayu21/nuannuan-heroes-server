import { ItemTuningOpenRequest } from "../Tags/Requests/ItemTuningOpenRequest.js";
import { ItemTuningRequest } from "../Tags/Requests/ItemTuningRequest.js";
import { ItemTuningCloseRequest } from "../Tags/Requests/ItemTuningCloseRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

/*
 * The item tuning (refine) dialog's asks: the open names the target, the lines asked (tuning id, count), a ticket (-1 none) and the
 * placed stacks; the process adds the session it opened; the close names the session.
 */
export class ItemTuningRequests {
    static TOKEN = Object.freeze({ OPEN: ItemTuningOpenRequest.GUID, PROCESS: ItemTuningRequest.GUID, CLOSE: ItemTuningCloseRequest.GUID });
    static CLOSE_BYTES = 25;
    static NO_ABILITY_CHANGE = -1;

    /**
     * [token][01][u64 target][lst(u32 tuning id, u32 count)][i32 ability id, -1 none][lst(u64 uid, u32 count)] @param {Buffer} body
     * @returns {{ targetUid: bigint, lines: { tuningId: number, count: number }[], abilityChoice: number, materials: { uid: bigint, count: number }[] }}
     */
    static readOpen(body) {
        ItemTuningRequests._present(body, "item tuning open");
        return { targetUid: body.readBigUInt64BE(17), ...ItemTuningRequests._linesAndMaterials(body, 25) };
    }

    /**
     * [token][01][u64 session][u64 target][lst(u32 tuning id, u32 count)][i32 ability id, -1 none][lst(u64 uid, u32 count)] @param {Buffer} body
     * @returns {{ sessionUid: bigint, targetUid: bigint, lines: { tuningId: number, count: number }[], abilityChoice: number, materials: { uid: bigint, count: number }[] }}
     */
    static readProcess(body) {
        ItemTuningRequests._present(body, "item tuning");
        return { sessionUid: body.readBigUInt64BE(17), targetUid: body.readBigUInt64BE(25), ...ItemTuningRequests._linesAndMaterials(body, 33) };
    }

    /** [token][01][u64 session] @param {Buffer} body @returns {{ sessionUid: bigint }} */
    static readClose(body) {
        ItemTuningRequests._present(body, "item tuning close");
        if (body.length !== ItemTuningRequests.CLOSE_BYTES) throw new Error(`item tuning close: ${body.length} bytes`);
        return { sessionUid: body.readBigUInt64BE(17) };
    }

    static _linesAndMaterials(body, at) {
        const lineCount = WorldWire.readCp(body, at);
        let cursor = lineCount.end;
        const lines = [];
        for (let n = 0; n < lineCount.value - 1; n += 1) {
            lines.push({ tuningId: body.readUInt32BE(cursor), count: body.readUInt32BE(cursor + 4) });
            cursor += 8;
        }
        const abilityChoice = body.readInt32BE(cursor);
        cursor += 4;
        const materialCount = WorldWire.readCp(body, cursor);
        cursor = materialCount.end;
        const materials = [];
        for (let n = 0; n < materialCount.value - 1; n += 1) {
            materials.push({ uid: body.readBigUInt64BE(cursor), count: body.readUInt32BE(cursor + 8) });
            cursor += 12;
        }
        if (cursor !== body.length) throw new Error(`item tuning: ${body.length} bytes, read ${cursor}`);
        return { lines, abilityChoice, materials };
    }

    static _present(body, what) {
        if (!WorldWire.readPresence(body, 16)) throw new Error(`${what}: no request`);
    }
}
