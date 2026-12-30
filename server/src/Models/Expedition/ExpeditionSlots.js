/** @import { UsersHasExpeditionMissionsTable } from "../../Repos/User/Tables/UsersHasExpeditionMissionsTable.js" */

// one mission slot per char of the account at the expedition's required level; a slot opened for a newly qualified char
export class ExpeditionSlots {
    static FIRST_SLOT_NO = 1;
    static NEW_SLOT_MISSION_KEY = "02_05_NORMAL_03";
    static NEW_SLOT_CONDITION_KEYS = Object.freeze(["has_combat_skill_4", "has_exploration_skill_1", "has_exploration_skill_6"]);
    static NEW_SLOT_STATE = 0;
    static NEW_SLOT_ENDS_AT = null;
    static NEW_SLOT_POINTS = 0;

    /**
     * @param {number} userId
     * @param {UsersHasExpeditionMissionsTable[]} missions the account's slots
     * @param {number} qualifiedCount the account's chars at the required level
     * @returns {UsersHasExpeditionMissionsTable[]} the slots to open, by slot
     */
    static missingOf(userId, missions, qualifiedCount) {
        const opened = new Set(missions.map(mission => mission.slot_no));
        const missing = [];
        for (let slotNo = this.FIRST_SLOT_NO; slotNo < this.FIRST_SLOT_NO + qualifiedCount; slotNo++) {
            if (opened.has(slotNo)) continue;
            missing.push({
                user_id: userId,
                slot_no: slotNo,
                mission_key: this.NEW_SLOT_MISSION_KEY,
                mission_state: this.NEW_SLOT_STATE,
                ends_at: this.NEW_SLOT_ENDS_AT,
                expedition_points: this.NEW_SLOT_POINTS,
                condition_keys: [...this.NEW_SLOT_CONDITION_KEYS],
            });
        }
        return missing;
    }
}
