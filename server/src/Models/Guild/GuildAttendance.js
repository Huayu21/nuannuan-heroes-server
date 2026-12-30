/** @import { CharCountsTable } from "../../Repos/Activity/Tables/CharCountsTable.js" */
/** @import { GuildMissionTable } from "../../Repos/Db3/Tables/GuildMissionTable.js" */

/*
 * A guild member's guild attendance: its first guild-state sync (the guild connect, the join, the creation) while its
 * activity_day.char_counts guild_attendance_gp is null gives db3 GuildMissionInfo GuildAttendance RewardGP to the member's guild
 * mission contribution and to the guild's GP (capped at GuildGeneralInfo MaxGuildPoint) and records that GP there.
 */
export class GuildAttendance {
    static GOAL = "GuildAttendance";
    static NOT_GIVEN_GP = null;

    /** @param {CharCountsTable | null} counts the char's activity_day counts, null = none yet @returns {boolean} the attendance GP not given yet */
    static isDue(counts) {
        return counts === null || counts.guild_attendance_gp === GuildAttendance.NOT_GIVEN_GP;
    }

    /** @param {GuildMissionTable[]} missions the boot-language guild missions @returns {bigint} the GP of the attendance mission */
    static rewardGpOf(missions) {
        const mission = missions.find(row => row.goal === GuildAttendance.GOAL);
        if (mission === undefined) throw new Error(`GuildMissionInfo has no boot-language ${GuildAttendance.GOAL} row`);
        return BigInt(mission.reward_gp);
    }
}
