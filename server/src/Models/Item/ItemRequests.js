import { ItemDiscardRequest } from "../Tags/Requests/ItemDiscardRequest.js";
import { ItemGlossApplyRequest } from "../Tags/Requests/ItemGlossApplyRequest.js";
import { ItemQuickBulkUseRequest } from "../Tags/Requests/ItemQuickBulkUseRequest.js";
import { ItemStorageExpansionUseRequest } from "../Tags/Requests/ItemStorageExpansionUseRequest.js";
import { ItemUseItemRequest } from "../Tags/Requests/ItemUseItemRequest.js";
import { OrnamentWearRequest } from "../Tags/Requests/OrnamentWearRequest.js";
import { PatternItemUseRequest } from "../Tags/Requests/PatternItemUseRequest.js";
import { SelectPackageChoiceRequest } from "../Tags/Requests/SelectPackageChoiceRequest.js";
import { SelectPackagePickRequest } from "../Tags/Requests/SelectPackagePickRequest.js";
import { ExpiredItemsRemoveRequest } from "../Tags/Requests/ExpiredItemsRemoveRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

export class ItemRequests {
    static TOKEN = Object.freeze({
        USE_ITEM: ItemUseItemRequest.GUID,
        QUICK_BULK_USE: ItemQuickBulkUseRequest.GUID,
        DISCARD: ItemDiscardRequest.GUID,
        SELECT_PACKAGE_CHOICE: SelectPackageChoiceRequest.GUID,
        SELECT_PACKAGE_PICK: SelectPackagePickRequest.GUID,
        REMOVE_EXPIRED: ExpiredItemsRemoveRequest.GUID,
        STORAGE_EXPANSION_USE: ItemStorageExpansionUseRequest.GUID,
        GLOSS_APPLY: ItemGlossApplyRequest.GUID,
        PATTERN_ITEM_USE: PatternItemUseRequest.GUID,
        ORNAMENT_WEAR: OrnamentWearRequest.GUID,
    });
    static NO_TARGET = 0xFFFFFFFFFFFFFFFFn;
    static QUICK_SLOT_USE_BYTES = 33;
    static QUICK_BULK_USE_BYTES = 29;
    static SELECT_PACKAGE_CHOICE_BYTES = 33;
    static SELECT_PACKAGE_PICK_BYTES = 37;
    static ONE_BOX = 1;
    static REMOVE_EXPIRED_BYTES = 17;
    static STORAGE_EXPANSION_USE_BYTES = 26;
    static GLOSS_APPLY_BYTES = 41;
    static PATTERN_ITEM_USE_BYTES = 25;
    static ORNAMENT_WEAR_BYTES = 21;

