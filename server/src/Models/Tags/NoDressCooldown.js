import { Tag } from "./Tag.js";

// (the high class dress craft cooldown: ready)
export class NoDressCooldown extends Tag {
    static GUID = "9526CE7157163E08A68A8AE37789AFAF";
    static PRESENT = 1;
    static SECONDS_LEFT = 0;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(this.SECONDS_LEFT)]));
    }
}
