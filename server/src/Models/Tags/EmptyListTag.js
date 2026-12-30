import { Tag } from "./Tag.js";

// what the packets with nothing to list write alike: [01][cp 1]
export class EmptyListTag extends Tag {
    static PRESENT = 1;
    static EMPTY_LIST = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._cp(this.EMPTY_LIST)]));
    }
}
