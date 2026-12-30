/** @import { PetTable } from "../../Repos/Db3/Tables/PetTable.js" */
/** @import { PetLevelTable } from "../../Repos/Db3/Tables/PetLevelTable.js" */
/** @import { PetSkillTable } from "../../Repos/Db3/Tables/PetSkillTable.js" */

/** @typedef {{ pet_skill_id: number, slot_no: number, skill_value: number }} PetSkillRow a pets_has_skills row of a pet */
/** @typedef {{ pet_info_id: number, pet_name: string, pet_level: number, exp: number, hunger: number, active_seconds_left: number, skills: PetSkillRow[] }} SeedPet */

const FEATURE_LIST_MARK = "DevTest";
const GRADE_HIGH = 4;
const GRADE_RARE = 3;
const AUTO_SKILL_SLOT = 0;
const AUTO_SKILL_VALUE = 1;
const LEARNED_SKILL_VALUE = 10;
const RACE = Object.freeze({ GREMLIN: 1, BEAR: 2, WOLF: 3, GNOLL: 4, CHICKEN: 6, PUPPY: 8 });
// PetSkillInfo SkillID by SkillType (and SkillLevel); ROOTING and ROOTING_PLAIN are the same row under two ids
const PET_SKILL = Object.freeze({
    ROOTING: 1, HP_RECOVERY: 2, DEF_BUFF_1: 4, DEF_BUFF_2: 5, HUNGER_MID: 6, HUNGER_HIGH: 7, HP_LOW: 13,
    AGGRO_1: 14, AGGRO_2: 15, HEALING_1: 17, HEALING_2: 18, INVINCIBLE_1: 20, INVINCIBLE_2: 21,
    WOLF_RUSH: 23, WOLF_HOWLING_COOPERATE_1: 24, WOLF_HOWLING_COOPERATE_2: 25, WOLF_HOWLING_WIND_1: 27, WOLF_HOWLING_WIND_2: 28,
    WOLF_DASH_1: 30, WOLF_DASH_2: 31, MINING: 34, LOOTING_ORE: 35,
    CHIEFTAIN_HAMMER_HORIZONTAL: 36, CHIEFTAIN_HAMMER_DIAGONAL: 37, CHIEFTAIN_HAMMER_VERTICAL_SPECIAL: 38,
    INVINCIBLE_ALL: 44, ROOTING_PLAIN: 45,
});
// the learned values off the usual 10 (the gnoll's hammers)
const LEARNED_VALUE_BY_SKILL = new Map([[PET_SKILL.CHIEFTAIN_HAMMER_DIAGONAL, 20], [PET_SKILL.CHIEFTAIN_HAMMER_VERTICAL_SPECIAL, 30]]);

// The seed's pets: every account holds one pet of every kind its pet book shows, at the top level of its stat type, full
// (PetInfo MaxHunger, MaxActiveTime). A pet's skill rows: its learned skills (slots 1..), then the three auto rows every pet
// carries. db3 has no pet -> skill table: the learned skills follow PetInfo Race and ItemGrade over the race families of
// PetSkillInfo (race families, ItemGrade 3 -> SkillLevel 2); every grade 4 pet
// carries the same four.
export class SeedPets {
    static AUTO_SKILL_IDS = Object.freeze([PET_SKILL.HUNGER_MID, PET_SKILL.HUNGER_HIGH, PET_SKILL.HP_LOW]);

    /**
     * the pet book shows the pet: a feature list (DevTest||koKR||zhTW...) names the build's mark; any other value names the
     * pet book group the pet shows in, for every build
     * @param {PetTable} pet @param {string} mark
     */
    static isInPetBook(pet, mark) {
        if (pet.pet_book === null) return false;
        const marks = pet.pet_book.split("||");
        return marks.includes(FEATURE_LIST_MARK) ? marks.includes(mark) : true;
    }

