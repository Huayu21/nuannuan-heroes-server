import { Tag } from "./Tag.js";

// the in-game cash shop's wish list: [01][u32 result][u64 the ask's word][list entries]; result 1 = load the entries, 2 = clear the list
export class WishList extends Tag {
    static GUID = "B8CCF2F3EF1E30E48EF896885181E30C";
    static PRESENT = 1;
    static RESULT = Object.freeze({ LOAD: 1, CLEAR: 2 });
    static NO_ENTRIES = 0;

    /** the list without entries @param {number} tag the packet's wire code @param {number} result WishList.RESULT @param {bigint} word the ask's word, echoed @returns {Buffer} the frame bytes */
    static serial(tag, result, word) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(result), this._u64(word), this._cp(this.NO_ENTRIES + 1)]));
    }
}
