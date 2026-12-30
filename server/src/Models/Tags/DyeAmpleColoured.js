import { Tag } from "./Tag.js";

// (an empty dye ample coloured: the colour picked from the offered list)
export class DyeAmpleColoured extends Tag {
    static GUID = "A9E9A04F12DC36F0AC217BE5285D43C5";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {number} colour 0x00RRGGBB @returns {Buffer} the frame bytes */
    static serial(tag, colour) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(colour >>> 0)]));
    }
}
