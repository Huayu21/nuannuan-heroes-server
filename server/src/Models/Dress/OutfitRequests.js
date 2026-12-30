import { OutfitApplyRequest } from "../Tags/Requests/OutfitApplyRequest.js";
import { OutfitSaveAllRequest } from "../Tags/Requests/OutfitSaveAllRequest.js";
import { OutfitSaveNameRequest } from "../Tags/Requests/OutfitSaveNameRequest.js";
import { LookRules } from "../Tags/LookRules.js";
import { OutfitSlotSelectRequest } from "../Tags/Requests/OutfitSlotSelectRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

export class OutfitRequests {
    static TOKEN = Object.freeze({
        SAVE_NAME: OutfitSaveNameRequest.GUID,
        SAVE_ALL: OutfitSaveAllRequest.GUID,
        APPLY: OutfitApplyRequest.GUID,
        SAVE_RULES: LookRules.GUID,
        SELECT_SLOT: OutfitSlotSelectRequest.GUID,
    });
    static APPLY_SUB = 2;
    static DYE_TAG = 7;
    static DYE_UIDS = 4;
    static ALL_ONES = 0xFFFFFFFFFFFFFFFFn;
    static SELECT_SLOT_LENGTH = 21;

    /** [token][01][slot u32be] — wear a saved outfit slot @param {Buffer} body @returns {{ slot: number }} */
    static selectSlot2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("outfit slot select: no request");
        if (body.length !== this.SELECT_SLOT_LENGTH) throw new Error(`outfit slot select: ${body.length} bytes`);
        return { slot: body.readUInt32BE(17) };
    }

    static saveRules2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("outfit rules: no request");
        if (body.length < 20) throw new Error(`outfit rules: ${body.length} bytes`);
        const apply_order = body[17];
        const triggers = WorldWire.readCp(body, 18);
        if (triggers.value < 1 || triggers.end + triggers.value - 1 > body.length) throw new Error("outfit rules: invalid triggers");
        const endTriggers = triggers.end + triggers.value - 1;
        const change_triggers = Array.from(body.subarray(triggers.end, endTriggers));
        const slots = WorldWire.readCp(body, endTriggers);
        if (slots.value < 1 || slots.end + (slots.value - 1) * 4 !== body.length) throw new Error("outfit rules: invalid slots");
        const look_slot_nos = [];
        for (let at = slots.end; at < body.length; at += 4) look_slot_nos.push(body.readUInt32BE(at));
        return { apply_order, change_triggers, look_slot_nos };
    }

    /**
     * [token][01][slot u32be][str name] — name (or rename) an outfit slot
     * @param {Buffer} body
     * @returns {{ slot: number, name: string }}
     */
    static saveName2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("outfit save name: no request");
        const slot = body.readUInt32BE(17);
        const name = WorldWire.readStr(body, 21);
        if (body.length !== name.end || name.text === null) throw new Error(`outfit save name: ${body.length} bytes`);
        return { slot, name: name.text };
    }

    /**
     * [token][01][01][slot u32be][str name][cp n+1][n x [01][partId u32be][itemUid u64be | -1][01][u32 colorSlotIndex]][07][u64 -1 x4]
     * @param {Buffer} body
     * @returns {{ slot: number, name: string, parts: { partId: number, itemUid: bigint, colorSlotIndex: number }[] }}
     */
    static saveAll2(body) {
        if (!WorldWire.readPresence(body, 16) || !WorldWire.readPresence(body, 17)) throw new Error("outfit save all: no request");
        const slot = body.readUInt32BE(18);
        const name = WorldWire.readStr(body, 22);
        let at = name.end;
        const count = WorldWire.readCp(body, at);
        at = count.end;
        const parts = [];
        for (let n = 0; n < count.value - 1; n += 1) {
            const part = this._part2(body, at);
            parts.push({ partId: part.partId, itemUid: part.itemUid, colorSlotIndex: part.colorSlotIndex });
            at = part.end;
        }
        if (body[at] !== this.DYE_TAG) throw new Error(`outfit save all: dye tag ${body[at]}`);
        at += 1 + this.DYE_UIDS * 8;
        if (body.length !== at) throw new Error(`outfit save all: ${body.length} bytes`);
        return { slot, name: name.text ?? "", parts };
    }

    /**
     * [token][01][02][slot u32be][cp n+1][n x [01][partId u32be][itemUid u64be | -1][01][u32 colorSlotIndex]][u64 -1]
     * @param {Buffer} body
     * @returns {{ slot: number, parts: { partId: number, itemUid: bigint, colorSlotIndex: number }[] }}
     */
    static apply2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("outfit apply: no request");
        if (body[17] !== this.APPLY_SUB) throw new Error(`outfit apply: sub ${body[17]}`);
        const slot = body.readUInt32BE(18);
        const count = WorldWire.readCp(body, 22);
        let at = count.end;
        const parts = [];
        for (let n = 0; n < count.value - 1; n += 1) {
            const part = this._part2(body, at);
            parts.push({ partId: part.partId, itemUid: part.itemUid, colorSlotIndex: part.colorSlotIndex });
            at = part.end;
        }
        at += 8;
        if (body.length !== at) throw new Error(`outfit apply: ${body.length} bytes`);
        return { slot, parts };
    }

    /**
     * [01][partId u32be][itemUid u64be | -1][01][u32 colorSlotIndex] — the colour slot the part's item used when the outfit was taken
     * @param {Buffer} body @param {number} at @returns {{ partId: number, itemUid: bigint, colorSlotIndex: number, end: number }}
     */
    static _part2(body, at) {
        if (body[at] !== 0x01) throw new Error(`outfit part: presence ${body[at]} at ${at}`);
        if (body[at + 13] !== 0x01) throw new Error(`outfit part: flag ${body[at + 13]} at ${at + 13}`);
        return { partId: body.readUInt32BE(at + 1), itemUid: body.readBigUInt64BE(at + 5), colorSlotIndex: body.readUInt32BE(at + 14), end: at + 18 };
    }
}
