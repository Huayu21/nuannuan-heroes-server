import { Tag } from "./Tag.js";
/** @import { FamilyTable } from "../../Repos/User/Tables/FamilyTable.js" */

export class Megaphone extends Tag {
    static GUID = "37BE1B9F6F5B3ED982EE4B9E4779144C";
    static PRESENT = 1;
    static FIRST_TAIL = 0;
    static WORD = 0; // a server-built line's word

    /**
     * @param {number} tag the packet's wire code
     * @param {{ isBlessphone: number, isChannel: number, message: string | null, word: number }} line
     * @param {string} senderName
     * @param {FamilyTable | null} family
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, line, senderName, family) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(line.isBlessphone),
            this._u8(line.isChannel),
            this._str(senderName),
            this._familyName(family?.family_name ?? null),
            this._familyId(family?.family_id ?? null),
            this._u32(this.FIRST_TAIL),
            this._str(line.message),
            this._u32(line.word),
        ]));
    }
}
