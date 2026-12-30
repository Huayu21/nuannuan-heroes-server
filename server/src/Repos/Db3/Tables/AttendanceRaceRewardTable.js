// an AttendanceRaceReward row: the reward of one cell of a race version
export class AttendanceRaceRewardTable {
    /** @type {number} */ event_version;
    /** @type {number} */ reward_id; // the cell: the days attended when it is claimed
    /** @type {string} */ reward_item_key; // the item class with optional [NAME:value] attributes, as db3 writes it
    /** @type {number} */ reward_count;
}
