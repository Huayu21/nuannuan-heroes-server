// one HeroPathStatusEffectInfo row: a status effect the class has on the weapon type (0 = every weapon type) at the progress
export class HeroPathStatusEffectTable {
    /** @type {number} */ progress_index;
    /** @type {string} */ class_restriction_key;
    /** @type {number} */ weapon_type;
    /** @type {string} */ status_effect_key;
    /** @type {number} */ effect_level;
}
