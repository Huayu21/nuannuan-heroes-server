// a QuestCommonInfo quest with the QuestInfo columns of its first boot-language row
export class QuestTable {
    /** @type {string} */ quest_key; // QuestID
    /** @type {number} */ quest_no; // QuestIndex
    /** @type {number | null} */ quest_set; // QuestSet; null = no boot-language QuestInfo row
    /** @type {boolean} */ is_today_quest; // EnableTodayQuest = Enable
    /** @type {string | null} */ season3_today_group_key; // Season3TodayGroup; null = today pick by quest_set
}
