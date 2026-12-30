// one SkillRankInfo row: a rank of a skill, disabled outside zh-TW or with RequiredAP -1
export class SkillRankTable {
    /** @type {string} */ skill_key;
    /** @type {number} */ skill_rank;
    /** @type {number} */ min_level;
    /** @type {number} */ required_ap;
    /** @type {boolean} */ is_disabled;
}
