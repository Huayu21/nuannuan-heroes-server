import { Tag } from "./Tag.js";

// (a char is invited to a party)
export class PartyInvite extends Tag {
    static GUID = "5C317D8D331F34AFB0E08541E7417335";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {string} leaderName @param {bigint} partyId @returns {Buffer} the frame bytes */
    static serial(tag, leaderName, partyId) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._str(leaderName), this._u64(partyId)]));
    }
}
