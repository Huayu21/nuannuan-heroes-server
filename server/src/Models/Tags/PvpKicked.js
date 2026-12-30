import { Tag } from "./Tag.js";

// (the char is out of its PvP play)
export class PvpKicked extends Tag {
    static GUID = "05EB1D912E59353989FAFC1C9284A30E";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, this._u8(this.PRESENT));
    }
}
