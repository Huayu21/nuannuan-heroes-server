import crypto from "node:crypto";
import { FATIGUE_BONUS_LINE, GOAL_AP_MULTIPLIER, GOAL_EXP_MULTIPLIER, MONSTER_KILL_LINE, QUEST_REWARD_CONSTANTS } from "./Models/Expedition/QuestRewards.js";
/** @import { QuestGoalTable } from "./Repos/Db3/Tables/QuestGoalTable.js" */

export class Runtime {
    static UNIX_EPOCH_DOT_NET_TICKS = 621355968000000000n;
    static DOT_NET_TICKS_PER_MS = 10000n;

    constructor(bootHost) {
        this._bootHost = bootHost;
    }

    bootHost() {
        return this._bootHost;
    }

    nowUnixMs() {
        return Date.now();
    }

    nowUnixSeconds() {
        return Math.floor(this.nowUnixMs() / 1000);
    }

    nowDotNetTicksText() {
        return (BigInt(this.nowUnixMs()) * Runtime.DOT_NET_TICKS_PER_MS + Runtime.UNIX_EPOCH_DOT_NET_TICKS).toString();
    }

    // "yyyy-MM-dd" of the server's local clock
    nowLocalDateText() {
        const date = new Date(this.nowUnixMs());
        return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    }

    // runs action once after ms; returns the cancel function
    after(ms, action) {
        const timer = setTimeout(action, ms);
        return () => clearTimeout(timer);
    }

    // "yyyy-MM-dd HH:mm:ss.ffffff" UTC
    nowUtcTextWithMicroseconds() {
        const date = new Date(this.nowUnixMs());
        const pad = (value, width) => String(value).padStart(width, "0");
        return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1, 2)}-${pad(date.getUTCDate(), 2)} ${pad(date.getUTCHours(), 2)}:${pad(date.getUTCMinutes(), 2)}:${pad(date.getUTCSeconds(), 2)}.${pad(date.getUTCMilliseconds(), 3)}000`;
    }

    randomText(alphabet, length) {
        let result = "";
        for (let i = 0; i < length; i += 1) result += alphabet.charAt(crypto.randomInt(alphabet.length));
        return result;
    }

    randomPick(list) {
        return list[crypto.randomInt(list.length)];
    }

    // an integer in [min, max)
    randomInt(min, max) {
        return crypto.randomInt(min, max);
    }

    randomBytes(length) {
        return crypto.randomBytes(length);
    }

    sha256Hex(text) {
        return crypto.createHash("sha256").update(text, "utf8").digest("hex");
    }

    /**
     * the rewards record of a won quest (RewardFill form): the goal result of the quest's first main goal only (later Relation 0
     * rows are conditions such as hardcore_fail), exp and AP times the multipliers, with its goal line; the bonus goals are decided
     * by the run, not announced
     * @param {string} questKey
     * @param {QuestGoalTable[]} mainGoals the quest's main goals in goal order
     * @param {number} achievementPercentBefore the quest's achievement percent before the win (progressA)
     * @param {number} achievementPercentAfter after the win (progressB)
     */
    questRewards(questKey, mainGoals, achievementPercentBefore, achievementPercentAfter) {
        const firstMainGoal = mainGoals.slice(0, 1);
        const { goal, result, levelPenaltyLine, ...fixedSteps } = structuredClone(QUEST_REWARD_CONSTANTS);
        return {
            goals: firstMainGoal.map(questGoal => ({
                goalId: questGoal.goal_id,
                ...goal,
                exp: Math.floor(questGoal.xp * GOAL_EXP_MULTIPLIER),
                gold: questGoal.gold,
                ap: Math.floor(questGoal.max_ap * GOAL_AP_MULTIPLIER),
            })),
            result: {
                questId: questKey, ...result, progressA: achievementPercentBefore, progressB: achievementPercentAfter, expCombatLines: [{ ...MONSTER_KILL_LINE }, { ...FATIGUE_BONUS_LINE }],
                linesD: [...firstMainGoal.map(questGoal => ({ key: `HEROES_QUEST_GOAL_${questGoal.goal_id}`, arg0: questGoal.goal_id, arg1: 0, amount: 0 })), levelPenaltyLine],
            },
            ...fixedSteps,
        };
    }
}
