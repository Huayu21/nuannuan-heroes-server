import { Tag } from "./Tag.js";

// (the crop a guild farm harvest gave)
export class GuildFarmCrop extends Tag {
    static GUID = "D883AEE06F4931DEAAEA5D2287899612";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {string} cropClass @param {number} quantity @returns {Buffer} the frame bytes */
    static serial(tag, cropClass, quantity) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._str(cropClass), this._u32(quantity)]));
    }
}
