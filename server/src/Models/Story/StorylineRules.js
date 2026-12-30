import { StorylineTables } from "./StorylineTables.js";
/** @import { StoryGoalTable } from "../../Repos/Db3/Tables/StoryGoalTable.js" */
/** @import { StorylineInfoTable } from "../../Repos/Db3/Tables/StorylineInfoTable.js" */

/**
 * @typedef {object} StorylineRow a row of the char's storyline list
 * @property {string} storyline_key
 * @property {string | null} phase null = a finished storyline that stays listed
 * @property {number} story_state the reveal state
 * @property {string | null} goal_text_key null = no goal (a storyline synced from the server's list)
 */

/**
 * @typedef {object} StorylineFacts what the Conditions of StoryGoalInfo read of the char
 * @property {number} charLevel
 * @property {Map<string, number>} itemCountByClass pieces held per item class
 * @property {Set<number>} titleIds the titles acquired
 * @property {Set<string>} skillKeys
 * @property {Set<string>} clearedQuestKeys
 */

/*
 * The storyline rules: a row's reveal state and goal, the phase order and Conditions of StoryGoalInfo, what the Result of the
 * group that fired does to the row, and the server lines a dialog script carries.
 */
export class StorylineRules {
    static UNREVEALED_STATE = 255;
    static IMPORTANT_STATE = 1;
    static PLAIN_STATE = 0;
    static IMPORTANT_CATEGORY = "Important";
    static MAINSTREAM_CATEGORY_PREFIX = "MainStream";
    static GOAL_TYPE = Object.freeze({ CONDITION: "Condition", ACTION: "Action", RESULT: "Result" });
    static ACTION = Object.freeze({ TALK_TO: "talk_to", QUEST_CLEAR: "QuestClear" });
    static RESULT = Object.freeze({ PROCEED: "Proceed", REVEAL: "Reveal", COMPLETE: "Complete" });
    static CHANGE = Object.freeze({ REVEALED: "REVEALED", PHASE: "PHASE", COMPLETED: "COMPLETED" });
    static NPC_TOKEN_JOINER = "_";
    // the phase jumps the skip rule (the next phase whose Conditions hold) does not give: storyline -> { phase: the phase it jumps to }
    static FIXED_PHASE_JUMPS = Object.freeze({ Event_get_fish: Object.freeze({ A: "C" }), CCA_new: Object.freeze({ H: "J" }), HeroPath_V1: Object.freeze({ C_2: "D" }) });
    static LINE = Object.freeze({
        GIVE_ITEM: "give_item_successful",
        TAKE_ITEM: "take_item_successful",
        GIVE_QUEST: "give_quest_successful",
        ACQUIRE_TITLE: "acquire_title_successful",
        NOTICE_TITLE: "notice_title_successful",
        REVEAL_STORYLINE: "reveal_storyline_successful",
        COMPLETE_STORYLINE: "complete_storyline_successful",
        DELETE_STORYLINE: "delete_storyline_successful",
        SELECT_VOCATION: "select_vocation_successful",
        START_UI_TUTORIAL: "start_ui_tuto",
    });
    static GOLD_ITEM_CLASS = "gold";

    /** the state of a revealed row: 1 for an Important or MainStream* storyline, else 0 @param {StorylineInfoTable} info @returns {number} */
    static revealedStateOf(info) {
        const isImportant = info.category === StorylineRules.IMPORTANT_CATEGORY || info.category.startsWith(StorylineRules.MAINSTREAM_CATEGORY_PREFIX);
        return isImportant ? StorylineRules.IMPORTANT_STATE : StorylineRules.PLAIN_STATE;
    }

    /**
     * the goal of a storyline at a phase: none for a storyline synced from the server's list, else the goal table's; a pair the table
     * does not have takes the _GOAL_1 key of its own phase (an assumption, isAssumed)
     * @param {StorylineInfoTable} info @param {string} phase @returns {{ goal: string | null, isAssumed: boolean }}
     */
    static goalOf(info, phase) {
        if (info.is_force_sync) return { goal: null, isAssumed: false };
        const key = `${info.storyline_key}|${phase}`;
        if (StorylineTables.GOALS.has(key)) return { goal: StorylineTables.GOALS.get(key), isAssumed: false };
        return { goal: `HEROES_STORYLINE_${info.storyline_key.toUpperCase()}_XML_PHASE_${phase}_GOAL_1`, isAssumed: true };
    }

    /** @param {StorylineInfoTable} info @param {string} phase @param {number} storyState @returns {{ row: StorylineRow, isGoalAssumed: boolean }} */
    static rowAt(info, phase, storyState) {
        const { goal, isAssumed } = StorylineRules.goalOf(info, phase);
        return { row: { storyline_key: info.storyline_key, phase, story_state: storyState, goal_text_key: goal }, isGoalAssumed: isAssumed };
    }

