import { Tag } from "./Tag.js";

// (the time shop: the same products and period for everyone)
export class TimeShop extends Tag {
    static GUID = "B9BC5DC5F4B03C9BBA37B7E14DC97853";
    static ROUTE = Buffer.from(this.GUID, "hex");
    static PRESENT = 1;
    static UNKNOWN_VALUE_00 = 1;
    static PERIOD_UNKNOWN_VALUE_00 = 0;
    static PERIOD_UNKNOWN_FLAG_04 = 0;
    static PERIOD_UNKNOWN_VALUE_08 = 0;
    static PERIOD_UNKNOWN_VALUE_0C = 0;
    static PERIOD_TICKS = 639028224000000000n;
    // group, slot, product id, value 0c, flag 10, value 14, item class, count, value 3c, value 40, value 44, flag 48
    static PRODUCTS = Object.freeze([
        [0, 0, 20010001, 1, 1, 2, "cash_revive_solo_gift", 1, 0, 0, 10000, 0],
        [1, 0, 0, 0, 1, 0xFFFFFFFF, "timeticket_free_202608_zhtw", 1, 0xFFFFFFFF, 0, 0, 0],
        [2, 0, 20070024, 0, 1, 1, "randomitem_clone_avatar_box_rear_1t", 1, 2, 400, 0, 0],
        [2, 1, 20040004, 0, 1, 2, "cash_dye_clear_straw_gift", 4, 2, 39, 0, 0],
        [2, 2, 20070114, 0, 1, 1, "select_package_pet_3_202006_zhtw", 1, 2, 850, 0, 0],
        [2, 3, 20040022, 0, 1, 2, "cash_megaphone_server_gift", 10, 2, 19, 0, 0],
        [2, 4, 20040010, 0, 1, 2, "dye_empty_event_cash", 1, 2, 39, 0, 0],
        [2, 5, 20040011, 0, 1, 2, "dye_empty_event_cash", 1, 2, 33, 1500, 0],
    ]);

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this.ROUTE, this.offerState()]));
    }

    // a product's value 0c once its free reward is claimed
    static FREE_REWARD_CLAIMED = 1;
    static PRODUCT_ID_COLUMN = 2;
    static FREE_REWARD_COLUMN = 3;
    static ITEM_CLASS_COLUMN = 6;
    static COUNT_COLUMN = 7;

    /** @returns {Buffer} the products and the period, the body after the route */
    static offerState() {
        return this.offerStateOf(this.PRODUCTS);
    }

    /** @param {number} productId @returns {(number | string)[] | null} the product row of that product id, null = none */
    static productOf(productId) {
        return this.PRODUCTS.find(product => product[this.PRODUCT_ID_COLUMN] === productId) ?? null;
    }

    /** @param {number} productId @returns {(number | string)[][]} the products with that product's free reward claimed */
    static productsWithFreeRewardClaimed(productId) {
        return this.PRODUCTS.map(product => (product[this.PRODUCT_ID_COLUMN] === productId ? product.with(this.FREE_REWARD_COLUMN, this.FREE_REWARD_CLAIMED) : product));
    }

    /** @param {(number | string)[][]} products @returns {Buffer} those products and the period, the body after the route */
    static offerStateOf(products) {
        return Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(this.UNKNOWN_VALUE_00),
            this._cp(products.length + 1),
            ...products.map(product => this._product(product)),
            this._u8(this.PRESENT),
            this._u32(this.PERIOD_UNKNOWN_VALUE_00),
            this._u8(this.PERIOD_UNKNOWN_FLAG_04),
            this._u32(this.PERIOD_UNKNOWN_VALUE_08),
            this._u32(this.PERIOD_UNKNOWN_VALUE_0C),
            this._u64(this.PERIOD_TICKS),
            this._u64(this.PERIOD_TICKS),
        ]);
    }

    static _product([group, slot, productId, value0c, flag10, value14, itemClass, count, value3c, value40, value44, flag48]) {
        return Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(group),
            this._u32(slot),
            this._u32(productId),
            this._u32(value0c),
            this._u8(flag10),
            this._u32(value14),
            this._str(itemClass),
            this._u32(count),
            this._u32(value3c),
            this._u32(value40),
            this._u32(value44),
            this._u8(flag48),
        ]);
    }
}
