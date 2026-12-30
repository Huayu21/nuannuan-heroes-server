// one GemstoneInfo row: base stats of a bracelet gem stone
export class GemstoneTable {
    /** @type {number} */ gemstone_id;
    /** @type {string} */ item_class_key;
    /** @type {number} */ gem_type; // 0 diamond, 1 sapphire, 2 ruby, 3 emerald
    /** @type {number} */ grade;
    /** @type {number} */ atk;
    /** @type {number} */ matk;
    /** @type {number} */ def;
    /** @type {number} */ hp;
    /** @type {number} */ atk_limit_over;
}
