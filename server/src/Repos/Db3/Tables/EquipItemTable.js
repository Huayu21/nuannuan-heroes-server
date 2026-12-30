// the first zh-TW EquipItemInfo row of an equipment class with its SetItemInfo.SetID and ItemTuningGroupInfo.TuningGroup: what it gives its wearer
export class EquipItemTable {
    /** @type {string} */ item_class_key;
    /** @type {string} */ equip_class_key;
    /** @type {string | null} */ quality_type_key;
    /** @type {string | null} */ enhance_type_key;
    /** @type {string | null} */ set_key;
    /** @type {string | null} */ tuning_group_key;
    /** @type {number} */ max_durability;
    /** @type {number | null} */ costume_type;
    /** @type {number} */ armor_hp;
    /** @type {number} */ atk;
    /** @type {number} */ atk_speed;
    /** @type {number} */ critical;
    /** @type {number} */ balance;
    /** @type {number} */ matk;
    /** @type {number} */ def;
    /** @type {number} */ res_critical;
    /** @type {number} */ str;
    /** @type {number} */ dex;
    /** @type {number} */ int;
    /** @type {number} */ will;
    /** @type {number} */ luck;
    /** @type {number} */ hp;
    /** @type {number} */ stamina;
    /** @type {number} */ town_speed;
    /** @type {number} */ atk_limit_over;
    /** @type {number} */ atk_absolute;
    /** @type {number} */ immunity;
    /** @type {number} */ damage_reflect;
}
