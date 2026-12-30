/** @import { BattlePassGoalTable } from "../../Repos/Db3/Tables/BattlePassGoalTable.js" */
/** @import { EventBattlePassStatsTable } from "../../Repos/Event/Tables/EventBattlePassStatsTable.js" */
/** @import { EventBattlePassHistoriesTable } from "../../Repos/Event/Tables/EventBattlePassHistoriesTable.js" */

/*
 * The missions of an account in a battle pass: its event_battle_pass.stats rows (progress and clears, cumulative) and the clear_mission
 * histories (target_id = the mission, occurred_at = when it was cleared). A mission's periods are counted from the pass period's start,
 * one PeriodTimeMinutes long each.
 * - a mission (not accumulating): progress goes up to the goal; reaching it is a clear, and the mission takes no more until the next period
 *   begins; the periods it shows = its clears, + 1 while the current period has no clear of it.
 * - an accumulating mission: every period since the start adds its goal; the periods it shows = the periods since the start.
 * - an event mission: one period, at most RestrictCount clears.
 * Load the account's rows (ofRows), add goal progress (add), then write changedStats and newClears.
 */
export class BattlePassMissions {
    static CLEAR_MISSION = "clear_mission";
    static MINUTE_MS = 60000;
    static GOAL = Object.freeze({
        PLAY_TIME_MINUTE: "PlayTimeMinute",
        CLEAR_QUEST_GROUP: "ClearQuestgroup",
        BUY_ITEM: "BuyItem",
        CLEAR_TODAY_MISSION: "ClearTodayMission",
        TAKE_HOT_SPRING: "takehotspring",
    });
    static GROUP_END = "$";
    static EVENT_PERIOD_COUNT = 1;
    static NO_COUNT = 0;
    static CLEAR_AMOUNT = 1;

    /**
     * the goal text's kind and target: "ClearQuestgroup GROUP$" = { kind: "ClearQuestgroup", target: "GROUP" }, "BuyItem CLASS" =
     * { kind: "BuyItem", target: "CLASS" }, a bare kind = { kind, target: null }
     * @param {string} goalText @returns {{ kind: string, target: string | null }}
     */
    static goalOf(goalText) {
        const [kind, ...rest] = goalText.trim().split(/\s+/);
        const target = rest.length === 0 ? null : rest.join(" ");
        return { kind, target: target !== null && target.endsWith(BattlePassMissions.GROUP_END) ? target.slice(0, -BattlePassMissions.GROUP_END.length) : target };
    }

    /** period index = floor((at - start) / (PeriodTimeMinutes * 60000)) @param {BattlePassGoalTable} goal @param {number} passStartedAt @param {number} at */
    static periodIndexOf(goal, passStartedAt, at) {
        return Math.floor((at - passStartedAt) / (goal.period_minutes * BattlePassMissions.MINUTE_MS));
    }

    /** the last clear of every mission @param {EventBattlePassHistoriesTable[]} histories @returns {Map<number, number>} mission -> unix ms */
    static lastClearAtByMissionOf(histories) {
        const lastClearAt = new Map();
        for (const history of histories) {
            if (history.action !== BattlePassMissions.CLEAR_MISSION) continue;
            const at = Number(history.occurred_at);
            if (!lastClearAt.has(history.target_id) || lastClearAt.get(history.target_id) < at) lastClearAt.set(history.target_id, at);
        }
        return lastClearAt;
    }

    /**
     * the periods a mission shows at now
     * @param {BattlePassGoalTable} goal @param {number} clearedCount @param {number | null} lastClearAt unix ms, null = never cleared
     * @param {number} passStartedAt @param {number} now @returns {number}
     */
    static periodCountOf(goal, clearedCount, lastClearAt, passStartedAt, now) {
        if (goal.period_minutes === null) return BattlePassMissions.EVENT_PERIOD_COUNT;
        if (goal.is_accumulate) return BattlePassMissions.periodIndexOf(goal, passStartedAt, now) + 1;
        return clearedCount + (BattlePassMissions._isClearedThisPeriod(goal, lastClearAt, passStartedAt, now) ? 0 : 1);
    }

    /**
     * @param {{ userId: number, passId: number, passStartedAt: number, goals: BattlePassGoalTable[], stats: EventBattlePassStatsTable[], histories: EventBattlePassHistoriesTable[] }} account
     * goals = the pass's; stats and histories = the account's of the pass
     * @returns {BattlePassMissions}
     */
    static ofRows({ userId, passId, passStartedAt, goals, stats, histories }) {
        return new BattlePassMissions({ userId, passId, passStartedAt, goals, stats, lastClearAtByMission: BattlePassMissions.lastClearAtByMissionOf(histories) });
    }

