import { DyeColorSlotSelectRequest } from "../Tags/Requests/DyeColorSlotSelectRequest.js";
import { DyeItemCashRequest } from "../Tags/Requests/DyeItemCashRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

// the colour slot asks of the dress room's dye: the slot an item uses, a part of a slot dyed with an ampoule
export class DyeSlotRequests {
    static TOKEN = Object.freeze({
        COLOR_SLOT_SELECT: DyeColorSlotSelectRequest.GUID, // sent on "OnSave" and on restore
        DYE_CASH: DyeItemCashRequest.GUID, // ("DyeCash", "dye_item_cash")
    });
    static COLOR_SLOT_SELECT_ASK_BYTES = 29;
    static DYE_CASH_ASK_BYTES = 41;

    /** [token][01][u64 itemId][u32 colorSlotIndex] @param {Buffer} body @returns {{ itemId: bigint, colorSlotIndex: number }} */
    static colorSlotSelect2(body) {
        if (!WorldWire.readPresence(body, 16) || body.length !== DyeSlotRequests.COLOR_SLOT_SELECT_ASK_BYTES) throw new Error(`dye colour slot select: ${body.length} bytes`);
        return { itemId: body.readBigUInt64BE(17), colorSlotIndex: body.readUInt32BE(25) };
    }

    /**
     * [token][01][u64 targetItemId][u64 dyeItemId][u32 partIndex][u32 colorSlotIndex]
     * @param {Buffer} body
     * @returns {{ targetItemId: bigint, dyeItemId: bigint, partIndex: number, colorSlotIndex: number }}
     */
    static dyeCash2(body) {
        if (!WorldWire.readPresence(body, 16) || body.length !== DyeSlotRequests.DYE_CASH_ASK_BYTES) throw new Error(`dye cash: ${body.length} bytes`);
        return { targetItemId: body.readBigUInt64BE(17), dyeItemId: body.readBigUInt64BE(25), partIndex: body.readUInt32BE(33), colorSlotIndex: body.readUInt32BE(37) };
    }
}
