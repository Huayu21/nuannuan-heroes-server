/** @import { GuildMemberTable } from "../../Repos/Char/Tables/GuildMemberTable.js" */

/*
 * The guild house ranking statue: three boards of the guild's members, each sorted by one contribution, highest first.
 * Members with nothing on a board are left off it; equal scores share a rank and the next rank skips past them.
 */
export class GuildRankingBoards {
    static BOARD = Object.freeze({ GUILD_MISSION: 1, FARM_WATER: 2, FUND: 3 });
    static ENTRIES_PER_BOARD = 10;

    /** @param {GuildMemberTable[]} members @returns {{ boardNo: number, entries: { rank: number, charName: string, score: bigint }[] }[]} */
    static of(members) {
        const { BOARD } = GuildRankingBoards;
        return [
            GuildRankingBoards._board(BOARD.GUILD_MISSION, members, member => BigInt(member.guild_mission_contribution)),
            GuildRankingBoards._board(BOARD.FARM_WATER, members, member => BigInt(member.farm_water_contribution)),
            GuildRankingBoards._board(BOARD.FUND, members, member => BigInt(member.fund_donation)),
        ];
    }

    static _board(boardNo, members, scoreOf) {
        const scored = members.map(member => ({ charName: member.char_name, score: scoreOf(member) }))
            .filter(entry => entry.score > 0n)
            .sort((a, b) => (a.score === b.score ? 0 : a.score > b.score ? -1 : 1))
            .slice(0, GuildRankingBoards.ENTRIES_PER_BOARD);
        // rank = 1 + the number of entries with a higher score
        const entries = scored.map(entry => ({ rank: 1 + scored.filter(other => other.score > entry.score).length, ...entry }));
        return { boardNo, entries };
    }
}
