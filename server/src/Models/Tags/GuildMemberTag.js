import { Tag } from "./Tag.js";

// what 1479 and 1442 write alike: one guild member's record
export class GuildMemberTag extends Tag {
    static PRESENT = 1;
    static RANK_MASTER = 1;
    static RANK_OFFICER = 2;
    static RANK_REGULAR = 3;
    static RANK_JUNIOR = 4;
    static UNKNOWN_TRAILING = 0;

    /**
     * @param {{ char_id: bigint, char_name: string, family_name: string, family_id: bigint | null, char_level: number, member_rank: number, member_title: string,
     *   guild_mission_contribution: bigint, farm_water_contribution: bigint, fund_donation: bigint, isOnline: boolean, isInHouse: boolean, daysSinceLastOnline: number }} member
     * @returns {Buffer} [str name][str family][u64 charId][u64 familyId][u32 level][u64 memberGP][u64 fund][u8 rank][u32 daysSinceLastOnline][u8 online][u8 inHouse][str title][u8 trailing]
     */
    static _memberRecord(member) {
        return Buffer.concat([
            this._str(member.char_name),
            this._str(member.family_name),
            this._u64(member.char_id),
            this._familyId(member.family_id),
            this._u32(member.char_level),
            this._u64(member.guild_mission_contribution),
            this._u64(member.fund_donation),
            this._u8(member.member_rank),
            this._u32(member.daysSinceLastOnline),
            this._u8(member.isOnline ? 1 : 0),
            this._u8(member.isInHouse ? 1 : 0),
            this._str(member.member_title),
            this._u8(this.UNKNOWN_TRAILING),
        ]);
    }
}
