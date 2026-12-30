// one row of chars_has_storylines
export class CharsHasStorylinesTable {
    /** @type {bigint} */ char_id;
    /** @type {string} */ storyline_key;
    /** @type {string | null} */ phase;
    /** @type {number} */ story_state;
    /** @type {string | null} */ goal_text_key;
    /** @type {bigint | null} */ completed_at;
}
