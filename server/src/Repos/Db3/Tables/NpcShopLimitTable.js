// the purchase allowance of a ShopInfo.ID, shared by every entry that carries the id; values of the first boot-language entry with the id
export class NpcShopLimitTable {
    /** @type {number} */ shop_info_id;
    /** @type {number} */ limit_count; // RestrictionCount: purchases (689 counts) per period
    /** @type {number} */ period_days; // RestrictionPeriodDay: 1 = a day, 7 = a week, else longer or never
}
