import { Tag } from "./Tag.js";

// (a character leaves the view)
export class CharLeave extends Tag {
    static GUID = "B40190A9004932F6A532509EF3534E58";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {string} charId the 14 hex digits after the leading 08 byte @returns {Buffer} the frame bytes */
    static serial(tag, charId) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._idHex(charId)]));
    }
}