    /**
     * a storyline revealed by a script line while the char has no row of it: added at its first phase, revealed
     * @param {StorylineInfoTable} info @param {StoryGoalTable[]} goals the storyline's StoryGoalInfo rows @returns {{ row: StorylineRow, isGoalAssumed: boolean }}
     */
    static revealedRowOf(info, goals) {
        const [firstPhase] = StorylineRules.phasesOf(goals);
        if (firstPhase === undefined) throw new Error(`storyline ${info.storyline_key} has no StoryGoalInfo phase`);
        return StorylineRules.rowAt(info, firstPhase, StorylineRules.revealedStateOf(info));
    }

    /** a completed storyline: one synced from the server's list stays listed with no phase and no goal, any other leaves the list (null) @param {StorylineInfoTable} info @param {StorylineRow} row @returns {StorylineRow | null} */
    static completedRowOf(info, row) {
        if (!info.is_force_sync) return null;
        return { storyline_key: info.storyline_key, phase: null, story_state: row.story_state, goal_text_key: null };
    }

    /** @param {StoryGoalTable[]} storyGoals every StoryGoalInfo row in db3 order @param {string} storylineKey @returns {StoryGoalTable[]} */
    static goalsOf(storyGoals, storylineKey) {
        return storyGoals.filter(goal => goal.storyline_key === storylineKey);
    }

    /** the phases in their order: the distinct phases in db3 order @param {StoryGoalTable[]} goals @returns {string[]} */
    static phasesOf(goals) {
        return [...new Set(goals.map(goal => goal.phase))];
    }

    /**
     * the groups of a phase, each its Conditions, Actions and Result (null = the group has none)
     * @param {StoryGoalTable[]} goals @param {string} phase
     * @returns {{ conditions: { command: string, arg: string }[], actions: { command: string, arg: string }[], result: string | null }[]}
     */
    static groupsOf(goals, phase) {
        const { CONDITION, ACTION, RESULT } = StorylineRules.GOAL_TYPE;
        const byGroup = new Map();
        for (const goal of goals.filter(row => row.phase === phase && [CONDITION, ACTION, RESULT].includes(row.goal_type))) {
            if (!byGroup.has(goal.goal_group)) byGroup.set(goal.goal_group, { conditions: [], actions: [], result: null });
            const group = byGroup.get(goal.goal_group);
            if (goal.goal_type === CONDITION) group.conditions.push({ command: goal.command, arg: goal.arg });
            if (goal.goal_type === ACTION) group.actions.push({ command: goal.command, arg: goal.arg });
            if (goal.goal_type === RESULT) group.result = goal.command;
        }
        return [...byGroup.values()];
    }

    /** the whitespace-separated tokens of an Arg (the NPCs of a talk_to, a Condition's values) @param {string} arg @returns {string[]} */
    static tokensOf(arg) {
        return arg.split(/\s+/).filter(token => token !== "");
    }

    /** the group whose talk_to lists the NPC, null = none @param {ReturnType<typeof StorylineRules.groupsOf>} groups @param {string} npc */
    static groupOfNpc(groups, npc) {
        const { TALK_TO } = StorylineRules.ACTION;
        const group = groups.find(candidate => candidate.actions.some(action => action.command === TALK_TO && StorylineRules.tokensOf(action.arg).includes(npc)));
        return group === undefined ? null : group;
    }

    /** the group whose QuestClear names the quest, null = none @param {ReturnType<typeof StorylineRules.groupsOf>} groups @param {string} questKey */
    static groupOfQuest(groups, questKey) {
        const { QUEST_CLEAR } = StorylineRules.ACTION;
        const group = groups.find(candidate => candidate.actions.some(action => action.command === QUEST_CLEAR && action.arg === questKey));
        return group === undefined ? null : group;
    }

    /**
     * whether every Condition holds for the char; a command this server does not read counts as holding and is listed
     * @param {{ command: string, arg: string }[]} conditions @param {StorylineFacts} facts
     * @returns {{ holds: boolean, unreadCommands: string[] }}
     */
    static conditionsHold(conditions, facts) {
        const unreadCommands = [];
        const holds = conditions.every(({ command, arg }) => {
            const verdict = StorylineRules._conditionHolds(command, arg, facts);
            if (verdict === null) unreadCommands.push(command);
            return verdict !== false;
        });
        return { holds, unreadCommands };
    }

