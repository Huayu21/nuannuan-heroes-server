import { Tag } from "./Tag.js";
/** @import { CoreBoostQuestTable } from "../../Repos/Db3/Tables/CoreBoostQuestTable.js" */

// (whether the char uses a core boost on every core boost quest)
export class CoreBoostQuests extends Tag {
    static GUID = "222FE92103363B34B554D116E3C30798";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {CoreBoostQuestTable[]} quests @param {string[]} boostedKeys the quests the char boosts @returns {Buffer} the frame bytes */
    static serial(tag, quests, boostedKeys) {
        const sorted = quests.toSorted((a, b) => a.sort_order - b.sort_order);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(sorted.length + 1),
            ...sorted.flatMap(quest => [this._str(quest.quest_key), this._u8(boostedKeys.includes(quest.quest_key) ? 1 : 0)]),
        ]));
    }
}
