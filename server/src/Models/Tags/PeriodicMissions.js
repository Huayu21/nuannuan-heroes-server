import { MissionPeriods } from "../Missions/MissionPeriods.js";
import { TimeUtil } from "../../Utils/TimeUtil.js";
import { Tag } from "./Tag.js";
/** @import { PeriodicMissionTable } from "../../Repos/Db3/Tables/PeriodicMissionTable.js" */
/** @import { MissionProgressTable } from "../../Repos/Char/Tables/MissionProgressTable.js" */

// (the period's pick of the running missions of a period type with the char's progress, the minutes to the next reset)
export class PeriodicMissions extends Tag {
    static GUID = "4058C2C11A7338AE9906B7B52F3E0888";
    static PRESENT = 1;
    static WEEKLY = 0;
    static MONTHLY = 1;
    static PER_PERIOD = 4;
    static NOTIFY_COMPLETE = 1;

    /**
     * the missions of a period type the period runs: started, not ended, the period's pick
     * @param {number} periodType @param {PeriodicMissionTable[]} missions @param {number} now unix ms
     * @returns {PeriodicMissionTable[]} by mission id
     */
    static pickedOf(periodType, missions, now) {
        const nowMs = BigInt(now);
        const running = missions.filter(row => row.period_type === periodType && row.started_at <= nowMs && nowMs < row.ended_at);
        return MissionPeriods.pick(running, this.PER_PERIOD, periodType === this.WEEKLY ? MissionPeriods.weekIndex(now) : MissionPeriods.monthIndex(now));
    }

    /**
     * @param {number} tag the packet's wire code
     * @param {number} periodType
     * @param {PeriodicMissionTable[]} missions
     * @param {MissionProgressTable[]} progress
     * @param {number} now unix ms
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, periodType, missions, progress, now) {
        const isWeekly = periodType === this.WEEKLY;
        const picked = this.pickedOf(periodType, missions, now);
        const progressById = new Map(progress.map(row => [row.mission_id, row]));
        const reset = isWeekly ? MissionPeriods.nextWeeklyReset(now) : MissionPeriods.nextMonthlyReset(now);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(periodType),
            this._cp(picked.length + 1),
            ...picked.flatMap(({ mission_id: missionId }) => [
                this._u8(this.PRESENT),
                this._u32(missionId),
                this._u32(progressById.get(missionId)?.mission_count ?? 0),
                this._u8(progressById.get(missionId)?.is_rewarded ? 1 : 0),
            ]),
            this._u32(TimeUtil.remainingMinutes(reset, now)),
            this._u8(this.NOTIFY_COMPLETE),
        ]));
    }
}
