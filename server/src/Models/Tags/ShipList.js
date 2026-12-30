import { PartyTag } from "./PartyTag.js";
/** @import { PartyMemberTable } from "../../Repos/Char/Tables/PartyMemberTable.js" */

// (the ships of one quest still taking members)
export class ShipList extends PartyTag {
    static GUID = "C299CD8BDFA3321C919F4A49C6B9906C";
    static UNKNOWN_TAIL = 1;

    /**
     * @param {number} tag the packet's wire code
     * @param {object[]} ships PartyTopic parties with a ship
     * @param {Map<string, PartyMemberTable>} chars by topic char id
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, ships, chars) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(ships.length + 1),
            ...ships.flatMap(party => [this._u8(this.PRESENT), this._ship(party, chars)]),
            this._u8(this.UNKNOWN_TAIL),
        ]));
    }
}
