// one zh-TW ItemTuningInfo row: a refine stat of a tuning group
export class TuningStatTable {
    /** @type {number} */ tuning_id;
    /** @type {string} */ tuning_group_key;
    /** @type {number} */ sort_order;
    /** @type {string} */ stat_key;
    /** @type {boolean} */ is_atk_and_matk;
    /** @type {number} */ increase_value_max;
}
