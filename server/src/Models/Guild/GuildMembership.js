/** @import { GuildsHasCharsTable } from "../../Repos/Char/Tables/GuildsHasCharsTable.js" */

/*
 * A char's membership of a guild: its rank and title, and what it has given the guild (the guild mission, the farm watering,
 * the fund). A new member starts with nothing given.
 */
export class GuildMembership {
    static RANK = Object.freeze({ MASTER: 1, OFFICER: 2, MEMBER: 3, JUNIOR: 4 });
    static NOTHING_GIVEN = 0n;

    /** @param {unknown} rank @returns {boolean} */
    static isRank(rank) {
        return Object.values(GuildMembership.RANK).includes(rank);
    }

    /** @param {bigint} charId @param {bigint} guildId @param {number} rank @param {string} title @returns {GuildsHasCharsTable} */
    static newMember(charId, guildId, rank, title) {
        return {
            char_id: charId,
            guild_id: guildId,
            member_rank: rank,
            member_title: title,
            guild_mission_contribution: GuildMembership.NOTHING_GIVEN,
            farm_water_contribution: GuildMembership.NOTHING_GIVEN,
            fund_donation: GuildMembership.NOTHING_GIVEN,
        };
    }
}
