// a boot-language AbilityChange row: one ability a tuning group's item may be changed to, with the materials the change takes
export class AbilityChangeTable {
    /** @type {number} */ ability_change_id;
    /** @type {number} */ ability_id;
    /** @type {number} */ tuning_material_id;
    /** @type {string | null} */ tuning_group_key;
}