    /** the learned skill ids of a pet, in slot order @param {PetTable} pet @returns {number[] | null} null: no rule for the pet */
    static learnedSkillIdsOf(pet) {
        if (pet.grade === GRADE_HIGH) return [PET_SKILL.INVINCIBLE_ALL, PET_SKILL.ROOTING_PLAIN, PET_SKILL.MINING, PET_SKILL.HP_RECOVERY];
        const isRare = pet.grade === GRADE_RARE;
        switch (pet.race) {
            case RACE.GREMLIN: return [PET_SKILL.ROOTING, isRare ? PET_SKILL.DEF_BUFF_2 : PET_SKILL.DEF_BUFF_1];
            case RACE.BEAR: return isRare ? [PET_SKILL.AGGRO_2, PET_SKILL.HEALING_2, PET_SKILL.INVINCIBLE_2] : [PET_SKILL.AGGRO_1, PET_SKILL.HEALING_1, PET_SKILL.INVINCIBLE_1];
            case RACE.WOLF: return isRare
                ? [PET_SKILL.WOLF_RUSH, PET_SKILL.WOLF_HOWLING_COOPERATE_2, PET_SKILL.WOLF_HOWLING_WIND_2, PET_SKILL.WOLF_DASH_2]
                : [PET_SKILL.WOLF_RUSH, PET_SKILL.WOLF_HOWLING_COOPERATE_1, PET_SKILL.WOLF_HOWLING_WIND_1, PET_SKILL.WOLF_DASH_1];
            case RACE.GNOLL: return [PET_SKILL.MINING, PET_SKILL.LOOTING_ORE, PET_SKILL.CHIEFTAIN_HAMMER_HORIZONTAL, PET_SKILL.CHIEFTAIN_HAMMER_DIAGONAL, PET_SKILL.CHIEFTAIN_HAMMER_VERTICAL_SPECIAL];
            case RACE.CHICKEN: return [PET_SKILL.LOOTING_ORE];
            case RACE.PUPPY: return [PET_SKILL.ROOTING_PLAIN];
            default: return null;
        }
    }

    /**
     * the pets every account is seeded with, by PetInfo id; a pet of the book without a skill rule, or a rule naming a skill
     * PetSkillInfo does not have, is an error
     * @param {PetTable[]} pets @param {PetLevelTable[]} petLevels @param {PetSkillTable[]} petSkills @param {string} mark
     * @returns {SeedPet[]}
     */
    static petsOf(pets, petLevels, petSkills, mark) {
        return pets.filter(pet => SeedPets.isInPetBook(pet, mark)).map(pet => SeedPets.petOf(pet, petLevels, petSkills)).toSorted((a, b) => a.pet_info_id - b.pet_info_id);
    }

    /**
     * one pet as the seed writes it: the top level of its stat type, full, its learned skills and the auto rows; a pet without a
     * skill rule, or a rule naming a skill PetSkillInfo does not have, is an error
     * @param {PetTable} pet @param {PetLevelTable[]} petLevels @param {PetSkillTable[]} petSkills
     * @returns {SeedPet}
     */
    static petOf(pet, petLevels, petSkills) {
        const skillIds = new Set(petSkills.map(skill => skill.pet_skill_id));
        const topLevelOf = new Map();
        for (const level of petLevels) topLevelOf.set(level.stat_type, Math.max(topLevelOf.get(level.stat_type) ?? 0, level.pet_level));
        const learned = SeedPets.learnedSkillIdsOf(pet);
        if (learned === null) throw new Error(`pet ${pet.pet_info_id} (race ${pet.race}, grade ${pet.grade}) has no skill rule`);
        const skills = [
            ...learned.map((petSkillId, at) => ({ pet_skill_id: petSkillId, slot_no: at + 1, skill_value: LEARNED_VALUE_BY_SKILL.get(petSkillId) ?? LEARNED_SKILL_VALUE })),
            ...SeedPets.AUTO_SKILL_IDS.map(petSkillId => ({ pet_skill_id: petSkillId, slot_no: AUTO_SKILL_SLOT, skill_value: AUTO_SKILL_VALUE })),
        ];
        const unknown = skills.find(skill => !skillIds.has(skill.pet_skill_id));
        if (unknown !== undefined) throw new Error(`pet ${pet.pet_info_id}: PetSkillInfo has no skill ${unknown.pet_skill_id}`);
        const topLevel = topLevelOf.get(pet.stat_type);
        if (topLevel === undefined) throw new Error(`pet ${pet.pet_info_id}: PetStatusBalanceInfo has no stat type ${pet.stat_type}`);
        return { pet_info_id: pet.pet_info_id, pet_name: pet.item_class, pet_level: topLevel, exp: 0, hunger: pet.max_hunger, active_seconds_left: pet.max_active_seconds, skills };
    }
}
