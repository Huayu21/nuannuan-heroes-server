// one zh-TW SuicideSquadGoalInfo row, sort_order = its row position within the group
export class SuicideSquadGoalTable {
    /** @type {number} */ group_id;
    /** @type {number} */ sort_order;
    /** @type {number} */ goal_id;
    /** @type {number} */ goal_count;
    /** @type {boolean} */ is_passive;
}
