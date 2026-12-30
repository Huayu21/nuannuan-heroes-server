import { Tag } from "./Tag.js";
/** @import { QuestTable } from "../../Repos/Db3/Tables/QuestTable.js" */

// (the quest board: the asked quests by quest set, each with its open ships; a quest without a set stays out)
export class QuestBoard extends Tag {
    static GUID = "50129931671433C1817A6A5CB1559DD9";
    static PRESENT = 1;

    /**
     * @param {number} tag the packet's wire code
     * @param {number[]} questIndexes as asked (db3 QuestCommonInfo.QuestIndex)
     * @param {QuestTable[]} quests
     * @param {string[]} shipQuestKeys the quest of every recruiting ship
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, questIndexes, quests, shipQuestKeys) {
        const questByIndex = new Map(quests.map(quest => [quest.quest_no, quest]));
        const sets = new Map();
        for (const questIndex of questIndexes) {
            const quest = questByIndex.get(questIndex);
            if ((quest?.quest_set ?? null) === null) continue;
            if (!sets.has(quest.quest_set)) sets.set(quest.quest_set, []);
            sets.get(quest.quest_set).push(quest);
        }
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(sets.size + 1),
            ...[...sets].flatMap(([questSet, setQuests]) => [
                this._u8(this.PRESENT),
                this._u32(questSet),
                this._cp(setQuests.length + 1),
                ...setQuests.flatMap(quest => [
                    this._u32(quest.quest_no),
                    this._u32(shipQuestKeys.filter(questKey => questKey === quest.quest_key).length),
                ]),
            ]),
        ]));
    }
}
