import { Tag } from "./Tag.js";

// (the empty notice before a quest result)
export class ResultNotice extends Tag {
    static GUID = "B60730918DAF3A7B9A9122220743EC2F";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, this._u8(this.PRESENT));
    }
}
