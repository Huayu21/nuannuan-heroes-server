import { StorylineRules } from "./StorylineRules.js";
/** @import { HeroPathProgressTable } from "../../Repos/Db3/Tables/HeroPathProgressTable.js" */
/** @import { StorylineInfoTable } from "../../Repos/Db3/Tables/StorylineInfoTable.js" */
/** @import { StoryGoalTable } from "../../Repos/Db3/Tables/StoryGoalTable.js" */
/** @import { StorylineRow } from "./StorylineRules.js" */

/*
 * The story skip rows a Hero's Path step applies: the StoryLineSkipGroupInfo rows whose (StoryLineSkipGroupID, StoryLineSkipOrder) lies
 * in (the previous step's pair, the step's pair] (a step with no pair = no upper end; no previous step = no lower end), a
 * start_storyline only when the started storyline's Feature is on; then the HeroPathStorySkipInfo rows of the step; then a
 * start_storyline of every storyline whose AutoGiveLevelCondition the level step crosses (Feature on, the char's class).
 */
export class HeroPathSkips {
    static COMMAND = Object.freeze({
        START_STORYLINE: "start_storyline",
        COMPLETE_STORYLINE: "complete_storyline",
        CHANGE_PHASE: "change_phase",
        ACQUIRE_TITLE: "acquire_title",
        GIVE_QUEST: "give_quest",
        COMPLETE_QUEST: "complete_quest",
    });
    static MAX_LEVEL_MARK = "MAXLEVEL";
    // MAXLEVEL-20 is level 105
    static MAX_LEVEL = 125;
    static NO_AUTO_GIVE = -1;

    /** the row before the step's row in table order (the previous season's last row before a season's first) @param {HeroPathProgressTable[]} progresses by season, then index @param {HeroPathProgressTable} row @returns {HeroPathProgressTable | null} */
    static previousRowOf(progresses, row) {
        const at = progresses.indexOf(row);
        return at <= 0 ? null : progresses[at - 1];
    }

    /** @param {HeroPathProgressTable | null} row @returns {[number, number] | null} null = no pair */
    static pairOf(row) {
        return row === null || row.skip_group_id === null || row.skip_order === null ? null : [row.skip_group_id, row.skip_order];
    }

    /** @param {[number, number]} a @param {[number, number]} b @returns {number} */
    static comparePairs(a, b) {
        return a[0] - b[0] || a[1] - b[1];
    }

    /**
     * the skip rows in (from, to] by pair
     * @param {{ skip_group_id: number, skip_order: number }[]} skips @param {[number, number] | null} from null = no lower end
     * @param {[number, number] | null} to null = no upper end
     */
    static rowsInRange(skips, from, to) {
        return skips.filter(row => {
            const pair = [row.skip_group_id, row.skip_order];
            return (from === null || HeroPathSkips.comparePairs(pair, from) > 0) && (to === null || HeroPathSkips.comparePairs(pair, to) <= 0);
        });
    }

    /** the level of an AutoGiveLevelCondition, null = none @param {string} condition @returns {number | null} */
    static levelOfCondition(condition) {
        const text = condition.trim();
        if (text.startsWith(HeroPathSkips.MAX_LEVEL_MARK)) return HeroPathSkips.MAX_LEVEL + Number(text.slice(HeroPathSkips.MAX_LEVEL_MARK.length));
        const level = Number(text);
        return Number.isInteger(level) && level !== HeroPathSkips.NO_AUTO_GIVE ? level : null;
    }

    /**
     * the commands of a step in order
     * @param {{ skips: object[], storySkips: object[], gives: object[] }} tables storySkips = HeroPathStorySkipInfo, gives = StoryLineInfo
     * (storyline_key, auto_give_level_condition, is_account, is_feature_on, class_mask)
     * @param {HeroPathProgressTable | null} previousRow @param {HeroPathProgressTable} row @param {number} classId @param {number} oldLevel @param {number} newLevel
     * @returns {{ commands: { command: string, arg1: string | null, arg2: string | null }[], accountGives: string[] }} accountGives = crossed account
     * storylines, not started
     */
    static stepCommandsOf({ skips, storySkips, gives }, previousRow, row, classId, oldLevel, newLevel) {
        const { START_STORYLINE } = HeroPathSkips.COMMAND;
        const giveByKey = new Map(gives.map(give => [give.storyline_key, give]));
        const isOn = key => giveByKey.has(key) && giveByKey.get(key).is_feature_on;
        const ranged = HeroPathSkips.rowsInRange(skips, HeroPathSkips.pairOf(previousRow), HeroPathSkips.pairOf(row))
            .filter(skip => skip.command !== START_STORYLINE || isOn(skip.arg1));
        const extra = storySkips.filter(skip => skip.progress_index === row.progress_index);
        const crossed = gives.filter(give => {
            const level = HeroPathSkips.levelOfCondition(give.auto_give_level_condition);
            return level !== null && oldLevel < level && level <= newLevel && give.is_feature_on && give.class_mask !== null && ((give.class_mask >> BigInt(classId)) & 1n) === 1n;
        });
        const commandOf = skip => ({ command: skip.command, arg1: skip.arg1, arg2: skip.arg2 });
        return {
            commands: [...ranged.map(commandOf), ...extra.map(commandOf), ...crossed.filter(give => !give.is_account).map(give => ({ command: START_STORYLINE, arg1: give.storyline_key, arg2: null }))],
            accountGives: crossed.filter(give => give.is_account).map(give => give.storyline_key),
        };
    }

