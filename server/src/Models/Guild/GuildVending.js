// The guild house vending machine: one slot, one item for a gold price.
export class GuildVending {
    static SLOT = 0x22;
    static ITEM_CLASS = "coupon_guild";
    static ITEM_QUANTITY = 1;
    static IS_BOUND = false;
    static GOLD_PRICE = 500;
    static NOTICE_KEY = "GameUI_Heroes_RandomItem_GetItem";
    // the fortune machine: db3 GuildHouseVendingObject of the slot's ObjectID gives its price and the random item it draws from
    static FORTUNE_SLOT = 0x21;
    static SECONDS_PER_HOUR = 3600;
    static MS_PER_SECOND = 1000;

    /** @param {{ expire_in_seconds: number | null }} itemClass @param {number} now unix ms @returns {number | null} unix ms, null = never */
    static expiresAtOf(itemClass, now) {
        // expires = now + ExpireIn seconds
        return itemClass.expire_in_seconds === null ? null : now + itemClass.expire_in_seconds * GuildVending.MS_PER_SECOND;
    }

    /** the expiry warning's hours of a class with an ExpireIn @param {{ expire_in_seconds: number }} itemClass @returns {string} */
    static warningHoursOf(itemClass) {
        // hours = ExpireIn / 3600
        return String(Math.floor(itemClass.expire_in_seconds / GuildVending.SECONDS_PER_HOUR));
    }
}
