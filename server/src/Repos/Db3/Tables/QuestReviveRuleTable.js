// the revive rules of a quest difficulty: its first boot-language QuestDifficultyInfo row, with its quest's first boot-language QuestInfo
// IsHardcore
export class QuestReviveRuleTable {
    /** @type {string} */ quest_key;
    /** @type {number} */ difficulty;
    /** @type {number} -1 = no limit, 0 = no revive, N = at most N */ revive_count;
    /** @type {number} */ revive_cooltime_seconds;
    /** @type {boolean} */ is_cash_revive_on;
    /** @type {boolean} */ is_hardcore;
}
