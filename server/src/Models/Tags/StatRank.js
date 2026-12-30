import { Tag } from "./Tag.js";

// (the char's stat rank and score)
export class StatRank extends Tag {
    static GUID = "373807B77C8F3A48A6000679731C8A5A";
    static PRESENT = 1;
    static NOT_FAKE = 0;

    /** @param {number} tag the packet's wire code @param {number} rank -1 = not ranked @param {number} score @returns {Buffer} the frame bytes */
    static serial(tag, rank, score) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u8(this.PRESENT), this._i32(rank), this._u32(score), this._u8(this.NOT_FAKE)]));
    }
}
