export class GmEquipItemInfoTable {
    /** @type {string} */ item_class;
    /** @type {number | null} */ max_durability;
    /** @type {number | null} */ costume_type;
    /** @type {string | null} */ enhance_type;
    /** @type {number | null} */ dyeable; // 1 = the item takes a dye
    /** @type {number | null} */ use_ex_color; // 1 = the item has the extended colours (dye parts 4-5)
    /** @type {string | null} */ feature;
}
