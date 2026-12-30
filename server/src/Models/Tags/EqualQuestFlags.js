import { Tag } from "./Tag.js";
/** @import { EqualQuestTable } from "../../Repos/Db3/Tables/EqualQuestTable.js" */

// (the equal quests that have a difficulty, all enabled)
export class EqualQuestFlags extends Tag {
    static GUID = "078E7EE3914F3F888CD68A8186E72CDF";
    static PRESENT = 1;
    static FIRST_FLAG = 0;
    static ENABLED = 1;
    static CLOSED = 0;

    /** @param {number} tag the packet's wire code @param {EqualQuestTable[]} equalQuests @returns {Buffer} the frame bytes */
    static serial(tag, equalQuests) {
        const sorted = equalQuests.toSorted((a, b) => a.sort_order - b.sort_order);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(sorted.length + 1),
            ...sorted.flatMap(equalQuest => [this._u32(equalQuest.equal_quest_id), this._u8(this.PRESENT), this._u8(this.FIRST_FLAG), this._u8(this.ENABLED)]),
        ]));
    }

    /**
     * the listed equal quests (EqualQuestInfo of the GroupType 0 groups, Feature on), each open or not by the char's level
     * @param {number} tag the packet's wire code @param {{ equal_quest_id: number }[]} equalQuests in table order @param {boolean} isOpen @returns {Buffer} the frame bytes
     */
    static serialListed(tag, equalQuests, isOpen) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(equalQuests.length + 1),
            ...equalQuests.flatMap(equalQuest => [this._u32(equalQuest.equal_quest_id), this._u8(this.PRESENT), this._u8(this.FIRST_FLAG), this._u8(isOpen ? this.ENABLED : this.CLOSED)]),
        ]));
    }
}
