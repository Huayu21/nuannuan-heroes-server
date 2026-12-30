import { Tag } from "./Tag.js";

// (the prompt flag at the character select)
export class CharSelectPrompt extends Tag {
    static GUID = "79517350BDC43931980205BA321FAE07";
    static PRESENT = 1;
    static UNKNOWN_FLAG_13 = 0;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u8(this.UNKNOWN_FLAG_13)]));
    }
}
