/** @import { HeroPathProgressTable } from "../../Repos/Db3/Tables/HeroPathProgressTable.js" */

/*
 * A Hero's Path step (db3 HeroPathProgressInfo, by season, then index): inside a season battle (the quest of the season's
 * ClearQuestgroup group) each kill of the step's boss reaches the season's next "kill" row; the season quest's clear reaches its
 * "ClearQuestgroup" row. The row reached sets the char's level (CharacterLevel), so the last row the char's level reached is where a
 * battle starts from; the battle then keeps the index it reached.
 */
export class HeroPathTick {
    static KILL_GOAL_PREFIX = "kill ";
    static CLEAR_GOAL_PREFIX = "ClearQuestgroup ";
    static GROUP_END_MARK = "$";
    // kill reports this close to the last step's are the same kill (a boss of several parts)
    static BURST_MS = 1000;
    static UNCLEARED_PERCENT = 0;
    // the season quest's record in the season clear's last quest records
    static SEASON_CLEAR_PLAY_COUNT = 1;
    // the value beside each preset item in the season clear's worn items
    static PRESET_ITEM_MARK = 1;
    static EQUAL_QUEST_STORYLINE = "ADD_EqualQuest";

    /**
     * the season whose ClearQuestgroup group holds the quest, null = not a season battle
     * @param {string} questKey @param {HeroPathProgressTable[]} progresses @param {{ quest_group: string, quest_key: string }[]} questGroups @returns {number | null}
     */
    static seasonOfQuest(questKey, progresses, questGroups) {
        const groups = new Set(questGroups.filter(row => row.quest_key === questKey).map(row => row.quest_group));
        const clear = progresses.find(row => HeroPathTick.isClearStep(row) && groups.has(HeroPathTick._groupOf(row.goal)));
        return clear === undefined ? null : clear.season;
    }

    /** @param {HeroPathProgressTable} row @returns {boolean} */
    static isKillStep(row) {
        return row.goal !== null && row.goal.startsWith(HeroPathTick.KILL_GOAL_PREFIX);
    }

    /** @param {HeroPathProgressTable} row @returns {boolean} */
    static isClearStep(row) {
        return row.goal !== null && row.goal.startsWith(HeroPathTick.CLEAR_GOAL_PREFIX);
    }

    /**
     * the last row up to the season whose level the char's level reached, null = none
     * @param {HeroPathProgressTable[]} progresses @param {number} season @param {number} level @returns {HeroPathProgressTable | null}
     */
    static reachedRowOf(progresses, season, level) {
        const reached = progresses.filter(row => row.season <= season && row.char_level <= level);
        return reached.length === 0 ? null : reached[reached.length - 1];
    }

    /**
     * the season's first row past the reached index (its first row when none is reached), null = the season is done
     * @param {HeroPathProgressTable[]} progresses @param {number} season @param {number | null} reachedIndex @returns {HeroPathProgressTable | null}
     */
    static nextRowOf(progresses, season, reachedIndex) {
        const next = progresses.find(row => row.season === season && (reachedIndex === null || row.progress_index > reachedIndex));
        return next === undefined ? null : next;
    }

    /** the season's ClearQuestgroup row, null = none @param {HeroPathProgressTable[]} progresses @param {number} season @returns {HeroPathProgressTable | null} */
    static clearRowOf(progresses, season) {
        const clear = progresses.find(row => row.season === season && HeroPathTick.isClearStep(row));
        return clear === undefined ? null : clear;
    }

    /** @param {number | null} lastStepAt unix ms of the battle's last step, null = none yet @param {number} now unix ms @returns {boolean} the kill belongs to the last step */
    static isSameBurst(lastStepAt, now) {
        return lastStepAt !== null && now - lastStepAt < HeroPathTick.BURST_MS;
    }

    /**
     * the progress per season up to the season: every earlier season at its last row, the season at the reached index; cleared = the
     * season's ClearQuestgroup row is reached
     * @param {HeroPathProgressTable[]} progresses @param {number} season @param {number} reachedIndex
     * @returns {{ season: number, progressIndex: number, isCleared: boolean }[]}
     */
    static seasonProgressesOf(progresses, season, reachedIndex) {
        const seasons = [...new Set(progresses.map(row => row.season))].filter(each => each <= season).toSorted((a, b) => a - b);
        return seasons.map(each => {
            const rows = progresses.filter(row => row.season === each);
            const progressIndex = each === season ? reachedIndex : rows[rows.length - 1].progress_index;
            const clear = HeroPathTick.clearRowOf(progresses, each);
            return { season: each, progressIndex, isCleared: clear !== null && progressIndex >= clear.progress_index };
        });
    }

    static _groupOf(goal) {
        const group = goal.slice(HeroPathTick.CLEAR_GOAL_PREFIX.length).trim();
        return group.endsWith(HeroPathTick.GROUP_END_MARK) ? group.slice(0, -HeroPathTick.GROUP_END_MARK.length) : group;
    }

    /**
     * the percent of a quest's record in a step's quest records: a cleared quest's is the sum of the Weight of its QuestGoalInfo goals,
     * an uncleared quest's 0
     * @param {{ quest_key: string, weight: number }[]} questGoals the boot-language goals, each goal once
     * @returns {(questKey: string, clearCount: number) => number}
     */
    static stepPercentOf(questGoals) {
        const weightByQuest = new Map();
        for (const goal of questGoals) weightByQuest.set(goal.quest_key, (weightByQuest.get(goal.quest_key) ?? 0) + goal.weight);
        return (questKey, clearCount) => (clearCount > 0 && weightByQuest.has(questKey) ? weightByQuest.get(questKey) : HeroPathTick.UNCLEARED_PERCENT);
    }

    /**
     * the HeroPath_V1 phase a step's storyline record shows: the season quest's StoryLinePhase on a kill step, the phase after it on the
     * season clear step
     * @param {string} seasonPhase @param {string[]} phases HeroPath_V1's phases in order @param {boolean} isSeasonClear @returns {string}
     */
    static stepPhaseOf(seasonPhase, phases, isSeasonClear) {
        if (!isSeasonClear) return seasonPhase;
        const next = phases[phases.indexOf(seasonPhase) + 1];
        if (next === undefined || phases.indexOf(seasonPhase) === -1) throw new Error(`HeroPath_V1 has no phase after ${seasonPhase}`);
        return next;
    }

    /**
     * whether a step sends the equal quest list: a step that grants no title while the char is below the level the equal quests open at
     * (the condition the known steps share; the trigger itself is not known)
     * @param {number} grantedTitleCount @param {number} level @param {number} openLevel @returns {boolean}
     */
    static sendsEqualQuests(grantedTitleCount, level, openLevel) {
        return grantedTitleCount === 0 && level < openLevel;
    }
}
