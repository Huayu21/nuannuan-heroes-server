import { Tag } from "./Tag.js";

// (the leave to the character select is done)
export class BackToCharSelect extends Tag {
    static GUID = "064D81F310CE327A9BFC64C4C706C81E";
    static PRESENT = 1;
    static RESULT = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.from([this.PRESENT, this.RESULT]));
    }
}
