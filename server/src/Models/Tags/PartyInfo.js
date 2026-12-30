import { Tag } from "./Tag.js";
/** @import { PartyMemberTable } from "../../Repos/Char/Tables/PartyMemberTable.js" */

// (the detail of one ship asked from the board: its kind, title, size and join gates, its members, its quest; a party that no longer
// exists gets the invalid party notice instead)
export class PartyInfo extends Tag {
    static GUID = "B6E82244AE213A7F91C07510844947BC";
    static PRESENT = 1;
    static NORMAL_PARTY = 1;
    static JOIN_GATE_COUNT = 7;
    static NO_JOIN_GATE = 0;
    static UNKNOWN_WORD_48 = 0;
    static UNKNOWN_FLAG_4C = 0;
    static UNKNOWN_FLAG_4D = 1;
    static UNKNOWN_FLAG_4E = 0;
    static UNKNOWN_MEMBER_STATUS = 0;
    static NO_QUEST = "";
    static NO_QUEST_DIFFICULTY = 0;
    static UNKNOWN_TAIL_WORD = 0xFFFFFFFF;
    static QUERY_FAILED_DISPLAY_KIND = 10;
    static QUERY_FAILED_KEY = "GameUI_Heroes_QueryParty_{0}";
    static INVALID_PARTY_ID = "InvalidPartyID";

    /**
     * @param {number} tag the packet's wire code
     * @param {{ partyId: string | bigint, title: string, capacity: number, ship: { questId: string, difficulty: number } | null,
     *     members: { charId: string, ready: number }[] }} party a PartyTopic party
     * @param {Map<string, PartyMemberTable>} chars by topic char id
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, { partyId, title, capacity, ship, members }, chars) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u64(BigInt(partyId)),
            this._u8(this.PRESENT),
            this._u8(this.NORMAL_PARTY),
            this._str(title),
            this._u32(capacity),
            ...new Array(this.JOIN_GATE_COUNT).fill(this._u32(this.NO_JOIN_GATE)),
            this._u32(this.UNKNOWN_WORD_48),
            this._u8(this.UNKNOWN_FLAG_4C),
            this._u8(this.UNKNOWN_FLAG_4D),
            this._u8(this.UNKNOWN_FLAG_4E),
            this._cp(members.length + 1),
            ...members.flatMap(member => this._member(chars.get(member.charId), member.ready)),
            this._str(ship === null ? this.NO_QUEST : ship.questId),
            this._u32(ship === null ? this.NO_QUEST_DIFFICULTY : ship.difficulty),
            this._u32(this.UNKNOWN_TAIL_WORD),
        ]));
    }

    /** @param {PartyMemberTable} char @param {number} ready @returns {Buffer[]} */
    static _member(char, ready) {
        return [
            this._u8(this.PRESENT),
            this._str(char.char_name),
            this._u8(char.class_id),
            this._u32(char.char_level),
            this._u8(ready),
            this._u8(this.UNKNOWN_MEMBER_STATUS),
            this._familyName(char.family_name),
            this._familyId(char.family_id),
        ];
    }
}
