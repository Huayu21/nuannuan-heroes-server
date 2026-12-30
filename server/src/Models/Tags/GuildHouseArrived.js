import { Tag } from "./Tag.js";

// (the first answer of the guild house arrival)
export class GuildHouseArrived extends Tag {
    static GUID = "A5E971A70D893C6FA538F2614388211B";
    static PRESENT = 1;
    static UNKNOWN1 = 0;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u8(this.UNKNOWN1)]));
    }
}
