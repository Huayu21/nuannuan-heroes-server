import { GuildMembership } from "./GuildMembership.js";
/** @import { GuildsTable } from "../../Repos/Char/Tables/GuildsTable.js" */
/** @import { GuildsHasCharsTable } from "../../Repos/Char/Tables/GuildsHasCharsTable.js" */

// A guild a char creates: an empty guild without a house, fund or GP, the creator its master and only member.
export class GuildCreation {
    static NO_NOTICE = "";
    static NO_INTRODUCTION = "";
    static NO_HOUSE_LEVEL = 0;
    static NO_FUND = 0n;
    static NO_COUNTER = 0;
    static MASTER_TITLE = "";
    static CREATED_GUILD_GP = 0n;

    /** @param {string} guildName @param {number} nowMs @returns {Omit<GuildsTable, "id">} */
    static newGuild(guildName, nowMs) {
        return {
            guild_name: guildName,
            notice: GuildCreation.NO_NOTICE,
            introduction: GuildCreation.NO_INTRODUCTION,
            guild_level: GuildCreation.NO_HOUSE_LEVEL,
            fund: GuildCreation.NO_FUND,
            unknown_counter: GuildCreation.NO_COUNTER,
            guild_gp: GuildCreation.CREATED_GUILD_GP,
            updated_at: BigInt(nowMs),
        };
    }

    /** @param {bigint} charId @param {bigint} guildId @returns {GuildsHasCharsTable} */
    static master(charId, guildId) {
        return GuildMembership.newMember(charId, guildId, GuildMembership.RANK.MASTER, GuildCreation.MASTER_TITLE);
    }
}
