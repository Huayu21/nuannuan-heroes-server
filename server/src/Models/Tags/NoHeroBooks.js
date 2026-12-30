import { Tag } from "./Tag.js";

// (no hero books)
export class NoHeroBooks extends Tag {
    static GUID = "7D90E3C252EE312BAEC3C9588957DC0F";
    static PRESENT = 1;
    static EMPTY_LIST = 1;
    static OPERATION = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(this.OPERATION), this._cp(this.EMPTY_LIST)]));
    }
}
