/** @import { CoreBoostTable } from "../../Repos/Db3/Tables/CoreBoostTable.js" */
/** @import { CharCountsTable } from "../../Repos/Activity/Tables/CharCountsTable.js" */
/** @import { CoreBoostQuestDifficultyTable } from "../../Repos/Db3/Tables/CoreBoostQuestDifficultyTable.js" */
import { Activity } from "../Activity/Activity.js";

// the core boost (loot bonus) a departure chooses: the win's gold row and the daily count it spends
export class CoreBoost {
    static WIN_ROW_KEY = "CoreBoost";
    static WIN_ROW_TEXT_ARG = 50;
    static WIN_GOLD_PERCENT = 50;
    static WIN_SUMMARY_ROW_PERCENT = 0;
    static RESULT_WORD_INDEX = 2;
    static ACTIVITY_OF_RESET_TYPE = Object.freeze({ 0: Activity.DAY, 1: Activity.WEEK });

    /**
     * @param {{ quest_key: string, core_boost_id: number }[]} boostQuests db3 CoreBoostQuestInfo rows
     * @param {string} questKey
     * @returns {number | null} the core boost id of the quest, null for a quest without one
     */
    static boostIdOf(boostQuests, questKey) {
        const row = boostQuests.find(boostQuest => boostQuest.quest_key === questKey);
        return row === undefined ? null : row.core_boost_id;
    }

    /**
     * @param {CoreBoostQuestDifficultyTable[]} boostQuestDifficulties db3 CoreBoostQuestInfo rows @param {string} questKey @param {number} difficulty
     * @returns {number | null} the counts a win of the quest at the difficulty spends, null for a difficulty without a core boost
     */
    static spentCountOf(boostQuestDifficulties, questKey, difficulty) {
        const row = boostQuestDifficulties.find(candidate => candidate.quest_key === questKey && candidate.difficulty === difficulty);
        return row === undefined ? null : row.spent_count;
    }

    /** @param {number} mainGoalGold @returns {number} the win's core boost gold */
    static winGold(mainGoalGold) {
        // gold = floor(the main goal's gold x 50 / 100)
        return Math.floor(mainGoalGold * CoreBoost.WIN_GOLD_PERCENT / 100);
    }

    /**
     * the win's rewards with the core boost gold: a gold row, the same row in the result's summary rows, the amount in the result word
     * @param {object} rewards @returns {object}
     */
    static withWinRows(rewards) {
        const amount = CoreBoost.winGold(rewards.goals[0].gold);
        const { result } = rewards;
        const words = result.unknownWords.map((word, index) => index === CoreBoost.RESULT_WORD_INDEX ? amount : word);
        return {
            ...rewards,
            result: {
                ...result,
                goldMainLines: [...result.goldMainLines, { key: CoreBoost.WIN_ROW_KEY, arg0: CoreBoost.WIN_ROW_TEXT_ARG, arg1: CoreBoost.WIN_GOLD_PERCENT, amount }],
                linesD: [...result.linesD, { key: CoreBoost.WIN_ROW_KEY, arg0: CoreBoost.WIN_ROW_TEXT_ARG, arg1: CoreBoost.WIN_SUMMARY_ROW_PERCENT, amount }],
                unknownWords: words,
            },
        };
    }

    /** @param {CoreBoostTable} boost @returns {string} the activity schema its uses are counted in, by its reset type */
    static activityOf(boost) {
        if (!Object.hasOwn(CoreBoost.ACTIVITY_OF_RESET_TYPE, boost.reset_type)) throw new RangeError(`CoreBoost: no activity for reset type ${boost.reset_type} of core boost ${boost.core_boost_id}`);
        return CoreBoost.ACTIVITY_OF_RESET_TYPE[boost.reset_type];
    }

    /**
     * @param {CoreBoostTable[]} boosts db3 CoreBoostInfo rows
     * @param {Map<string, CharCountsTable | null>} countsOf the char's counts by activity schema (null = none yet)
     * @returns {{ core_boost_id: number, daily_count: number }[]} each core boost's remaining count
     */
    static remainingCounts(boosts, countsOf) {
        return boosts.map(boost => {
            const counts = countsOf.get(CoreBoost.activityOf(boost));
            // remaining = the db3 count - the uses since the schema's reset, not below 0
            return { core_boost_id: boost.core_boost_id, daily_count: Math.max(0, boost.daily_count - (counts === null ? 0 : counts.core_boost_used_count)) };
        });
    }
}
