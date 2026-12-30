import { Tag } from "./Tag.js";

// (an enhance preview refused: the fail text key)
export class EnhanceRefusal extends Tag {
    static GUID = "4DB48BC2B3C03F37BDBFF3F312D552EB";
    static PRESENT = 1;
    static HAS_MESSAGE = 1;
    static NO_ARGUMENT = "";

    /** [01][01][str key][str argument] @param {number} tag the packet's wire code @param {string} key GameUI_Heroes_EnhanceItemFail_* @returns {Buffer} the frame bytes */
    static serial(tag, key) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u8(this.HAS_MESSAGE), this._str(key), this._str(this.NO_ARGUMENT)]));
    }
}
