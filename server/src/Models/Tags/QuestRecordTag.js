import { Tag } from "./Tag.js";
/** @import { QuestRecordTable } from "../../Repos/Char/Tables/QuestRecordTable.js" */

// what the quest packets share: the QUEST record
export class QuestRecordTag extends Tag {
    static PRESENT = 1;
    static EMPTY_LIST = 1;
    // the same on every quest record: no per-quest meaning
    static CONSTANT_FLAG_A = 1;
    static CONSTANT_FLAG_D = 0;
    static SECONDARY_PLAY_LIMIT = 0;
    static SECONDARY_PLAY_COUNT = 0;
    static DIFFICULTY_VALUE_3 = 0;
    static DIFFICULTY_VALUE_4 = 1;
    static DIFFICULTY_FLAG = 0;
    static UNIX_MS_AT_1990 = 631152000000n;
    static UNKNOWN_BONUS_BOX_VALUE = 1;

    /**
     * @param {QuestRecordTable} quest
     * @param {{ difficulty: number, member_count: number, clear_seconds: number }[]} difficulties of the quest
     * @param {{ counter_key: string, counter_value: number }[]} counters of the quest
     * @param {boolean} isToday
     * @param {string} countColumn the column behind the count after the recent time
     * @returns {Buffer[]}
     */
    static _record(quest, difficulties, counters, isToday, countColumn) {
        const byDifficulty = difficulties.toSorted((a, b) => a.difficulty - b.difficulty);
        const byKey = counters.toSorted((a, b) => (a.counter_key < b.counter_key ? -1 : a.counter_key > b.counter_key ? 1 : 0));
        const recentTime = quest.last_played_at === null ? 0n : (quest.last_played_at - this.UNIX_MS_AT_1990) * 10000n;
        return [
            this._u8(this.PRESENT),
            this._str(quest.quest_key),
            this._u32(quest.percent),
            this._u32(quest.clear_count),
            this._u8(isToday ? 1 : 0),
            this._u8(quest.is_suicide_squad ? 1 : 0),
            this._u8(this.CONSTANT_FLAG_A),
            this._u8(quest.is_unlocked ? 1 : 0),
            this._u8(quest.is_revealed ? 1 : 0),
            this._u8(this.CONSTANT_FLAG_D),
            this._i32(quest.play_limit),
            this._u32(quest.play_count),
            this._u32(this.SECONDARY_PLAY_LIMIT),
            this._u32(this.SECONDARY_PLAY_COUNT),
            this._cp(byDifficulty.length + 1),
            ...byDifficulty.flatMap(row => [
                this._u8(this.PRESENT),
                this._u32(row.difficulty),
                this._u32(row.member_count),
                this._u32(row.clear_seconds),
                this._u32(this.DIFFICULTY_VALUE_3),
                this._u32(this.DIFFICULTY_VALUE_4),
                this._u8(this.DIFFICULTY_FLAG),
            ]),
            this._u64(recentTime),
            this._u32(quest[countColumn]),
            this._cp(byKey.length + 1),
            ...byKey.flatMap(row => [this._str(row.counter_key), this._u32(row.counter_value)]),
            this._cp(quest.bonus_box_keys.length + 1),
            ...quest.bonus_box_keys.flatMap(key => [this._str(key), this._u32(this.UNKNOWN_BONUS_BOX_VALUE)]),
        ];
    }
}
