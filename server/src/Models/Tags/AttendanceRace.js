import { Tag } from "./Tag.js";
/** @import { AttendanceRaceVersionTable } from "../../Repos/Db3/Tables/AttendanceRaceVersionTable.js" */

// (the attendance race of the account in the running race period's version: the race with today's part, EventHandler.attendanceRaceAsync)
export class AttendanceRace extends Tag {
    static GUID = "F6E1EDB8FE683D8FBBE140402D14F448";
    static PRESENT = 1;
    static STATE_NONE = 0;
    static STATE_PLAYED = 1;
    static STATE_REWARDED = 2;
    static EMPTY_LIST = 1;
    static FLAG = 0;

    /**
     * @param {number} tag the packet's wire code
     * @param {{ event_version: number, played_ms: bigint, is_rewarded: boolean, attended_count: number, login_days: number, missed_days: number }} race
     * @param {AttendanceRaceVersionTable[]} versions
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, race, versions) {
        const { event_version: version, played_ms: played, is_rewarded: isRewarded, attended_count: attended, login_days: loginDays, missed_days: missedDays } = race;
        const delayMs = BigInt(versions.find(row => row.event_version === version)?.delay_seconds ?? 0) * 1000n;
        const playedMs = BigInt(played);
        const isPlayed = playedMs >= delayMs;
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(version),
            this._u32(isRewarded ? this.STATE_REWARDED : isPlayed ? this.STATE_PLAYED : this.STATE_NONE),
            this._u32(attended),
            this._u64(isPlayed ? 0n : (delayMs - playedMs) / 1000n),
            this._cp(this.EMPTY_LIST),
            this._u32(loginDays),
            this._u32(missedDays),
            this._u8(this.FLAG),
        ]));
    }
}
