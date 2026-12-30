import { PetBook } from "../Pets/PetBook.js";
import { Tag } from "./Tag.js";
/** @import { OwnerPetTable } from "../../Repos/Char/Tables/OwnerPetTable.js" */
/** @import { PetBookConditionTable } from "../../Repos/Db3/Tables/PetBookConditionTable.js" */

// (how many of the account's pets meet each pet book condition)
export class PetBookCounts extends Tag {
    static GUID = "44615B55A8C239AAAB7CC5D01CEA3DDA";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {PetBookConditionTable[]} conditions @param {OwnerPetTable[]} pets @returns {Buffer} the frame bytes */
    static serial(tag, conditions, pets) {
        const sorted = conditions.toSorted((a, b) => a.pet_book_condition_id - b.pet_book_condition_id || a.slot_no - b.slot_no);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(sorted.length + 1),
            ...PetBook.counts(sorted, pets).flatMap(row => [this._u8(this.PRESENT), this._u32(row.pet_book_condition_id), this._u32(row.slot_no), this._u32(row.count)]),
        ]));
    }
}
