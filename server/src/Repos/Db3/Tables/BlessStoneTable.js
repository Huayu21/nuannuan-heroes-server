// one BlessStoneInfo row: the stone item of a bless token, the effect it gives, and its turn to be used up among the stones of its token
export class BlessStoneTable {
    /** @type {string} */ item_class_key;
    /** @type {string} */ status_effect_key;
    /** @type {number} */ effect_level;
    /** @type {number} */ stone_type;
    /** @type {number} */ delete_order;
    /** @type {string | null} */ feature;
    /** @type {string | null} */ name_text_key;
    /** @type {number | null} */ effect_duration_sec;
}
