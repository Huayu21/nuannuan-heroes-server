// one row of users_has_expedition_missions
export class UsersHasExpeditionMissionsTable {
    /** @type {number} */ user_id;
    /** @type {number} */ slot_no;
    /** @type {string} */ mission_key;
    /** @type {number} */ mission_state;
    /** @type {bigint | null} */ ends_at;
    /** @type {number} */ expedition_points;
    /** @type {string[]} */ condition_keys;
}
