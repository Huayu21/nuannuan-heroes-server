// one zh-TW CoreBoostQuestInfo row: a quest's difficulty, its core boost and how many counts a win of it spends
export class CoreBoostQuestDifficultyTable {
    /** @type {string} */ quest_key;
    /** @type {number} */ difficulty;
    /** @type {number} */ core_boost_id;
    /** @type {number} */ spent_count;
}
