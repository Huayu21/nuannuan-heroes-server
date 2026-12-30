import { Tag } from "./Tag.js";
import { GuildState } from "./GuildState.js";
/** @import { GuildBoardRowTable } from "../../Repos/Char/Tables/GuildBoardRowTable.js" */

// (the guild board: one page of guilds)
export class GuildBoard extends Tag {
    static GUID = "03337F933DA43C9B9529FA6C182543C8";
    static PRESENT = 1;
    static PAGE_SIZE = 50;

    /** @param {number} tag the packet's wire code @param {GuildBoardRowTable[]} guilds @returns {Buffer} the frame bytes */
    static serial(tag, guilds) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(guilds.length + 1),
            ...guilds.flatMap(row => [
                this._u8(this.PRESENT),
                GuildState.guildRecord(row, { char_id: row.master_char_id, char_name: row.master_char_name }, row.member_count),
            ]),
        ]));
    }
}
