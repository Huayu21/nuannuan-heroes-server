// one HotSpringPotionInfo row: the effect a bath in its powder gives, how long the powder stays, how soon another may replace it
export class HotSpringPotionTable {
    /** @type {string} */ item_class_key;
    /** @type {string} */ status_effect_key;
    /** @type {number} */ effect_level;
    /** @type {number} */ until_effect_sec;
    /** @type {number} */ bath_time_sec;
    /** @type {number} */ overlap_min_sec;
    /** @type {number} */ all_announce;
    /** @type {number} */ show_name;
    /** @type {number} */ type_group;
    /** @type {number | null} */ effect_duration_sec;
}
