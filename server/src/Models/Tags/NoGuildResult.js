import { Tag } from "./Tag.js";

// (the guild result: none, the char's guild, or its guild connection made)
export class NoGuildResult extends Tag {
    static GUID = "23BC7A22D35333BD8DDAE6CD8158781C";
    static PRESENT = 1;
    static RESULT_CODE = 0;
    static FAIL_REASON = "";
    static GUILD_ID = 0n;
    static KIND_GUILD_CONNECT = 15;
    static KIND_DISBAND = 9;
    static RESULT_SUCCESS = 1;
    static RESULT_CREATE_SUCCESS = 5;
    static RESULT_CREATE_FAIL = 6;
    static CREATE_FAIL_DUPLICATED_NAME = "GuildDuplicatedName";

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(this.RESULT_CODE), this._str(this.FAIL_REASON), this._u64(this.GUILD_ID)]));
    }

    /** [01][u32 kind][u8 result][u64 guildId] @param {number} tag the packet's wire code @param {bigint} guildId the char's guild @returns {Buffer} the frame bytes */
    static serialGuildConnected(tag, guildId) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(this.KIND_GUILD_CONNECT), this._u8(this.RESULT_SUCCESS), this._u64(guildId)]));
    }

    /** [01][u32 kind][u8 result][u64 0] @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serialDisbanded(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(this.KIND_DISBAND), this._u8(this.RESULT_SUCCESS), this._u64(this.GUILD_ID)]));
    }

    /** @param {number} tag the packet's wire code @param {bigint} guildId the char's guild @returns {Buffer} the frame bytes */
    static serialOfGuild(tag, guildId) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(this.RESULT_CODE), this._str(this.FAIL_REASON), this._u64(guildId)]));
    }

    /** [01][u32 result][str message][u64 guildId] @param {number} tag the packet's wire code @param {bigint} guildId the guild created @returns {Buffer} the frame bytes */
    static serialCreated(tag, guildId) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(this.RESULT_CREATE_SUCCESS), this._str(this.FAIL_REASON), this._u64(guildId)]));
    }

    /** [01][u32 result][str message][u64 0] @param {number} tag the packet's wire code @param {string} failKey the client shows GameUI_Heroes_InGameGuild_CreateFail_<failKey> @returns {Buffer} the frame bytes */
    static serialCreateFailed(tag, failKey) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(this.RESULT_CREATE_FAIL), this._str(failKey), this._u64(this.GUILD_ID)]));
    }
}
