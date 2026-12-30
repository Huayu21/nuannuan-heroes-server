import { Tag } from "./Tag.js";

// (the result of a shop buy)
export class ShopBuy extends Tag {
    static GUID = "D16C349912EF3802B591FDD32513212E";
    static PRESENT = 1;
    static SUCCEEDED = 1;
    static FAILED = 0;
    static NO_PURCHASE_LIMIT = -1;
    static NO_BONUS_ITEM = "";
    static NO_BONUS_COUNT = -1;

    /**
     * @param {number} tag the packet's wire code
     * @param {string} itemClass
     * @param {number} itemCount
     * @param {string} currency the cost item class
     * @param {number} totalPrice
     * @param {number} entryIndex
     * @param {number | null} purchasesLeft null = no limit
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, itemClass, itemCount, currency, totalPrice, entryIndex, purchasesLeft) {
        return this._result(tag, this.SUCCEEDED, itemClass, itemCount, currency, totalPrice, entryIndex, purchasesLeft ?? this.NO_PURCHASE_LIMIT);
    }

    /** @param {number} tag the packet's wire code @param {number} entryIndex @returns {Buffer} the frame bytes of a refused buy */
    static serialFailed(tag, entryIndex) {
        return this._result(tag, this.FAILED, "", 0, "", 0, entryIndex, this.NO_PURCHASE_LIMIT);
    }

    static _result(tag, result, itemClass, itemCount, currency, totalPrice, entryIndex, restriction) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(result),
            this._str(itemClass),
            this._u32(itemCount),
            this._str(currency),
            this._u32(totalPrice),
            this._u32(entryIndex),
            this._i32(restriction),
            this._str(this.NO_BONUS_ITEM),
            this._i32(this.NO_BONUS_COUNT),
        ]));
    }
}
