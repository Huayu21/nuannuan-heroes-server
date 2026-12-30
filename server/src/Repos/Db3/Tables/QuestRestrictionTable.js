// the first boot-language QuestRestrictInfo row of a quest difficulty: the stats a char needs to join a ship of it
export class QuestRestrictionTable {
    /** @type {string} */ quest_key;
    /** @type {number} */ difficulty;
    /** @type {number} */ require_atk;
    /** @type {number} */ require_def;
    /** @type {number} */ require_critical;
    /** @type {number} */ require_balance;
    /** @type {number} */ require_immunity;
    /** @type {number} */ require_absolute_atk;
}
