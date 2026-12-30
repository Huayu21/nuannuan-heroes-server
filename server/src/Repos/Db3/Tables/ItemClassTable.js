// the first zh-TW ItemClassInfo row of an item class: its prices, stacks, storage, levels and inventory sort order
export class ItemClassTable {
    /** @type {string} */ item_class_key;
    /** @type {string} */ category;
    /** @type {number} */ price;
    /** @type {number} */ sell_price;
    /** @type {number} */ max_stack;
    /** @type {number} */ quick_slot_max_stack;
    /** @type {number} */ storage;
    /** @type {number} */ use_in_town;
    /** @type {number} */ use_in_quest;
    /** @type {number | null} */ expire_in_seconds;
    /** @type {number | null} */ required_level;
    /** @type {number | null} */ level;
    /** @type {number | null} */ sort_order;
    /** @type {string | null} */ inventory_filter_name;
}
