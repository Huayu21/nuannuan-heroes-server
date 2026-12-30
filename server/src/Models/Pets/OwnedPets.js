/** @import { PetsTable } from "../../Repos/Char/Tables/PetsTable.js" */
/** @import { OwnerPetTable } from "../../Repos/Char/Tables/OwnerPetTable.js" */
/** @import { PetTable } from "../../Repos/Db3/Tables/PetTable.js" */
/** @import { PetLevelTable } from "../../Repos/Db3/Tables/PetLevelTable.js" */

const LEVEL_COLUMNS = Object.freeze(["required_exp", "max_exp", "hp", "res_damage", "hp_recovery", "def_break", "atk_balance", "atk", "def", "critical", "res_critical"]);

// The pets of an account with what db3 says of them: PetInfo (race, grade) and the PetStatusBalanceInfo row of the pet's level.
// A pet db3 has no PetInfo of has none of them (null), a level without a row has no stats (null).
export class OwnedPets {
    /** @param {PetsTable[]} pets by id @param {PetTable[]} petInfos @param {PetLevelTable[]} petLevels @returns {OwnerPetTable[]} */
    static ofAll(pets, petInfos, petLevels) {
        return pets.map(OwnedPets.withInfoOf(petInfos, petLevels));
    }

    /** @param {PetsTable | null} pet @param {PetTable[]} petInfos @param {PetLevelTable[]} petLevels @returns {OwnerPetTable | null} */
    static of(pet, petInfos, petLevels) {
        return pet === null ? null : OwnedPets.withInfoOf(petInfos, petLevels)(pet);
    }

    // PetsTable -> OwnerPetTable
    static withInfoOf(petInfos, petLevels) {
        const infoById = new Map(petInfos.map(info => [info.pet_info_id, info]));
        const levelByKey = new Map(petLevels.map(level => [`${level.stat_type}|${level.pet_level}`, level]));
        return /** @param {PetsTable} pet */ pet => {
            const info = infoById.get(pet.pet_info_id) ?? null;
            const level = info === null ? null : levelByKey.get(`${info.stat_type}|${pet.pet_level}`) ?? null;
            return { ...pet, race: info?.race ?? null, grade: info?.grade ?? null, ...Object.fromEntries(LEVEL_COLUMNS.map(column => [column, level?.[column] ?? null])) };
        };
    }
}
