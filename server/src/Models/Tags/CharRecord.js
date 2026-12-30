import { CharLookModel } from "../Char/CharLookModel.js";
import { CharRecordTag } from "./CharRecordTag.js";
/** @import { CharAppearanceTable } from "../../Repos/Char/Tables/CharAppearanceTable.js" */
/** @import { ItemsTable } from "../../Repos/Item/Tables/ItemsTable.js" */

// (the char's own record; requestKey 0 = an unrequested refresh)
export class CharRecord extends CharRecordTag {
    static GUID = "850B52D239C03887AF96E912D6637038";
    static NO_REQUEST = 0n;

    /**
     * @param {number} tag the packet's wire code
     * @param {bigint} requestKey
     * @param {CharAppearanceTable} char
     * @param {ItemsTable[]} items the items of its look
     * @param {{ totalAtkLimitOver: number, weaponLevel: number | null }} weaponEffectBasis what its weapon's highest effect comes from
     * @param {number} titleCount
     * @param {object | null} pet the summoned pet
     * @param {object | null} mate the selected mate
     * @param {number} now unix ms (the pet's snapshot)
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, requestKey, char, items, weaponEffectBasis, titleCount, pet, mate, now) {
        const look = new CharLookModel(char, items, weaponEffectBasis);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u64(requestKey),
            this._u8(this.PRESENT),
            this._charRecord(char, this._costume(look.current()), look.base(), titleCount, pet, mate, now),
        ]));
    }
}
