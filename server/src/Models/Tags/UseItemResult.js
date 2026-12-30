import { Tag } from "./Tag.js";

export class UseItemResult extends Tag {
    static GUID = "FA4CCF6A1EA43CA294AAA74583239BEB";
    static PRESENT = 1;
    // 1 = MessageDialog_MultiItem.Next(count), 0 = the message in a GameUI_Heroes_MessageDialog_MultiUseItem_Title box,
    // then MessageDialog_MultiItem.OnStop
    static NEXT = 1;
    static STOP = 0;
    static SUCCESS = "GameUI_Heroes_Success";

    /**
     * [01][u8 next][u64 itemId][u64 targetItemId][u32 count][01][str key] L(str args)
     * @param {number} tag the packet's wire code
     * @param {{ itemId: bigint, targetItemId: bigint, count: number }} use the request
     * @param {string} key
     * @param {number} next
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, { itemId, targetItemId, count }, key, next) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(next),
            this._u64(itemId),
            this._u64(targetItemId),
            this._u32(count),
            this._u8(this.PRESENT),
            this._str(key),
            this._cp(1),
        ]));
    }
}
