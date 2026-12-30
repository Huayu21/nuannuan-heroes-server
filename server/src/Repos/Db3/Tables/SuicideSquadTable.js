// one SuicideSquadInfo row: a quest of a suicide squad group
export class SuicideSquadTable {
    /** @type {number} */ group_id;
    /** @type {string} */ quest_key;
}

// one SuicideSquadGoalInfo goal of a group (distinct goals, in row order)
export class SuicideSquadGoalTable {
    /** @type {number} */ group_id;
    /** @type {number} */ goal_id;
}
