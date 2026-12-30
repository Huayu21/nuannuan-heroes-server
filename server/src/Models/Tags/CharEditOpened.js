import { Tag } from "./Tag.js";

// (the answer: the edit screen of a picked class opened)
export class CharEditOpened extends Tag {
    static GUID = "E64F746C2F9A3F8F95768C0C371EA03E";
    static PRESENT = 1;
    static UNKNOWN_FLAG_1 = 1;
    static UNKNOWN_FLAG_2 = 0;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.from([this.PRESENT, this.UNKNOWN_FLAG_1, this.UNKNOWN_FLAG_2]));
    }
}
