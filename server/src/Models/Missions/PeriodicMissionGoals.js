/** @import { PeriodicMissionTable } from "../../Repos/Db3/Tables/PeriodicMissionTable.js" */
/** @import { MissionProgressTable } from "../../Repos/Char/Tables/MissionProgressTable.js" */

/*
 * What advances a periodic mission. db3 PeriodicMissionInfo has no condition column; the goal is read from the game text instead
 * (assumption): a mission whose title names a bought item's name counts the buys of that item ("buy 3 greeting boxes"), a monthly
 * mission whose title names the weekly mission tab counts the weekly missions completed ("complete weekly missions 8 times").
 */
export class PeriodicMissionGoals {
    static TITLE_KEY_PREFIX = "HEROESUI_PERIODICMISSION_TITLE_";
    static ITEM_NAME_KEY_PREFIX = "HEROES_ITEM_NAME_";
    static WEEKLY_MISSIONS_KEY = "GAMEUI_HEROES_TODAYMISSIONDIALOG_TABWEEK";
    static WEEKLY = 0;
    static MONTHLY = 1;

    /** @param {Map<string, string>} textByKey the game text @param {number} missionId @returns {string | null} */
    static titleOf(textByKey, missionId) {
        return textByKey.get(this.TITLE_KEY_PREFIX + missionId) ?? null;
    }

    /**
     * the missions a buy of the item class advances: their title names the item
     * @param {PeriodicMissionTable[]} missions @param {Map<string, string>} textByKey @param {string} itemClass
     * @returns {Set<number>} mission ids
     */
    static purchaseMissionIds(missions, textByKey, itemClass) {
        const itemName = textByKey.get(this.ITEM_NAME_KEY_PREFIX + itemClass.toUpperCase()) ?? null;
        if (itemName === null) return new Set();
        return new Set(missions.filter(row => this.titleOf(textByKey, row.mission_id)?.includes(itemName) === true).map(row => row.mission_id));
    }

    /**
     * the monthly missions a completed weekly mission advances: their title names the weekly mission tab
     * @param {PeriodicMissionTable[]} missions @param {Map<string, string>} textByKey
     * @returns {Set<number>} mission ids
     */
    static weeklyCompletionMissionIds(missions, textByKey) {
        const weeklyName = textByKey.get(this.WEEKLY_MISSIONS_KEY) ?? null;
        if (weeklyName === null) return new Set();
        return new Set(missions.filter(row => row.period_type === this.MONTHLY && this.titleOf(textByKey, row.mission_id)?.includes(weeklyName) === true).map(row => row.mission_id));
    }

    /**
     * the progress batches of one buy: first the running missions the buy advances (by count, up to their goal), then, when that
     * completed weekly missions, the running missions that count weekly completions (by the completions). A mission already at its
     * goal does not move; an empty batch is left out
     * @param {{ running: PeriodicMissionTable[], progress: MissionProgressTable[], purchaseIds: Set<number>, completionIds: Set<number>, count: number }} buy
     * @returns {MissionProgressTable[][]} each batch by mission id
     */
    static advance({ running, progress, purchaseIds, completionIds, count }) {
        const byId = new Map(progress.map(row => [row.mission_id, row]));
        const step = (ids, amount) => running
            .filter(mission => ids.has(mission.mission_id) && (byId.get(mission.mission_id)?.mission_count ?? 0) < mission.goal_count)
            .toSorted((a, b) => a.mission_id - b.mission_id)
            .map(mission => {
                const before = byId.get(mission.mission_id) ?? { mission_id: mission.mission_id, mission_count: 0, is_rewarded: false };
                const after = { mission_id: mission.mission_id, mission_count: Math.min(mission.goal_count, before.mission_count + amount), is_rewarded: before.is_rewarded };
                byId.set(mission.mission_id, after);
                return { after, isCompletedWeekly: mission.period_type === this.WEEKLY && after.mission_count === mission.goal_count };
            });
        const bought = step(purchaseIds, count);
        const completions = bought.filter(entry => entry.isCompletedWeekly).length;
        const completed = completions === 0 ? [] : step(completionIds, completions);
        return [bought, completed].filter(batch => batch.length > 0).map(batch => batch.map(entry => entry.after));
    }
}
