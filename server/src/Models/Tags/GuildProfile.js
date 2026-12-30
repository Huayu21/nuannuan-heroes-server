import { Tag } from "./Tag.js";
/** @import { GuildBoardRowTable } from "../../Repos/Char/Tables/GuildBoardRowTable.js" */

// (one guild's profile as a search shows it)
export class GuildProfile extends Tag {
    static GUID = "6672F44D9B933072AFD5E72D46E6DCE5";
    static PRESENT = 1;
    static MEMBER_CAP = 300;
    static UNKNOWN_3 = 0;
    static UNKNOWN_4 = 19141;
    static UNKNOWN_5_LIST = Object.freeze([
        [1, 1], [2, 3], [3, 3], [4, 1], [5, 1], [6, 1], [7, 3], [8, 1], [9, 1], [10, 1], [11, 1],
    ].map(([unknown6, unknown7]) => Object.freeze({ unknown6, unknown7 })));
    static UNKNOWN_8 = 0n;
    static UNKNOWN_9 = 5;
    static UNKNOWN_10 = 1;

    /** @param {number} tag the packet's wire code @param {GuildBoardRowTable} guild @returns {Buffer} the frame bytes */
    static serial(tag, guild) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u64(guild.id),
            this._str(guild.guild_name),
            this._str(guild.master_char_name),
            this._u32(guild.member_count),
            this._u32(this.MEMBER_CAP),
            this._u32(this.UNKNOWN_3),
            this._u32(this.UNKNOWN_4),
            this._str(guild.introduction),
            this._cp(this.UNKNOWN_5_LIST.length + 1),
            ...this.UNKNOWN_5_LIST.flatMap(pair => [this._u32(pair.unknown6), this._u32(pair.unknown7)]),
            this._u64(this.UNKNOWN_8),
            this._u32(this.UNKNOWN_9),
            this._u8(this.UNKNOWN_10),
        ]));
    }
}
