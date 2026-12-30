// one row of chars_has_missions in an activity schema: a char's progress of a mission since the schema was last reset
// (activity_day: db3 TodayMissionInfo.ID; activity_week / activity_month: db3 PeriodicMissionInfo.ID of that period type)
export class CharsHasMissionsTable {
    /** @type {bigint} */ char_id;
    /** @type {number} */ mission_id;
    /** @type {number} */ mission_count;
    /** @type {boolean} */ is_rewarded;
}
