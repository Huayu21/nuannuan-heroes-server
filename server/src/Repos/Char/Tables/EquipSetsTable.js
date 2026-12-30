/** @typedef {{ item_id: bigint, prefix_idx: number | null, suffix_idx: number | null, spirit_idx: number | null }} EquipSlot */

// one row of equip_sets
export class EquipSetsTable {
    /** @type {bigint} */ id;
    /** @type {string} */ set_name;
    /** @type {string | null} */ right_handJson;
    /** @type {string | null} */ left_handJson;
    /** @type {string | null} */ sub_weaponJson;
    /** @type {string | null} */ headJson;
    /** @type {string | null} */ upperJson;
    /** @type {string | null} */ lowerJson;
    /** @type {string | null} */ handJson;
    /** @type {string | null} */ legJson;
    /** @type {string | null} */ rhodJson;
    /** @type {string | null} */ insigniaJson;
    /** @type {string | null} */ right_fingerJson;
    /** @type {string | null} */ left_fingerJson;
    /** @type {string | null} */ earringJson;
    /** @type {string | null} */ beltJson;
    /** @type {string | null} */ charmJson;
    /** @type {string | null} */ artifactJson;
    /** @type {string | null} */ right_wristJson;
    /** @type {string | null} */ left_wristJson;
    /** @type {string | null} */ necklaceJson;
    /** @type {string | null} */ look_optionsJson;
    /** @type {string | null} */ quick_slotsJson;
}
