import { ItemTag } from "./ItemTag.js";
/** @import { InventoryRowTable } from "../../Repos/Item/Tables/InventoryRowTable.js" */

// (the guild box storage: its header, then the guild's box items)
export class GuildBoxStorage extends ItemTag {
    static GUID = "3279C0699B15326DB06BA9533CCEF4E4";
    static PRESENT = 1;
    static UNKNOWN_1 = 1;
    static UNKNOWN_2 = 144;
    static UNKNOWN_3 = 999999999;
    static UNKNOWN_4_LIST = Object.freeze([3, 2, 1, 1, 1, 1, 1, 1]);
    static BOX_TAB = 0;
    static NO_ITEMS = Object.freeze([]);

    /**
     * @param {number} tag the packet's wire code
     * @param {InventoryRowTable[]} items the guild's box items, each in BOX_TAB at its slot
     * @param {string} nowTicks the server clock in .NET ticks
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, items, nowTicks) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(this.UNKNOWN_1),
            this._u32(this.UNKNOWN_2),
            this._u32(this.UNKNOWN_3),
            this._cp(this.UNKNOWN_4_LIST.length + 1),
            ...this.UNKNOWN_4_LIST.map(value => this._u32(value)),
            this._cp(items.length + 1),
            ...items.flatMap(row => [this._u8(this.PRESENT), this._item(row, nowTicks)]),
        ]));
    }
}
