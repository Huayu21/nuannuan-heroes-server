// one HeroPathPresetInfo row: an item a hero path pick gives the class on the weapon type (0 = every weapon type)
export class HeroPathPresetTable {
    /** @type {string} */ class_restriction_key;
    /** @type {number} */ weapon_type;
    /** @type {string} */ item_class_ex;
    /** @type {number} */ item_count;
    /** @type {number[]} */ colours;
}
