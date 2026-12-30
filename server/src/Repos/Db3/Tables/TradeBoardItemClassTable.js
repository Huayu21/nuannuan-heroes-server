// the first boot-language ItemClassInfo row of an item class as the trade board shows it: its board, its category, its level and rarity
export class TradeBoardItemClassTable {
    /** @type {string} */ item_class_key;
    /** @type {string | null} */ trade_category;
    /** @type {string | null} */ trade_category_sub;
    /** @type {number | null} */ required_level;
    /** @type {number | null} */ rarity;
}
