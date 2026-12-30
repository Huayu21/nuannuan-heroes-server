// a boot-language TitleInfo row with its TitleGoalInfo row and its TitleStatInfo rows as columns
export class TitleTable {
    /** @type {number} */ title_id;
    /** @type {number} */ required_level;
    /** @type {number} */ hide_until; // HideUntil: the count from which a counting title is known (0 = from the first)
    /** @type {number} */ class_mask; // CharacterRestrictionInfo mask of ClassRestriction: bit class id
    /** @type {boolean} */ is_shared; // AllowShare: an account title once any char of the account acquires it
    /** @type {boolean} */ is_excluded_from_stat_rank;
    /** @type {number | null} */ goal_id;
    /** @type {string | null} */ goal_target_pattern; // regular expression over the counted action
    /** @type {number | null} */ goal_target_count;
    /** @type {number} */ bonus_str;
    /** @type {number} */ bonus_dex;
    /** @type {number} */ bonus_int;
    /** @type {number} */ bonus_will;
    /** @type {number} */ bonus_hp;
    /** @type {number} */ bonus_atk;
    /** @type {number} */ bonus_matk;
    /** @type {number} */ bonus_balance;
    /** @type {number} */ bonus_critical;
}
