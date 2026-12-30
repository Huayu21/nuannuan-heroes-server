// a vending mission group with a boot-language VendingMachineRewardInfo row (its event = the first such row's); StartTime /
// Period / RestrictPeriod of its VendingMachineMissionInfo rows (the same on every row of a group)
export class VendingMissionTable {
    /** @type {number} */ mission_group_id;
    /** @type {number} */ vending_event_id;
    /** @type {bigint} */ started_at;
    /** @type {bigint} */ ended_at; // StartTime + Period
    /** @type {number | null} */ restrict_period_seconds; // RestrictPeriod x 60, null = no limit; window k = started_at + k x period
}
