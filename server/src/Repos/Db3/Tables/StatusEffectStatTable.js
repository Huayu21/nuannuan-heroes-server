// one stat of a stat_adder / stat_adder_with_limit line of a zh-TW StatusEffectGroupInfo row
export class StatusEffectStatTable {
    /** @type {string} */ status_effect_key;
    /** @type {number} */ effect_level;
    /** @type {number} */ sort_order;
    /** @type {string} */ stat_key;
    /** @type {number} */ stat_value;
    /** @type {number | null} */ stat_limit;
}