    /**
     * [token][01][u64 itemId][u32 shininessSliderDef][u32 shininessSliderValue][i64 tail]
     * @param {Buffer} body
     * @returns {{ itemId: bigint, shininessSliderDef: number, shininessSliderValue: number, tail: bigint }}
     */
    static glossApply2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("gloss apply: no request");
        if (body.length !== ItemRequests.GLOSS_APPLY_BYTES) throw new Error(`gloss apply: ${body.length} bytes`);
        return { itemId: body.readBigUInt64BE(17), shininessSliderDef: body.readUInt32BE(25), shininessSliderValue: body.readInt32BE(29), tail: body.readBigInt64BE(33) };
    }

    /**
     * [token][01][u64 itemId]
     * @param {Buffer} body
     * @returns {{ itemId: bigint }}
     */
    static patternItemUse2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("pattern item use: no request");
        if (body.length !== ItemRequests.PATTERN_ITEM_USE_BYTES) throw new Error(`pattern item use: ${body.length} bytes`);
        return { itemId: body.readBigUInt64BE(17) };
    }

    /**
     * [token][01][u32 ornamentIndex]
     * @param {Buffer} body
     * @returns {{ ornamentIndex: number }}
     */
    static ornamentWear2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("ornament wear: no request");
        if (body.length !== ItemRequests.ORNAMENT_WEAR_BYTES) throw new Error(`ornament wear: ${body.length} bytes`);
        return { ornamentIndex: body.readUInt32BE(17) };
    }

    /**
     * [token][01][u64 itemId][u64 targetItemId][u32 count][str text]
     * @param {Buffer} body
     * @returns {{ itemId: bigint, targetItemId: bigint, count: number, text: string | null }}
     */
    static useItem2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("use item: no request");
        if (body.length < 38) throw new Error(`use item: ${body.length} bytes`);
        const { text, end } = WorldWire.readStr(body, 37);
        if (end !== body.length) throw new Error(`use item: ${body.length - end} trailing bytes`);
        return { itemId: body.readBigUInt64BE(17), targetItemId: body.readBigUInt64BE(25), count: body.readUInt32BE(33), text };
    }

    /**
     * [token][01][u64 itemId][u8 tabNo]
     * @param {Buffer} body
     * @returns {{ itemId: bigint, tabNo: number }}
     */
    static storageExpansionUse2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("storage expansion use: no request");
        if (body.length !== ItemRequests.STORAGE_EXPANSION_USE_BYTES) throw new Error(`storage expansion use: ${body.length} bytes`);
        return { itemId: body.readBigUInt64BE(17), tabNo: body[25] };
    }

    /**
     * [token][01][u64 itemId][u32 count]
     * @param {Buffer} body
     * @returns {{ itemId: bigint, count: number }}
     */
    static quickBulkUse2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("quick bulk use: no request");
        if (body.length !== ItemRequests.QUICK_BULK_USE_BYTES) throw new Error(`quick bulk use: ${body.length} bytes`);
        return { itemId: body.readBigUInt64BE(17), count: body.readUInt32BE(25) };
    }

    /**
     * [token][01][u64 box itemId][u64 ItemNo] — the choice of a select package (SelectPackageRecipe.ItemNo), one box
     * @param {Buffer} body
     * @returns {{ itemId: bigint, itemNo: number, count: number }}
     */
    static selectPackageChoice2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("select package choice: no request");
        if (body.length !== ItemRequests.SELECT_PACKAGE_CHOICE_BYTES) throw new Error(`select package choice: ${body.length} bytes`);
        return { itemId: body.readBigUInt64BE(17), itemNo: Number(body.readBigUInt64BE(25)), count: ItemRequests.ONE_BOX };
    }

    /**
     * [token][01][u64 box itemId][u64 ItemNo][u32 boxes] — several boxes of a select package opened with one choice
     * @param {Buffer} body
     * @returns {{ itemId: bigint, itemNo: number, count: number }}
     */
    static selectPackagePick2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("select package pick: no request");
        if (body.length !== ItemRequests.SELECT_PACKAGE_PICK_BYTES) throw new Error(`select package pick: ${body.length} bytes`);
        return { itemId: body.readBigUInt64BE(17), itemNo: Number(body.readBigUInt64BE(25)), count: body.readUInt32BE(33) };
    }

    /** [token][01] — remove the expired items @param {Buffer} body */
    static removeExpired2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("remove expired items: no request");
        if (body.length !== ItemRequests.REMOVE_EXPIRED_BYTES) throw new Error(`remove expired items: ${body.length} bytes`);
    }

    /**
     * [token][01][u32 member index][u32 slot][u64 0]
     * @param {Buffer} body
     * @returns {{ memberIndex: number, slotNo: number, tail: bigint } | null}
     */
    static quickSlotUse2(body) {
        if (body.length !== ItemRequests.QUICK_SLOT_USE_BYTES || !WorldWire.readPresence(body, 16)) return null;
        return { memberIndex: body.readUInt32BE(17), slotNo: body.readUInt32BE(21), tail: body.readBigUInt64BE(25) };
    }

    /**
     * [token][01][lst u64 itemId][str text][lst u64 unnamed]
     * @param {Buffer} body
     * @returns {{ itemIds: bigint[], text: string | null, unnamedIds: bigint[] }}
     */
    static discard2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("discard: no request");
        const items = ItemRequests._u64List(body, 17);
        const { text, end: textEnd } = WorldWire.readStr(body, items.end);
        const unnamed = ItemRequests._u64List(body, textEnd);
        if (unnamed.end !== body.length) throw new Error(`discard: ${body.length - unnamed.end} trailing bytes`);
        return { itemIds: items.values, text, unnamedIds: unnamed.values };
    }

    /** [cp count + 1][u64]... @param {Buffer} body @param {number} at @returns {{ values: bigint[], end: number }} */
    static _u64List(body, at) {
        const { value, end: start } = WorldWire.readCp(body, at);
        if (value === 0) throw new RangeError(`u64 list without a count at ${at}`);
        const end = start + (value - 1) * 8;
        if (end > body.length) throw new RangeError(`u64 list past the body at ${at}`);
        return { values: Array.from({ length: value - 1 }, (_, index) => body.readBigUInt64BE(start + index * 8)), end };
    }
}