    constructor({ userId, passId, passStartedAt, goals, stats, lastClearAtByMission }) {
        this._userId = userId;
        this._passId = passId;
        this._passStartedAt = passStartedAt;
        this._goals = goals;
        this._statByMission = new Map(stats.map(stat => [stat.mission_id, { ...stat }]));
        this._lastClearAtByMission = lastClearAtByMission;
        this._changedMissionIds = new Set();
        this._newClears = [];
    }

    /**
     * count more of every goal the predicate takes, at now
     * @param {(goal: { kind: string, target: string | null }) => boolean} isGoal @param {number} count @param {{ charId: bigint, now: number }} at
     * @returns {number[]} the missions that changed
     */
    add(isGoal, count, { charId, now }) {
        const changed = [];
        for (const goal of this._goals) {
            if (!isGoal(BattlePassMissions.goalOf(goal.goal))) continue;
            const stat = this._statByMission.get(goal.mission_id) ?? null;
            const next = this._advance(goal, stat, count, now);
            if (next === null) continue;
            const newClears = next.cleared_count - (stat === null ? BattlePassMissions.NO_COUNT : stat.cleared_count);
            for (let clear = 0; clear < newClears; clear += 1) {
                this._newClears.push({
                    user_id: this._userId, char_id: charId, db3_id: this._passId, action: BattlePassMissions.CLEAR_MISSION, target_id: goal.mission_id,
                    amount: BattlePassMissions.CLEAR_AMOUNT, occurred_at: BigInt(now),
                });
                this._lastClearAtByMission.set(goal.mission_id, now);
            }
            this._statByMission.set(goal.mission_id, next);
            this._changedMissionIds.add(goal.mission_id);
            changed.push(goal.mission_id);
        }
        return changed;
    }

    /** @returns {EventBattlePassStatsTable[]} the rows add changed, as they are now */
    changedStats() {
        return [...this._changedMissionIds].map(missionId => this._statByMission.get(missionId));
    }

    /** @returns {Omit<EventBattlePassHistoriesTable, "history_id">[]} the clear_mission histories add made, in clear order */
    newClears() {
        return [...this._newClears];
    }

    // the mission's row after count more at now; null = it takes nothing
    _advance(goal, stat, count, now) {
        const B = BattlePassMissions;
        const progress = stat === null ? B.NO_COUNT : stat.progress;
        const clearedCount = stat === null ? B.NO_COUNT : stat.cleared_count;
        const lastClearAt = this._lastClearAtByMission.has(goal.mission_id) ? this._lastClearAtByMission.get(goal.mission_id) : null;
        let nextProgress;
        let nextCleared;
        if (goal.period_minutes === null) {
            // an event mission: progress up to GoalCount * RestrictCount, clears = floor(progress / GoalCount)
            nextProgress = Math.min(goal.goal_count * goal.restrict_count, progress + count);
            nextCleared = Math.floor(nextProgress / goal.goal_count);
        } else if (goal.is_accumulate) {
            // accumulating: progress up to GoalCount * periods since the start, clears = floor(progress / GoalCount)
            nextProgress = Math.min(goal.goal_count * B.periodCountOf(goal, clearedCount, lastClearAt, this._passStartedAt, now), progress + count);
            nextCleared = Math.floor(nextProgress / goal.goal_count);
        } else {
            if (B._isClearedThisPeriod(goal, lastClearAt, this._passStartedAt, now)) return null;
            // the open period's progress = progress - clears * GoalCount, up to GoalCount; reaching it is one more clear
            const openProgress = Math.min(goal.goal_count, progress - clearedCount * goal.goal_count + count);
            nextProgress = clearedCount * goal.goal_count + openProgress;
            nextCleared = clearedCount + (openProgress === goal.goal_count ? 1 : 0);
        }
        if (nextProgress === progress && stat !== null) return null;
        const nextLastClearAt = nextCleared > clearedCount ? now : lastClearAt;
        return {
            user_id: this._userId, pass_id: this._passId, mission_id: goal.mission_id, progress: nextProgress, cleared_count: nextCleared,
            period_count: B.periodCountOf(goal, nextCleared, nextLastClearAt, this._passStartedAt, now),
        };
    }

    static _isClearedThisPeriod(goal, lastClearAt, passStartedAt, now) {
        return lastClearAt !== null && BattlePassMissions.periodIndexOf(goal, passStartedAt, lastClearAt) >= BattlePassMissions.periodIndexOf(goal, passStartedAt, now);
    }
}
