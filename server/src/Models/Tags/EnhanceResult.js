import { Tag } from "./Tag.js";

// (an equipment enhance's result: the item's key before and after)
export class EnhanceResult extends Tag {
    static GUID = "D9AB862384F53288AD876040E670739B";
    static PRESENT = 1;
    static SUCCESS = 0;
    static UNKNOWN_TEXT = "";
    static UNKNOWN_WORD = 0;
    static EMPTY_LIST = 1;

    /**
     * [01][u32 result][u64 item uid][str key before][str key after][str][str][u32][u32][4 x empty list]
     * @param {number} tag the packet's wire code @param {bigint} itemUid @param {string} keyBefore @param {string} keyAfter
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, itemUid, keyBefore, keyAfter) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT), this._u32(this.SUCCESS), this._u64(itemUid), this._str(keyBefore), this._str(keyAfter),
            this._str(this.UNKNOWN_TEXT), this._str(this.UNKNOWN_TEXT), this._u32(this.UNKNOWN_WORD), this._u32(this.UNKNOWN_WORD),
            this._cp(this.EMPTY_LIST), this._cp(this.EMPTY_LIST), this._cp(this.EMPTY_LIST), this._cp(this.EMPTY_LIST),
        ]));
    }
}
