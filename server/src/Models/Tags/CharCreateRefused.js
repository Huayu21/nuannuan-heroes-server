import { Tag } from "./Tag.js";

// (refused: no char is made, the client stays on the edit screen; the wallet follows, no roster)
export class CharCreateRefused extends Tag {
    static GUID = "EC64AFC0C4DB3682A2683FBF49CDBCF7";
    static PRESENT = 1;
    static NAME_TAKEN = 3;

    /** @param {number} tag the packet's wire code @param {number} code @returns {Buffer} the frame bytes */
    static serial(tag, code) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(code)]));
    }
}
