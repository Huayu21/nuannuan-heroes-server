// the boot-language EnhanceInfo / EnhanceAccessoryInfo row of an enhance type and level: what one enhance to that level costs
export class EnhanceRecipeTable {
    /** @type {string} */ enhance_type_key;
    /** @type {number} */ enhance_level;
    /** @type {boolean} */ is_accessory;
    /** @type {{ item_class_key: string, quantity: number }[]} */ materials;
    /** @type {number} */ gold;
    /** @type {number} */ ap;
    /** @type {string | null} */ fail_bonus_type;
}
