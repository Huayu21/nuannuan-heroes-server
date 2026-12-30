// one StoryLineInfo row
export class StorylineInfoTable {
    /** @type {string} */ storyline_key;
    /** @type {string} */ category;
    /** @type {boolean} */ is_auto_reveal;
    /** @type {boolean} */ is_force_sync;
    /** @type {number} */ reward_gold;
    /** @type {number} */ reward_exp;
    /** @type {number} */ reward_ap;
    /** @type {number} 0 = none */ reward_title;
    /** @type {string | null} */ reward_item;
    /** @type {number} */ reward_item_count;
    /** @type {string | null} */ reward_skill;
    /** @type {number} */ reward_skill_rank;
}
