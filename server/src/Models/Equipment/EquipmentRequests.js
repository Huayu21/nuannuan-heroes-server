import { EquipmentEquipItemRequest } from "../Tags/Requests/EquipmentEquipItemRequest.js";
import { EquipmentMoveItemRequest } from "../Tags/Requests/EquipmentMoveItemRequest.js";
import { EquipmentRenameEquipmentSetRequest } from "../Tags/Requests/EquipmentRenameEquipmentSetRequest.js";
import { EquipmentSetQuickSlotRequest } from "../Tags/Requests/EquipmentSetQuickSlotRequest.js";
import { EquipmentSortItemsRequest } from "../Tags/Requests/EquipmentSortItemsRequest.js";
import { SelectedEquipSet } from "../Tags/SelectedEquipSet.js";
import { WorldWire } from "../Wires/WorldWire.js";

// c2s equipment requests (payload after the 16-byte token, starting with [01]); tokens = register-banner row GUIDs.
export class EquipmentRequests {
    static TOKEN = Object.freeze({
        EQUIP_ITEM: EquipmentEquipItemRequest.GUID, // put on (itemId) / take off (itemId all ones) on one equip part
        MOVE_ITEM: EquipmentMoveItemRequest.GUID, // move an inventory item to (tab, slot), the shop/fashion pages included (slots 0..479)
        SORT_ITEMS: EquipmentSortItemsRequest.GUID, // sort a tab's items (-1 = every grid tab); flag always -1 on the wire
        SELECT_EQUIPMENT_SET: SelectedEquipSet.GUID, // select the equipment set tab (0-based)
        SET_QUICK_SLOT: EquipmentSetQuickSlotRequest.GUID, // set one quick slot ("" clears it)
        RENAME_EQUIPMENT_SET: EquipmentRenameEquipmentSetRequest.GUID, // rename an equipment set tab
    });

    static TAKE_OFF_ITEM_ID = "18446744073709551615";

    /** [token][01][u64 itemId, all ones = take off][u32 equipPart] @param {Buffer} body @returns {{ itemId: bigint | null, equipPart: number }} */
    static equipItem2(body) {
        if (body.length !== 29) throw new Error(`equip item: ${body.length - 29} trailing bytes`);
        const itemId = body.readBigUInt64BE(17);
        return { itemId: String(itemId) === EquipmentRequests.TAKE_OFF_ITEM_ID ? null : itemId, equipPart: body.readUInt32BE(25) };
    }

    /** [token][01][u32 setTab][u8]; the trailing byte is 1 (meaning unknown) @param {Buffer} body @returns {number} the set tab */
    static selectEquipSet2(body) {
        if (body.length !== 22) throw new Error(`select equipment set: ${body.length - 22} trailing bytes`);
        return body.readUInt32BE(17);
    }

    /** [token][01][u64 itemId][u8 tabNo][u32 slotIdx] @param {Buffer} body @returns {{ itemId: bigint, tabNo: number, slotIdx: number }} */
    static moveItem2(body) {
        if (body.length !== 30) throw new Error(`move item: ${body.length - 30} trailing bytes`);
        return { itemId: body.readBigUInt64BE(17), tabNo: body.readUInt8(25), slotIdx: body.readUInt32BE(26) };
    }

    /** [token][01][u32 tabNo, -1 = every grid tab][u32 flag, -1] @param {Buffer} body @returns {{ tabNo: number | null, flag: number }} */
    static sortItems2(body) {
        if (body.length !== 25) throw new Error(`sort items: ${body.length - 25} trailing bytes`);
        const tabNo = body.readInt32BE(17);
        return { tabNo: tabNo === -1 ? null : tabNo, flag: body.readInt32BE(21) };
    }

    /** [token][01][str shortcut][u32 slotIndex]; a null shortcut clears the slot as "" does @param {Buffer} body @returns {{ shortcut: string, slotIndex: number }} */
    static setQuickSlot2(body) {
        const { text, end } = WorldWire.readStr(body, 17);
        if (end + 4 !== body.length) throw new Error(`quick slot: ${body.length - end - 4} trailing bytes`);
        return { shortcut: text ?? "", slotIndex: body.readUInt32BE(end) };
    }

    /** [token][01][u32 setTab][str name] @param {Buffer} body @returns {{ setTab: number, name: string }} */
    static renameEquipSet2(body) {
        const { text, end } = WorldWire.readStr(body, 21);
        if (end !== body.length) throw new Error(`equipment set rename: ${body.length - end} trailing bytes`);
        return { setTab: body.readUInt32BE(17), name: text };
    }
}
