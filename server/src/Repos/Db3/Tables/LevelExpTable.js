// a LevelUpExpInfo row: the exp a char needs to leave char_level (per level, not cumulative)
export class LevelExpTable {
    /** @type {number} */ char_level;
    /** @type {bigint} */ required_exp;
    /** @type {boolean} */ is_disabled; // the row is not zh-TW (Feature 'Disable': from the level cap on)
}
