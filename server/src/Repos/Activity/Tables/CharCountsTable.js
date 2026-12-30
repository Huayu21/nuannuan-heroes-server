// one row of char_counts in activity_day / activity_week: a char's plain counts since the schema was last reset
export class CharCountsTable {
    /** @type {bigint} */ char_id;
    /** @type {number} */ core_boost_used_count;
    /** @type {number | null | undefined} activity_day only, null = not given */ guild_attendance_gp;
}
