// the first boot-language QuestGoalInfo row of a goal; a quest's achievement percent = the summed weight of the goals the char
// reached (chars_has_quest_goals)
export class QuestGoalTable {
    /** @type {number} */ goal_id;
    /** @type {string} */ quest_key;
    /** @type {number} */ sort_order; // its order among the quest's goals
    /** @type {number} */ goal_relation; // Relation: 0 = a main goal, else a bonus goal
    /** @type {number} */ weight;
    /** @type {number} */ xp;
    /** @type {number} */ gold;
    /** @type {number} */ max_ap;
    /** @type {string} */ target; // Target: the event that reaches the goal
}
