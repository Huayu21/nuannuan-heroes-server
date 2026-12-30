import { Tag } from "./Tag.js";
/** @import { CharsHasPatternsTable } from "../../Repos/Char/Tables/CharsHasPatternsTable.js" */

// (the char's favourite patterns by slot)
export class FavoritePatternSlots extends Tag {
    static GUID = "7AAAFDEF83F23B9BB2ABAF45239581BB";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {CharsHasPatternsTable[]} patterns @returns {Buffer} the frame bytes */
    static serial(tag, patterns) {
        const favorites = patterns.filter(pattern => pattern.favorite_slot_idx !== null).toSorted((a, b) => a.favorite_slot_idx - b.favorite_slot_idx);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(favorites.length + 1),
            ...favorites.flatMap(pattern => [this._u8(this.PRESENT), this._u32(pattern.pattern_id), this._u32(pattern.favorite_slot_idx)]),
        ]));
    }
}
