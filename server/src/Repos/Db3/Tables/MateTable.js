// a boot-language MateInfo row
export class MateTable {
    /** @type {number} */ mate_id;
    /** @type {string} */ skill_key; // SkillID, the mate's own skill ("skill_mate_...")
    /** @type {number[]} */ skill_group_ids; // MateSkillGroup "1;2"
    /** @type {number} */ atk;
    /** @type {number} */ balance;
    /** @type {number} */ critical;
    /** @type {number} */ crit_factor;
    /** @type {number} */ atk_absolute;
    /** @type {number} */ motion_speed;
    /** @type {number} */ player_stat_percent; // share of the owner's ATK (MATK) / Critical
}
