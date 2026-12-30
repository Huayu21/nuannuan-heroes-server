import { Tag } from "./Tag.js";

// the voice plays on the char of that id, not on the local char
export class Voice extends Tag {
    static GUID = "0D60FBCE58933E02805904C3AC7932DD";
    static PRESENT = 1;

    /** [01][u64 charId][str voice] @param {number} tag the packet's wire code @param {string} charId the 14 hex digits after the leading 08 byte @param {string} voice @returns {Buffer} the frame bytes */
    static serial(tag, charId, voice) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._idHex(charId), this._str(voice)]));
    }
}
