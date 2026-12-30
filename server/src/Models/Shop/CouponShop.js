/** @import { CouponShopItemTable } from "../../Repos/Db3/Tables/CouponShopItemTable.js" */

/*
 * A coupon shop (db3 CouponShopItemInfo of one ShopVersion): its limited rows (RestrictType not 0) are listed with their whole
 * RestrictCount and no countdown; no buys are counted.
 */
export class CouponShop {
    static UNLIMITED_TYPE = 0;
    static NO_RESET_TICKS = 0xFFFFFFFFFFFFFFFFn;

    /** @param {CouponShopItemTable} row @returns {boolean} */
    static isLimited(row) {
        return row.restrict_type !== null && row.restrict_type !== CouponShop.UNLIMITED_TYPE;
    }

    /**
     * the limit entries of a shop, in db3 order
     * @param {CouponShopItemTable[]} rows the shop's rows @returns {{ order: number, remaining: number, countdownTicks: bigint }[]}
     */
    static limitsOf(rows) {
        return rows.filter(CouponShop.isLimited).map(row => ({ order: row.coupon_order, remaining: row.restrict_count, countdownTicks: CouponShop.NO_RESET_TICKS }));
    }
}
