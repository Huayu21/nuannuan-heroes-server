import { Tag } from "./Tag.js";
/** @import { SetItemTable } from "../../Repos/Item/Tables/SetItemTable.js" */
/** @import { WornPartTable } from "../../Repos/Item/Tables/WornPartTable.js" */

// (the item on each equip part, then the worn items of the equipment sets with their set masks)
export class WornItems extends Tag {
    static GUID = "F3740734A51F3300B5F9093E24788BB1";
    static PRESENT = 1;

    /**
     * @param {number} tag the packet's wire code
     * @param {WornPartTable[]} worn by part
     * @param {SetItemTable[]} setItems the listed items
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, worn, setItems) {
        const tabs = new Map(setItems.map(row => [row.item_id, row.equipped_tab]));
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(worn.length + 1),
            ...worn.flatMap(row => [this._u32(row.part), this._u64(row.item_id)]),
            this._cp(tabs.size + 1),
            ...[...tabs].flatMap(([itemId, tab]) => [this._u64(itemId), this._u32(tab)]),
        ]));
    }
}
