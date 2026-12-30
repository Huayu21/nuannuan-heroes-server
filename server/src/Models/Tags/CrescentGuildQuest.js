import { QuestRecordTag } from "./QuestRecordTag.js";
/** @import { QuestUpdateTable } from "../../Repos/Char/Tables/QuestUpdateTable.js" */

// (the quest record of the listed quest; without a row it is sent as not played)
export class CrescentGuildQuest extends QuestRecordTag {
    static GUID = "FB823376828F3D1D9CF297219FC53B73";
    static QUEST_KEY = "quest_crescent_guild";

    /**
     * @param {number} tag the packet's wire code
     * @param {QuestUpdateTable} quest
     * @param {{ quest_key: string, difficulty: number, member_count: number, clear_seconds: number }[]} difficulties
     * @param {{ quest_key: string, counter_key: string, counter_value: number }[]} counters
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, quest, difficulties, counters) {
        const record = {
            ...quest,
            quest_key: this.QUEST_KEY,
            clear_count: quest.clear_count ?? 0,
            is_suicide_squad: false,
            bonus_box_keys: [],
            play_count: quest.play_count ?? 0,
            last_played_at: quest.last_played_at ?? null,
            newbie_support_buff_count: quest.newbie_support_buff_count ?? 0,
        };
        const ofQuest = rows => rows.filter(row => row.quest_key === this.QUEST_KEY);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(2),
            ...this._record(record, ofQuest(difficulties), ofQuest(counters), false, "newbie_support_buff_count"),
        ]));
    }
}
