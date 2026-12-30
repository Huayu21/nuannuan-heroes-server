import { Tag } from "./Tag.js";

// (the checkout screen's price list of the asked cart rows)
export class DressCartPrices extends Tag {
    static GUID = "B2B790AA2B2D38159A88E739BF4ED344";
    static PRESENT = 1;
    static SUCCESS = 1;
    // every row as a checkout row: no product number, sales status 0 (available) instead of a cash price, currency 0
    static NO_PRODUCT_NO = 0n;
    static SALES_STATUS_AVAILABLE = 0n;
    static HAS_CUSTOM_SALES_STATUS = 1;
    static CURRENCY_TYPE = 0;

    /**
     * [01][bool success][cp n+1] n x [01][u32 cartIndex][u64 productNo][str productKey][u64 priceOrSalesStatus][bool hasCustomSalesStatus][u8 currency]
     * @param {number} tag the packet's wire code @param {{ cartIndex: number, productKey: string }[]} rows the asked rows
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, rows) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(this.SUCCESS),
            this._cp(rows.length + 1),
            ...rows.flatMap(({ cartIndex, productKey }) => [
                this._u8(this.PRESENT),
                this._u32(cartIndex),
                this._u64(this.NO_PRODUCT_NO),
                this._str(productKey),
                this._u64(this.SALES_STATUS_AVAILABLE),
                this._u8(this.HAS_CUSTOM_SALES_STATUS),
                this._u8(this.CURRENCY_TYPE),
            ]),
        ]));
    }
}
