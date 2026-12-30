// one AttendanceRaceVersionInfo row, its times in unix ms
export class AttendanceRaceVersionTable {
    /** @type {number} */ event_version;
    /** @type {bigint} */ started_at;
    /** @type {bigint} */ ended_at;
    /** @type {number} */ delay_seconds;
    /** @type {number} one race day in minutes (Period) */ period_minutes;
}
