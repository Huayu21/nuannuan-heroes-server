// a pass's mission: BattlePassV2MissionInfo, then the first boot-language BattlePassV2MissionEventInfo row of each event mission
export class BattlePassGoalTable {
    /** @type {number} */ pass_id;
    /** @type {number} */ mission_id;
    /** @type {number} */ sort_order; // its order among the pass's missions
    /** @type {string} */ goal; // the goal text, e.g. "PlayTimeMinute", "ClearQuestgroup <group>$", "BuyItem <item class>"
    /** @type {number} */ goal_count; // per period: goal total = goal_count * period_count
    /** @type {number} */ goal_exp; // the pass exp of one clear
    /** @type {number | null} */ period_minutes; // one period of the mission (PeriodTimeMinutes), null = an event mission
    /** @type {boolean} */ is_accumulate; // every period since the pass's start adds its goal (IsAccumulate)
    /** @type {number | null} */ restrict_count; // an event mission's clears at most (RestrictCount), null = a mission
}
