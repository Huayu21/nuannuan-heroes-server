import { Tag } from "./Tag.js";

// (an accessory enhance preview: the request echoed, the failure counts, allowed)
export class AccessoryEnhancePreview extends Tag {
    static GUID = "B0FB393C8ECB349D8A6BE82F97BEDF43";
    static PRESENT = 1;
    static UNKNOWN_WORD = 0;
    static ALLOWED = 1;

    /** [01][u32 request seq][u32 failures][u32 failure-bonus rows][u32 0][u8 allowed] @param {number} tag the packet's wire code @param {number} requestSeq @param {number} failures @param {number} bonusRows @returns {Buffer} the frame bytes */
    static serial(tag, requestSeq, failures, bonusRows) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(requestSeq), this._u32(failures), this._u32(bonusRows), this._u32(this.UNKNOWN_WORD), this._u8(this.ALLOWED)]));
    }
}
