// chars_has_titles.title_state
export const TITLE_STATE_ACQUIRED = 2;

/**
 * the character record's title count (1053 titleCount): the char's own acquired titles + the account titles the char has
 * not acquired itself whose required level the char has reached (the set the client sums title stats over)
 * @param {{ title_id: number, title_state: number }[]} ownTitles the char's chars_has_titles rows
 * @param {{ title_id: number, required_level: number }[]} accountTitles the account's users_has_titles db3 has, with TitleInfo.RequiredLevel
 * @param {number} charLevel
 * @returns {number}
 */
export function titleCount(ownTitles, accountTitles, charLevel) {
    return countedTitleIds(ownTitles, accountTitles, charLevel).size;
}

/** the titles titleCount counts @param {{ title_id: number, title_state: number }[]} ownTitles @param {{ title_id: number, required_level: number }[]} accountTitles @param {number} charLevel @returns {Set<number>} */
export function countedTitleIds(ownTitles, accountTitles, charLevel) {
    const ids = new Set(ownTitles.filter(title => title.title_state === TITLE_STATE_ACQUIRED).map(title => title.title_id));
    for (const title of accountTitles) if (title.required_level <= charLevel) ids.add(title.title_id);
    return ids;
}

/**
 * the title count of a Hero's Path step's record: the titles titleCount counts whose TitleInfo.RequiredLevel the char has reached
 * @param {{ title_id: number, title_state: number }[]} ownTitles @param {{ title_id: number, required_level: number }[]} accountTitles
 * @param {{ title_id: number, required_level: number }[]} titles TitleInfo @param {number} charLevel @returns {number}
 */
export function titleCountAtLevel(ownTitles, accountTitles, titles, charLevel) {
    const levelById = new Map(titles.map(title => [title.title_id, title.required_level]));
    return [...countedTitleIds(ownTitles, accountTitles, charLevel)].filter(id => levelById.has(id) && levelById.get(id) <= charLevel).length;
}
