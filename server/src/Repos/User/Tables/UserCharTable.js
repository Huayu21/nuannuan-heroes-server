// one live char of an account (UserRepo.selectUserCharsAsync): its users_has_chars row and when its deleting started
export class UserCharTable {
    /** @type {bigint} */ char_id;
    /** @type {number} */ user_id;
    /** @type {number} */ sort_order;
    /** @type {bigint | null} */ deleting_at;
}
