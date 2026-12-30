// one row of chars_has_quests
export class CharsHasQuestsTable {
    /** @type {bigint} */ char_id;
    /** @type {string} */ quest_key;
    /** @type {number} */ clear_count;
    /** @type {number} */ newbie_support_buff_count;
    /** @type {boolean} */ is_unlocked;
    /** @type {boolean} */ is_revealed;
    /** @type {bigint | null} */ last_played_at;
}
