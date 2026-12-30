import { Tag } from "./Tag.js";

// (the sold item as a buyback entry)
export class ShopBuyback extends Tag {
    static GUID = "977B1C56BBF2357895CA16C0948E20D5";
    static PRESENT = 1;
    static ONE_ENTRY = 2;
    static TAB = "Buyback";
    static SLOT = 0;
    static NO_COLOUR = 0xFFFFFFFF;
    static COLOURS = 6;
    static UNKNOWN_FLAG = 0;

    /**
     * @param {number} tag the packet's wire code
     * @param {bigint} itemId
     * @param {string} itemClass
     * @param {number} count
     * @param {string} currency
     * @param {number} price
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, itemId, itemClass, count, currency, price) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(this.ONE_ENTRY),
            this._u8(this.PRESENT),
            this._str(this.TAB),
            this._u32(this.SLOT),
            this._u64(itemId),
            this._str(itemClass),
            this._u32(count),
            ...new Array(this.COLOURS).fill(this._u32(this.NO_COLOUR)),
            this._str(currency),
            this._u32(price),
            this._u8(this.UNKNOWN_FLAG),
        ]));
    }
}
