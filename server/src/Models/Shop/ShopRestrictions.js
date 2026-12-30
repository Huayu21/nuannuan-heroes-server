/** @import { NpcShopRestrictionTable } from "../../Repos/Db3/Tables/NpcShopRestrictionTable.js" */

// an NPC shop's restricted entries as the shop-open answer lists them: the asked shop's rows, its key as db3 spells it
export class ShopRestrictions {
    /** @param {string} askedKey @param {string} shopKey a db3 ShopID @returns {boolean} the shop word of an ask matches a ShopID ignoring case */
    static isShop(askedKey, shopKey) {
        return askedKey.toUpperCase() === shopKey.toUpperCase();
    }

    /** @param {string} askedKey @param {string[]} shopKeys every db3 ShopID @returns {string} the db3 spelling of the asked shop, the asked key when db3 has no such shop */
    static shopKeyOf(askedKey, shopKeys) {
        return shopKeys.find(shopKey => this.isShop(askedKey, shopKey)) ?? askedKey;
    }

    /**
     * the purchases left of each restricted entry: RestrictionCount - what the char bought this period, never below 0
     * @param {NpcShopRestrictionTable[]} restrictions the shop's rows
     * @param {Map<number, number>} boughtByShopInfoId
     * @returns {{ order: number, purchasesLeft: number }[]} by entry order
     */
    static catalogEntries(restrictions, boughtByShopInfoId) {
        return restrictions
            .toSorted((a, b) => a.sort_order - b.sort_order)
            .map(row => ({ order: row.sort_order, purchasesLeft: Math.max(0, row.limit_count - (boughtByShopInfoId.get(row.shop_info_id) ?? 0)) }));
    }
}
