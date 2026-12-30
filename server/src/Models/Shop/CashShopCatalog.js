import { WorldWire } from "../Wires/WorldWire.js";
import CASH_SHOP_PRODUCTS from "./cashShopCatalog.json" with { type: "json" };

/**
 * @typedef {object} CashShopProduct one entry of the cash shop catalog
 * @property {number} productNo the entry number = Purchase.aspx productno
 * @property {number} durationDays 0 / 65535 = no expiry
 * @property {number} quantity pieces of one purchase
 * @property {string} itemClassKey the product item with its [NAME:value] attributes
 * @property {string} uuid
 * @property {number} paymentType db3 HeroesPaymentInfo.NexonPaymentType the product is paid with
 * @property {string} token
 * @property {number} price in the payment type's currency
 * @property {number} category
 * @property {number} flags
 * @property {boolean} unknown10
 */

/*
 * The cash shop's products (cashShopCatalog.json, in catalog order); the catalog body is
 * [01][cp n+1] n x [u8 present][u32 entry][u16 duration][u16 quantity][str item][str uuid][u32 paymentType][str token]
 * [u32 price][u32 category][u32 flags][u8]; an absent entry (present 0) is that byte alone.
 */
export class CashShopCatalog {
    /** @type {readonly CashShopProduct[]} */
    static PRODUCTS = Object.freeze(CASH_SHOP_PRODUCTS.map(product => Object.freeze(product)));

    /** @returns {Map<number, CashShopProduct>} the products by product number */
    static productsByNo() {
        const products = new Map();
        for (const product of CashShopCatalog.PRODUCTS) {
            if (products.has(product.productNo)) throw new Error(`cash shop catalog: product ${product.productNo} twice`);
            products.set(product.productNo, product);
        }
        return products;
    }

    /** @param {Buffer} body a catalog body @returns {Map<number, { productNo: number, durationDays: number, quantity: number, itemClassKey: string, paymentType: number, price: number }>} by product number */
    static productsOf(body) {
        if (!WorldWire.readPresence(body, 0)) throw new Error("cash shop catalog: no body");
        const entries = WorldWire.readCp(body, 1);
        const products = new Map();
        let at = entries.end;
        for (let index = 0; index < entries.value - 1; index += 1) {
            const isPresent = WorldWire.readPresence(body, at);
            at += 1;
            if (!isPresent) continue;
            const productNo = body.readUInt32BE(at);
            const durationDays = body.readUInt16BE(at + 4);
            const quantity = body.readUInt16BE(at + 6);
            const item = WorldWire.readStr(body, at + 8);
            const uuid = WorldWire.readStr(body, item.end);
            const paymentType = body.readUInt32BE(uuid.end);
            const token = WorldWire.readStr(body, uuid.end + 4);
            const price = body.readUInt32BE(token.end);
            at = token.end + 13;
            if (products.has(productNo)) throw new Error(`cash shop catalog: product ${productNo} twice`);
            products.set(productNo, { productNo, durationDays, quantity, itemClassKey: item.text, paymentType, price });
        }
        if (at !== body.length) throw new Error(`cash shop catalog: ${body.length - at} trailing bytes`);
        return products;
    }
}
