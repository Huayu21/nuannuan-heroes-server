// a boot-language ItemTuningInfo row: one tunable line of a tuning group, its step, cap, enhance gate and materials
export class ItemTuningLineTable {
    /** @type {number} */ tuning_id;
    /** @type {string} */ tuning_group_key;
    /** @type {number} */ line_order; // the item's TUNING_ORDER the line belongs to
    /** @type {string} */ stat_key; // IndependenceType: the stat the line raises
    /** @type {number} */ min_enhance;
    /** @type {number} */ increase_value;
    /** @type {number} */ increase_value_max;
    /** @type {number} */ tuning_material_id;
}
