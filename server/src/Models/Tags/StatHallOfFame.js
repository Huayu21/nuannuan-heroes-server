import { Tag } from "./Tag.js";
/** @import { RankedCharTable } from "../../Repos/Char/Tables/RankedCharTable.js" */

// (the top of each stat ranking; an entry whose char is gone stays out)
export class StatHallOfFame extends Tag {
    static GUID = "A3F7143FA8DE3A999DA1D195B0D81715";
    static PRESENT = 1;
    // counts per stat type
    static TOP_COUNTS = Object.freeze([200, 100]);

    /**
     * @param {number} tag the packet's wire code
     * @param {{ rank: number, score: number, charId: bigint }[][]} rankings the top entries per stat type
     * @param {RankedCharTable[]} chars
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, rankings, chars) {
        const charById = new Map(chars.map(char => [char.id, char]));
        const rows = rankings.flatMap((entries, statType) => entries.filter(entry => charById.has(entry.charId)).map(entry => {
            const char = charById.get(entry.charId);
            return Buffer.concat([
                this._u8(this.PRESENT),
                this._u8(statType),
                this._u32(entry.rank),
                this._u32(entry.score),
                this._str(char.char_name),
                this._u8(char.class_id),
            ]);
        }));
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._cp(rows.length + 1), ...rows]));
    }
}
