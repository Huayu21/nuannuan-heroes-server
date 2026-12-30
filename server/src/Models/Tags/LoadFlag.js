import { Tag } from "./Tag.js";

export class LoadFlag extends Tag {
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u8(this.PRESENT)]));
    }
}
