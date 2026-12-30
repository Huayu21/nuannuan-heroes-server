import { Tag } from "./Tag.js";

// (the equipment set tab in use)
export class SelectedEquipSet extends Tag {
    static GUID = "BCDEC72345DE3BDFAF53AE96BFD24AF8";
    static PRESENT = 1;
    static UNKNOWN_FLAG = 0;

    /** @param {number} tag the packet's wire code @param {number} setTab @returns {Buffer} the frame bytes */
    static serial(tag, setTab) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(setTab), this._u8(this.UNKNOWN_FLAG)]));
    }
}
