/** @import { GuildMissionTable } from "../../Repos/Db3/Tables/GuildMissionTable.js" */

/*
 * The guild missions as the guild mission list (1116) carries them: the boot-language GuildMissionInfo rows in the list's goal order, each
 * with its progress today. The server keeps no guild mission progress: every mission at progress 0, not done.
 */
export class GuildMissionBoard {
    static GOAL_ORDER = Object.freeze(["GuildAttendance", "TodayMissionAllFinish", "kill_boss.*", "ClearRaid", "ClearTodayQuest", "ClearGiantRaid"]);
    static NO_PROGRESS = 0;
    static NOT_DONE = false;

    /** @param {GuildMissionTable[]} missions the boot-language guild missions @returns {{ mission_id: number, progress: number, is_done: boolean }[]} in list order */
    static missionsOf(missions) {
        const orderOf = mission => (GuildMissionBoard.GOAL_ORDER.includes(mission.goal) ? GuildMissionBoard.GOAL_ORDER.indexOf(mission.goal) : GuildMissionBoard.GOAL_ORDER.length);
        return missions.toSorted((a, b) => orderOf(a) - orderOf(b) || a.mission_id - b.mission_id)
            .map(mission => ({ mission_id: mission.mission_id, progress: GuildMissionBoard.NO_PROGRESS, is_done: GuildMissionBoard.NOT_DONE }));
    }
}
