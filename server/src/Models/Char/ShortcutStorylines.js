/** @import { CharsHasStorylinesTable } from "../../Repos/Char/Tables/CharsHasStorylinesTable.js" */

const FINISHED_STATE = 1;

// The storylines the gear popup's shortcuts wait on (ConnectCategoryInfo.RequiredStoryline: enhance, combine, skill awakening, the
// enchant / spirit slots, refine) listed finished for every char, as the login lists a finished one (no phase, state 1,
// no goal): filled in when the list is sent, the char's stored rows left as they are.
export class ShortcutStorylines {
    /**
     * the char's storyline list with each shortcut storyline finished (its stored row replaced, or added)
     * @param {CharsHasStorylinesTable[]} storylines the char's rows not completed @param {string[]} shortcutKeys
     * @returns {{ storyline_key: string, phase: string | null, story_state: number, goal_text_key: string | null }[]}
     */
    static withShortcutsFinished(storylines, shortcutKeys) {
        const keys = new Set(shortcutKeys);
        return [
            ...storylines.filter(row => !keys.has(row.storyline_key)),
            ...shortcutKeys.map(key => ({ storyline_key: key, phase: null, story_state: FINISHED_STATE, goal_text_key: null })),
        ];
    }
}
