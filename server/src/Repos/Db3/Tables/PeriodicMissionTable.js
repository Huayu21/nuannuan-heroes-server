// the first zh-TW PeriodicMissionInfo row of a mission, its times in unix ms
export class PeriodicMissionTable {
    /** @type {number} */ mission_id;
    /** @type {number} */ period_type;
    /** @type {number} */ goal_count;
    /** @type {boolean} */ is_random;
    /** @type {bigint} */ started_at;
    /** @type {bigint} */ ended_at;
}
