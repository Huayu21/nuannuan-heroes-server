// one boot-language CouponShopItemInfo row
export class CouponShopItemTable {
    /** @type {number} */ shop_version;
    /** @type {number} */ coupon_order;
    /** @type {string} */ reward_item_key; // the class with optional [NAME:value] attributes
    /** @type {number} */ reward_item_count;
    /** @type {number} */ price_item_count;
    /** @type {string} */ price_item_class;
    /** @type {number | null} */ reset_at; // unix ms, ResetTime as UTC
    /** @type {number | null} */ period_days;
    /** @type {number | null} */ restrict_count;
    /** @type {number | null} */ restrict_type; // 0 / null = unlimited
}
