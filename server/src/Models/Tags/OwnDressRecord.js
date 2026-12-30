import { Tag } from "./Tag.js";
/** @import { DressPointTable } from "../../Repos/Db3/Tables/DressPointTable.js" */
/** @import { RankedCharTable } from "../../Repos/Char/Tables/RankedCharTable.js" */

// (the char's own dress record; no points = no name, no class)
export class OwnDressRecord extends Tag {
    static GUID = "5E9D8EBC35413D22BF0CD63E786142A7";
    static PRESENT = 1;
    static NO_VALUE = 0xFFFFFFFF;

    /**
     * @param {number} tag the packet's wire code
     * @param {RankedCharTable} char
     * @param {string[]} itemClasses the classes of the char's items without expiry
     * @param {DressPointTable[]} dressPoints
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, char, itemClasses, dressPoints) {
        const pointsOf = new Map(dressPoints.map(row => [row.item_class_key, row.dress_point]));
        const total = itemClasses.reduce((sum, itemClass) => sum + (pointsOf.get(itemClass) ?? 0), 0);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(this.PRESENT),
            this._u64(char.id),
            this._str(total === 0 ? "" : char.char_name),
            this._u8(total === 0 ? 0 : char.class_id),
            this._u32(this.NO_VALUE),
            this._u32(this.NO_VALUE),
            this._u32(total === 0 ? this.NO_VALUE : total),
            this._u32(this.NO_VALUE),
        ]));
    }
}
