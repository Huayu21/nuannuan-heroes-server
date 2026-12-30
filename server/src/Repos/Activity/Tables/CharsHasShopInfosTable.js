// one row of chars_has_shop_infos in an activity schema: how many counts a char bought of a db3 ShopInfo.ID
export class CharsHasShopInfosTable {
    /** @type {bigint} */ char_id;
    /** @type {number} */ shop_info_id;
    /** @type {number} */ bought_count;
}
