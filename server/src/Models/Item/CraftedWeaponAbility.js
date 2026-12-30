// The ability a weapon of level 90 and up carries when a craft makes it or a shop sells it (owner ruling 2026-12-15): 致命武器 LV5 (S4),
// AbilityClassInfo ability_atk_s4ep1_cri_factor_increase_lv5_9. Such a weapon is one in an ItemTuningGroupInfo weapon group (90_Weapon .. 125_Weapon).
export class CraftedWeaponAbility {
    static ABILITY_ID = 3101329;
    static WEAPON_TUNING_GROUP_SUFFIX = "_Weapon";

    /**
     * the val a made or bought item is given: a weapon of a weapon tuning group with the ability, any other item as it is
     * @param {object} val items.val @param {string} itemClass @param {{ item_class_key: string, tuning_group_key: string | null }[]} equipItems
     * @returns {object}
     */
    static valOf(val, itemClass, equipItems) {
        const tuningGroup = equipItems.find(row => row.item_class_key === itemClass)?.tuning_group_key ?? null;
        if (tuningGroup === null || !tuningGroup.endsWith(CraftedWeaponAbility.WEAPON_TUNING_GROUP_SUFFIX)) return val;
        return { ...val, ability: CraftedWeaponAbility.ABILITY_ID };
    }
}
