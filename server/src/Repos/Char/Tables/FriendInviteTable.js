export class FriendInviteTable {
    /** @type {bigint} */ friend_char_id;
    /** @type {number} */ user_id;
    /** @type {string} */ char_name;
    /** @type {string} */ family_name;
    /** @type {bigint} */ family_id;
    /** @type {number} */ char_level;
    /** @type {bigint | null} */ last_logout_at;
    /** @type {string} */ invite_message;
    /** @type {bigint} */ invited_at;
}
