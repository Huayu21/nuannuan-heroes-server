import { Tag } from "./Tag.js";
/** @import { FamilyTable } from "../../Repos/User/Tables/FamilyTable.js" */

// (a line of guild chat, to every online member with the sender)
export class GuildChat extends Tag {
    static GUID = "F2393131E65932A596D71D0768FE47A7";
    static PRESENT = 1;
    static TAIL_PLAIN = 0;

    /**
     * @param {number} tag the packet's wire code
     * @param {{ senderName: string, text: string, tail: number }} line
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
            this._u32(line.tail),
        ]));
    }
}
