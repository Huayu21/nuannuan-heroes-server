import { Tag } from "./Tag.js";

// (the char's stored skill enhance points)
export class EnhancePoints extends Tag {
    static GUID = "047B396133513B5585131E00232A9299";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {number} points @returns {Buffer} the frame bytes */
    static serial(tag, points) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(points)]));
    }
}
