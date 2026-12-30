// one zh-TW PetConditionalInfo slot of a condition a zh-TW PetBookBuffInfo row uses: met by pet_count matching pets (null = any)
export class PetBookConditionTable {
    /** @type {number} */ pet_book_condition_id;
    /** @type {number} */ slot_no;
    /** @type {number | null} */ min_pet_level;
    /** @type {number | null} */ grade;
    /** @type {number | null} */ race;
    /** @type {number[] | null} */ pet_info_ids;
    /** @type {number} */ pet_count;
}
