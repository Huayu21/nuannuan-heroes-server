// one row of event_attendance_race.histories: what a player did in the activity (insert only)
export class EventAttendanceRaceHistoriesTable {
    /** @type {bigint} */ history_id;
    /** @type {number} */ user_id;
    /** @type {bigint | null} null = an account-level action */ char_id;
    /** @type {number} the activity's db3 row/version */ db3_id;
    /** @type {string} */ action;
    /** @type {number | null} the mission / line / reward / group acted on, null = none */ target_id;
    /** @type {number} */ amount;
    /** @type {bigint} unix ms */ occurred_at;
}
