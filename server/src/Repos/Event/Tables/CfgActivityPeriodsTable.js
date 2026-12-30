// one row of cfg_activity_periods: one period of one activity
export class CfgActivityPeriodsTable {
    /** @type {number} */ period_id;
    /** @type {string} an ActivityManager.PERIOD_KEYS key */ activity_key;
    /** @type {number | null} the db3 row/version the period uses, null = the activity has none */ db3_id;
    /** @type {bigint} unix ms */ started_at;
    /** @type {bigint} unix ms the activity ends */ ended_at;
    /** @type {bigint} unix ms rewards and exchanges end */ reward_ended_at;
}
