import { Tag } from "./Tag.js";

// (the char's new stat rank score)
export class StatRankScore extends Tag {
    static GUID = "72B96E0AC56C320CA913417856C988B9";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {number} score @returns {Buffer} the frame bytes */
    static serial(tag, score) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(score)]));
    }
}
