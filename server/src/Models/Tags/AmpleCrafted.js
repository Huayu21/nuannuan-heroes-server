import { Tag } from "./Tag.js";

// (a dress-room ample crafted: its colour and the made item class with the colour as its VALUE)
export class AmpleCrafted extends Tag {
    static GUID = "7C5C38CFE595395B957FD02404AA9C59";
    static PRESENT = 1;

    /**
     * [01][u32 colour 0x00RRGGBB][str item class[VALUE:colour]]
     * @param {number} tag the packet's wire code @param {number} colour @param {string} craftedClassText
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, colour, craftedClassText) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(colour), this._str(craftedClassText)]));
    }
}
