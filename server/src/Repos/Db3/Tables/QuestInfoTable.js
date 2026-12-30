// a QuestInfo quest: its first row (every row of a quest has the same Level, TimeLimit and QuestSet)
export class QuestInfoTable {
    /** @type {string} */ quest_key; // ID
    /** @type {number} */ quest_level; // Level
    /** @type {number} */ time_limit_seconds; // TimeLimit * 60, 0 when TimeLimit is -1
    /** @type {number} */ quest_set; // QuestSet
    /** @type {string} */ enable_practice_mode; // EnablePracticeMode: Disable | PracticeMode | HPScaleMode | WeeklyRaidMode
}
