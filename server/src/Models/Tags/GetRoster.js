import { CharLookModel } from "../Char/CharLookModel.js";
import { characterIdHex } from "../Char/Ids.js";
import { CharRecordTag } from "./CharRecordTag.js";
/** @import { UsersTable } from "../../Repos/User/Tables/UsersTable.js" */
/** @import { UserCharAppearanceTable } from "../../Repos/Char/Tables/UserCharAppearanceTable.js" */
/** @import { ItemsTable } from "../../Repos/Item/Tables/ItemsTable.js" */

// (the characters of an account on the character select)
export class GetRoster extends CharRecordTag {
    static GUID = "B6EC7D5CA9E8310B850BA0C7DEC41646";
    static UNKNOWN_WORD_A = 0;
    static UNKNOWN_WORD_B = 1;
    static NO_FAMILY_ID = null;
    static NO_FAMILY_NAME = null;
    static FOOTER_WORD = 33;
    static FOOTER_ID = 0n;
    static FOOTER_TEXT = "";
    static FRESH_FOOTER_TEXT = null;
    static FOOTER_WORD_2 = 0;
    static WORD_PER_CHARACTER = 0;

    /** the footer text: null while every char is still as created @param {{ char_level: number, exp: bigint }[]} chars */
    static footerText(chars) {
        return chars.every(char => char.char_level === 1 && BigInt(char.exp) === 0n) ? this.FRESH_FOOTER_TEXT : this.FOOTER_TEXT;
    }

    /** the items the looks of these chars read @param {UserCharAppearanceTable[]} chars @returns {bigint[]} */
    static itemIds(chars) {
        return chars.flatMap(char => CharLookModel.itemIds(char));
    }

    /**
     * @param {number} tag the packet's wire code
     * @param {UsersTable} user
     * @param {(UserCharAppearanceTable & { required_exp: bigint })[]} chars in character select order, each with the exp its level needs
     * @param {ItemsTable[]} items the items of their looks
     * @param {Map<bigint, { totalAtkLimitOver: number, weaponLevel: number | null }>} weaponEffectBases what each char's weapon's highest effect comes from, by char id
     * @param {Map<bigint, object | null>} pets the summoned pet by char id
     * @param {Map<bigint, object | null>} mates the selected mate by char id
     * @param {number} now unix ms (a pet's snapshot)
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, user, chars, items, weaponEffectBases, pets, mates, now) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(chars.length + 1),
            ...chars.map(char => this._entry(user, char, items, weaponEffectBases.get(char.id), pets.get(char.id), mates.get(char.id), now)),
            this._u32(this.FOOTER_WORD),
            this._u64(this.FOOTER_ID),
            this._str(this.footerText(chars)),
            this._u32(this.FOOTER_WORD_2),
            this._cp(chars.length + 1),
            ...chars.map(() => this._u32(this.WORD_PER_CHARACTER)),
            this._familyName(user.family_name),
        ]));
    }

    static _entry(user, char, items, weaponEffectBasis, pet, mate, now) {
        const look = new CharLookModel(char, items, weaponEffectBasis);
        return Buffer.concat([
            this._u8(this.PRESENT),
            this._idHex(characterIdHex(char.id)),
            this._u32(user.id),
            this._str(char.char_name),
            this._u32(Number(char.created_at / 1000n)),
            this._u8(char.class_id),
            this._u32(char.char_level),
            this._u64(char.exp),
            this._u64(char.required_exp),
            this._u32(char.exp_today),
            this._u32(this.UNKNOWN_WORD_A),
            this._u32(this.UNKNOWN_WORD_B),
            this._u8(this.PRESENT),
            this._rosterCostume(look.roster(true)),
            this._u8(this.PRESENT),
            this._rosterCostume(look.roster(false)),
            this._charTail(char, user, this.NO_FAMILY_ID, this.NO_FAMILY_NAME, pet, mate, now),
        ]);
    }
}
