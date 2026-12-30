// one row of chars_has_quests in an activity schema: how many times a char played a quest since the schema was last reset
export class CharsHasQuestsTable {
    /** @type {bigint} */ char_id;
    /** @type {string} */ quest_key;
    /** @type {number} */ play_count;
}
