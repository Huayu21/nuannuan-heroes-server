import { PartyTag } from "./PartyTag.js";
/** @import { PartyMemberTable } from "../../Repos/Char/Tables/PartyMemberTable.js" */
/** @import { QuestRestrictionTable } from "../../Repos/Db3/Tables/QuestRestrictionTable.js" */

// (a party's boarding info with its members)
export class Party extends PartyTag {
    static GUID = "23E37F82F9E63CA696B97BC2D65F71A7";
    static SOLO_CAPACITY = 4;
    static SOLO_DIFFICULTY_CAPACITY = 1;
    static SOLO_DIFFICULTY = 5;
    static SOLO_INFO = { option00: 1, words: new Array(8).fill(0), iFlag1: 0, flag2: 0, flag3: 0 };
    static JOIN_OPENED = { partyState: 0, memberState: 0 };
    static JOIN_BOARDED = { partyState: 1, memberState: 0 };
    static FIGHT_LOAD_STARTED = { partyState: 3, memberState: 1 };
    static FIGHT_LOAD_DONE = { partyState: 4, memberState: 1 };
    static FIGHT_LOAD_2 = { partyState: 5, memberState: 2 };
    static FLOW_RESTART_PARTY_STATE = 7;
    static REQUIREMENT_WORD_COUNT = 6;
    static NO_REQUIREMENT = 0;

    /**
     * a real party: its capacity, its info and each member's slot, ready and state
     * @param {number} tag the packet's wire code
     * @param {object} party a PartyTopic party
     * @param {{ charId: string, slot: number, ready: number, state: number }[]} members
     * @param {Map<string, PartyMemberTable>} chars by topic char id
     * @param {number} partyState
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, party, members, chars, partyState) {
        return this._info(tag, party.partyId, party.capacity, party.capacity, party.title, party.info, partyState, this._crew(party, members, chars));
    }

    /**
     * the party of the members who stayed in a battle whose leader gave it up: the stayers in their slots, the first leading
     * @param {number} tag the packet's wire code @param {object} party a PartyTopic party (its members = the stayers)
     * @param {Map<string, PartyMemberTable>} chars by topic char id @param {number} partyState
     * @returns {Buffer} the frame bytes
     */
    static serialStayers(tag, party, chars, partyState) {
        return this.serial(tag, party, party.members, chars, partyState);
    }

    /**
     * a solo boarding
     * @param {number} tag the packet's wire code
     * @param {{ partyState: number, memberState: number }} step
     * @param {bigint} partyId
     * @param {string} title
     * @param {PartyMemberTable[]} members
     * @param {{ difficulty: number, isPracticeMode: boolean }} departure the ask's options
     * @returns {Buffer} the frame bytes
     */
    static serialSolo(tag, step, partyId, title, members, departure) {
        const isLoading = step.partyState >= this.FIGHT_LOAD_STARTED.partyState;
        const capacity = isLoading && departure.difficulty === this.SOLO_DIFFICULTY ? this.SOLO_DIFFICULTY_CAPACITY : this.SOLO_CAPACITY;
        return this._info(tag, partyId, capacity, this.SOLO_CAPACITY, title, this.soloInfo(departure.isPracticeMode), step.partyState, this._members(members, step.memberState));
    }

    /**
     * the info words of a ship of a quest: its join requirements (QuestRestrictInfo ATK, DEF, Critical, Balance, Immunity, AbsoluteATK)
     * in the first words, each NO_REQUIREMENT when the quest difficulty has no row; the other words as they were
     * @param {QuestRestrictionTable | undefined} restriction the row of the ship's quest and difficulty @param {number[]} words the info words before
     * @returns {number[]}
     */
    static questRequirementWords(restriction, words) {
        const requirements = restriction === undefined
            ? new Array(this.REQUIREMENT_WORD_COUNT).fill(this.NO_REQUIREMENT)
            : [restriction.require_atk, restriction.require_def, restriction.require_critical, restriction.require_balance, restriction.require_immunity, restriction.require_absolute_atk];
        return [...requirements, ...words.slice(this.REQUIREMENT_WORD_COUNT)];
    }

    /** @param {boolean} isPracticeMode @returns {{ option00: number, words: number[], iFlag1: number, flag2: number, flag3: number }} a solo boarding's info */
    static soloInfo(isPracticeMode) {
        return { ...this.SOLO_INFO, words: [...this.SOLO_INFO.words], flag3: isPracticeMode ? 1 : 0 };
    }

    static _info(tag, partyId, capacity, innerCapacity, title, info, partyState, members) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u64(BigInt(partyId)),
            this._u32(capacity),
            this._u8(partyState),
            this._u8(this.PRESENT),
            this._u8(info.option00),
            this._str(title),
            this._u32(innerCapacity),
            ...info.words.map(word => this._u32(word)),
            this._u8(info.iFlag1),
            this._u8(info.flag2),
            this._u8(info.flag3),
            members,
        ]));
    }
}
