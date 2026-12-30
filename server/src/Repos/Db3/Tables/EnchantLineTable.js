// one EnchantStatInfo line of an EnchantInfo enchant, sort_order = its position in EnchantStatInfo Order
export class EnchantLineTable {
    /** @type {string} */ enchant_key;
    /** @type {number} */ sort_order;
    /** @type {string | null} */ stat_key;
    /** @type {number | null} */ stat_value;
}
