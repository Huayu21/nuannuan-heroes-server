// one HeroPathSkillRankUpInfo row: the rank a skill reaches for the class on the weapon type (0 = every weapon type) from the level on
export class HeroPathSkillRankUpTable {
    /** @type {string} */ class_restriction_key;
    /** @type {number} */ weapon_type;
    /** @type {number} */ char_level;
    /** @type {string} */ skill_key;
    /** @type {number} */ skill_rank;
}
