import { Tag } from "./Tag.js";

// (the equipped-title echo: the answer of the title equip ask)
export class TitleEcho extends Tag {
    static GUID = "47B751550581390BB5B641BF3EC555B0";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {number} titleId the equipped title @returns {Buffer} the frame bytes */
    static serial(tag, titleId) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(titleId)]));
    }
}
