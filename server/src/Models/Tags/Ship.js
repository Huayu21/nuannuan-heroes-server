import { PartyTag } from "./PartyTag.js";
/** @import { PartyMemberTable } from "../../Repos/Char/Tables/PartyMemberTable.js" */

// (a party's record for the party dialog: the ship with its roster, the leader's guild)
export class Ship extends PartyTag {
    static GUID = "43AB779D9F45348AB74EF16F9CA5578D";
    static SOLO_CAPACITY = 4;
    static SOLO_DIFFICULTY_CAPACITY = 1;
    static SOLO_DIFFICULTY = 5;
    static SOLO_SHIP = {
        minLevel: 1, maxLevel: 999, swearMemberLimit: -1, untilForceStart: -1, isPartyOnly: 0, difficulty: 2, selectedBossQuestIds: null,
        isPracticeMode: 0, practiceHp: 100, practicePhase: 0, userDsMode: 0,
    };
    static USER_DS_OFF = 0;
    static JOIN = { shipState: 1, memberState: 0 };
    static FIGHT_LOAD_STARTED = { shipState: 2, memberState: 1 };
    static FIGHT_LOAD_DONE = { shipState: 4, memberState: 1 };

    /**
     * @param {number} tag the packet's wire code
     * @param {object} party a PartyTopic party with a ship
     * @param {Map<string, PartyMemberTable>} chars by topic char id
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, party, chars) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u8(this.PRESENT), this._ship(party, chars)]));
    }

    /**
     * a solo boarding
     * @param {number} tag the packet's wire code
     * @param {{ shipState: number, memberState: number }} step
     * @param {bigint} partyId
     * @param {string} title
     * @param {string} questKey the played quest
     * @param {PartyMemberTable[]} members the first leads
     * @param {{ difficulty: number, isPracticeMode: boolean, practiceHpPercent: number, practicePhaseIndex: number }} departure the ask's options
     * @returns {Buffer} the frame bytes
     */
    static serialSolo(tag, step, partyId, title, questKey, members, departure) {
        const capacity = step !== this.JOIN && departure.difficulty === this.SOLO_DIFFICULTY ? this.SOLO_DIFFICULTY_CAPACITY : this.SOLO_CAPACITY;
        const ship = {
            ...this.SOLO_SHIP, questId: questKey, difficulty: departure.difficulty, isPracticeMode: departure.isPracticeMode ? 1 : 0,
            practiceHp: departure.practiceHpPercent, practicePhase: departure.practicePhaseIndex,
        };
        const party = { partyId, title, capacity, shipState: step.shipState, ship };
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(this.PRESENT),
            this._shipRecord(party, members.length, this._members(members, step.memberState), members[0]),
        ]));
    }
}
