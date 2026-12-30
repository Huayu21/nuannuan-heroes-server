import { Tag } from "./Tag.js";
/** @import { PartyMemberTable } from "../../Repos/Char/Tables/PartyMemberTable.js" */

// what the party packets share: the member list
export class PartyTag extends Tag {
    static PRESENT = 1;
    static READY = 1;
    static UNKNOWN_VALUE_38 = 0;
    static UNKNOWN_VALUE_3C = 0;
    static UNKNOWN_FLAG_48 = 0;
    static UNKNOWN_FLAG_49 = 0;
    static NO_PASSWORD = "";
    static MEMBER_SHIP = 1;
    static MEMBER_BATTLE = 2;
    static NO_GUILD = 0n;
    static SHIP_FLAGS_78_TO_90 = 3;
    static SHIP_FLAGS_B4_TO_C0 = 2;
    static SHIP_VALUES_E8_TO_F4 = 2;
    static SHIP_VALUES_10C_TO_118 = 2;
    static SHIP_FLAG_130 = 0;
    static SHIP_FLAGS_17C_TO_188 = 2;
    static SHIP_VALUE_194 = 0n;
    static SHIP_VALUES_1C4_TO_20C = 7;
    static SHIP_FLAGS_218_TO_230 = 3;
    static NO_BOSS_LIST = 0;

    // [p] PARTY_MEMBER; the member's care mark byte (CareMark): bit 0 -> newbie, else bit 1 -> returning
    static _member(char, slot, isLeader, ready, state) {
        return [
            this._u8(this.PRESENT),
            this._u32(char.user_id),
            this._u8(char.class_id),
            this._str(char.char_name),
            this._u32(slot),
            this._u32(char.char_level),
            this._u8(isLeader ? 1 : 0),
            this._u8(ready),
            this._u8(state),
            this._u32(this.UNKNOWN_VALUE_38),
            this._u32(this.UNKNOWN_VALUE_3C),
            this._u64(char.id),
            this._u8(this.UNKNOWN_FLAG_48),
            this._u8(this.UNKNOWN_FLAG_49),
            this._u8(char.care_mark_flags),
            this._familyId(char.family_id),
        ];
    }

    /** the members of a solo boarding, by slot, the first leads @param {PartyMemberTable[]} members @param {number} memberState @returns {Buffer} */
    static _members(members, memberState) {
        return Buffer.concat([
            this._cp(members.length + 1),
            ...members.flatMap((member, slot) => this._member(member, slot, slot === 0, this.READY, memberState)),
        ]);
    }

    /**
     * the members of a real party, each with its own slot, ready and state
     * @param {object} party a PartyTopic party, its first member leads
     * @param {{ charId: string, slot: number, ready: number, state: number }[]} members
     * @param {Map<string, PartyMemberTable>} chars by topic char id
     * @returns {Buffer}
     */
    static _crew(party, members, chars) {
        return Buffer.concat([
            this._cp(members.length + 1),
            ...members.flatMap(member => this._member(chars.get(member.charId), member.slot, member.charId === party.members[0].charId, member.ready, member.state)),
        ]);
    }

    /**
     * PARTY of a party with a ship, its roster with the members in battle shown as on board; the guild is the leader's
     * @param {object} party a PartyTopic party with a ship
     * @param {Map<string, PartyMemberTable>} chars by topic char id
     * @returns {Buffer}
     */
    static _ship(party, chars) {
        const roster = party.shipRoster.map(charId => party.members.find(member => member.charId === charId)).filter(Boolean)
            .map(member => (member.state === this.MEMBER_BATTLE ? { ...member, state: this.MEMBER_SHIP } : member));
        return this._shipRecord(party, roster.length, this._crew(party, roster, chars), chars.get(party.members[0].charId));
    }

    /**
     * @param {{ partyId: string | bigint, title: string, capacity: number, shipState: number, ship: object }} party ship.selectedBossQuestIds null = no list
     * @param {number} memberCount
     * @param {Buffer} members the member list
     * @param {PartyMemberTable} leader
     * @returns {Buffer}
     */
    static _shipRecord({ partyId, title, capacity, shipState, ship }, memberCount, members, leader) {
        const flags = count => new Array(count).fill(this._u8(0));
        const values = count => new Array(count).fill(this._u32(0));
        const bossIds = ship.selectedBossQuestIds;
        return Buffer.concat([
            this._u64(BigInt(partyId)),
            this._str(title),
            this._str(this.NO_PASSWORD),
            this._u32(ship.minLevel),
            this._u32(ship.maxLevel),
            this._u32(memberCount),
            this._u32(capacity),
            this._str(ship.questId),
            ...flags(this.SHIP_FLAGS_78_TO_90),
            this._u32(ship.swearMemberLimit >>> 0),
            this._u32(ship.untilForceStart >>> 0),
            ...flags(this.SHIP_FLAGS_B4_TO_C0),
            members,
            this._u8(shipState),
            ...values(this.SHIP_VALUES_E8_TO_F4),
            this._u8(ship.isPartyOnly),
            ...values(this.SHIP_VALUES_10C_TO_118),
            this._u32(ship.difficulty),
            this._u8(this.SHIP_FLAG_130),
            ...(bossIds === null ? [this._cp(this.NO_BOSS_LIST)] : [this._cp(bossIds.length + 1), ...bossIds.map(questId => this._u32(questId))]),
            this._u8(ship.isPracticeMode),
            this._u32(ship.practiceHp),
            this._u32(ship.practicePhase),
            this._u8(ship.userDsMode),
            this._u64(leader.guild_id ?? this.NO_GUILD),
            this._str(leader.guild_name ?? ""),
            ...flags(this.SHIP_FLAGS_17C_TO_188),
            this._u64(this.SHIP_VALUE_194),
            ...values(this.SHIP_VALUES_1C4_TO_20C),
            ...flags(this.SHIP_FLAGS_218_TO_230),
        ]);
    }
}
