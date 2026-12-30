import { Tag } from "./Tag.js";
/** @import { PartyMemberTable } from "../../Repos/Char/Tables/PartyMemberTable.js" */

// (a party's promotion, the chat line of an advertised ship: its leader and the leader's family, the ship's title, kind, size and quest)
export class PartyPromotion extends Tag {
    static GUID = "AB6A8D6DC4A03E639246C16CAD83F908";
    static PRESENT = 1;
    static UNKNOWN_FLAG_AFTER_PARTY_ID = 1;
    static UNKNOWN_LAST_FLAG = 0;
    static NORMAL_PARTY = 1;
    static NO_QUEST = "";

    /**
     * @param {number} tag the packet's wire code
     * @param {{ partyId: string | bigint, title: string, capacity: number, ship: { questId: string } | null }} party a PartyTopic party
     * @param {PartyMemberTable} leader
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, { partyId, title, capacity, ship }, leader) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u64(BigInt(partyId)),
            this._u8(this.UNKNOWN_FLAG_AFTER_PARTY_ID),
            this._str(leader.char_name),
            this._familyName(leader.family_name),
            this._familyId(leader.family_id),
            this._str(title),
            this._u32(this.NORMAL_PARTY),
            this._u32(capacity),
            this._str(ship === null ? this.NO_QUEST : ship.questId),
            this._u8(this.UNKNOWN_LAST_FLAG),
        ]));
    }
}
