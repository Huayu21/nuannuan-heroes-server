import { Tag } from "./Tag.js";

// (an accessory enhance's result: the result word, the item's key before and after)
export class AccessoryEnhanceResult extends Tag {
    static GUID = "A998C8B4926732C29EB3A08C69B5BA17";
    static PRESENT = 1;
    static SUCCESS = "Success";

    /** [01][str result][u64 item uid][str key before][str key after] @param {number} tag the packet's wire code @param {bigint} itemUid @param {string} keyBefore @param {string} keyAfter @returns {Buffer} the frame bytes */
    static serial(tag, itemUid, keyBefore, keyAfter) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._str(this.SUCCESS), this._u64(itemUid), this._str(keyBefore), this._str(keyAfter)]));
    }
}
