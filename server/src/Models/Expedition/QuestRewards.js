import { planLootAsync } from "../../Services/Battle/BattleService.js";
export const GOAL_EXP_MULTIPLIER = 1.5;
export const GOAL_AP_MULTIPLIER = 2;
// combat exp per win: fixed lines for every quest (FatigueBonus = 25 % of MonsterKill)
export const MONSTER_KILL_LINE = Object.freeze({ key: "MonsterKill", arg0: 0, arg1: 0, amount: 30038 });
export const FATIGUE_BONUS_LINE = Object.freeze({ key: "FatigueBonus", arg0: 0, arg1: 25, amount: 7509 });

/*
 * The fixed part of the rewards record a won quest settles with (RewardFill record form, Runtime.questRewards). The drops,
 * baskets, mission steps, title steps and the other result values have no rule yet: one fixed set for every quest. The drops go
 * into the char's items by the shared slot rule (planLootAsync).
 */
export const QUEST_REWARD_CONSTANTS = Object.freeze({
    goal: { actorName: "", achieved: 1, flag: 0 },
    result: {
        swearId: -1, flag: 0, resultCode: 0,
        expQuestLines: [],
        expLines: [], goldMainLines: [], goldLines: [], apQuestLines: [], apLines: [],
        unknownWords: [0, 0, 0, 0],
        clearTimeSeconds: 114, isHost: 1, isStory: 0, isRetry: 1, isLeaveParty: 0, unknownItemCounts: [],
    },
    levelPenaltyLine: { key: "LevelPenalty", arg0: 0, arg1: 0, amount: 0 },
    drops: [
        {
            itemClass: "magic_powder", count: 1, dropSource: 3, deliveryResult: 0, notice: { n0: 0, n1: 0, showMessage: 1 },
            eventDrop: { current: 0, limit: 0, periodMinutes: 0, properQuest: 0, flag: 0 },
        },
        {
            itemClass: "life_potion_lvl4", count: 4, dropSource: 1, deliveryResult: 0, notice: { n0: 0, n1: 0, showMessage: 1 },
            eventDrop: { current: 0, limit: 0, periodMinutes: 0, properQuest: 0, flag: 0 },
        },
    ],
    basketSteps: [
        { state: 0, items: [{ itemClass: "magic_powder", count: 1 }, { itemClass: "life_potion_lvl4", count: 1 }] },
        { state: 0, items: [{ itemClass: "magic_powder", count: 1 }, { itemClass: "life_potion_lvl4", count: 2 }] },
        { state: 0, items: [{ itemClass: "magic_powder", count: 1 }, { itemClass: "life_potion_lvl4", count: 3 }] },
        { state: 0, items: [{ itemClass: "magic_powder", count: 1 }, { itemClass: "life_potion_lvl4", count: 4 }] },
        { state: 1, items: [{ itemClass: "magic_powder", count: 1 }, { itemClass: "life_potion_lvl4", count: 4 }] },
    ],
    missionProgress: [{ todayMissionId: 64, progress: 1, rewarded: 0 }, { todayMissionId: 64, progress: 2, rewarded: 0 }, { todayMissionId: 77, progress: 1, rewarded: 0 }],
});
