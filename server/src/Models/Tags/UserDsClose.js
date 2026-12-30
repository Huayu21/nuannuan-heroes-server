import { Tag } from "./Tag.js";

// (the userDS ends: MultiProcessPool; the relay closes after it)
export class UserDsClose extends Tag {
    static GUID = "A967ED89F3093778BCA72E9AD42509E3";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, this._u8(this.PRESENT));
    }
}
