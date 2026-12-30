// one GuildHouseSupperFoodInfo row: the supper item, its own status effect and level, how long it stays on the table, how soon another may replace it
export class GuildSupperFoodTable {
    /** @type {string} */ item_class_key;
    /** @type {string} */ status_effect_key;
    /** @type {number} */ effect_level;
    /** @type {number} */ until_effect_sec;
    /** @type {number} */ bath_time_sec;
    /** @type {number} */ overlap_min_sec;
    /** @type {number} */ show_name;
    /** @type {string | null} */ food_model;
}
