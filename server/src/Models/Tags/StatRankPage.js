import { Tag } from "./Tag.js";
/** @import { RankedCharTable } from "../../Repos/Char/Tables/RankedCharTable.js" */

// (a page of a stat ranking; no previous rank is kept, so it repeats the rank; an entry whose char is gone stays out)
export class StatRankPage extends Tag {
    static GUID = "0264BE8D223531AA9CE2FB44D6FE9FAD";
    static PRESENT = 1;

    /**
     * @param {number} tag the packet's wire code
     * @param {number} category the stat type
     * @param {number} page
     * @param {number} total the ranking's size
     * @param {{ rank: number, score: number, charId: bigint }[]} entries
     * @param {RankedCharTable[]} chars
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, category, page, total, entries, chars) {
        const charById = new Map(chars.map(char => [char.id, char]));
        const rows = entries.filter(entry => charById.has(entry.charId));
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(category),
            this._u32(page),
            this._u32(total),
            this._cp(rows.length + 1),
            ...rows.flatMap(entry => [
                this._u8(this.PRESENT),
                this._u32(entry.rank),
                this._u32(entry.rank),
                this._u32(entry.score),
                this._str(charById.get(entry.charId).char_name),
                this._u32(charById.get(entry.charId).class_id),
            ]),
        ]));
    }
}
