import { Tag } from "./Tag.js";

// (a character's pose: the 48 bytes of its motion upload, verbatim)
export class Pose extends Tag {
    static GUID = "9F37F1E30DEC333A8DF2F9F16672E92B";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {string} charId the 14 hex digits after the leading 08 byte @param {Buffer} pose @returns {Buffer} the frame bytes */
    static serial(tag, charId, pose) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._idHex(charId), pose]));
    }
}
