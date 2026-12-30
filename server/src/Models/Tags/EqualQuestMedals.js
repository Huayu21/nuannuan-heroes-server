import { Tag } from "./Tag.js";
/** @import { CharsHasEqualQuestMedalsTable } from "../../Repos/Char/Tables/CharsHasEqualQuestMedalsTable.js" */

// (the char's equal quest medals)
export class EqualQuestMedals extends Tag {
    static GUID = "6BBC5CD3776E3776A19D86D774DC0DFB";
    static PRESENT = 1;
    static NO_FLAG = 0;
    static NO_POTION = 1;

    /** @param {number} tag the packet's wire code @param {CharsHasEqualQuestMedalsTable[]} medals by equal quest @returns {Buffer} the frame bytes */
    static serial(tag, medals) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(medals.length + 1),
            ...medals.flatMap(medal => [this._u8(this.PRESENT), this._u32(medal.equal_quest_id), this._u32(medal.medal), this._u8(medal.is_no_potion ? this.NO_POTION : this.NO_FLAG)]),
        ]));
    }
}