    /**
     * what the commands do to the char, in order: a start adds the storyline at its first StoryGoalInfo phase (the command's phase when
     * it has none), revealed when it reveals itself, else unrevealed; a phase change moves the row (adding it as a start would); a
     * storyline completion completes the row (adding it first) and grants its RewardTitle; a title acquire grants the title; a quest
     * give adds the quest, a quest completion clears it once more. A storyline already completed is left as it is
     * @param {{ command: string, arg1: string | null, arg2: string | null }[]} commands
     * @param {{ infos: StorylineInfoTable[], storyGoals: StoryGoalTable[], storylines: StorylineRow[], completedKeys: Set<string> }} state
     * storylines = the char's open rows, completedKeys = its completed storylines
     * @returns {{ rows: StorylineRow[], completedKeys: string[], titleIds: number[], questGives: string[], questClears: string[], issues: string[] }}
     * rows = the rows written (each once, its last state), completedKeys = the storylines completed, titleIds = the titles granted in order
     */
    static effectsOf(commands, { infos, storyGoals, storylines, completedKeys }) {
        const { COMMAND } = HeroPathSkips;
        const infoByKey = new Map(infos.map(info => [info.storyline_key, info]));
        const open = new Map(storylines.map(row => [row.storyline_key, row]));
        const written = new Map();
        const completed = [];
        const titleIds = [];
        const questGives = [];
        const questClears = [];
        const issues = [];
        const isDone = key => completedKeys.has(key) || completed.includes(key);
        const startRowOf = (info, phase) => {
            const [firstPhase] = StorylineRules.phasesOf(StorylineRules.goalsOf(storyGoals, info.storyline_key));
            const state = info.is_auto_reveal ? StorylineRules.revealedStateOf(info) : StorylineRules.UNREVEALED_STATE;
            const rowPhase = phase ?? firstPhase ?? null;
            return rowPhase === null ? { storyline_key: info.storyline_key, phase: null, story_state: state, goal_text_key: null } : StorylineRules.rowAt(info, rowPhase, state).row;
        };
        const write = row => {
            open.set(row.storyline_key, row);
            written.set(row.storyline_key, row);
        };
        for (const { command, arg1, arg2 } of commands) {
            if (command === COMMAND.ACQUIRE_TITLE) titleIds.push(Number(arg1));
            else if (command === COMMAND.GIVE_QUEST) questGives.push(arg1);
            else if (command === COMMAND.COMPLETE_QUEST) questClears.push(arg1);
            else if (command === COMMAND.START_STORYLINE || command === COMMAND.CHANGE_PHASE || command === COMMAND.COMPLETE_STORYLINE) {
                const info = infoByKey.get(arg1);
                if (info === undefined) {
                    issues.push(`story skip ${command} ${arg1}: no such storyline, left out`);
                    continue;
                }
                if (isDone(arg1)) continue;
                if (command === COMMAND.START_STORYLINE) {
                    if (!open.has(arg1)) {
                        const [firstPhase] = StorylineRules.phasesOf(StorylineRules.goalsOf(storyGoals, arg1));
                        write(startRowOf(info, firstPhase ?? arg2 ?? null));
                    }
                } else if (command === COMMAND.CHANGE_PHASE) {
                    write(StorylineRules.rowAt(info, arg2, open.has(arg1) ? open.get(arg1).story_state : startRowOf(info, arg2).story_state).row);
                } else {
                    if (!open.has(arg1)) write(startRowOf(info, null));
                    completed.push(arg1);
                    if (info.reward_title !== 0 && info.reward_title !== null) titleIds.push(info.reward_title);
                }
            } else {
                issues.push(`story skip command ${command} is not read, left out`);
            }
        }
        return { rows: [...written.values()], completedKeys: completed, titleIds, questGives, questClears, issues };
    }
}
