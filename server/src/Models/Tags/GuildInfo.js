import { Tag } from "./Tag.js";
/** @import { GuildsTable } from "../../Repos/Char/Tables/GuildsTable.js" */

// (the guild's name, notice and level)
export class GuildInfo extends Tag {
    static GUID = "854EB75B7DA53D249096BC82ED23EA23";
    static PRESENT = 1;
    static TAIL_A = 5;
    static TAIL_FLAG_B = 0;
    static TAIL_G = 1;
    static TAIL_H = 1;
    static MS_PER_SECOND = 1000n;

    /** @param {number} tag the packet's wire code @param {GuildsTable} guild @returns {Buffer} the frame bytes */
    static serial(tag, guild) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._str(guild.guild_name),
            this._str(guild.notice),
            this._u32(this.TAIL_A),
            this._u8(this.TAIL_FLAG_B),
            // updated at, unix seconds
            this._u32(Number(BigInt(guild.updated_at) / this.MS_PER_SECOND)),
            this._u32(guild.guild_level),
            this._u32(Number(guild.fund)),
            this._u32(guild.unknown_counter),
            this._u32(this.TAIL_G),
            this._u8(this.TAIL_H),
        ]));
    }
}
