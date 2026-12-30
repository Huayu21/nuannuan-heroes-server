import { GachaRollPoolRequest } from "../Tags/Requests/GachaRollPoolRequest.js";
import { SelectGachaDrawRequest } from "../Tags/Requests/SelectGachaDrawRequest.js";
import { SelectGachaListRequest } from "../Tags/Requests/SelectGachaListRequest.js";
import { SelectGachaOpenRequest } from "../Tags/Requests/SelectGachaOpenRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

export class GachaRequests {
    static TOKEN = Object.freeze({
        ROLL_POOL: GachaRollPoolRequest.GUID,
        SELECT_GACHA_OPEN: SelectGachaOpenRequest.GUID,
        SELECT_GACHA_LIST: SelectGachaListRequest.GUID,
        SELECT_GACHA_DRAW: SelectGachaDrawRequest.GUID,
    });
    static BARE_ASK_BYTES = 17;
    // the draw ask after the voucher: u32 count, a flag (01) and u32 0, the last two not read
    static DRAW_TAIL_BYTES = 9;

    /** [token][01] — the select gacha window opened, or its voucher list asked @param {Buffer} body @param {string} what */
    static bare2(body, what) {
        if (!WorldWire.readPresence(body, 16) || body.length !== GachaRequests.BARE_ASK_BYTES) throw new Error(`${what}: ${body.length} bytes`);
    }

    /**
     * [token][01][str voucher][u32 count][01][u32 0] — count draws of a select gacha voucher (one voucher each)
     * @param {Buffer} body
     * @returns {{ voucherKey: string, count: number }}
     */
    static selectGachaDraw2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("select gacha draw: no request");
        const voucher = WorldWire.readStr(body, 17);
        if (body.length !== voucher.end + GachaRequests.DRAW_TAIL_BYTES) throw new Error(`select gacha draw: ${body.length} bytes`);
        const count = body.readUInt32BE(voucher.end);
        if (count < 1) throw new Error("select gacha draw: count 0");
        return { voucherKey: voucher.text ?? "", count };
    }

    /**
     * [token][01][cp n+1] n x [01][u32 drawNo][u32 slotNo][str itemKey] [bool tail] — the take of drawn select gacha rows, each named
     * as the draw list numbered them (draw 1.., slot 1 main / 2 sub); the tail (0 or 1) not read
     * @param {Buffer} body
     * @returns {{ picks: { drawNo: number, slotNo: number, itemKey: string }[] }}
     */
    static rollPool2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("gacha roll: no request");
        const count = WorldWire.readCp(body, 17);
        let at = count.end;
        const picks = [];
        for (let n = 0; n < count.value - 1; n += 1) {
            if (!WorldWire.readPresence(body, at)) throw new Error(`gacha roll: row ${n} absent`);
            const item = WorldWire.readStr(body, at + 9);
            picks.push({ drawNo: body.readUInt32BE(at + 1), slotNo: body.readUInt32BE(at + 5), itemKey: item.text ?? "" });
            at = item.end;
        }
        if (picks.length === 0 || body.length !== at + 1 || body[at] > 0x01) throw new Error(`gacha roll: ${body.length} bytes`);
        return { picks };
    }
}
