import { Tag } from "./Tag.js";

// (a dress cart row removed: its cart index echoed)
export class DressCartRowRemoved extends Tag {
    static GUID = "2CA30755F54138BD8713C2C903800461";
    static PRESENT = 1;

    /** [01][u32 cartIndex] @param {number} tag the packet's wire code @param {number} cartIndex @returns {Buffer} the frame bytes */
    static serial(tag, cartIndex) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(cartIndex)]));
    }
}
