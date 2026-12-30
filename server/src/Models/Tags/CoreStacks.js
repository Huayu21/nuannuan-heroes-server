import { Tag } from "./Tag.js";
/** @import { GuaranteedDropQuestTable } from "../../Repos/Db3/Tables/GuaranteedDropQuestTable.js" */
/** @import { CharsHasCoreStacksTable } from "../../Repos/Char/Tables/CharsHasCoreStacksTable.js" */

// (the char's core stack of every guaranteed drop quest)
export class CoreStacks extends Tag {
    static GUID = "7087450625823A58BCB445308DE8984F";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {GuaranteedDropQuestTable[]} quests @param {CharsHasCoreStacksTable[]} stacks @returns {Buffer} the frame bytes */
    static serial(tag, quests, stacks) {
        const sorted = quests.toSorted((a, b) => a.sort_order - b.sort_order);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(sorted.length + 1),
            ...sorted.flatMap(quest => [this._str(quest.quest_key), this._u32(stacks.find(row => row.quest_key === quest.quest_key)?.core_stack ?? 0)]),
        ]));
    }
}
