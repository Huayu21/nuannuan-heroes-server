import { MissionPeriods } from "../Missions/MissionPeriods.js";
import { TimeUtil } from "../../Utils/TimeUtil.js";
import { Tag } from "./Tag.js";
/** @import { TodayMissionTable } from "../../Repos/Db3/Tables/TodayMissionTable.js" */
/** @import { MissionProgressTable } from "../../Repos/Char/Tables/MissionProgressTable.js" */
/** @import { TodayMissionRewardTable } from "../../Repos/Db3/Tables/TodayMissionRewardTable.js" */

// (the today missions: every fixed one and the day's random pick, the all clear reward, the minutes to the next reset)
export class TodayMissions extends Tag {
    static GUID = "85A17D242F3132A0B4AAAADD7A16F374";
    static PRESENT = 1;
    static RANDOM_PER_DAY = 2;
    static LISTED_COUNT = 4;
    static ALL_CLEAR_REWARD_ID = 24;
    static ALL_CLEAR_DONE = 0;
    static FLAG = 1;

    /**
     * every today mission at its goal count, the rewarded flag as kept
     * @param {TodayMissionRewardTable[]} missionRewards
     * @param {MissionProgressTable[]} progress the kept rows
     * @returns {MissionProgressTable[]}
     */
    static completeProgressOf(missionRewards, progress) {
        const rewardedIds = new Set(progress.filter(row => row.is_rewarded).map(row => row.mission_id));
        return missionRewards.map(row => ({ mission_id: row.mission_id, mission_count: row.goal_count, is_rewarded: rewardedIds.has(row.mission_id) }));
    }

    /**
     * @param {number} tag the packet's wire code
     * @param {TodayMissionTable[]} missions
     * @param {MissionProgressTable[]} progress
     * @param {number} now unix ms
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, missions, progress, now) {
        const todays = [
            ...missions.filter(row => !row.is_random),
            ...MissionPeriods.pick(missions.filter(row => row.is_random), this.RANDOM_PER_DAY, MissionPeriods.dayIndex(now)),
        ].toSorted((a, b) => a.mission_id - b.mission_id).slice(0, this.LISTED_COUNT);
        const progressById = new Map(progress.map(row => [row.mission_id, row]));
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(todays.length + 1),
            ...todays.flatMap(({ mission_id: missionId }) => [
                this._u32(missionId),
                this._u8(this.PRESENT),
                this._u32(missionId),
                this._u32(progressById.get(missionId)?.mission_count ?? 0),
                this._u8(progressById.get(missionId)?.is_rewarded ? 1 : 0),
            ]),
            this._cp(2),
            this._u32(this.ALL_CLEAR_REWARD_ID),
            this._u8(this.PRESENT),
            this._u32(this.ALL_CLEAR_REWARD_ID),
            this._u32(progress.filter(row => row.is_rewarded).length),
            this._u8(this.ALL_CLEAR_DONE),
            this._u32(TimeUtil.remainingMinutes(MissionPeriods.nextDailyReset(now), now)),
            this._u8(this.FLAG),
        ]));
    }
}
