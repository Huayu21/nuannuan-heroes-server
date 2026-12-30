// the first boot-language ShopInfo row of a shop entry (ShopID, Order), its item class without the [KEY:value] parts
export class NpcShopItemTable {
    /** @type {string} */ shop_key;
    /** @type {number} */ sort_order;
    /** @type {string} */ item_class_key;
    /** @type {number} */ quantity;
    /** @type {string} */ cost_item_class_key;
    /** @type {number} */ cost_quantity;
    /** @type {boolean} */ is_char_bound;
    /** @type {number[] | null} */ colors;
    /** @type {string | null} */ required_quest_key;
    /** @type {string | null} */ char_restriction_key;
    /** @type {number | null} */ shop_info_id;
}
