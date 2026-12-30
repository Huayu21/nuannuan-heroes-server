import { CharLookModel } from "../Char/CharLookModel.js";
import { CostumeTag } from "./CostumeTag.js";
/** @import { CharAppearanceTable } from "../../Repos/Char/Tables/CharAppearanceTable.js" */
/** @import { ItemsTable } from "../../Repos/Item/Tables/ItemsTable.js" */

export class CharLook extends CostumeTag {
    static GUID = "041BB743A1E23C5AABE8A9DB494E1F44";

    /** the items its look reads @param {CharAppearanceTable} char @returns {bigint[]} */
    static itemIds(char) {
        return this.Model.itemIds(char);
    }

    /**
     * @param {number} tag the packet's wire code @param {CharAppearanceTable} char @param {ItemsTable[]} items the items of its look
     * @param {{ totalAtkLimitOver: number, weaponLevel: number | null }} weaponEffectBasis what its weapon's highest effect comes from
     * @param {number} crystalState the worn ornament crystal's OrnamentIndex, CharAppearance.NO_CRYSTAL = none
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, char, items, weaponEffectBasis, crystalState) {
        const look = new this.Model(char, items, weaponEffectBasis);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(this.PRESENT),
            this._costumeWithCrystal(look.current(), crystalState),
            this._u8(this.PRESENT),
            this._costume(look.base()),
        ]));
    }

    static Model = CharLookModel;
}
