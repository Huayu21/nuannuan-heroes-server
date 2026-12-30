import { Tag } from "./Tag.js";

// (an equipment enhance preview: the request echoed, the failure counts, allowed, the success ratio)
export class EnhancePreview extends Tag {
    static GUID = "2B281032318D394D8AC541B17B3BA87E";
    static PRESENT = 1;
    static UNKNOWN_WORD = 0;
    static ALLOWED = 1;

    /**
     * [01][u32 request seq][u32 failures][u32 failure-bonus rows][u32 0][u8 allowed][f32 success ratio]
     * @param {number} tag the packet's wire code @param {number} requestSeq @param {number} failures @param {number} bonusRows
     * @param {number} successRatio @returns {Buffer} the frame bytes
     */
    static serial(tag, requestSeq, failures, bonusRows, successRatio) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT), this._u32(requestSeq), this._u32(failures), this._u32(bonusRows), this._u32(this.UNKNOWN_WORD), this._u8(this.ALLOWED), this._f32(successRatio),
        ]));
    }
}
