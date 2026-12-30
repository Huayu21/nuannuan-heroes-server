/** @import { CharsHasTitlesTable } from "../../Repos/Char/Tables/CharsHasTitlesTable.js" */
/** @import { TitleTable } from "../../Repos/Db3/Tables/TitleTable.js" */

// A title event (a TitleGoalInfo.Target text, e.g. "use_skill skill_x", "clearcount quest_x", "use_<item class>") moving the char's
// titles: the titles whose goal matches it are counted (CharRepo.addCharTitleCountsAsync: clamp, state, upsert in one statement);
// the rows it returns tell what moved.
export class TitleProgressRule {
    static HIDDEN = 0;
    static KNOWN = 1;
    static ACQUIRED = 2;
    static CHANGE = Object.freeze({ KNOWN: "KNOWN", PROGRESS: "PROGRESS", ACQUIRED: "ACQUIRED" });
    static _regexByPattern = new Map();

    /**
     * the titles with a goal whose goal_target_pattern (a regular expression searched in the event, anchored only by its own ^ and $) matches
     * @param {TitleTable[]} titles @param {string} event @returns {TitleTable[]}
     */
    static matching(titles, event) {
        return titles.filter(title => title.goal_id !== null && title.goal_target_count !== null
            && TitleProgressRule._regexOf(title.goal_target_pattern)?.test(event) === true);
    }

    /**
     * the titles the char may hold: its class bit in class_mask (bit = class id), its level at RequiredLevel
     * @param {TitleTable[]} titles @param {{ class_id: number, char_level: number }} char @returns {TitleTable[]}
     */
    static heldBy(titles, char) {
        return titles.filter(title => ((BigInt(title.class_mask) >> BigInt(char.class_id)) & 1n) === 1n && title.required_level <= char.char_level);
    }

    /**
     * the counts of an event, as CharRepo.addCharTitleCountsAsync takes them: + add per title, up to TargetCount, known from HideUntil
     * (at least 1)
     * @param {TitleTable[]} titles @param {number} add
     * @returns {{ title_id: number, add_count: number, target_count: number, reveal_count: number }[]}
     */
    static countsOf(titles, add) {
        return titles.map(title => ({ title_id: title.title_id, add_count: add, target_count: title.goal_target_count, reveal_count: Math.max(title.hide_until ?? 0, 1) }));
    }

    /**
     * what a written row says moved: acquired, newly known (state before 0 = hidden or none), counted; still hidden = nothing to say (null)
     * @param {CharsHasTitlesTable & { state_before: number }} row @returns {string | null}
     */
    static changeOf(row) {
        const { HIDDEN, KNOWN, ACQUIRED, CHANGE } = TitleProgressRule;
        if (row.title_state === ACQUIRED) return CHANGE.ACQUIRED;
        if (row.title_state === HIDDEN) return null;
        return row.state_before < KNOWN ? CHANGE.KNOWN : CHANGE.PROGRESS;
    }

    // the searched regular expression of a goal_target_pattern, null when it does not compile
    static _regexOf(pattern) {
        if (!TitleProgressRule._regexByPattern.has(pattern)) {
            let regex = null;
            try {
                regex = new RegExp(pattern);
            } catch {
                regex = null;
            }
            TitleProgressRule._regexByPattern.set(pattern, regex);
        }
        return TitleProgressRule._regexByPattern.get(pattern);
    }

    static changesOf(written) {
        return written.map(({ state_before, count_before, ...row }) => ({ row, change: TitleProgressRule.changeOf({ ...row, state_before }) }))
            .filter(({ change }) => change !== null);
    }
}
