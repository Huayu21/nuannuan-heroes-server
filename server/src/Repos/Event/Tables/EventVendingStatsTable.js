// one row of event_vending.stats: a char's progress in a vending mission group of an event
export class EventVendingStatsTable {
    /** @type {bigint} */ char_id;
    /** @type {number} */ event_id;
    /** @type {number} */ mission_group_id;
    /** @type {number} */ progress;
}
