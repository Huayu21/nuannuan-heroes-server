import { Tag } from "./Tag.js";
/** @import { EqualQuestTitleTable } from "../../Repos/Db3/Tables/EqualQuestTitleTable.js" */

// (the equal quest titles with the char's progress)
export class EqualQuestTitles extends Tag {
    static GUID = "E3844A8CD77B34C6BD7A9CC3153E66E4";
    static PRESENT = 1;
    static NO_PROGRESS = 0;
    static NO_REWARD = 0xFFFFFFFF;
    static NO_FLAG = 0;

    /** @param {number} tag the packet's wire code @param {(EqualQuestTitleTable & { progress: number | null })[]} titles progress null = none yet @returns {Buffer} the frame bytes */
    static serial(tag, titles) {
        const sorted = titles.toSorted((a, b) => a.sort_order - b.sort_order);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(sorted.length + 1),
            ...sorted.flatMap(title => [
                this._u8(this.PRESENT),
                this._u32(title.title_id),
                this._u32(title.progress ?? this.NO_PROGRESS),
                this._u32(title.match_value),
                this._u32(title.account_bonus_match_value ?? this.NO_REWARD),
                this._u8(this.NO_FLAG),
            ]),
        ]));
    }
}
