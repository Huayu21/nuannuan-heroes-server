import { PetBook } from "../Pets/PetBook.js";
import { Tag } from "./Tag.js";
/** @import { OwnerPetTable } from "../../Repos/Char/Tables/OwnerPetTable.js" */
/** @import { PetBookBuffTable } from "../../Repos/Db3/Tables/PetBookBuffTable.js" */
/** @import { PetBookConditionTable } from "../../Repos/Db3/Tables/PetBookConditionTable.js" */
/** @import { UsersHasPetBookBuffsTable } from "../../Repos/Char/Tables/UsersHasPetBookBuffsTable.js" */

// (the pet book buffs picked for the four slots, then the level every buff reached)
export class PetBookLevels extends Tag {
    static GUID = "F4677E25EF9235FC823D47E637F78710";
    static PRESENT = 1;
    static SLOTS = Object.freeze([0, 1, 2, 3]);
    static NO_PICK = 0xFFFFFFFF;

    /**
     * @param {number} tag the packet's wire code
     * @param {UsersHasPetBookBuffsTable[]} picks
     * @param {PetBookBuffTable[]} buffs
     * @param {PetBookConditionTable[]} conditions
     * @param {OwnerPetTable[]} pets
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, picks, buffs, conditions, pets) {
        const counts = PetBook.counts(conditions, pets);
        const isMet = conditionId => counts.filter(row => row.pet_book_condition_id === conditionId).every(row => row.count >= row.pet_count);
        const buffIds = [...new Set(buffs.map(buff => buff.buff_id))].toSorted((a, b) => a - b);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(this.SLOTS.length + 1),
            ...this.SLOTS.map(slot => this._u32(picks.find(pick => pick.slot_idx === slot)?.buff_id ?? this.NO_PICK)),
            this._cp(buffIds.length + 1),
            ...buffIds.flatMap(buffId => [
                this._u8(this.PRESENT),
                this._u32(buffId),
                this._u32(Math.max(0, ...buffs.filter(buff => buff.buff_id === buffId && isMet(buff.pet_book_condition_id)).map(buff => buff.buff_level))),
            ]),
        ]));
    }
}
