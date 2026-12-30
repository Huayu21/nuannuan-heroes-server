import { Tag } from "./Tag.js";
/** @import { GuildsTable } from "../../Repos/Char/Tables/GuildsTable.js" */

// (the guild state: no guild; or a guild member's: the guild, its name, its master and its member count)
export class GuildState extends Tag {
    static GUID = "B68581A4B26B32ED8DDAB33C935427BC";
    static PRESENT = 1;
    static ABSENT = 0;
    static UNKNOWN1 = 0;
    static UNKNOWN_ID = 0n;
    static UNKNOWN_VALUE = 0;
    static UNKNOWN_FLAG = 1;
    static MEMBER_CAP = 200;
    static CHANNEL_ID = 1;
    static UNKNOWN_LIST = Object.freeze([]);
    static TAIL = Buffer.alloc(9);
    static NO_GUILD_STATE = 1;
    static NO_GUILD_FLAG = 0;
    static APPLIED_STATE = 4;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes of a char without a guild */
    static serialNoGuild(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(this.NO_GUILD_STATE), this._u8(this.NO_GUILD_FLAG), this._u8(this.ABSENT), this._u8(this.ABSENT), this.TAIL]));
    }

    /** [01][u32 4][u8 0][u8 0][01][u64 guildId][str guildName][9 x 00] @param {number} tag the packet's wire code @param {{ id: bigint, guild_name: string }} guild applied to @returns {Buffer} the frame bytes */
    static serialApplied(tag, guild) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT), this._u32(this.APPLIED_STATE), this._u8(this.NO_GUILD_FLAG), this._u8(this.ABSENT),
            this._u8(this.PRESENT), this._u64(guild.id), this._str(guild.guild_name), this.TAIL,
        ]));
    }

    /**
     * @param {number} tag the packet's wire code
     * @param {GuildsTable} guild
     * @param {{ char_id: bigint, char_name: string }} master
     * @param {number} memberCount
     * @param {number} ownRank the char's member rank
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, guild, master, memberCount, ownRank) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(this.UNKNOWN1),
            this._u8(ownRank),
            this._u8(this.PRESENT),
            this.guildRecord(guild, master, memberCount),
            this._u8(this.ABSENT),
            this.TAIL,
        ]));
    }

    /**
     * what 1467 and 1468 write alike: one guild
     * @param {{ id: bigint, guild_name: string, notice: string, introduction: string }} guild
     * @param {{ char_id: bigint, char_name: string }} master
     * @param {number} memberCount
     * @returns {Buffer}
     */
    static guildRecord(guild, master, memberCount) {
        return Buffer.concat([
            this._u64(guild.id),
            this._str(guild.guild_name),
            this._str(master.char_name),
            this._u64(master.char_id),
            this._u32(memberCount),
            this._u32(this.MEMBER_CAP),
            this._u32(this.CHANNEL_ID),
            this._str(guild.notice),
            this._str(guild.introduction),
            this._u64(this.UNKNOWN_ID),
            this._u32(this.UNKNOWN_VALUE),
            this._u8(this.UNKNOWN_FLAG),
            this._cp(this.UNKNOWN_LIST.length + 1),
        ]);
    }
}
