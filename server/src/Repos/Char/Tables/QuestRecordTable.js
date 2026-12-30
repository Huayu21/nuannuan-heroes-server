export class QuestRecordTable {
    /** @type {string} */ quest_key;
    /** @type {number} */ clear_count;
    /** @type {number} */ newbie_support_buff_count;
    /** @type {boolean} */ is_unlocked;
    /** @type {boolean} */ is_revealed;
    /** @type {number} */ play_count;
    /** @type {number} */ play_limit;
    /** @type {bigint | null} */ last_played_at;
    /** @type {number | null} */ quest_set;
    /** @type {boolean} */ is_suicide_squad;
    /** @type {string[]} */ bonus_box_keys;
    /** @type {number} */ percent;
}
