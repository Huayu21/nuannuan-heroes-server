import { Tag } from "./Tag.js";

// (the boss kill time of a settlement: none kept)
export class BossKillTime extends Tag {
    static GUID = "BA6B10263EE53AB58DC1C75D8DFF26E4";
    static PRESENT = 1;
    static CENTISECONDS = 0;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(this.CENTISECONDS)]));
    }
}
