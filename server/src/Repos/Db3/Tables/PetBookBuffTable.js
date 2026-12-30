// one zh-TW PetBookBuffInfo row: a buff reaches buff_level when every slot of pet_book_condition_id is met
export class PetBookBuffTable {
    /** @type {number} */ buff_id;
    /** @type {number} */ buff_level;
    /** @type {number} */ pet_book_condition_id;
}
