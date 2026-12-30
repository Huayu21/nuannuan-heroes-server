// one row of pets: a pet instance of an account (id is the wire petUid)
export class PetsTable {
    /** @type {bigint} */ id;
    /** @type {number} */ user_id;
    /** @type {number} */ pet_info_id;
    /** @type {string} */ pet_name;
    /** @type {number} */ pet_level;
    /** @type {number} */ exp;
    /** @type {number} */ hunger;
    /** @type {number} */ active_seconds_left;
    /** @type {{ pet_skill_id: number, slot_no: number, skill_value: number }[]} */ skills;
}
