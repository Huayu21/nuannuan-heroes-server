import { Tag } from "./Tag.js";

// (the title colour: the picked colour id, or none at world load)
export class TitleColourEcho extends Tag {
    static GUID = "B35933C68D643D1C89408D0DE98D362F";
    static PRESENT = 1;
    static NO_VALUE = -1;

    /**
     * @param {number} tag the packet's wire code
     * @param {number} colourId the picked title colour id, or NO_VALUE
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, colourId) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), colourId === this.NO_VALUE ? this._i32(colourId) : this._u32(colourId)]));
    }
}
