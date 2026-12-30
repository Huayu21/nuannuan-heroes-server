import { Tag } from "./Tag.js";
/** @import { GuildHistoriesTable } from "../../Repos/Char/Tables/GuildHistoriesTable.js" */

// (guild history entries just written: the client adds each as GameUI_InGameGuild_History_<fieldId>)
export class GuildHistoryAdded extends Tag {
    static GUID = "CDCF0D0D01B9361BBB3F2BDDCE7235FE";
    static PRESENT = 1;
    static NOTICE_CHANGED = 8;
    static INTRODUCTION_CHANGED = 11;
    static NO_SECOND_STRING = "";
    // the history parameter the client reads only for the mail and mass-expel entries
    static HISTORY_PARAM_NOT_APPLICABLE = 0xFFFFFFFF;

    /**
     * [01][cp count+1] per entry [01][u32 historyFieldId][str writerName][str secondString][u64 writeTimeUtcTicks][u32 historyParam]
     * @param {number} tag the packet's wire code
     * @param {GuildHistoriesTable[]} entries
     * @param {number} historyParam
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, entries, historyParam) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(entries.length + 1),
            ...entries.flatMap(entry => [
                this._u8(this.PRESENT),
                this._u32(entry.unknown2),
                this._str(entry.unknown3),
                this._str(entry.unknown4),
                this._u64(BigInt(entry.unknown5)),
                this._u32(historyParam),
            ]),
        ]));
    }
}
