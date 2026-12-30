import { Tag } from "./Tag.js";

// (the item-bound quick-slot entries: the answer of the quick-slot bind ask, one row per bound item uid)
export class QuickSlotEntries extends Tag {
    static GUID = "DA399893AD213DEE8D4E426DDC446034";
    static PRESENT = 1;

    /**
     * @param {number} tag the packet's wire code
     * @param {{ slot: number, uid: bigint, key: string }[]} rows the bound entries
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, rows) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(rows.length + 1),
            ...rows.flatMap(row => [this._u8(this.PRESENT), this._i32(row.slot), this._u64(row.uid), this._str(row.key)]),
        ]));
    }
}
