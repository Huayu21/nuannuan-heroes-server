import { CashShopCatalog } from "../Shop/CashShopCatalog.js";
import { Tag } from "./Tag.js";

// the cash shop's products (CashShopCatalog), every entry present
export class ItemCatalog extends Tag {
    static GUID = "A8289E8E18F339C5A43BE5D1E3C6A2EF";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        const products = CashShopCatalog.PRODUCTS;
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(products.length + 1),
            ...products.flatMap(product => [
                this._u8(this.PRESENT),
                this._u32(product.productNo),
                this._u16(product.durationDays),
                this._u16(product.quantity),
                this._str(product.itemClassKey),
                this._str(product.uuid),
                this._u32(product.paymentType),
                this._str(product.token),
                this._u32(product.price),
                this._u32(product.category),
                this._u32(product.flags),
                this._u8(product.unknown10 ? 1 : 0),
            ]),
        ]));
    }
}
