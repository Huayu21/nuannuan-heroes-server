import { CoreQuests } from "../Quest/CoreQuests.js";
import { QuestRecordTag } from "./QuestRecordTag.js";
/** @import { QuestRecordTable } from "../../Repos/Char/Tables/QuestRecordTable.js" */
/** @import { CharsHasQuestGoalsTable } from "../../Repos/Char/Tables/CharsHasQuestGoalsTable.js" */

// (the char's quest records; a farming quest only on its day)
export class QuestRecords extends QuestRecordTag {
    static GUID = "4D1BD8DA7D48300BBD12C5766FD0CB30";
    static COUNT_CLEARS = "clear_count";
    static COUNT_NEWBIE_BUFFS = "newbie_support_buff_count";
    static GOAL_STATE = 1;
    static GOAL_PAD = 0;
    static GOAL_OPT = 2;
    static GOAL_X = 75;

    /**
     * @param {number} tag the packet's wire code
     * @param {QuestRecordTable[]} quests in record order
     * @param {{ quest_key: string, difficulty: number, member_count: number, clear_seconds: number }[]} difficulties
     * @param {{ quest_key: string, counter_key: string, counter_value: number }[]} counters
     * @param {Set<string>} todayKeys the day's today quests
     * @param {number} now unix ms
     * @param {string} countColumn
     * @param {CharsHasQuestGoalsTable[]} goals the goals the char reached (the tail list, id-ascending on the wire)
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, quests, difficulties, counters, todayKeys, now, countColumn, goals) {
        const sent = quests.filter(quest => CoreQuests.isSent(quest.quest_key, quest.quest_set, now));
        const reached = goals.toSorted((a, b) => a.goal_id - b.goal_id);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(sent.length + 1),
            ...sent.flatMap(quest => this._record(
                quest,
                difficulties.filter(row => row.quest_key === quest.quest_key),
                counters.filter(row => row.quest_key === quest.quest_key),
                todayKeys.has(quest.quest_key),
                countColumn,
            )),
            this._cp(reached.length + 1),
            ...reached.flatMap(goal => [
                this._u8(this.PRESENT),
                this._u32(goal.goal_id),
                this._u32(goal.goal_bits),
                this._u8(this.GOAL_STATE),
                this._u8(this.GOAL_PAD),
                this._u8(this.GOAL_OPT),
                this._u8(this.GOAL_X),
                this._u16(goal.ap_step_count),
            ]),
        ]));
    }
}
