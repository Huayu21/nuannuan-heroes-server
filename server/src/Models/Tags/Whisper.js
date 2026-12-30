import { Tag } from "./Tag.js";
/** @import { FamilyTable } from "../../Repos/User/Tables/FamilyTable.js" */

export class Whisper extends Tag {
    static GUID = "87C71F610AEE3483BF2FA831F3C9CC2C";
    static PRESENT = 1;
    static WORD = 0; // the word a server-built s2c whisper line uses

    /**
     * @param {number} tag the packet's wire code
     * @param {string} senderName
     * @param {FamilyTable | null} family
     * @param {string | null} message
     * @param {number} word
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, senderName, family, message, word) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._str(senderName),
            this._familyName(family?.family_name ?? null),
            this._familyId(family?.family_id ?? null),
            this._str(message),
            this._u32(word),
        ]));
    }
}
