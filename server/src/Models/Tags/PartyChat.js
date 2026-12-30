import { Tag } from "./Tag.js";
/** @import { FamilyTable } from "../../Repos/User/Tables/FamilyTable.js" */

// (a line of party chat, to every member with the sender)
export class PartyChat extends Tag {
    static GUID = "6C71D094D7853D1AAEE1664A1B33AAA6";
    static PRESENT = 1;
    static NO_TAIL_TEXT = null;

    /**
     * @param {number} tag the packet's wire code
     * @param {{ senderName: string, text: string, tailFlag: number, tailText: string | null, tailValue: number }} line as the client sent it
     * @param {FamilyTable} family the sender's
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, line, family) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._str(line.senderName),
            this._familyName(family.family_name),
            this._familyId(family.family_id),
            this._str(line.text),
            this._u8(line.tailFlag),
            this._str(this.NO_TAIL_TEXT),
            this._u32(line.tailValue),
        ]));
    }
}
