import { CharLookModel } from "../Char/CharLookModel.js";
import { CharRecordTag } from "./CharRecordTag.js";
/** @import { CharAppearanceTable } from "../../Repos/Char/Tables/CharAppearanceTable.js" */
/** @import { ItemsTable } from "../../Repos/Item/Tables/ItemsTable.js" */

// (a character as the others in the village see it)
export class CharAppearance extends CharRecordTag {
    static GUID = "376F1A1DAEA53971AA24664D4F573C4F";
    static NO_CRYSTAL = 0xFFFFFFFF;
    static LEGENDARY_BLUE_CRYSTAL = 0;
    static SUPERIOR_BLUE_CRYSTAL = 1;
    static BLUE_CRYSTAL = 2;
    static LEGENDARY_RED_CRYSTAL = 3;
    static SUPERIOR_RED_CRYSTAL = 4;
    static RED_CRYSTAL = 5;

    /**
     * @param {number} tag the packet's wire code
     * @param {CharAppearanceTable} char
     * @param {ItemsTable[]} items the items of its look
     * @param {{ totalAtkLimitOver: number, weaponLevel: number | null }} weaponEffectBasis what its weapon's highest effect comes from
     * @param {number} titleCount
     * @param {object | null} pet the summoned pet
     * @param {object | null} mate the selected mate
     * @param {number} now unix ms (the pet's snapshot)
     * @param {number} crystalState the worn ornament crystal's OrnamentIndex, NO_CRYSTAL = none
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, char, items, weaponEffectBasis, titleCount, pet, mate, now, crystalState) {
        const look = new CharLookModel(char, items, weaponEffectBasis);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u64(char.id),
            this._u8(this.PRESENT),
            this._charRecord(char, this._costumeWithCrystal(look.current(), crystalState), look.base(), titleCount, pet, mate, now),
        ]));
    }
}