    /**
     * whether a phase can be entered: it has no group, or one of its groups has every Condition holding
     * @param {StoryGoalTable[]} goals @param {string} phase @param {StorylineFacts} facts @returns {{ holds: boolean, unreadCommands: string[] }}
     */
    static phaseHolds(goals, phase, facts) {
        const groups = StorylineRules.groupsOf(goals, phase);
        if (groups.length === 0) return { holds: true, unreadCommands: [] };
        const verdicts = groups.map(group => StorylineRules.conditionsHold(group.conditions, facts));
        return { holds: verdicts.some(verdict => verdict.holds), unreadCommands: verdicts.flatMap(verdict => verdict.unreadCommands) };
    }

    /**
     * what the Result of the group that fired does to the row: Reveal on an unrevealed row reveals it; Complete completes it;
     * Proceed, Reveal on a revealed row, or no Result moves to the next phase (a fixed jump first, else the next phase in order
     * whose Conditions hold, the phases whose Conditions fail skipped), completing it after the last phase
     * @param {StorylineRow} row @param {StorylineInfoTable} info @param {StoryGoalTable[]} goals @param {string | null} result
     * @param {StorylineFacts} facts
     * @returns {{ change: string, row: StorylineRow | null, isGoalAssumed: boolean, isFixedJump: boolean, skippedPhases: string[], unreadCommands: string[] }}
     */
    static resultOf(row, info, goals, result, facts) {
        const { REVEALED, PHASE, COMPLETED } = StorylineRules.CHANGE;
        const { REVEAL, COMPLETE } = StorylineRules.RESULT;
        if (result === REVEAL && row.story_state === StorylineRules.UNREVEALED_STATE) {
            return { change: REVEALED, row: { ...row, story_state: StorylineRules.revealedStateOf(info) }, isGoalAssumed: false, isFixedJump: false, skippedPhases: [], unreadCommands: [] };
        }
        if (result === COMPLETE) return { change: COMPLETED, row: StorylineRules.completedRowOf(info, row), isGoalAssumed: false, isFixedJump: false, skippedPhases: [], unreadCommands: [] };
        const jumps = Object.hasOwn(StorylineRules.FIXED_PHASE_JUMPS, info.storyline_key) ? StorylineRules.FIXED_PHASE_JUMPS[info.storyline_key] : {};
        if (Object.hasOwn(jumps, row.phase)) {
            const moved = StorylineRules.rowAt(info, jumps[row.phase], row.story_state);
            return { change: PHASE, row: moved.row, isGoalAssumed: moved.isGoalAssumed, isFixedJump: true, skippedPhases: [], unreadCommands: [] };
        }
        const phases = StorylineRules.phasesOf(goals);
        const unreadCommands = [];
        const skippedPhases = [];
        for (const phase of phases.slice(phases.indexOf(row.phase) + 1)) {
            const verdict = StorylineRules.phaseHolds(goals, phase, facts);
            unreadCommands.push(...verdict.unreadCommands);
            if (!verdict.holds) {
                skippedPhases.push(phase);
                continue;
            }
            const moved = StorylineRules.rowAt(info, phase, row.story_state);
            return { change: PHASE, row: moved.row, isGoalAssumed: moved.isGoalAssumed, isFixedJump: false, skippedPhases, unreadCommands };
        }
        return { change: COMPLETED, row: StorylineRules.completedRowOf(info, row), isGoalAssumed: false, isFixedJump: false, skippedPhases, unreadCommands };
    }

    /** the server lines of a script, in order @param {[string, string, string][]} script @returns {[string, string, string][]} */
    static serverLinesOf(script) {
        const lines = new Set(Object.values(StorylineRules.LINE));
        return script.filter(([command]) => lines.has(command));
    }

    // true / false, null = a command this server does not read
    static _conditionHolds(command, arg, facts) {
        const [first, second] = StorylineRules.tokensOf(arg);
        const countOf = itemClass => (facts.itemCountByClass.has(itemClass) ? facts.itemCountByClass.get(itemClass) : 0);
        switch (command) {
            case "has_item": return countOf(first) >= Number(second);
            case "not_has_item": return countOf(first) < Number(second);
            case "has_item_regex": {
                const pattern = new RegExp(`^${first}$`);
                const held = [...facts.itemCountByClass].filter(([itemClass]) => pattern.test(itemClass)).reduce((sum, [, count]) => sum + count, 0);
                return held >= Number(second);
            }
            case "has_title": return facts.titleIds.has(Number(first));
            case "not_has_title": return !facts.titleIds.has(Number(first));
            case "level_min": return facts.charLevel >= Number(first);
            case "not_level_min": return facts.charLevel < Number(first);
            case "quest_cleared": return facts.clearedQuestKeys.has(first);
            case "not_quest_cleared": return !facts.clearedQuestKeys.has(first);
            case "not_has_skill": return !facts.skillKeys.has(first);
            default: return null;
        }
    }
}
