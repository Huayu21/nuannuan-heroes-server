import { Tag } from "./Tag.js";
/** @import { GuildHistoriesTable } from "../../Repos/Char/Tables/GuildHistoriesTable.js" */

// (the guild's activity history, oldest first)
export class GuildHistory extends Tag {
    static GUID = "20E1EBDE19F03CF4A38FA1D4436CC2C3";
    static PRESENT = 1;
    static HISTORY_MAX = 20;
    static UNKNOWN_2_DEFAULT = 0;
    static UNKNOWN_4_DEFAULT = "32000/20/1";

    /**
     * @param {number} tag the packet's wire code
     * @param {GuildHistoriesTable[]} entries oldest first, at most HISTORY_MAX
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, entries) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(entries.length + 1),
            ...entries.flatMap(entry => [
                this._u8(this.PRESENT),
                this._u32(entry.unknown2),
                this._str(entry.unknown3),
                this._str(entry.unknown4),
                this._u64(BigInt(entry.unknown5)),
            ]),
        ]));
    }
}
