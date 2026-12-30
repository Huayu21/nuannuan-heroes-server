// one zh-TW EnhanceStatInfo / EnhanceAccessoryStatInfo row: a stat line of an enhance level
export class EnhanceStatTable {
    /** @type {string} */ enhance_type_key;
    /** @type {number} */ enhance_level;
    /** @type {string} */ stat_key;
    /** @type {number} */ stat_value;
    /** @type {string | null} */ base_stat_key;
}
