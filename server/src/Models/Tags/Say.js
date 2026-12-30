import { Tag } from "./Tag.js";
/** @import { FamilyTable } from "../../Repos/User/Tables/FamilyTable.js" */

// (a village chat line); the request's word comes back in the second tail word
export class Say extends Tag {
    static GUID = "63D66D5F5DDF3C0DAD6681809703F280";
    static PRESENT = Buffer.from([1]);
    static FIRST_TAIL = 0;
    static WORD = 0x3; // a normal client say's own word (a server-built line uses it)

    /**
     * @param {number} tag the packet's wire code
     * @param {string} senderName
     * @param {FamilyTable} family
     * @param {string} message
     * @param {number} sayWord the u32 of the request
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, senderName, family, message, sayWord) {
        return this._frame(tag, Buffer.concat([
            this.PRESENT,
            this._str(senderName),
            this._familyName(family.family_name),
            this._familyId(family.family_id),
            this._str(message),
            this._u32(this.FIRST_TAIL),
            this._u32(sayWord),
        ]));
    }
}
