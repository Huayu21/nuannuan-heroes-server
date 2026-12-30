// one HeroPathProgressInfo row: a step of the hero path and the char level it starts at
export class HeroPathProgressTable {
    /** @type {number} */ season;
    /** @type {number} */ progress_index;
    /** @type {number} */ char_level;
    /** @type {string | null} */ goal;
    /** @type {number | null} */ skip_group_id;
    /** @type {number | null} */ skip_order;
}
