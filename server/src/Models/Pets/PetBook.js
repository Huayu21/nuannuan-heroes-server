/** @import { OwnerPetTable } from "../../Repos/Char/Tables/OwnerPetTable.js" */
/** @import { PetBookConditionTable } from "../../Repos/Db3/Tables/PetBookConditionTable.js" */

// the pet book: how many of an account's pets meet a condition
export class PetBook {
    /**
     * @param {PetBookConditionTable[]} conditions
     * @param {OwnerPetTable[]} pets
     * @returns {(PetBookConditionTable & { count: number })[]} the conditions with their counts
     */
    static counts(conditions, pets) {
        return conditions.map(condition => ({
            ...condition,
            count: pets.filter(pet => (condition.min_pet_level === null || pet.pet_level >= condition.min_pet_level)
                && (condition.grade === null || pet.grade === condition.grade)
                && (condition.race === null || pet.race === condition.race)
                && (condition.pet_info_ids === null || condition.pet_info_ids.includes(pet.pet_info_id))).length,
        }));
    }
}
