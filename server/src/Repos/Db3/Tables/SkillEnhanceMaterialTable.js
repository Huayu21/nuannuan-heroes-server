// a SkillEnhanceMaterialInfo row: what one fed erg crystal adds (type 0: the success ratio, type 1: the ratio limit)
export class SkillEnhanceMaterialTable {
    /** @type {string} */ item_class_key;
    /** @type {number} */ type;
    /** @type {number} */ min_increase_ratio;
    /** @type {number} */ max_increase_ratio;
}
