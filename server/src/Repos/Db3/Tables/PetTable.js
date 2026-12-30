// a PetInfo row
export class PetTable {
    /** @type {number} */ pet_info_id;
    /** @type {number} */ race;
    /** @type {number} */ grade; // ItemGrade
    /** @type {number} */ stat_type; // StatBalanceType: the PetStatusBalanceInfo rows of the pet
    /** @type {number} */ max_active_seconds; // MaxActiveTime
    /** @type {string} */ item_class; // ItemClass: the pet_create item, the pet's name
    /** @type {number} */ max_hunger; // MaxHunger
    /** @type {string | null} */ pet_book; // ShowingPetBook: a "||" list of feature marks, or the pet book group the pet shows in
}
