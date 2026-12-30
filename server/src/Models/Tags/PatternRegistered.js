import { Tag } from "./Tag.js";

export class PatternRegistered extends Tag {
    static GUID = "F22BE70A880F3F8B9D13F82F0F0AB666";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {number} patternId @returns {Buffer} the frame bytes */
    static serial(tag, patternId) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(patternId)]));
    }
}
