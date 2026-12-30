// one row of activity_day.attendance_race_stats: an account's attendance race today
export class AttendanceRaceStatsTable {
    /** @type {number} */ user_id;
    /** @type {number} */ event_version;
    /** @type {bigint} the online time today */ played_ms;
}
