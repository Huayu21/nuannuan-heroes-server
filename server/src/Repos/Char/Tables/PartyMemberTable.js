export class PartyMemberTable {
    /** @type {bigint} */ id;
    /** @type {number} */ user_id;
    /** @type {string} */ char_name;
    /** @type {number} */ class_id;
    /** @type {number} */ char_level;
    /** @type {bigint} */ family_id;
    /** @type {string | null} */ family_name; // null = none
    /** @type {bigint | null} */ guild_id;
    /** @type {string | null} */ guild_name;
    /** @type {bigint} */ user_created_at; // unix ms, the account's
    /** @type {bigint | null} */ user_returned_at; // unix ms, the account's return state began, null = never
    /** @type {number} */ care_mark_flags; // worked out by CareMark, not a column
}
