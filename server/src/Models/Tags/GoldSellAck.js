import { Tag } from "./Tag.js";

export class GoldSellAck extends Tag {
    static GUID = "A8B786A3C39A3797B5188B7888C6C8DA";
    static PRESENT = 1;
    static SUCCESS = 0;
    static SUCCESS_MESSAGE = "Success";
    // placeholders: the answer to a refused posting is not known
    static REFUSED = 1;
    static REFUSED_MESSAGE = "";

    /** @param {number} tag the packet's wire code @param {number} result 0 = success @param {string} message the result's text @returns {Buffer} the frame bytes */
    static serial(tag, result, message) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(result), this._str(message)]));
    }
}
