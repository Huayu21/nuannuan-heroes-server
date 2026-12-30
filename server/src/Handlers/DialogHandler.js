import { TagManager } from "../Models/TagManager.js";
import { MailType } from "../Models/Mail/MailType.js";
import { TutorialGuideBoard } from "../Models/Char/TutorialGuideBoard.js";
import { ShortcutStorylines } from "../Models/Char/ShortcutStorylines.js";
import { CharacterRows } from "../Models/Char/CharacterRows.js";
import { CharProgress } from "../Models/Char/CharProgress.js";
import { ClassType } from "../Models/Char/ClassType.js";
import { QuickSlots } from "../Models/Char/QuickSlots.js";
import { HERO_PATH_TAB_LISTS } from "../Models/Story/HeroPathTabLists.js";
import { ItemRows } from "../Models/Item/ItemRows.js";
import { GainedItems } from "../Models/Item/GainedItems.js";
import { ItemKey } from "../Models/Item/ItemKey.js";
import { ItemEnchant } from "../Models/Item/ItemEnchant.js";
import { BlackWhiteColours } from "../Models/Item/BlackWhiteColours.js";
import { EquipPart } from "../Models/Names.js";
import { HeroPathModel } from "../Models/Story/HeroPathModel.js";
import { StorylineRules } from "../Models/Story/StorylineRules.js";
import { HeroPathSkips } from "../Models/Story/HeroPathSkips.js";
import { HeroPathTick } from "../Models/Story/HeroPathTick.js";
import { GrowthMissionRules } from "../Models/Char/GrowthMissionRules.js";
import { TownSignboardRules } from "../Models/Story/TownSignboardRules.js";
import { CharBuffs } from "../Models/Tags/CharBuffs.js";
import { TITLE_STATE_ACQUIRED } from "../Models/Title/TitleCount.js";
import { NPC_SCRIPTS } from "../Models/Village/NpcScripts.js";
import { NpcTalkLinePools } from "../Models/Village/NpcTalkLinePools.js";
import { BOND_ANSWER, BOND_TALK_SCRIPTS } from "../Models/Village/BondTalkScripts.js";
import { MercRoomTalks } from "../Models/Village/MercRoomTalks.js";
/** @import { CharRepo } from "../Repos/Char/CharRepo.js" */
/** @import { CharsHasStorylinesTable } from "../Repos/Char/Tables/CharsHasStorylinesTable.js" */
/** @import { Db3Repo } from "../Repos/Db3/Db3Repo.js" */
/** @import { ItemRepo } from "../Repos/Item/ItemRepo.js" */
/** @import { UserRepo } from "../Repos/User/UserRepo.js" */
/** @import { Trans } from "../Repos/Db/Db.js" */
/** @import { StorylineFacts } from "../Models/Story/StorylineRules.js" */
/** @import { ActiveEffectTable } from "../Repos/Char/Tables/ActiveEffectTable.js" */
/** @import { ItemClassTable } from "../Repos/Db3/Tables/ItemClassTable.js" */
/** @import { EquipPartTable } from "../Repos/Db3/Tables/EquipPartTable.js" */
/** @import { EquipItemTable } from "../Repos/Db3/Tables/EquipItemTable.js" */
/** @import { EnchantTable } from "../Repos/Db3/Tables/EnchantTable.js" */
/** @import { HeroPathProgressTable } from "../Repos/Db3/Tables/HeroPathProgressTable.js" */
/** @import { HeroPathPresetTable } from "../Repos/Db3/Tables/HeroPathPresetTable.js" */
/** @import { HeroPathSkillRankUpTable } from "../Repos/Db3/Tables/HeroPathSkillRankUpTable.js" */
/** @import { HeroPathStatusEffectTable } from "../Repos/Db3/Tables/HeroPathStatusEffectTable.js" */

/**
 * @typedef {object} StoryCursor where a storyline dialog stands
 * @property {string} storylineKey
 * @property {string} phase the char's phase when the dialog opened
 * @property {string} npc
 * @property {number} variantIndex the script variant
 * @property {number} stepIndex the step last answered
 */

/**
 * @typedef {object} StoryPlan what a trigger does
 * @property {string | null} hold a HOLD: nothing answered, nothing written
 * @property {string[]} issues assumptions taken, for the log
 * @property {{ answer: string }[]} answers in order (ANSWER kinds with their values)
 * @property {StoryCursor | null} cursor the dialog's cursor after the step
 * @property {boolean} isDialogOver the step was the script's last
 * @property {number | null} tutorialStart the UI tutorial the step starts
 * @property {number | null} resendCount how many storyline dialog advances carry the tutorial-guide board again
 * @property {(trans: Trans) => Promise<void>} writeAsync
 */
/** @import { CharsHasMissionGuideMissionsTable } from "../Repos/Char/Tables/CharsHasMissionGuideMissionsTable.js" */
/** @import { GrowthMissionTable } from "../Repos/Char/Tables/GrowthMissionTable.js" */
/** @import { GrowthMissionRewardTable } from "../Repos/Db3/Tables/GrowthMissionRewardTable.js" */

/*
 * The quest and mission flows: the char's storyline list and tutorial-guide board as the quest dialogs refresh them, a mission
 * guide stage reward claimed, a growth mission reward claimed, and the Hero's Path (the HeroPath_V1 storyline of the same list and
 * the HeroPath tables) as its special case.
 *
 * Two entry points work out what a trigger does: planDialogAsync (a storyline dialog opened, advanced or answered by a button, a UI
 * tutorial finished) and planQuestAsync (a today mission claimed, a quest cleared, the hero path picked). Each reads the state,
 * applies the rules and returns a plan: the ordered answers (ANSWER kinds the service turns into frames) and writeAsync(trans), the
 * state writes inside the service's transaction. A plan with hold set answers nothing and writes nothing.
 *
 * The members come in groups, each with its own private helpers: the shared kinds and the entry points; dialog and storyline
 * (_storyline*, _step*, the script lookups); quest, today mission, mission guide and growth mission; hero path (_heroPath*).
 */
export class DialogHandler {

    static REFUSAL = Object.freeze({ NOT_STARTED: "NOT_STARTED", ALREADY_DONE: "ALREADY_DONE", NOT_COMPLETED: "NOT_COMPLETED", ALREADY_REWARDED: "ALREADY_REWARDED" });
    static NO_TALK_KEYWORD = 0;
    static GREETING_TOPIC = "greeting";
    static REGREETING_TOPIC = "regreeting";
    static DIALOG_ASK = Object.freeze({ OPEN: "OPEN", ADVANCE: "ADVANCE", BUTTON: "BUTTON", UI_TUTORIAL_DONE: "UI_TUTORIAL_DONE" });
    static QUEST_TRIGGER = Object.freeze({
        TODAY_MISSION_CLAIM: "TODAY_MISSION_CLAIM", QUEST_CLEARED: "QUEST_CLEARED", HERO_PATH_PICK: "HERO_PATH_PICK", HERO_PATH_DEPART: "HERO_PATH_DEPART", HERO_PATH_CLAIM: "HERO_PATH_CLAIM",
    });
    static ANSWER = Object.freeze({
        TUTORIAL_GUIDES: "TUTORIAL_GUIDES",
        MANUFACTURE_LEARNED: "MANUFACTURE_LEARNED",
        CHAR_MANUFACTURES: "CHAR_MANUFACTURES",
        ITEMS_GIVEN: "ITEMS_GIVEN",
        ITEMS_TAKEN: "ITEMS_TAKEN",
        QUEST_RECORDS: "QUEST_RECORDS",
        TITLE: "TITLE",
        CHAR_RECORD: "CHAR_RECORD",
        ACTION_POINTS: "ACTION_POINTS",
        STORYLINES: "STORYLINES",
        DIALOG: "DIALOG",
        TITLE_STATS: "TITLE_STATS",
        MISSION_PROGRESS: "MISSION_PROGRESS",
        HERO_PATH_BUFFS: "HERO_PATH_BUFFS",
        SKILLS: "SKILLS",
        STORYLINE_RECORDS: "STORYLINE_RECORDS",
        HERO_PATH_PICKED: "HERO_PATH_PICKED",
        STAT_RANK: "STAT_RANK",
        STATS: "STATS",
        SYNTHESIS: "SYNTHESIS",
        HERO_PATH_GEAR: "HERO_PATH_GEAR",
        WORN_ITEMS: "WORN_ITEMS",
        LOOK: "LOOK",
        QUICK_SLOT_BAR: "QUICK_SLOT_BAR",
        QUICK_SLOT_REFRESH: "QUICK_SLOT_REFRESH",
        VOCATION_PICKED: "VOCATION_PICKED",
        VOCATION_SET: "VOCATION_SET",
        SKILL_REWARD: "SKILL_REWARD",
        SKILL_RANK_CHANGED: "SKILL_RANK_CHANGED",
        STORYLINE_LIST: "STORYLINE_LIST",
        HERO_PATH_COMPLETE_NOTICE: "HERO_PATH_COMPLETE_NOTICE",
        BUFFS: "BUFFS",
        APPEARANCE: "APPEARANCE",
        HERO_PATH_STATE: "HERO_PATH_STATE",
        QUEST_DEPARTURE: "QUEST_DEPARTURE",
        SHIP_PARTY_OPENED: "SHIP_PARTY_OPENED",
        BLESS_TOKENS: "BLESS_TOKENS",
        SHIP_PARTY_BOARDED: "SHIP_PARTY_BOARDED",
        SHIP: "SHIP",
        BLESS_BOARD: "BLESS_BOARD",
        BATTLE_SERVER_ORDER: "BATTLE_SERVER_ORDER",
        LAUNCH_SHIP: "LAUNCH_SHIP",
    });
    static HOLD = Object.freeze({
        NO_ROW: "NO_ROW",
        NO_SCRIPT: "NO_SCRIPT",
        NO_STEP: "NO_STEP",
        VOCATION_SELECT: "VOCATION_SELECT",
        SKILL_REWARD: "SKILL_REWARD",
        UNKNOWN_MISSION: "UNKNOWN_MISSION",
        NOT_COMPLETED: "NOT_COMPLETED",
        ALREADY_REWARDED: "ALREADY_REWARDED",
        NO_CHANGE: "NO_CHANGE",
        UNKNOWN_PATH: "UNKNOWN_PATH",
        ALREADY_PICKED: "ALREADY_PICKED",
        NO_PRESET: "NO_PRESET",
        NO_PROGRESS: "NO_PROGRESS",
        NOT_CLAIMABLE: "NOT_CLAIMABLE",
        NOT_SEASON_START: "NOT_SEASON_START",
    });
    static STEP_ASK = Object.freeze({ OPEN: "OPEN", ADVANCE: "ADVANCE", BUTTON: "BUTTON" });
    static ALL_CLASSES_RESTRICTION = "all";
    static LAST_SERVER_COMMAND = Object.freeze(["has_server_command", "last"]);
    static TODAY_MISSION_REWARDED_FLAG = 1;
    static NOT_BOUND = false;
    // how many of the next storyline dialog advances carry the tutorial-guide board again after a UI tutorial is finished, per tutorial
    static TUTORIAL_RESEND_COUNTS = Object.freeze(new Map([[0, 2], [4, 0], [5, 6], [6, 1], [7, 1], [16, 2], [17, 0], [19, 0], [21, 0], [23, 1], [24, 2]]));
    static TUTORIAL_RESEND_COUNT_UNLISTED = 1;

    static HERO_PATH_ALL_WEAPONS = 0;
    static HERO_PATH_EXCEPT_CLASS_MARK = "!";
    static HERO_PATH_UNSET_COLOUR = -1;
    // the ItemClassInfo category of the preset weapon, which the pick gives in BlackWhiteColours
    static HERO_PATH_WEAPON_CATEGORY = "WEAPON";
    static HERO_PATH_PRESET_IS_BOUND = true;
    // the left-hand weapon chains of the hero path, per class key and picked weapon types, in tier order: tier 1 is the item class the
    // pick gives and wears (with the attributes of the picked weapon's preset item), tier 2 the item key the season clear step of
    // HERO_PATH_LEFT_HAND_STEP_SEASON_QUEST gives and wears, tier 3 the item key the hero path end gives and wears; a class not listed gets none
    static HERO_PATH_LEFT_HAND_CHAINS = Object.freeze([
        Object.freeze({ classKey: "arisha", weapons: Object.freeze([1, 2]), tiers: Object.freeze([
            "castlet_lv60_sorrow_heropath",
            "castlet_lv100_shining[BIND:1][ANTIBIND:3][BLOCK:DEC]",
            "castlet_lv115_orna[SPIRIT_INJECTION:Critical(2)][BIND:1][ANTIBIND:3]",
        ]) }),
        Object.freeze({ classKey: "fiona", weapons: Object.freeze([1]), tiers: Object.freeze([
            "s2_shield_nighthawk_heropath",
            "smallshield_dullahan[BIND:1][ANTIBIND:3][BLOCK:DEC]",
            "smallshield_orna[SPIRIT_INJECTION:Critical(2)][BIND:1][ANTIBIND:3]",
        ]) }),
        Object.freeze({ classKey: "fiona", weapons: Object.freeze([2]), tiers: Object.freeze([
            "s2_largeshield_nighthawk_heropath",
            "largeshield_dullahan[BIND:1][ANTIBIND:3][BLOCK:DEC]",
            "largeshield_orna[SPIRIT_INJECTION:Critical(2)][BIND:1][ANTIBIND:3]",
        ]) }),
        Object.freeze({ classKey: "achel", weapons: Object.freeze([1, 2]), tiers: Object.freeze([
            "grandtarge_s2ep2_nighthawk_heropath",
            "grandtarge_dullahan[BIND:1][ANTIBIND:3][BLOCK:DEC]",
            "grandtarge_orna[SPIRIT_INJECTION:Critical(2)][BIND:1][ANTIBIND:3]",
        ]) }),
    ]);
    static HERO_PATH_LEFT_HAND_QUANTITY = 1;
    static HERO_PATH_LEFT_HAND_PART = EquipPart.left_hand;
    // the season quest whose clear step gives the next left-hand tier
    static HERO_PATH_LEFT_HAND_STEP_SEASON_QUEST = "quest_heropath_S2";
    // the season quests of the hero path and the HeroPath_V1 phase each departs from
    static HERO_PATH_SEASON_START_PHASES = Object.freeze(new Map([["quest_heropath_S1", "A"], ["quest_heropath_S2", "D"], ["quest_heropath_S3", "F"]]));
    static HERO_PATH_CLAIM_PHASE = "G";
    static HERO_PATH_CLAIMABLE_PHASES = Object.freeze([DialogHandler.HERO_PATH_CLAIM_PHASE]);
    // the season whose clear mails its reward: its quest, the phase it clears from, the reward item
    static HERO_PATH_REWARD_MAIL_SEASON = Object.freeze({ questKey: "quest_heropath_S2", phase: "D", itemKey: "randomitem_heropathS2_end", quantity: 1 });
    static HERO_PATH_REWARD_MAIL_TITLE = "GameUI_Heroes_Story_Mail_Title";
    static HERO_PATH_REWARD_MAIL_BODY = "";
    static HERO_PATH_REWARD_MAIL_LIFETIME_MS = 2592000000n;
    // the quick slot bar every class has right after the pick: these item slots, then the pick's quick slot skills from
    // HERO_PATH_SKILL_SLOTS on, every other slot empty. The pick gives each item: HERO_PATH_BAR_STACK_QUANTITY of a stack item,
    // or the artifact enchanted
    static HERO_PATH_BAR_STACKS = Object.freeze([
        Object.freeze({ slotNo: 100, shortcut: "life_potion_lvl4_base", itemClass: "life_potion_lvl4" }),
        Object.freeze({ slotNo: 101, shortcut: "phoenix_feather_base", itemClass: "phoenix_feather" }),
    ]);
    static HERO_PATH_BAR_ARTIFACT = Object.freeze({
        slotNo: 102, shortcut: "artifact_sp_recovery_Medusa_04", itemClass: "artifact_sp_recovery_Medusa_04", quantity: 1, prefix: "executing", suffix: "advent",
    });
    // the pick gives 1000 of each bar stack item
    static HERO_PATH_BAR_STACK_QUANTITY = 1000;
    static HERO_PATH_BAR_ITEMS_ARE_BOUND = true;
    // the hero path gives no skills: a step's rank-ups are none (GrowthMissionRules: null = no rank-up)
    static HERO_PATH_STEP_RANK_UPS = null;
    // the slots the pick's quick slot skills fill, in order
    static HERO_PATH_SKILL_SLOTS = Object.freeze(Array.from({ length: 16 }, (_, index) => 103 + index));
    // SkillInfo.UseType of a skill pressed from the quick slot bar (a passive skill has 0)
    static QUICK_SLOT_SKILL_USE_TYPE = 1;
    static FIRST_ENCHANT_SLOT = 0;
    // the vocation number of a vocation select line's name (chars.vocation)
    static VOCATION_BY_SCRIPT_NAME = Object.freeze(new Map([["paladin", 0], ["darkknight", 1]]));
    // the storylines whose vocation select line sets the vocation the way the vocation coupon does (VOCATION_SET)
    static VOCATION_SET_STORYLINES = Object.freeze(new Set(["HeroPath_V1"]));
    // the storylines whose dialog steps send the storyline list (CharStorylines) with the dialog's own record alone
    static SOLE_RECORD_STORYLINES = Object.freeze(new Set(["HeroPath_V1"]));

    /**
     * the dialog entry point. OPEN: the char's current phase of the storyline at the NPC picks a script (the variant whose phase
     * Result fires when the NPC's group Conditions hold, else one that does not fire) and answers its first step. ADVANCE / BUTTON:
     * the cursor's next step (a BUTTON step of the button picked, from any variant that took the same path so far).
     * UI_TUTORIAL_DONE: the tutorial-guide slot set done, the board answered.
     * The answers of a step: before the dialog the script's item gives, quest gives and titles, the completion rewards (title, exp,
     * AP), the manufacture the step teaches and the char's manufactures, the storyline list when the step opens the next phase's dialog; the dialog; after it the storyline list when it changed,
     * the script's item takes with the mission tail after them, the reward gold and item, the stats a title moves; last, when the step is the last one handing the phase
     * Result to the server (has_server_command last) in a script that never applies it and the NPC's group Conditions hold, the Result
     * applied by that step: the storyline list and signboards, then the storyline list again
     * @param {bigint} charId
     * @param {{ ask: string, now: number, storylineKey: string | null, npc: string | null, cursor: StoryCursor | null, pick: number | null, guideId: number | null }} dialog
     * @param {{ db3Repo: Db3Repo, charRepo: CharRepo, itemRepo: ItemRepo }} repos
     * @returns {Promise<StoryPlan>}
     */
    static async planDialogAsync(charId, dialog, { db3Repo, charRepo, itemRepo }) {
        const { OPEN, ADVANCE, BUTTON, UI_TUTORIAL_DONE } = DialogHandler.DIALOG_ASK;
        if (dialog.ask === UI_TUTORIAL_DONE) return DialogHandler._uiTutorialDonePlan(charId, dialog.guideId, charRepo);
        const state = await DialogHandler._storylineStateAsync({ db3Repo, charRepo, itemRepo }, charId);
        let found;
        if (dialog.ask === OPEN) found = DialogHandler._openedStep(state, dialog.storylineKey, dialog.npc);
        else if (dialog.ask === ADVANCE || dialog.ask === BUTTON) found = DialogHandler._nextStep(dialog.cursor, dialog.ask, dialog.pick);
        else throw new Error(`dialog ask ${dialog.ask} is not known`);
        if (found.hold !== null) return DialogHandler._heldPlan(found.hold, found.issues);
        return await DialogHandler._stepPlanAsync({ db3Repo, charRepo }, charId, state, found, dialog.now);
    }

    /**
     * the quest entry point. TODAY_MISSION_CLAIM: a finished today mission claimed: its progress at the goal and rewarded, then its
     * reward item; the row set rewarded. QUEST_CLEARED: every storyline row whose phase waits on the quest (QuestClear) takes its
     * Result; the storyline list answered. HERO_PATH_PICK: the path picked after the prologue; HERO_PATH_DEPART: a season quest departed
     * (questKey; isRedeparture: the season's quest departed again after it was left); HERO_PATH_CLAIM: the hero path's completion claimed (the hero path group below)
     * @param {bigint} charId
     * @param {{ trigger: string, now: number, todayMissionId: number | null, questKey: string | null, heroPathPick: { path: number, weapon: number } | null }} quest
     * @param {{ db3Repo: Db3Repo, charRepo: CharRepo, itemRepo: ItemRepo, userRepo: UserRepo }} repos
     * @returns {Promise<StoryPlan>}
     */
    static async planQuestAsync(charId, quest, { db3Repo, charRepo, itemRepo }) {
        const { TODAY_MISSION_CLAIM, QUEST_CLEARED, HERO_PATH_PICK } = DialogHandler.QUEST_TRIGGER;
        if (quest.trigger === TODAY_MISSION_CLAIM) return await DialogHandler._todayMissionClaimPlanAsync({ db3Repo, charRepo }, charId, quest.todayMissionId);
        if (quest.trigger === QUEST_CLEARED) return await DialogHandler._questClearedPlanAsync({ db3Repo, charRepo, itemRepo }, charId, quest.questKey, quest.now);
        if (quest.trigger === HERO_PATH_PICK) return await DialogHandler._heroPathPickPlanAsync({ db3Repo, charRepo }, charId, quest.heroPathPick);
        if (quest.trigger === DialogHandler.QUEST_TRIGGER.HERO_PATH_DEPART) return await DialogHandler._heroPathDepartPlanAsync(charRepo, charId, quest.questKey, quest.isRedeparture);
        if (quest.trigger === DialogHandler.QUEST_TRIGGER.HERO_PATH_CLAIM) return await DialogHandler._heroPathClaimPlanAsync({ db3Repo, charRepo }, charId, quest.now);
        throw new Error(`quest trigger ${quest.trigger} is not known`);
    }

    static _heldPlan(hold, issues) {
        return { hold, issues, answers: [], cursor: null, isDialogOver: false, tutorialStart: null, resendCount: null, writeAsync: async () => {} };
    }

    /** the char's storyline list (s2c CharStorylines) @param {CharRepo} charRepo @param {Db3Repo} db3Repo @param {bigint} charId @returns {Promise<Buffer>} */
    static async storylinesFrameAsync(charRepo, db3Repo, charId) {
        const storylines = ShortcutStorylines.withShortcutsFinished(await charRepo.selectCharStorylinesAsync(charId), await db3Repo.selectShortcutStorylinesAsync());
        return TagManager.CharStorylines.serialize(storylines);
    }

    /** the char's record of the storyline alone as a storyline list (s2c CharStorylines) @param {CharRepo} charRepo @param {bigint} charId @param {string} storylineKey @returns {Promise<Buffer>} */
    static async soleStorylineFrameAsync(charRepo, charId, storylineKey) {
        return TagManager.CharStorylines.serialize((await charRepo.selectCharStorylinesAsync(charId)).filter(row => row.storyline_key === storylineKey));
    }

    /** the char's tutorial-guide board (s2c TutorialGuides) @param {CharRepo} charRepo @param {Db3Repo} db3Repo @param {bigint} charId @returns {Promise<Buffer>} */
    static async tutorialGuidesFrameAsync(charRepo, db3Repo, charId) {
        return TagManager.TutorialGuides.serialize(TutorialGuideBoard.of(await db3Repo.selectGuideTypeIdsAsync(), await charRepo.selectTutorialGuidesAsync(charId)));
    }

    /**
     * the char's storyline list (CharStorylines) and the town signboards it shows (TownSignboards), with the signed-board order sent
     * @param {{ db3Repo: Db3Repo, charRepo: CharRepo, itemRepo: ItemRepo }} repos @param {bigint} charId
     * @param {Map<string, string[]>} signedOrderByBuilding the signed boards of each building as last sent
     * @returns {Promise<{ storylines: Buffer, signboards: Buffer, signedOrderByBuilding: Map<string, string[]>, issues: string[] }>}
     */
    static async storylineFramesAsync({ db3Repo, charRepo, itemRepo }, charId, signedOrderByBuilding) {
        const state = await DialogHandler._storylineStateAsync({ db3Repo, charRepo, itemRepo }, charId);
        const listed = ShortcutStorylines.withShortcutsFinished(state.rows, await db3Repo.selectShortcutStorylinesAsync());
        const keyOf = row => row.storyline_key.toLowerCase();
        const inListOrder = listed.toSorted((a, b) => (keyOf(a) < keyOf(b) ? -1 : keyOf(a) > keyOf(b) ? 1 : 0));
        const boards = TownSignboardRules.boardsOf(inListOrder, state.storyGoals, state.facts, signedOrderByBuilding);
        return {
            storylines: TagManager.CharStorylines.serialize(listed),
            signboards: TagManager.TownSignboards.serialize(boards.locations),
            signedOrderByBuilding: boards.signedOrderByBuilding,
            issues: [TownSignboardRules.PLACEMENT_ASSUMPTION],
        };
    }

    /** how many storyline dialog advances carry the tutorial-guide board again after the tutorial @param {number} guideId @returns {{ count: number, isListed: boolean }} */
    static tutorialResendCountOf(guideId) {
        const isListed = DialogHandler.TUTORIAL_RESEND_COUNTS.has(guideId);
        return { count: isListed ? DialogHandler.TUTORIAL_RESEND_COUNTS.get(guideId) : DialogHandler.TUTORIAL_RESEND_COUNT_UNLISTED, isListed };
    }

    static _uiTutorialDonePlan(charId, guideId, charRepo) {
        const { count, isListed } = DialogHandler.tutorialResendCountOf(guideId);
        return {
            hold: null,
            issues: isListed ? [] : [`tutorial ${guideId} has no known re-send count: ${count} assumed`],
            answers: [{ answer: DialogHandler.ANSWER.TUTORIAL_GUIDES }],
            cursor: null, isDialogOver: false, tutorialStart: null, resendCount: count,
            writeAsync: async trans => {
                await charRepo.upsertTutorialGuideAsync(trans, charId, guideId, true);
            },
        };
    }

    static _scriptsOf(storylineKey, phase, npc) {
        const storylines = NPC_SCRIPTS.storylines;
        if (!Object.hasOwn(storylines, storylineKey) || !Object.hasOwn(storylines[storylineKey], phase) || !Object.hasOwn(storylines[storylineKey][phase], npc)) return null;
        return storylines[storylineKey][phase][npc];
    }

    static _openedStep(state, storylineKey, npc) {
        const row = state.rows.find(candidate => candidate.storyline_key === storylineKey);
        if (row === undefined || row.phase === null) return { hold: DialogHandler.HOLD.NO_ROW, issues: [`storyline ${storylineKey} is not at a phase for the char`] };
        const variants = DialogHandler._scriptsOf(storylineKey, row.phase, npc);
        if (variants === null) return { hold: DialogHandler.HOLD.NO_SCRIPT, issues: [`no script of storyline ${storylineKey} phase ${row.phase} at ${npc}`] };
        const goals = StorylineRules.goalsOf(state.storyGoals, storylineKey);
        const group = StorylineRules.groupOfNpc(StorylineRules.groupsOf(goals, row.phase), npc);
        const verdict = group === null ? { holds: false, unreadCommands: [] } : StorylineRules.conditionsHold(group.conditions, state.facts);
        const issues = verdict.unreadCommands.map(command => `storyline ${storylineKey} phase ${row.phase}: Condition ${command} is not read, taken as holding`);
        let variantIndex = variants.findIndex(steps => steps.some(step => step.firesResult === true) === verdict.holds);
        if (variantIndex === -1) {
            variantIndex = 0;
            issues.push(`storyline ${storylineKey} phase ${row.phase} at ${npc}: no script that ${verdict.holds ? "fires" : "does not fire"} the phase Result, the first one taken`);
        }
        const cursor = { storylineKey, phase: row.phase, npc, variantIndex, stepIndex: 0 };
        return { hold: null, issues, cursor, steps: variants[variantIndex] };
    }

    static _pathOf(steps) {
        return steps.map(step => `${step.ask}${Object.hasOwn(step, "pick") ? step.pick : ""}`).join("/");
    }

    static _nextStep(cursor, ask, pick) {
        if (cursor === null) return { hold: DialogHandler.HOLD.NO_STEP, issues: ["no storyline dialog is open"] };
        const variants = DialogHandler._scriptsOf(cursor.storylineKey, cursor.phase, cursor.npc);
        const next = cursor.stepIndex + 1;
        const path = DialogHandler._pathOf(variants[cursor.variantIndex].slice(0, next));
        const isNextOf = steps => steps.length > next && DialogHandler._pathOf(steps.slice(0, next)) === path && steps[next].ask === ask
            && (ask === DialogHandler.STEP_ASK.ADVANCE || steps[next].pick === pick);
        const order = [cursor.variantIndex, ...variants.keys()].filter((index, at, all) => all.indexOf(index) === at);
        const variantIndex = order.find(index => isNextOf(variants[index]));
        if (variantIndex === undefined) {
            const what = ask === DialogHandler.STEP_ASK.BUTTON ? `button ${pick}` : "advance";
            return { hold: DialogHandler.HOLD.NO_STEP, issues: [`storyline ${cursor.storylineKey} phase ${cursor.phase} at ${cursor.npc}: no script step for the ${what} after step ${cursor.stepIndex}`] };
        }
        return { hold: null, issues: [], cursor: { ...cursor, variantIndex, stepIndex: next }, steps: variants[variantIndex] };
    }

    static async _storylineStateAsync({ db3Repo, charRepo, itemRepo }, charId) {
        const char = CharacterRows.fromRow(await charRepo.selectCharAsync(null, charId));
        const rows = await charRepo.selectCharStorylinesAsync(charId);
        const infoByKey = new Map((await db3Repo.selectStorylineInfosAsync()).map(info => [info.storyline_key, info]));
        const storyGoals = await db3Repo.selectStoryGoalsAsync();
        const itemCountByClass = new Map();
        for (const { val } of ItemRows.fromRows(await itemRepo.selectHeldItemsAsync(charId))) {
            itemCountByClass.set(val.item_class_key, (itemCountByClass.has(val.item_class_key) ? itemCountByClass.get(val.item_class_key) : 0) + val.quantity);
        }
        const titleIds = new Set((await charRepo.selectCharTitlesAsync(charId)).filter(title => title.title_state === TITLE_STATE_ACQUIRED).map(title => title.title_id));
        const skillKeys = new Set((await charRepo.selectCharSkillsAsync(charId)).map(skill => skill.skill_key));
        const quests = await charRepo.selectCharQuestsAsync(charId);
        const clearedQuestKeys = new Set(quests.filter(quest => quest.clear_count > 0).map(quest => quest.quest_key));
        /** @type {StorylineFacts} */
        const facts = { charLevel: char.char_level, itemCountByClass, titleIds, skillKeys, clearedQuestKeys };
        return { char, rows, infoByKey, storyGoals, facts, questKeys: new Set(quests.map(quest => quest.quest_key)) };
    }

    static _infoOf(state, storylineKey) {
        if (!state.infoByKey.has(storylineKey)) throw new Error(`storyline ${storylineKey} is not in StoryLineInfo`);
        return state.infoByKey.get(storylineKey);
    }

    // the Result of the group that fired, applied to the working rows; the write and what it changed
    static _applyResult(state, rows, storylineKey, result, now, charRepo, charId, issues) {
        const row = rows.find(candidate => candidate.storyline_key === storylineKey);
        if (row === undefined || row.phase === null) {
            issues.push(`storyline ${storylineKey} fired with no row at a phase: nothing changed`);
            return { rows, write: null, completedInfo: null };
        }
        const info = DialogHandler._infoOf(state, storylineKey);
        const goals = StorylineRules.goalsOf(state.storyGoals, storylineKey);
        const outcome = StorylineRules.resultOf(row, info, goals, result, state.facts);
        for (const command of new Set(outcome.unreadCommands)) issues.push(`storyline ${storylineKey}: Condition ${command} is not read, taken as holding`);
        if (outcome.isFixedJump) issues.push(`storyline ${storylineKey} phase ${row.phase} -> ${outcome.row.phase} by a fixed phase jump the skip rule does not give`);
        if (outcome.skippedPhases.length > 0) issues.push(`storyline ${storylineKey} phase ${row.phase}: phases ${outcome.skippedPhases.join(", ")} skipped by the skip rule (their Conditions fail)`);
        if (outcome.isGoalAssumed) issues.push(`storyline ${storylineKey} phase ${outcome.row.phase}: goal ${outcome.row.goal_text_key} assumed`);
        const others = rows.filter(candidate => candidate !== row);
        if (outcome.change === StorylineRules.CHANGE.COMPLETED && outcome.row === null) {
            return { rows: others, write: async trans => charRepo.completeCharStorylineAsync(trans, charId, storylineKey, now), completedInfo: info };
        }
        const completedInfo = outcome.change === StorylineRules.CHANGE.COMPLETED ? info : null;
        return { rows: [...others, outcome.row], write: async trans => charRepo.insertCharStorylineAsync(trans, charId, outcome.row), completedInfo };
    }

    static async _stepPlanAsync({ db3Repo, charRepo }, charId, state, { cursor, steps, issues: foundIssues }, now) {
        const { ANSWER, HOLD } = DialogHandler;
        const LINE = StorylineRules.LINE;
        const step = steps[cursor.stepIndex];
        const issues = [...foundIssues];
        const lines = StorylineRules.serverLinesOf(step.script);
        const writes = [];
        const vocationLine = lines.find(([command]) => command === LINE.SELECT_VOCATION);
        let vocationPick = null;
        let vocationSet = null;
        if (vocationLine !== undefined && DialogHandler.VOCATION_SET_STORYLINES.has(cursor.storylineKey)) {
            if (!DialogHandler.VOCATION_BY_SCRIPT_NAME.has(vocationLine[1])) return DialogHandler._heldPlan(HOLD.VOCATION_SELECT, [...issues, `storyline ${cursor.storylineKey}: vocation ${vocationLine[1]} has no vocation number`]);
            vocationSet = { answer: ANSWER.VOCATION_SET, char: state.char, newVocation: DialogHandler.VOCATION_BY_SCRIPT_NAME.get(vocationLine[1]), vocationSkillRanks: await db3Repo.selectVocationSkillRanksAsync() };
        } else if (vocationLine !== undefined) {
            vocationPick = await DialogHandler._vocationPickAsync(db3Repo, vocationLine[1]);
            if (vocationPick === null) return DialogHandler._heldPlan(HOLD.VOCATION_SELECT, [...issues, `storyline ${cursor.storylineKey}: vocation ${vocationLine[1]} has no vocation number or no auto-given skill`]);
            const picked = vocationPick;
            writes.push(async trans => charRepo.updateCharVocationAsync(trans, charId, picked.vocation));
            writes.push(async trans => charRepo.upsertCharSkillsAsync(trans, charId, picked.skills));
        }
        let rows = state.rows;
        let isListChanged = false;
        let reward = null;
        if (step.firesResult === true) {
            const row = rows.find(candidate => candidate.storyline_key === cursor.storylineKey);
            const goals = StorylineRules.goalsOf(state.storyGoals, cursor.storylineKey);
            const group = row === undefined || row.phase === null ? null : StorylineRules.groupOfNpc(StorylineRules.groupsOf(goals, row.phase), cursor.npc);
            if (row !== undefined && row.phase !== null && group === null) issues.push(`storyline ${cursor.storylineKey} phase ${row.phase}: no group talks to ${cursor.npc}, moved on as Proceed`);
            const applied = Object.hasOwn(step, "resultPhase")
                ? DialogHandler._stepPhaseResult(state, rows, cursor.storylineKey, step.resultPhase, charRepo, charId, issues)
                : DialogHandler._applyResult(state, rows, cursor.storylineKey, group === null ? null : group.result, now, charRepo, charId, issues);
            rows = applied.rows;
            reward = applied.completedInfo;
            if (applied.write !== null) {
                writes.push(applied.write);
                isListChanged = true;
            }
        }
        let isResultHandedToServer = false;
        if (DialogHandler._handsResultToServer(steps, cursor.stepIndex)) {
            const applied = DialogHandler._handedResult(state, rows, cursor, now, charRepo, charId, issues);
            if (applied !== null) {
                rows = applied.rows;
                writes.push(applied.write);
                isResultHandedToServer = true;
                issues.push(`storyline ${cursor.storylineKey} phase ${cursor.phase} at ${cursor.npc}: the script never applies its phase Result; its last step ending with has_server_command last applies it, then the storyline list and signboards and the list again`);
            }
        }
        const rewardSkill = reward !== null && reward.reward_skill !== null ? { skill_key: reward.reward_skill, skill_rank: reward.reward_skill_rank } : null;
        const titleRestrictions = new Map((await db3Repo.selectTitleClassRestrictionsAsync()).map(title => [title.title_id, title.class_restriction]));
        const isAllClasses = titleId => titleRestrictions.has(titleId) && titleRestrictions.get(titleId) === DialogHandler.ALL_CLASSES_RESTRICTION;
        const acquiredTitleIds = [];
        let titleStats = null;
        const moveTitleStats = withStatRank => {
            titleStats = { answer: ANSWER.TITLE_STATS, withStatRank: (titleStats !== null && titleStats.withStatRank) || withStatRank };
        };
        const gives = [];
        const questGives = [];
        const titles = [];
        const takes = [];
        let tutorialStart = null;
        const isRewardLine = (itemKey, count) => reward !== null && ((itemKey === StorylineRules.GOLD_ITEM_CLASS && count === reward.reward_gold)
            || (reward.reward_item !== null && itemKey === reward.reward_item && count === reward.reward_item_count));
        for (const [command, arg1, arg2] of lines) {
            switch (command) {
                case LINE.GIVE_ITEM:
                    if (!isRewardLine(arg1, Number(arg2))) gives.push({ answer: ANSWER.ITEMS_GIVEN, gained: [{ itemKey: arg1, quantity: Number(arg2), isBound: DialogHandler.NOT_BOUND, colours: null, expiresAt: null }] });
                    break;
                case LINE.TAKE_ITEM:
                    takes.push({ answer: ANSWER.ITEMS_TAKEN, itemClass: ItemKey.parse(arg1).itemClass, count: Number(arg2) });
                    break;
                case LINE.GIVE_QUEST:
                    questGives.push({ answer: ANSWER.QUEST_RECORDS });
                    if (!state.questKeys.has(arg1)) issues.push(`quest ${arg1} given with no record of the char: no record added`);
                    break;
                case LINE.ACQUIRE_TITLE:
                    if (reward !== null && Number(arg1) === reward.reward_title) break;
                    titles.push({ answer: ANSWER.TITLE, titleId: Number(arg1) });
                    acquiredTitleIds.push(Number(arg1));
                    moveTitleStats(isAllClasses(Number(arg1)));
                    break;
                case LINE.NOTICE_TITLE:
                    titles.push({ answer: ANSWER.TITLE, titleId: Number(arg1) });
                    moveTitleStats(false);
                    issues.push(`title ${arg1} noticed: its state change is not known, nothing written`);
                    break;
                case LINE.REVEAL_STORYLINE: {
                    const revealed = DialogHandler._revealed(state, rows, arg1, charRepo, charId, issues);
                    rows = revealed.rows;
                    if (revealed.write !== null) {
                        writes.push(revealed.write);
                        isListChanged = true;
                    }
                    break;
                }
                case LINE.COMPLETE_STORYLINE:
                    if (arg1 !== cursor.storylineKey || reward === null) issues.push(`complete line of ${arg1} without its Result completing it`);
                    break;
                case LINE.DELETE_STORYLINE:
                    if (rows.some(row => row.storyline_key === arg1)) {
                        rows = rows.filter(row => row.storyline_key !== arg1);
                        writes.push(async trans => charRepo.deleteCharStorylineAsync(trans, charId, arg1));
                        isListChanged = true;
                    }
                    break;
                case LINE.START_UI_TUTORIAL:
                    tutorialStart = Number(arg1);
                    break;
                case LINE.SELECT_VOCATION:
                    break;
                default:
                    throw new Error(`server line ${command} is not handled`);
            }
        }
        const rewardBefore = [];
        const rewardAfter = [];
        if (reward !== null) {
            if (reward.reward_title > 0) {
                rewardBefore.push({ answer: ANSWER.TITLE, titleId: reward.reward_title });
                acquiredTitleIds.push(reward.reward_title);
                moveTitleStats(isAllClasses(reward.reward_title));
            }
            if (reward.reward_exp > 0) {
                const after = CharProgress.afterExpWon({ charLevel: state.char.char_level, exp: BigInt(state.char.exp) }, reward.reward_exp, await db3Repo.selectLevelExpsAsync());
                rewardBefore.push({ answer: ANSWER.CHAR_RECORD });
                writes.push(async trans => charRepo.updateCharLevelExpAsync(trans, charId, after.charLevel, after.exp));
            }
            if (rewardSkill !== null) {
                rewardBefore.push({ answer: ANSWER.SKILL_REWARD });
                if (state.facts.skillKeys.has(rewardSkill.skill_key)) issues.push(`skill reward ${rewardSkill.skill_key} already held: its rank is kept`);
                else writes.push(async trans => charRepo.upsertCharSkillsAsync(trans, charId, [rewardSkill]));
            }
            if (reward.reward_ap > 0) {
                // ap after = ap before + RewardAp
                const ap = state.char.ap + reward.reward_ap;
                rewardBefore.push({ answer: ANSWER.ACTION_POINTS, ap });
                writes.push(async trans => charRepo.updateCharApAsync(trans, charId, ap));
            }
            const gained = [
                ...(reward.reward_gold > 0 ? [GainedItems.plain({ itemClass: StorylineRules.GOLD_ITEM_CLASS, quantity: reward.reward_gold, isBound: DialogHandler.NOT_BOUND })] : []),
                ...(reward.reward_item !== null ? [{ itemKey: reward.reward_item, quantity: reward.reward_item_count, isBound: DialogHandler.NOT_BOUND, colours: null, expiresAt: null }] : []),
            ];
            if (gained.length > 0) rewardAfter.push({ answer: ANSWER.ITEMS_GIVEN, gained });
        }
        if (acquiredTitleIds.length > 0) writes.push(async trans => charRepo.upsertAcquiredTitlesAsync(trans, charId, acquiredTitleIds, TITLE_STATE_ACQUIRED, now));
        if (Object.hasOwn(step, "finishesTutorialGuide")) {
            const guideId = step.finishesTutorialGuide;
            writes.push(async trans => charRepo.upsertTutorialGuideAsync(trans, charId, guideId, true));
        }
        const manufactureLearned = [];
        if (Object.hasOwn(step, "learnsManufacture")) {
            const manufactureKey = step.learnsManufacture;
            if ((await charRepo.selectCharManufacturesAsync(charId)).some(row => row.manufacture_key === manufactureKey)) {
                issues.push(`manufacture ${manufactureKey} already learned: not learned again, its answers not sent`);
            } else {
                writes.push(async trans => DialogHandler.writeManufactureLearnedAsync(trans, charRepo, charId, manufactureKey, BigInt(now)));
                manufactureLearned.push({ answer: ANSWER.MANUFACTURE_LEARNED, manufactureKey }, { answer: ANSWER.CHAR_MANUFACTURES });
            }
        }
        const opensNewDialog = step.opensNewDialog === true;
        const soleStorylineKey = DialogHandler.SOLE_RECORD_STORYLINES.has(cursor.storylineKey) ? cursor.storylineKey : null;
        const stats = titleStats === null ? [] : [titleStats];
        const answers = [
            ...gives,
            ...questGives,
            ...(vocationPick === null ? [] : [{ answer: ANSWER.VOCATION_PICKED, grants: vocationPick.skills }]),
            ...(vocationSet === null ? [] : [vocationSet]),
            ...titles,
            ...rewardBefore,
            ...manufactureLearned,
            ...(opensNewDialog ? [{ answer: ANSWER.STORYLINES, soleStorylineKey }] : []),
            { answer: ANSWER.DIALOG, script: step.script, opensNewDialog },
            ...(!opensNewDialog && isListChanged ? [{ answer: ANSWER.STORYLINES, soleStorylineKey }] : []),
            ...takes,
            ...(rewardSkill === null ? [...rewardAfter, ...stats] : [...stats, { answer: ANSWER.SKILL_RANK_CHANGED, skillKey: rewardSkill.skill_key, rank: rewardSkill.skill_rank }, ...rewardAfter]),
            ...(isResultHandedToServer ? [{ answer: ANSWER.STORYLINES, soleStorylineKey }, { answer: ANSWER.STORYLINE_LIST, soleStorylineKey }] : []),
        ];
        const isDialogOver = cursor.stepIndex === steps.length - 1;
        return {
            hold: null, issues, answers, cursor, isDialogOver, tutorialStart, resendCount: null,
            writeAsync: async trans => {
                for (const write of writes) await write(trans);
            },
        };
    }

    // the phase Result of a step that names the phase it moves to (resultPhase, a branch of the script's buttons): the row moved there
    // instead of the skip rule's phase
    static _stepPhaseResult(state, rows, storylineKey, phase, charRepo, charId, issues) {
        const row = rows.find(candidate => candidate.storyline_key === storylineKey);
        if (row === undefined || row.phase === null) {
            issues.push(`storyline ${storylineKey} fired with no row at a phase: nothing changed`);
            return { rows, write: null, completedInfo: null };
        }
        const moved = StorylineRules.rowAt(DialogHandler._infoOf(state, storylineKey), phase, row.story_state);
        if (moved.isGoalAssumed) issues.push(`storyline ${storylineKey} phase ${phase}: goal ${moved.row.goal_text_key} assumed`);
        return { rows: [...rows.filter(candidate => candidate !== row), moved.row], write: async trans => charRepo.insertCharStorylineAsync(trans, charId, moved.row), completedInfo: null };
    }

    // a reveal line: an unrevealed row revealed, a storyline the char has no row of added revealed at its first phase
    static _revealed(state, rows, storylineKey, charRepo, charId, issues) {
        const info = DialogHandler._infoOf(state, storylineKey);
        const row = rows.find(candidate => candidate.storyline_key === storylineKey);
        if (row !== undefined) {
            if (row.story_state !== StorylineRules.UNREVEALED_STATE) return { rows, write: null };
            const revealedRow = { ...row, story_state: StorylineRules.revealedStateOf(info) };
            return { rows: [...rows.filter(candidate => candidate !== row), revealedRow], write: async trans => charRepo.insertCharStorylineAsync(trans, charId, revealedRow) };
        }
        const added = StorylineRules.revealedRowOf(info, StorylineRules.goalsOf(state.storyGoals, storylineKey));
        if (added.isGoalAssumed) issues.push(`storyline ${storylineKey} phase ${added.row.phase}: goal ${added.row.goal_text_key} assumed`);
        return { rows: [...rows, added.row], write: async trans => charRepo.insertCharStorylineAsync(trans, charId, added.row) };
    }

    /**
     * the vocation a vocation select line picks: its number and the vocation's auto-given skills (VocationSkillInfo) at their first rank
     * (VocationSkillRankInfo); null = a name with no vocation number or no auto-given skill
     * @param {Db3Repo} db3Repo @param {string} scriptName @returns {Promise<{ vocation: number, skills: { skill_key: string, skill_rank: number }[] } | null>}
     */
    static async _vocationPickAsync(db3Repo, scriptName) {
        if (!DialogHandler.VOCATION_BY_SCRIPT_NAME.has(scriptName)) return null;
        const ranks = await db3Repo.selectVocationSkillRanksAsync();
        const skills = (await db3Repo.selectVocationSkillsAsync())
            .filter(row => row.is_auto_give && row.vocation_class.toLowerCase() === scriptName)
            .map(row => ({ skill_key: row.skill_key, skill_rank: Math.min(...ranks.filter(rank => rank.skill_key === row.skill_key && rank.skill_rank > 0).map(rank => rank.skill_rank)) }))
            .filter(skill => Number.isFinite(skill.skill_rank));
        if (skills.length === 0) return null;
        return { vocation: DialogHandler.VOCATION_BY_SCRIPT_NAME.get(scriptName), skills };
    }

    // the step hands the phase Result's node to the server (has_server_command last) in a script that never applies its phase Result,
    // and no later step of the script hands it again
    static _handsResultToServer(steps, stepIndex) {
        const [command, arg] = DialogHandler.LAST_SERVER_COMMAND;
        const endsWithLast = step => step.script.length > 0 && step.script.at(-1)[0] === command && step.script.at(-1)[1] === arg;
        return !steps.some(step => step.firesResult === true) && endsWithLast(steps[stepIndex]) && !steps.slice(stepIndex + 1).some(endsWithLast);
    }

    /**
     * the phase Result of the step that hands it to the server: the char's row still at the dialog's phase, the NPC's group Conditions
     * holding; null = not applied
     * @returns {{ rows: CharsHasStorylinesTable[], write: (trans: Trans) => Promise<void> } | null}
     */
    static _handedResult(state, rows, cursor, now, charRepo, charId, issues) {
        const row = rows.find(candidate => candidate.storyline_key === cursor.storylineKey);
        if (row === undefined || row.phase !== cursor.phase) return null;
        const group = StorylineRules.groupOfNpc(StorylineRules.groupsOf(StorylineRules.goalsOf(state.storyGoals, cursor.storylineKey), row.phase), cursor.npc);
        if (group === null) return null;
        const verdict = StorylineRules.conditionsHold(group.conditions, state.facts);
        if (!verdict.holds) return null;
        for (const command of verdict.unreadCommands) issues.push(`storyline ${cursor.storylineKey} phase ${row.phase}: Condition ${command} is not read, taken as holding`);
        const applied = DialogHandler._applyResult(state, rows, cursor.storylineKey, group.result, now, charRepo, charId, issues);
        if (applied.completedInfo !== null) issues.push(`storyline ${cursor.storylineKey} completed by its step ending with has_server_command last: its rewards are not sent`);
        if (applied.write === null) return null;
        return { rows: applied.rows, write: applied.write };
    }

    static MISSION_GUIDE_REWARD_NOTICE_KEY = "GameUI_Heroes_Mission_Guide_Recv_Reward";
    static MISSION_GUIDE_REWARD_NOTICE_ARGS = Object.freeze([]);
    static MISSION_GUIDE_REWARD_MAIL_TITLE = "#GameUI_Heroes_Mission_Guide_Guide_Reward_Title";
    static MISSION_GUIDE_REWARD_MAIL_BODY = "";
    static MISSION_GUIDE_REWARD_MAIL_LIFETIME_MS = 2592000000n;
    static NO_CHARGE_GOLD = 0;
    // the FeatureMatrix feature (db3 spelling) whose value is the MissionGuideRewardInfo version in use
    static MISSION_GUIDE_VERSION_FEATURE = "MissonGuideVer";

    /**
     * a mission guide stage claim against the char's missions: refused when the char has not started the mission or it is done
     * @param {CharsHasMissionGuideMissionsTable[]} missions @param {{ groupId: number, missionId: number }} stage
     * @returns {string | null} a REFUSAL, null = claimable
     */
    static missionGuideClaimRefusal(missions, { groupId, missionId }) {
        const mission = missions.find(row => row.group_id === groupId && row.mission_id === missionId);
        if (mission === undefined) return DialogHandler.REFUSAL.NOT_STARTED;
        return mission.is_done ? DialogHandler.REFUSAL.ALREADY_DONE : null;
    }

    /**
     * the reward mail of a mission guide stage: a mission mail, its attachment the stage's MissionGuideRewardInfo reward of the version in use
     * (the item class without its [NAME:value] attributes, BIND:1 = bound)
     * @param {Db3Repo} db3Repo @param {{ groupId: number, missionId: number }} stage @param {number} now unix ms
     * @returns {Promise<{ mail: object, items: { category: string, val: object }[] }>}
     */
    static async missionGuideRewardMailAsync(db3Repo, { groupId, missionId }, now) {
        const version = DialogHandler._missionGuideVersionOf(await db3Repo.selectFeaturesAsync());
        const reward = (await db3Repo.selectMissionGuideRewardsAsync())
            .find(row => row.mission_guide_version === version && row.group_id === groupId && row.mission_id === missionId);
        if (reward === undefined) throw new Error(`mission guide stage ${groupId}/${missionId} has no MissionGuideRewardInfo row of version ${version}`);
        const gained = { itemKey: reward.reward_item_key, quantity: reward.reward_count, isBound: DialogHandler.NOT_BOUND, colours: null, expiresAt: null };
        const { category, val } = GainedItems.grantOf(gained, await db3Repo.selectItemClassesAsync(), await db3Repo.selectEquipItemsAsync());
        return {
            mail: {
                mail_type: MailType.MISSION, from_char_id: null, mail_title: DialogHandler.MISSION_GUIDE_REWARD_MAIL_TITLE, mail_body: DialogHandler.MISSION_GUIDE_REWARD_MAIL_BODY,
                charge_gold: DialogHandler.NO_CHARGE_GOLD, sent_at: BigInt(now), expires_at: BigInt(now) + DialogHandler.MISSION_GUIDE_REWARD_MAIL_LIFETIME_MS, is_read: false, is_received: false,
            },
            items: [{ category, val }],
        };
    }

    /**
     * the reward mail of a hero path season cleared: the season's quest cleared while HeroPath_V1 waits on it at the season's phase mails
     * the season's reward item as a story mail; another quest or phase = null
     * @param {Db3Repo} db3Repo @param {string} questKey @param {CharsHasStorylinesTable[]} rows the char's storyline rows before the clear
     * @param {number} now unix ms @returns {Promise<{ mail: object, items: object[] } | null>}
     */
    static async heroPathRewardMailAsync(db3Repo, questKey, rows, now) {
        const season = DialogHandler.HERO_PATH_REWARD_MAIL_SEASON;
        const row = rows.find(candidate => candidate.storyline_key === HeroPathModel.HERO_STORYLINE.storyline_key);
        if (questKey !== season.questKey || row === undefined || row.phase !== season.phase) return null;
        const gained = { itemKey: season.itemKey, quantity: season.quantity, isBound: DialogHandler.NOT_BOUND, colours: null, expiresAt: null };
        const { category, val } = GainedItems.grantOf(gained, await db3Repo.selectItemClassesAsync(), await db3Repo.selectEquipItemsAsync());
        return {
            mail: {
                mail_type: MailType.STORY, from_char_id: null, mail_title: DialogHandler.HERO_PATH_REWARD_MAIL_TITLE, mail_body: DialogHandler.HERO_PATH_REWARD_MAIL_BODY,
                charge_gold: DialogHandler.NO_CHARGE_GOLD, sent_at: BigInt(now), expires_at: BigInt(now) + DialogHandler.HERO_PATH_REWARD_MAIL_LIFETIME_MS, is_read: false, is_received: false,
            },
            items: [{ category, val }],
        };
    }

    // the MissionGuideRewardInfo version in use: the value of the FeatureMatrix MISSION_GUIDE_VERSION_FEATURE row
    static _missionGuideVersionOf(features) {
        const feature = features.find(row => row.feature === DialogHandler.MISSION_GUIDE_VERSION_FEATURE);
        if (feature === undefined || !feature.is_on) throw new Error(`FeatureMatrix ${DialogHandler.MISSION_GUIDE_VERSION_FEATURE} has no value for the boot language`);
        return Number(feature.value);
    }

    static MISSION_GUIDE_LEVEL_GOAL = "^HasLevel$";

    /**
     * the char's mission guide missions: its stored ones, with the level mission of the version in use counted at the char's level
     * (done once the level reaches the mission's count)
     * @param {CharRepo} charRepo @param {Db3Repo} db3Repo @param {bigint} charId @returns {Promise<CharsHasMissionGuideMissionsTable[]>} by group and mission
     */
    static async missionGuideMissionsAsync(charRepo, db3Repo, charId) {
        const stored = await charRepo.selectMissionGuideMissionsAsync(charId);
        const version = DialogHandler._missionGuideVersionOf(await db3Repo.selectFeaturesAsync());
        const levelMission = (await db3Repo.selectMissionGuideMissionsAsync())
            .find(row => row.mission_guide_version === version && row.goal === DialogHandler.MISSION_GUIDE_LEVEL_GOAL);
        if (levelMission === undefined) return stored;
        const { char_level: level } = CharacterRows.fromRow(await charRepo.selectCharAsync(null, charId));
        const isLevelMission = row => row.group_id === levelMission.group_id && row.mission_id === levelMission.mission_id;
        const storedLevelRow = stored.find(isLevelMission);
        const levelRow = { group_id: levelMission.group_id, mission_id: levelMission.mission_id, mission_count: level, is_done: (storedLevelRow?.is_done ?? false) || level >= levelMission.goal_count };
        return [...stored.filter(row => !isLevelMission(row)), levelRow]
            .toSorted((a, b) => a.group_id - b.group_id || a.mission_id - b.mission_id);
    }

    /** the char's mission guide (s2c CharMissionGuide) @param {CharRepo} charRepo @param {Db3Repo} db3Repo @param {bigint} charId @returns {Promise<Buffer>} */
    static async missionGuideFrameAsync(charRepo, db3Repo, charId) {
        return TagManager.CharMissionGuide.serialize(await DialogHandler.missionGuideMissionsAsync(charRepo, db3Repo, charId), await charRepo.selectMissionGuideGroupsAsync(charId));
    }

    /**
     * a growth mission claim against the char's completed missions: refused when the mission is not completed or already rewarded
     * @param {GrowthMissionTable[]} completed @param {{ missionType: number, missionNo: number }} mission
     * @returns {string | null} a REFUSAL, null = claimable
     */
    static growthMissionClaimRefusal(completed, { missionType, missionNo }) {
        const row = completed.find(done => done.mission_type === missionType && done.mission_no === missionNo);
        if (row === undefined) return DialogHandler.REFUSAL.NOT_COMPLETED;
        return row.is_rewarded ? DialogHandler.REFUSAL.ALREADY_REWARDED : null;
    }

    /** the rewards of a growth mission @param {Db3Repo} db3Repo @param {{ missionType: number, missionNo: number }} mission @returns {Promise<GrowthMissionRewardTable[]>} */
    static async growthMissionRewardsAsync(db3Repo, { missionType, missionNo }) {
        return (await db3Repo.selectGrowthMissionRewardsAsync()).filter(row => row.mission_type === missionType && row.mission_no === missionNo);
    }

    /** the char's growth missions (s2c GrowthMissions) @param {CharRepo} charRepo @param {Db3Repo} db3Repo @param {bigint} charId @returns {Promise<Buffer>} */
    static async growthMissionsFrameAsync(charRepo, db3Repo, charId) {
        return TagManager.GrowthMissions.serialize(await db3Repo.selectGrowthMissionsAsync(), await charRepo.selectGrowthMissionsAsync(charId));
    }

    static async _todayMissionClaimPlanAsync({ db3Repo, charRepo }, charId, todayMissionId) {
        const { ANSWER, HOLD } = DialogHandler;
        const mission = (await db3Repo.selectTodayMissionRewardsAsync()).find(row => row.mission_id === todayMissionId);
        if (mission === undefined) return DialogHandler._heldPlan(HOLD.UNKNOWN_MISSION, [`today mission ${todayMissionId} is not in TodayMissionInfo`]);
        const progress = (await charRepo.selectTodayMissionsAsync(charId)).find(row => row.mission_id === todayMissionId);
        if (progress !== undefined && progress.is_rewarded) return DialogHandler._heldPlan(HOLD.ALREADY_REWARDED, []);
        const rewarded = { mission_id: todayMissionId, mission_count: mission.goal_count, is_rewarded: true };
        return {
            hold: null, issues: [`guessed: today mission ${todayMissionId} is taken as complete (every today mission is complete and claimable)`], cursor: null, isDialogOver: false, tutorialStart: null, resendCount: null,
            answers: [
                { answer: ANSWER.MISSION_PROGRESS, todayMissionId, progress: mission.goal_count, rewarded: DialogHandler.TODAY_MISSION_REWARDED_FLAG },
                { answer: ANSWER.ITEMS_GIVEN, gained: [GainedItems.plain({ itemClass: mission.reward_item, quantity: mission.reward_item_count, isBound: DialogHandler.NOT_BOUND })] },
            ],
            writeAsync: async trans => {
                await charRepo.upsertTodayMissionAsync(trans, charId, rewarded);
            },
        };
    }

    static async _questClearedPlanAsync({ db3Repo, charRepo, itemRepo }, charId, questKey, now) {
        const state = await DialogHandler._storylineStateAsync({ db3Repo, charRepo, itemRepo }, charId);
        const issues = [];
        const writes = [];
        let rows = state.rows;
        for (const row of state.rows.filter(candidate => candidate.phase !== null)) {
            const goals = StorylineRules.goalsOf(state.storyGoals, row.storyline_key);
            const group = StorylineRules.groupOfQuest(StorylineRules.groupsOf(goals, row.phase), questKey);
            if (group === null) continue;
            const applied = DialogHandler._applyResult(state, rows, row.storyline_key, group.result, now, charRepo, charId, issues);
            rows = applied.rows;
            if (applied.completedInfo !== null) issues.push(`storyline ${row.storyline_key} completed by quest ${questKey}: its rewards are not sent`);
            if (applied.write !== null) writes.push(applied.write);
        }
        if (writes.length === 0) return DialogHandler._heldPlan(DialogHandler.HOLD.NO_CHANGE, issues);
        return {
            hold: null, issues, answers: [{ answer: DialogHandler.ANSWER.STORYLINES, soleStorylineKey: null }], cursor: null, isDialogOver: false, tutorialStart: null, resendCount: null,
            writeAsync: async trans => {
                for (const write of writes) await write(trans);
            },
        };
    }

    /**
     * the hero path pick: the char's class and the picked weapon select the rows of the hero path tables (all classes or the class,
     * every class but another one; every weapon type or the picked one) at the path's first progress. The hero path gives no skills:
     * no rank is written and no rank-up list is sent. The answers: the char's buffs with the progress's
     * status effects; the char's skill list as it is, closing; the storyline it starts; the pick with the progress; the stat rank,
     * stats and synthesis; the preset items and the bar's items given and the equipment among them worn on its parts; the worn items,
     * the look, the quick slot bar (the pick's bar, the hero path bar group below), the look; the stats, synthesis and stat rank after the
     * gear; the quick slot refresh.
     * The main-story pick: the main-story group below. A path that is neither, a char already on the hero path, a class or weapon
     * without preset rows = HOLD
     * @param {{ db3Repo: Db3Repo, charRepo: CharRepo }} repos @param {bigint} charId @param {{ path: number, weapon: number }} pick
     * @returns {Promise<StoryPlan>}
     */
    static async _heroPathPickPlanAsync({ db3Repo, charRepo }, charId, { path, weapon }) {
        const { ANSWER, HOLD } = DialogHandler;
        if (path === HeroPathModel.MAIN_STORY) return await DialogHandler._mainStoryPickPlanAsync(db3Repo, path, weapon);
        if (!HeroPathModel.isHero(path)) return DialogHandler._heldPlan(HOLD.UNKNOWN_PATH, [`path ${path} is neither the main story nor the hero path: nothing answered`]);
        const char = CharacterRows.fromRow(await charRepo.selectCharAsync(null, charId));
        const storyline = HeroPathModel.HERO_STORYLINE;
        if (!HeroPathModel.isPickOffered(await charRepo.selectCharStorylinesAsync(charId), await charRepo.selectCompletedCharStorylinesAsync(charId), char.char_level)) {
            return DialogHandler._heldPlan(HOLD.ALREADY_PICKED, [`a pick of a char past level ${HeroPathModel.PICK_LEVEL} or that walked or ended ${storyline.storyline_key}: nothing answered`]);
        }
        const start = DialogHandler._heroPathStartProgress(await db3Repo.selectHeroPathProgressesAsync());
        if (start === null) return DialogHandler._heldPlan(HOLD.NO_PROGRESS, ["HeroPathProgressInfo has no rows"]);
        const classKey = DialogHandler._heroPathClassKeyOf(char.class_id);
        const issues = [];
        const applies = row => DialogHandler._heroPathRowApplies(row, classKey, weapon, issues);
        const presets = (await db3Repo.selectHeroPathPresetsAsync()).filter(applies);
        if (!presets.some(row => row.weapon_type === weapon)) {
            return DialogHandler._heldPlan(HOLD.NO_PRESET, [...issues, `class ${classKey} has no preset of weapon ${weapon}: nothing answered`]);
        }
        const statusEffects = DialogHandler._heroPathStatusEffects((await db3Repo.selectHeroPathStatusEffectsAsync()).filter(row => row.progress_index === start.progress_index).filter(applies), issues);
        const barRankUps = (await db3Repo.selectHeroPathSkillRankUpsAsync()).filter(row => row.char_level <= start.char_level).filter(applies);
        const charSkills = (await charRepo.selectCharSkillsAsync(charId)).map(({ skill_key, skill_rank }) => ({ skill_key, skill_rank }));
        const itemClasses = await db3Repo.selectItemClassesAsync();
        const enchant = DialogHandler._heroPathBarArtifactEnchant(await db3Repo.selectEnchantsAsync());
        const gained = [
            ...DialogHandler._heroPathPresetGear(presets, itemClasses),
            ...DialogHandler._heroPathLeftHandGear(classKey, weapon, presets, itemClasses),
            ...DialogHandler._heroPathBarItems(itemClasses),
        ];
        const wear = DialogHandler._heroPathWornParts(gained, itemClasses, await db3Repo.selectEquipPartsAsync(), issues);
        issues.push(`the status effects ${statusEffects.map(effect => effect.type).join(", ")} are answered and counted in the stats, not kept: no store holds a permanent status effect`);
        issues.push(`the picked weapon ${weapon} is answered, not kept: no store holds the hero path's weapon`);
        const bar = DialogHandler._heroPathBar(await DialogHandler._heroPathQuickSlotSkillsAsync(db3Repo, barRankUps), issues);
        const { equip_set_id: equipSetId } = await charRepo.selectQuickSlotsAsync(charId);
        return {
            hold: null, issues, cursor: null, isDialogOver: false, tutorialStart: null, resendCount: null,
            answers: [
                { answer: ANSWER.HERO_PATH_BUFFS, statusEffects },
                { answer: ANSWER.SKILLS, skills: charSkills, isRefresh: true },
                { answer: ANSWER.STORYLINE_RECORDS, storylines: [storyline] },
                { answer: ANSWER.HERO_PATH_PICKED, path, weapon, progresses: HeroPathModel.startProgresses(path, [start]) },
                { answer: ANSWER.STAT_RANK },
                { answer: ANSWER.STATS, statusEffects },
                { answer: ANSWER.SYNTHESIS },
                { answer: ANSWER.HERO_PATH_GEAR, gained, wear, enchants: [enchant] },
                { answer: ANSWER.WORN_ITEMS },
                { answer: ANSWER.LOOK },
                { answer: ANSWER.QUICK_SLOT_BAR },
                { answer: ANSWER.LOOK },
                { answer: ANSWER.STATS, statusEffects },
                { answer: ANSWER.SYNTHESIS },
                { answer: ANSWER.STAT_RANK },
                { answer: ANSWER.QUICK_SLOT_REFRESH },
            ],
            writeAsync: async trans => {
                await charRepo.insertCharStorylineAsync(trans, charId, storyline);
                await charRepo.updateQuickSlotsAsync(trans, equipSetId, CharacterRows.toJson(QuickSlots.filled(bar)));
            },
        };
    }

    /**
     * the main-story pick: the char's storyline list, then the pick with the main story's start progresses (none); nothing written
     * @param {Db3Repo} db3Repo @param {number} path @param {number} weapon @returns {Promise<StoryPlan>}
     */
    static async _mainStoryPickPlanAsync(db3Repo, path, weapon) {
        const { ANSWER } = DialogHandler;
        return {
            hold: null, issues: [], cursor: null, isDialogOver: false, tutorialStart: null, resendCount: null,
            answers: [
                { answer: ANSWER.STORYLINES, soleStorylineKey: null },
                { answer: ANSWER.HERO_PATH_PICKED, path, weapon, progresses: HeroPathModel.startProgresses(path, await db3Repo.selectHeroPathProgressesAsync()) },
            ],
            writeAsync: async () => {},
        };
    }

    /**
     * the pick's skills that sit on a quick slot: the rank-up rows of the pick, distinct, in row order, of SkillInfo UseType
     * QUICK_SLOT_SKILL_USE_TYPE (a passive skill is left out). The rows only list the bar: the hero path gives no skills
     * @param {Db3Repo} db3Repo @param {HeroPathSkillRankUpTable[]} rankUps the rows of the pick's class, weapon and first progress
     * @returns {Promise<string[]>} skill keys in bar order
     */
    static async _heroPathQuickSlotSkillsAsync(db3Repo, rankUps) {
        const quickSlotSkillKeys = new Set((await db3Repo.selectSkillUseTypesAsync()).filter(row => row.use_type === DialogHandler.QUICK_SLOT_SKILL_USE_TYPE).map(row => row.skill_key));
        return [...new Set(rankUps.map(row => row.skill_key))].filter(skillKey => quickSlotSkillKeys.has(skillKey));
    }

    /**
     * the quick slot bar right after the pick, for every class: the bar's item slots, then the pick's quick slot skills in the skill
     * slots, every other slot empty; skills beyond the last skill slot are left off (an issue)
     * @param {string[]} skillKeys the pick's quick slot skills in bar order @param {string[]} issues
     * @returns {Record<string, string>} slot no -> shortcut, "" = empty
     */
    static _heroPathBar(skillKeys, issues) {
        const items = [...DialogHandler.HERO_PATH_BAR_STACKS, DialogHandler.HERO_PATH_BAR_ARTIFACT].map(item => [String(item.slotNo), item.shortcut]);
        const slots = DialogHandler.HERO_PATH_SKILL_SLOTS;
        if (skillKeys.length > slots.length) issues.push(`the pick's quick slot skills ${skillKeys.slice(slots.length).join(", ")} are past slot ${slots.at(-1)}: left off the bar`);
        const skills = skillKeys.slice(0, slots.length).map((skillKey, index) => [String(slots[index]), skillKey]);
        return QuickSlots.bar(Object.fromEntries([...items, ...skills]));
    }

    /**
     * the bar's items the pick gives, bound: HERO_PATH_BAR_STACK_QUANTITY of each stack item, then the artifact
     * @param {ItemClassTable[]} itemClasses @returns {import("../Models/Item/GainedItems.js").GainedItem[]}
     */
    static _heroPathBarItems(itemClasses) {
        const isBound = DialogHandler.HERO_PATH_BAR_ITEMS_ARE_BOUND;
        const stacks = DialogHandler.HERO_PATH_BAR_STACKS.map(({ itemClass }) => {
            if (!itemClasses.some(row => row.item_class_key === itemClass)) throw new Error(`hero path bar item ${itemClass} is not in ItemClassInfo`);
            return GainedItems.plain({ itemClass, quantity: DialogHandler.HERO_PATH_BAR_STACK_QUANTITY, isBound });
        });
        const { itemClass, quantity } = DialogHandler.HERO_PATH_BAR_ARTIFACT;
        return [...stacks, GainedItems.plain({ itemClass, quantity, isBound })];
    }

    /**
     * the bar artifact's enchant lines, each an EnchantInfo enchant of its side
     * @param {EnchantTable[]} enchants @returns {{ itemClass: string, prefix: string, suffix: string }}
     */
    static _heroPathBarArtifactEnchant(enchants) {
        const { itemClass, prefix, suffix } = DialogHandler.HERO_PATH_BAR_ARTIFACT;
        for (const [enchantKey, isPrefix] of [[prefix, true], [suffix, false]]) {
            const row = enchants.find(candidate => candidate.enchant_key === enchantKey);
            if (row === undefined || row.is_prefix !== isPrefix) throw new Error(`hero path bar artifact enchant ${enchantKey} is not an EnchantInfo ${isPrefix ? "prefix" : "suffix"}`);
        }
        return { itemClass, prefix, suffix };
    }

    /**
     * the item grants of the pick's gear: its gained items, each enchanted item's prefix and suffix written into slot 1
     * @param {{ gained: import("../Models/Item/GainedItems.js").GainedItem[], enchants: { itemClass: string, prefix: string, suffix: string }[] }} gear
     * @param {ItemClassTable[]} itemClasses @param {EquipItemTable[]} equipItems
     */
    static heroPathGearGrants({ gained, enchants }, itemClasses, equipItems) {
        return GainedItems.grantsOf(gained, itemClasses, equipItems).map(grant => {
            const enchant = enchants.find(candidate => candidate.itemClass === grant.itemClass);
            if (enchant === undefined) return grant;
            const prefixed = ItemEnchant.enchantedVal(grant.val, ItemEnchant.PREFIX, DialogHandler.FIRST_ENCHANT_SLOT, enchant.prefix);
            return { ...grant, val: ItemEnchant.enchantedVal(prefixed, ItemEnchant.SUFFIX, DialogHandler.FIRST_ENCHANT_SLOT, enchant.suffix) };
        });
    }

    /**
     * a season quest departed: the char's HeroPath_V1 row at the phase the quest departs from answers the departure to the quest's
     * world, the solo ship's party opened, the empty bless tokens, the party boarded, the ship, then the battle's launch: the char's
     * bless board, the battle server order and the launched ship. Nothing written. Another quest, no row, or a row at another
     * phase = HOLD
     * @param {CharRepo} charRepo @param {bigint} charId @param {string} questKey @param {boolean} isRedeparture @returns {Promise<StoryPlan>}
     */
    static async _heroPathDepartPlanAsync(charRepo, charId, questKey, isRedeparture) {
        const { HOLD, ANSWER } = DialogHandler;
        const phases = DialogHandler.HERO_PATH_SEASON_START_PHASES;
        if (!phases.has(questKey)) return DialogHandler._heldPlan(HOLD.NOT_SEASON_START, [`quest ${questKey} is not a hero path season quest: nothing answered`]);
        const storylineKey = HeroPathModel.HERO_STORYLINE.storyline_key;
        const row = (await charRepo.selectCharStorylinesAsync(charId)).find(candidate => candidate.storyline_key === storylineKey);
        if (row === undefined || row.phase !== phases.get(questKey)) {
            return DialogHandler._heldPlan(HOLD.NOT_SEASON_START, [`${questKey} departs from ${storylineKey} phase ${phases.get(questKey)}, the char is at ${row === undefined ? "no row" : row.phase}: nothing answered`]);
        }
        return {
            hold: null, cursor: null, isDialogOver: false, tutorialStart: null, resendCount: null,
            issues: isRedeparture ? [`${questKey} departed again: taken as a departure after the season's quest was left`] : [],
            answers: [
                { answer: ANSWER.QUEST_DEPARTURE, questKey },
                { answer: ANSWER.SHIP_PARTY_OPENED }, { answer: ANSWER.BLESS_TOKENS }, { answer: ANSWER.SHIP_PARTY_BOARDED }, { answer: ANSWER.SHIP },
                { answer: ANSWER.BLESS_BOARD }, { answer: ANSWER.BATTLE_SERVER_ORDER }, { answer: ANSWER.LAUNCH_SHIP },
            ],
            writeAsync: async () => {},
        };
    }

    /**
     * the hero path's completion claimed at HeroPath_V1's claim phase: the completion notice, the buffs without the hero path's status
     * effects, the quick slot refresh, the storyline list without HeroPath_V1, the appearance, the completion state, the completion
     * pack (HeroPathCompleteInfo Type 0 rows of all classes or the char's class whose Feature is on, each ItemClassEx x RewardCount),
     * then the worn items, the look, the quick slot bar, the look, the stat rank, the stats and the synthesis; HeroPath_V1 completed.
     * The gear the claim takes back is not answered (owner ruling). Another phase or no row = HOLD
     * @param {{ db3Repo: Db3Repo, charRepo: CharRepo }} repos @param {bigint} charId @param {number} now unix ms @returns {Promise<StoryPlan>}
     */
    static async _heroPathClaimPlanAsync({ db3Repo, charRepo }, charId, now) {
        const { HOLD, ANSWER } = DialogHandler;
        const storylineKey = HeroPathModel.HERO_STORYLINE.storyline_key;
        const row = (await charRepo.selectCharStorylinesAsync(charId)).find(candidate => candidate.storyline_key === storylineKey);
        if (row === undefined || !DialogHandler.HERO_PATH_CLAIMABLE_PHASES.includes(row.phase)) {
            return DialogHandler._heldPlan(HOLD.NOT_CLAIMABLE, [`a claim at ${storylineKey} ${row === undefined ? "with no row" : `phase ${row.phase}`} (claimable at ${DialogHandler.HERO_PATH_CLAIM_PHASE}): nothing answered`]);
        }
        const issues = ["the gear the hero path claim takes back is held (owner ruling): no items taken"];
        const classKey = DialogHandler._heroPathClassKeyOf(CharacterRows.fromRow(await charRepo.selectCharAsync(null, charId)).class_id);
        const isForClass = row => row.class_restriction_key === DialogHandler.ALL_CLASSES_RESTRICTION || row.class_restriction_key === classKey;
        const gained = (await db3Repo.selectHeroPathCompletePackAsync()).filter(isForClass)
            .map(row => ({ itemKey: row.item_class_ex, quantity: row.reward_count, isBound: DialogHandler.NOT_BOUND, colours: null, expiresAt: null }));
        return {
            hold: null, cursor: null, isDialogOver: false, tutorialStart: null, resendCount: null,
            issues,
            answers: [
                { answer: ANSWER.HERO_PATH_COMPLETE_NOTICE },
                { answer: ANSWER.BUFFS },
                { answer: ANSWER.QUICK_SLOT_REFRESH },
                { answer: ANSWER.STORYLINE_LIST },
                { answer: ANSWER.APPEARANCE },
                { answer: ANSWER.HERO_PATH_STATE },
                { answer: ANSWER.ITEMS_GIVEN, gained },
                { answer: ANSWER.WORN_ITEMS },
                { answer: ANSWER.LOOK },
                { answer: ANSWER.QUICK_SLOT_BAR },
                { answer: ANSWER.LOOK },
                { answer: ANSWER.STAT_RANK },
                { answer: ANSWER.STATS, statusEffects: [] },
                { answer: ANSWER.SYNTHESIS },
            ],
            writeAsync: async trans => {
                await charRepo.completeCharStorylineAsync(trans, charId, storylineKey, now);
            },
        };
    }

    /**
     * the hero path end's clearing writes, in the caller's transaction: HeroPath_V1 completed, never deleted, so the row stays and the
     * Hero's Path status effects (derived from an open HeroPath_V1, heroPathStatusEffectsAsync) end with it. The gear stays: no item is
     * taken. A char without the row gets none
     * @param {Trans} trans @param {CharRepo} charRepo @param {bigint} charId @param {number} now unix ms
     */
    static async writeHeroPathEndAsync(trans, charRepo, charId, now) {
        await charRepo.completeCharStorylineAsync(trans, charId, HeroPathModel.HERO_STORYLINE.storyline_key, now);
    }

    // the tab group whose list, without the group itself, is the passed tab ids after that many finished seasons
    static HERO_PATH_TAB_GROUP_BY_FINISHED_SEASONS = Object.freeze(new Map([
        [1, 110000],
        [2, 120000],
        [3, 120000],
    ]));

    /**
     * the hero path state a char walking the path loads with (null = not walking it): the seasons its HeroPath_V1 phase has passed (a
     * season is passed at the next season's start phase, the last one at the claim phase), and the tab ids passed by then
     * @param {CharRepo} charRepo @param {Db3Repo} db3Repo @param {bigint} charId
     * @returns {Promise<{ passedTabIds: number[], finishedSeasons: { season: number, lastProgressIndex: number }[] } | null>}
     */
    static async heroPathWalkingStateAsync(charRepo, db3Repo, charId) {
        const storyline = await DialogHandler.openHeroStorylineAsync(charRepo, charId);
        if (storyline === null) return null;
        const progresses = await db3Repo.selectHeroPathProgressesAsync();
        const phases = StorylineRules.phasesOf(StorylineRules.goalsOf(await db3Repo.selectStoryGoalsAsync(), HeroPathModel.HERO_STORYLINE.storyline_key));
        const seasonQuests = (await db3Repo.selectHeroPathQuestsAsync()).toSorted((a, b) => a.season - b.season);
        const phaseIndex = phases.indexOf(storyline.phase);
        const isPassed = (seasonQuest, at) => {
            const passPhase = at + 1 < seasonQuests.length ? seasonQuests[at + 1].storyline_phase : DialogHandler.HERO_PATH_CLAIM_PHASE;
            return phaseIndex !== -1 && phaseIndex >= phases.indexOf(passPhase);
        };
        const finishedSeasons = seasonQuests
            .filter(isPassed)
            .map(seasonQuest => progresses.filter(row => row.season === seasonQuest.season).at(-1))
            .map(lastRow => ({ season: lastRow.season, lastProgressIndex: lastRow.progress_index }));
        const tabGroup = DialogHandler.HERO_PATH_TAB_GROUP_BY_FINISHED_SEASONS.get(finishedSeasons.length);
        if (tabGroup === undefined) return { passedTabIds: [], finishedSeasons };
        const { listBody } = DialogHandler.heroPathTabListOf(tabGroup);
        const idCount = listBody[5] - 1;
        const passedTabIds = Array.from({ length: idCount }, (_, at) => listBody.readUInt32BE(6 + at * 5 + 1)).filter(tabId => tabId !== tabGroup);
        return { passedTabIds, finishedSeasons };
    }

    /**
     * the list a hero path tab group is answered with: the group's own list as sent for it, else the list of the nearest group that has
     * one (the lower on a tie)
     * @param {number} group @returns {{ listBody: Buffer, listGroup: number }}
     */
    static heroPathTabListOf(group) {
        const groups = [...HERO_PATH_TAB_LISTS.keys()];
        const listGroup = HERO_PATH_TAB_LISTS.has(group) ? group
            : groups.reduce((nearest, candidate) => (Math.abs(candidate - group) < Math.abs(nearest - group) ? candidate : nearest));
        return { listBody: Buffer.from(HERO_PATH_TAB_LISTS.get(listGroup), "base64"), listGroup };
    }

    /**
     * the status effects of a Hero's Path step for the class, each at its row's level. The picked weapon is not kept, so a class's rows
     * of either weapon count, each effect once (its first row)
     * @param {Db3Repo} db3Repo @param {number} classId @param {number | null} progressIndex null = none reached @param {string[]} issues
     * @returns {Promise<{ type: string, level: number }[]>}
     */
    static async heroPathStepEffectsAsync(db3Repo, classId, progressIndex, issues) {
        if (progressIndex === null) return [];
        const classKey = DialogHandler._heroPathClassKeyOf(classId);
        const anyWeapon = row => DialogHandler._heroPathRowApplies({ ...row, weapon_type: DialogHandler.HERO_PATH_ALL_WEAPONS }, classKey, DialogHandler.HERO_PATH_ALL_WEAPONS, issues);
        const rows = (await db3Repo.selectHeroPathStatusEffectsAsync()).filter(row => row.progress_index === progressIndex).filter(anyWeapon);
        const firstRows = rows.filter((row, at) => rows.findIndex(other => other.status_effect_key === row.status_effect_key) === at);
        return firstRows.map(row => ({ type: row.status_effect_key, level: row.effect_level }));
    }

    /**
     * the Hero's Path status effects the char carries, derived and never stored. The state machine:
     * - HeroPath_V1 active (started, not completed): the season and class effects of the step the char's level reached
     *   (heroPathStepEffectsAsync at HeroPathTick.reachedRowOf)
     * - a season battle abandoned: the level stays, so the effects stay; HeroPath_V1 stays at the season's start phase, since no step
     *   writes its phase
     * - claimed (HeroPath_V1 completed), or the path never picked: none
     * @param {CharRepo} charRepo @param {Db3Repo} db3Repo @param {bigint} charId @param {string[]} issues
     * @returns {Promise<{ type: string, level: number }[]>}
     */
    static async heroPathStatusEffectsAsync(charRepo, db3Repo, charId, issues) {
        const heroStoryline = await DialogHandler.openHeroStorylineAsync(charRepo, charId);
        if (heroStoryline === null) return [];
        const { class_id: classId, char_level: level } = CharacterRows.fromRow(await charRepo.selectCharAsync(null, charId));
        const progresses = await db3Repo.selectHeroPathProgressesAsync();
        const lastSeason = progresses[progresses.length - 1].season;
        const reached = HeroPathTick.reachedRowOf(progresses, lastSeason, level);
        return DialogHandler.heroPathStepEffectsAsync(db3Repo, classId, reached === null ? null : reached.progress_index, issues);
    }

    /** the char's HeroPath_V1 record while it walks the path (null = never started, or completed by the claim) @param {CharRepo} charRepo @param {bigint} charId @returns {Promise<CharsHasStorylinesTable | null>} */
    static async openHeroStorylineAsync(charRepo, charId) {
        const storylineKey = HeroPathModel.HERO_STORYLINE.storyline_key;
        return (await charRepo.selectCharStorylinesAsync(charId)).find(row => row.storyline_key === storylineKey) ?? null;
    }

    /**
     * the weapon a char walks the hero path with: the weapon type of the class's preset row whose item the char wears (null = it wears
     * none of them)
     * @param {Db3Repo} db3Repo @param {number} classId @param {string[]} wornItemClasses @param {string[]} issues @returns {Promise<number | null>}
     */
    static async heroPathWeaponOfAsync(db3Repo, classId, wornItemClasses, issues) {
        const classKey = DialogHandler._heroPathClassKeyOf(classId);
        const anyWeapon = row => DialogHandler._heroPathRowApplies({ ...row, weapon_type: DialogHandler.HERO_PATH_ALL_WEAPONS }, classKey, DialogHandler.HERO_PATH_ALL_WEAPONS, issues);
        const worn = new Set(wornItemClasses);
        const preset = (await db3Repo.selectHeroPathPresetsAsync()).filter(anyWeapon)
            .find(row => row.weapon_type !== DialogHandler.HERO_PATH_ALL_WEAPONS && worn.has(ItemKey.parse(row.item_class_ex).itemClass));
        return preset === undefined ? null : preset.weapon_type;
    }

    /**
     * the preset items of the class on the weapon (their item classes, in table order)
     * @param {Db3Repo} db3Repo @param {number} classId @param {number} weapon @param {string[]} issues @returns {Promise<string[]>}
     */
    static async heroPathPresetItemClassesAsync(db3Repo, classId, weapon, issues) {
        const classKey = DialogHandler._heroPathClassKeyOf(classId);
        return (await db3Repo.selectHeroPathPresetsAsync()).filter(row => DialogHandler._heroPathRowApplies(row, classKey, weapon, issues))
            .map(row => ItemKey.parse(row.item_class_ex).itemClass);
    }

    /**
     * what a Hero's Path step does besides its level, read before it is written: the char's skills (the hero path gives no skills: a step
     * raises no rank, so no LearnSkill mission completes on it), the growth missions it completes, the equal quest list when it sends one,
     * the season quest. A step releases no story: it starts and completes no storyline, gives and clears no quest and grants no title
     * (the hero path end releases them all), so no ClearStory mission completes on it. A char not walking the path (no open HeroPath_V1:
     * never picked, claimed, or the hero path end) has no step: null
     * @param {{ charRepo: CharRepo, itemRepo: ItemRepo, db3Repo: Db3Repo }} repos @param {bigint} charId @param {object} char @param {HeroPathProgressTable} row
     * @param {number} season @param {string[]} issues
     */
    static async planHeroPathStepAsync({ charRepo, itemRepo, db3Repo }, charId, char, row, season, issues) {
        if ((await DialogHandler.openHeroStorylineAsync(charRepo, charId)) === null) return null;
        const oldLevel = char.char_level;
        const newLevel = row.char_level;
        const gives = await db3Repo.selectStorylineGivesAsync();
        const storyGoals = await db3Repo.selectStoryGoalsAsync();
        const wornItems = ItemRows.fromRows(await itemRepo.selectItemsAsync((await itemRepo.selectWornPartsAsync(charId)).map(worn => worn.item_id)));
        const weapon = await DialogHandler.heroPathWeaponOfAsync(db3Repo, char.class_id, wornItems.map(item => item.val.item_class_key), issues);
        if (weapon === null) issues.push("the char wears no hero path preset weapon: only the hero path rows of every weapon type apply");
        const weaponType = weapon ?? DialogHandler.HERO_PATH_ALL_WEAPONS;
        const skillsBefore = await charRepo.selectCharSkillsAsync(charId);
        const missions = GrowthMissionRules.missionsOf(await db3Repo.selectGrowthMissionInfosAsync(), char.class_id);
        const done = await charRepo.selectGrowthMissionsAsync(charId);
        const completed = GrowthMissionRules.completedBy(missions, done, { oldLevel, newLevel, completedStorylines: new Set(), skillRanks: DialogHandler.HERO_PATH_STEP_RANK_UPS });
        const ofKind = kind => completed.filter(mission => GrowthMissionRules.goalOf(mission.goal).kind === kind);
        const equalQuestGive = gives.find(give => give.storyline_key === HeroPathTick.EQUAL_QUEST_STORYLINE);
        const equalQuestOpenLevel = equalQuestGive === undefined ? null : HeroPathSkips.levelOfCondition(equalQuestGive.auto_give_level_condition);
        if (equalQuestOpenLevel === null) issues.push(`${HeroPathTick.EQUAL_QUEST_STORYLINE} has no auto-give level: the equal quest list is not sent`);
        const titleIds = [];
        const isEqualQuestsSent = equalQuestOpenLevel !== null && HeroPathTick.sendsEqualQuests(titleIds.length, newLevel, equalQuestOpenLevel);
        const seasonQuest = (await db3Repo.selectHeroPathQuestsAsync()).find(quest => quest.season === season);
        if (seasonQuest === undefined) throw new Error(`HeroPathQuestInfo has no season ${season}`);
        const phases = StorylineRules.phasesOf(StorylineRules.goalsOf(storyGoals, HeroPathModel.HERO_STORYLINE.storyline_key));
        return {
            titleIds, skillsBefore, missions, done,
            levelMissions: ofKind(GrowthMissionRules.LEVEL), learnSkillMissions: ofKind(GrowthMissionRules.LEARN_SKILL), clearStoryMissions: ofKind(GrowthMissionRules.CLEAR_STORY),
            hasUnrewardedMission: completed.some(mission => !GrowthMissionRules.isRewardedAtOnce(mission)),
            equalQuests: isEqualQuestsSent ? { listed: await db3Repo.selectListedEqualQuestsAsync(), isOpen: newLevel >= equalQuestOpenLevel } : null, equalQuestOpenLevel,
            seasonQuest, storylinePhase: HeroPathTick.stepPhaseOf(seasonQuest.storyline_phase, phases, HeroPathTick.isClearStep(row)),
            presetItemClasses: await DialogHandler.heroPathPresetItemClassesAsync(db3Repo, char.class_id, weaponType, issues),
        };
    }

    /**
     * a step's writes in the step's transaction: the HeroPath_V1 phase it leaves, the titles it grants, the growth missions it completes;
     * no other storyline, no quest (a step releases no story) and no skills (the hero path gives no skills)
     * @param {Trans} trans @param {CharRepo} charRepo @param {bigint} charId @param {object} plan planHeroPathStepAsync's @param {number} now unix ms
     */
    static async writeHeroPathStepAsync(trans, charRepo, charId, plan, now) {
        await charRepo.insertCharStorylineAsync(trans, charId, DialogHandler._heroPathStepStoryline(plan));
        if (plan.titleIds.length > 0) {
            await charRepo.addCharTitleCountsAsync(trans, charId, plan.titleIds.map(titleId => ({ title_id: titleId, add_count: 1, target_count: 1, reveal_count: 1 })), BigInt(now), null);
        }
        const completed = [...plan.levelMissions, ...plan.learnSkillMissions, ...plan.clearStoryMissions];
        await charRepo.insertMissingCharGrowthMissionsAsync(trans, charId, completed.map(mission => ({ mission_type: mission.mission_type, mission_no: mission.mission_no, is_rewarded: GrowthMissionRules.isRewardedAtOnce(mission) })));
    }

    /** the HeroPath_V1 row a step leaves: the season's start phase, the phase after it on the season's clear step; written and sent the same */
    static _heroPathStepStoryline(plan) {
        return { ...HeroPathModel.HERO_STORYLINE, phase: plan.storylinePhase };
    }

    // a step's growth mission frames: a Level or ClearStory mission's completion with the list after it, each; the LearnSkill missions'
    // completions with one list after them
    static _heroPathGrowthFrames(plan) {
        const { GrowthMissionCompleted, GrowthMissions } = TagManager;
        const done = [...plan.done];
        const complete = mission => {
            done.push({ mission_type: mission.mission_type, mission_no: mission.mission_no, is_rewarded: GrowthMissionRules.isRewardedAtOnce(mission) });
            return GrowthMissionCompleted.serialize(mission.mission_type, mission.mission_no);
        };
        const pairsOf = missions => missions.flatMap(mission => [complete(mission), GrowthMissions.serialize(plan.missions, done)]);
        const level = pairsOf(plan.levelMissions);
        const learnSkillCompletions = plan.learnSkillMissions.map(complete);
        const learnSkill = learnSkillCompletions.length === 0 ? [] : [...learnSkillCompletions, GrowthMissions.serialize(plan.missions, done)];
        return { level, learnSkill, clearStory: pairsOf(plan.clearStoryMissions) };
    }

    /**
     * a step's story frames: the growth missions, the equal quest list when the step sends it, the titles it grants, the hero storyline at
     * its phase and the play guide while a completed mission waits for its reward
     * @param {object} plan planHeroPathStepAsync's @param {number} now unix ms
     */
    static heroPathStepStoryFrames(plan, now) {
        const T = TagManager;
        return {
            growth: DialogHandler._heroPathGrowthFrames(plan),
            equalQuests: plan.equalQuests === null ? [] : [T.EqualQuestFlags.serialListed(TagManager.tagOf(T.EqualQuestFlags), plan.equalQuests.listed, plan.equalQuests.isOpen)],
            titleGrant: plan.titleIds.length === 0 ? null
                : T.CharTitleProgress.serialGranted(TagManager.tagOf(T.CharTitleProgress), plan.titleIds.map(titleId => ({ title_id: titleId, title_state: T.CharTitleProgress.ACQUIRED, achieved_at: BigInt(now), achieved_quest_key: null }))),
            storyline: T.CharStorylines.serialize([DialogHandler._heroPathStepStoryline(plan)]),
            playGuide: plan.hasUnrewardedMission ? [T.NoticeBoardEntry.serialPlayGuideReward(TagManager.tagOf(T.NoticeBoardEntry))] : [],
        };
    }

    /** the progress a hero path starts at @param {HeroPathProgressTable[]} progresses by season, then index @returns {HeroPathProgressTable | null} */
    static _heroPathStartProgress(progresses) {
        return progresses.length === 0 ? null : progresses[0];
    }

    /** @param {number} classId @returns {string} the class key the hero path tables restrict rows to */
    static _heroPathClassKeyOf(classId) {
        const classKey = Object.keys(ClassType).find(key => ClassType[key] === classId);
        if (classKey === undefined) throw new Error(`class ${classId} has no class key`);
        return classKey;
    }

    /**
     * a hero path row applies to the class on the weapon: its weapon type is every weapon type or the weapon; its class restriction is
     * all classes, the class, or every class but another class. Any other restriction is not read: the row is left out (an issue)
     * @param {{ class_restriction_key: string, weapon_type: number }} row @param {string} classKey @param {number} weapon @param {string[]} issues
     */
    static _heroPathRowApplies({ class_restriction_key: restriction, weapon_type: weaponType }, classKey, weapon, issues) {
        if (weaponType !== DialogHandler.HERO_PATH_ALL_WEAPONS && weaponType !== weapon) return false;
        if (restriction === DialogHandler.ALL_CLASSES_RESTRICTION || restriction === classKey) return true;
        const isClassKey = key => Object.hasOwn(ClassType, key);
        if (isClassKey(restriction)) return false;
        const exceptClass = restriction.startsWith(DialogHandler.HERO_PATH_EXCEPT_CLASS_MARK) ? restriction.slice(DialogHandler.HERO_PATH_EXCEPT_CLASS_MARK.length) : null;
        if (exceptClass !== null && isClassKey(exceptClass)) return exceptClass !== classKey;
        const issue = `hero path class restriction ${restriction} is not read: its rows are left out`;
        if (!issues.includes(issue)) issues.push(issue);
        return false;
    }

    /**
     * the status effects of the progress as the buffs list shows them; a level the list does not show is an issue
     * @param {HeroPathStatusEffectTable[]} rows @param {string[]} issues @returns {ActiveEffectTable[]}
     */
    static _heroPathStatusEffects(rows, issues) {
        for (const row of rows.filter(candidate => candidate.effect_level !== CharBuffs.LEVEL)) {
            issues.push(`status effect ${row.status_effect_key} level ${row.effect_level} is shown at level ${CharBuffs.LEVEL}`);
        }
        return rows.map(row => ({ type: row.status_effect_key, level: row.effect_level }));
    }

    /** the items of the preset rows, bound, with their colours @param {HeroPathPresetTable[]} presets @param {ItemClassTable[]} itemClasses */
    static _heroPathPresetGear(presets, itemClasses) {
        return presets.map(row => ({
            itemKey: row.item_class_ex,
            quantity: row.item_count,
            isBound: DialogHandler.HERO_PATH_PRESET_IS_BOUND,
            colours: DialogHandler._heroPathPresetColours(row, itemClasses),
            expiresAt: null,
        }));
    }

    /**
     * the colours of a preset item: the weapon in BlackWhiteColours, any other item the row's six colours (none when every colour is
     * unset)
     * @param {HeroPathPresetTable} row @param {ItemClassTable[]} itemClasses @returns {readonly number[] | null}
     */
    static _heroPathPresetColours(row, itemClasses) {
        const { itemClass } = ItemKey.parse(row.item_class_ex);
        const info = itemClasses.find(candidate => candidate.item_class_key === itemClass);
        if (info === undefined) throw new Error(`hero path preset item ${row.item_class_ex} is not in ItemClassInfo`);
        if (info.category === DialogHandler.HERO_PATH_WEAPON_CATEGORY) return BlackWhiteColours.colours();
        return row.colours.every(colour => colour === DialogHandler.HERO_PATH_UNSET_COLOUR) ? null : row.colours;
    }

    /**
     * the left-hand weapon of the class on the picked weapon (tier 1 of its HERO_PATH_LEFT_HAND_CHAINS chain), bound like the preset gear,
     * with the attributes of the picked weapon's preset item and the weapon colours (BlackWhiteColours); none for a class or weapon not listed
     * @param {string} classKey @param {number} weapon @param {HeroPathPresetTable[]} presets the pick's preset rows
     * @param {ItemClassTable[]} itemClasses @returns {import("../Models/Item/GainedItems.js").GainedItem[]}
     */
    static _heroPathLeftHandGear(classKey, weapon, presets, itemClasses) {
        const chain = DialogHandler.HERO_PATH_LEFT_HAND_CHAINS.find(candidate => candidate.classKey === classKey && candidate.weapons.includes(weapon));
        if (chain === undefined) return [];
        const itemClass = chain.tiers[0];
        if (!itemClasses.some(row => row.item_class_key === itemClass)) throw new Error(`hero path left-hand item ${itemClass} is not in ItemClassInfo`);
        const weaponPreset = presets.find(row => row.weapon_type === weapon
            && itemClasses.find(candidate => candidate.item_class_key === ItemKey.parse(row.item_class_ex).itemClass)?.category === DialogHandler.HERO_PATH_WEAPON_CATEGORY);
        if (weaponPreset === undefined) throw new Error(`class ${classKey} has no preset weapon of weapon type ${weapon} to take the left-hand item's attributes from`);
        const attributes = ItemKey.parse(weaponPreset.item_class_ex).attributes.map(([name, value]) => `[${name}:${value}]`).join("");
        return [{
            itemKey: `${itemClass}${attributes}`,
            quantity: DialogHandler.HERO_PATH_LEFT_HAND_QUANTITY,
            isBound: DialogHandler.HERO_PATH_PRESET_IS_BOUND,
            colours: BlackWhiteColours.colours(),
            expiresAt: null,
        }];
    }

    /**
     * the next left-hand tier the char gets, read before it is written. The char's chain (HERO_PATH_LEFT_HAND_CHAINS) is the chain of a
     * chain item it holds, worn or in the bag: the worn one first, then the highest tier. The next tier is the one after the highest tier
     * of that chain the char holds (one step, never a tier it holds or one below): bound, in the weapon colours (BlackWhiteColours), worn
     * on HERO_PATH_LEFT_HAND_PART. A char holding no chain item, or its chain's last tier, gets none (next null); line says what was found
     * @param {{ itemRepo: ItemRepo }} repos @param {bigint} charId
     * @returns {Promise<{ next: { gained: import("../Models/Item/GainedItems.js").GainedItem, itemClass: string, equipPart: number } | null, line: string }>}
     */
    static async heroPathNextLeftHandAsync({ itemRepo }, charId) {
        const chains = DialogHandler.HERO_PATH_LEFT_HAND_CHAINS;
        const itemClassOf = tierKey => ItemKey.parse(tierKey).itemClass;
        const held = ItemRows.fromRows(await itemRepo.selectHeldItemsOfClassesAsync(charId, chains.flatMap(chain => chain.tiers.map(itemClassOf))));
        if (held.length === 0) return { next: null, line: "the char holds no hero path left-hand item" };
        const wornIds = new Set((await itemRepo.selectWornPartsAsync(charId)).map(worn => String(worn.item_id)));
        const placed = held.map(item => {
            const chain = chains.find(candidate => candidate.tiers.some(tierKey => itemClassOf(tierKey) === item.val.item_class_key));
            return { chain, tierIndex: chain.tiers.findIndex(tierKey => itemClassOf(tierKey) === item.val.item_class_key), isWorn: wornIds.has(String(item.id)) };
        });
        const isPreferred = (candidate, best) => (candidate.isWorn === best.isWorn ? candidate.tierIndex > best.tierIndex : candidate.isWorn);
        const chosen = placed.reduce((best, candidate) => (isPreferred(candidate, best) ? candidate : best));
        const highestIndex = Math.max(...placed.filter(candidate => candidate.chain === chosen.chain).map(candidate => candidate.tierIndex));
        const highestKey = chosen.chain.tiers[highestIndex];
        if (highestIndex === chosen.chain.tiers.length - 1) return { next: null, line: `the char holds the last tier ${itemClassOf(highestKey)} of its hero path left-hand chain` };
        const itemKey = chosen.chain.tiers[highestIndex + 1];
        return {
            next: {
                gained: { itemKey, quantity: DialogHandler.HERO_PATH_LEFT_HAND_QUANTITY, isBound: DialogHandler.HERO_PATH_PRESET_IS_BOUND, colours: BlackWhiteColours.colours(), expiresAt: null },
                itemClass: itemClassOf(itemKey),
                equipPart: DialogHandler.HERO_PATH_LEFT_HAND_PART,
            },
            line: `the char holds ${itemClassOf(highestKey)} of its hero path left-hand chain: the next tier ${itemKey} is given and worn`,
        };
    }

    /**
     * whether a Hero's Path step gives the next left-hand tier (heroPathNextLeftHandAsync): the clear step of
     * HERO_PATH_LEFT_HAND_STEP_SEASON_QUEST @param {HeroPathProgressTable} row @param {object} plan planHeroPathStepAsync's @returns {boolean}
     */
    static isHeroPathLeftHandStep(row, plan) {
        return HeroPathTick.isClearStep(row) && plan.seasonQuest.quest_key === DialogHandler.HERO_PATH_LEFT_HAND_STEP_SEASON_QUEST;
    }

    /**
     * the equip part each equipment item the pick gives is worn on: the first equip part of the item's category (EquipPartInfo) no
     * earlier item took, in the given order; an item of a category with no equip part is not worn
     * @param {{ itemKey: string, quantity: number }[]} gained the preset items, then the bar's items
     * @param {ItemClassTable[]} itemClasses @param {EquipPartTable[]} equipParts @param {string[]} issues
     * @returns {{ itemClass: string, equipPart: number }[]}
     */
    static _heroPathWornParts(gained, itemClasses, equipParts, issues) {
        const taken = new Set();
        const wear = [];
        for (const { itemKey, quantity } of gained) {
            const { itemClass } = ItemKey.parse(itemKey);
            const info = itemClasses.find(candidate => candidate.item_class_key === itemClass);
            if (info === undefined) throw new Error(`hero path pick item ${itemKey} is not in ItemClassInfo`);
            const parts = equipParts.filter(part => part.item_category === info.category && EquipPart.nameOf(part.equip_part) !== undefined).map(part => part.equip_part);
            if (parts.length === 0) continue;
            for (let piece = 0; piece < quantity; piece += 1) {
                const part = parts.find(candidate => !taken.has(candidate));
                if (part === undefined) {
                    issues.push(`hero path pick item ${itemClass}: every ${info.category} part is taken, it stays in the bag`);
                    break;
                }
                taken.add(part);
                wear.push({ itemClass, equipPart: part });
            }
        }
        return wear;
    }

    // Every NPC outside the table (the inn included) answers every talk with the inn welcome
    // (firstGreeting.innWelcome: talk TALK_SEREUHA_3, a welcome line + 3 buttons). Only the first greeting after a world load
    // still follows the table switch firstGreeting.use (townMeeting = a town meeting script with a random companion,
    // off).
    static _defaultNpcGreeting(firstGreeting, greeted, randomPick) {
        if (!greeted && firstGreeting.use === "townMeeting") return { script: randomPick(firstGreeting.townMeeting.companions).script };
        if (!greeted && firstGreeting.use !== "innWelcome") throw new Error(`npc table: unknown firstGreeting.use ${firstGreeting.use}`);
        return { script: firstGreeting.innWelcome.script };
    }

    /**
     * an NPC talk: the NPC's step of the topic (its greeting for a topic it does not have); an NPC outside the table answers the inn welcome
     * @param {object} npcScripts @param {string} npcId @param {string} command the talk's topic @param {boolean} greeted
     * @param {(choices: any[]) => any} randomPick @returns {{ entry: object, step: object, isDefault: boolean }}
     */
    static npcTalkStep(npcScripts, npcId, command, greeted, randomPick) {
        const entry = npcScripts.npcs[npcId] ?? npcScripts.default;
        const isDefault = entry === npcScripts.default;
        const step = isDefault
            ? DialogHandler._defaultNpcGreeting(entry.firstGreeting, greeted, randomPick)
            : entry.commands[Object.hasOwn(entry.commands, command) ? command : DialogHandler.GREETING_TOPIC];
        return { entry, step, isDefault };
    }

    /**
     * an NPC talk's step with its talk line drawn from the NPC's pool of the talk's entry (NpcTalkLinePools), the pool's prefix in place of
     * the step's lines before it: the absent pool when the NPC is away (an unknown gate, or the char holds one of its absence titles), else
     * the present pool; the entry is the topic, or the greeting when the NPC has no step for the topic (a regreeting keeps its own entry);
     * an NPC or entry without pools keeps the step's own lines
     * @param {{ charRepo: CharRepo }} repos @param {bigint} charId @param {string} npcId @param {object} entry the NPC's table entry
     * @param {string} command the talk's topic @param {object} step the NPC's step of the topic
     * @param {(choices: readonly string[]) => string} randomPick @returns {Promise<object>}
     */
    static async npcTalkLineStepAsync({ charRepo }, charId, npcId, entry, command, step, randomPick) {
        if (!Object.hasOwn(NpcTalkLinePools.NPCS, npcId)) return step;
        const npcPools = NpcTalkLinePools.NPCS[npcId];
        const talkEntry = Object.hasOwn(entry.commands, command) || command === DialogHandler.REGREETING_TOPIC ? command : DialogHandler.GREETING_TOPIC;
        if (!Object.hasOwn(npcPools.entries, talkEntry)) return step;
        const isAway = npcPools.absenceTitleIds === null
            || (npcPools.absenceTitleIds.length > 0 && DialogHandler._holdsAnyTitle(await charRepo.selectCharTitlesAsync(charId), npcPools.absenceTitleIds));
        const { pool, prefix } = DialogHandler._talkPoolOfState(npcPools.entries[talkEntry], isAway);
        return DialogHandler._withTalkLine(step, prefix, randomPick(pool));
    }

    /**
     * the pool and prefix an entry answers: the absent ones for an away NPC, else the present ones; an entry that knows only one pool answers it
     * @param {{ present: readonly string[]|null, absent: readonly string[]|null, prefixPresent: readonly Array[]|null, prefixAbsent: readonly Array[]|null }} entryPools
     * @param {boolean} isAway
     */
    static _talkPoolOfState(entryPools, isAway) {
        const isAbsentPool = entryPools.present === null || (isAway && entryPools.absent !== null);
        return isAbsentPool ? { pool: entryPools.absent, prefix: entryPools.prefixAbsent } : { pool: entryPools.present, prefix: entryPools.prefixPresent };
    }

    /** whether the char acquired any of the titles @param {{ title_id: number, title_state: number }[]} charTitles @param {readonly number[]} titleIds */
    static _holdsAnyTitle(charTitles, titleIds) {
        return charTitles.some(title => title.title_state === TITLE_STATE_ACQUIRED && titleIds.includes(title.title_id));
    }

    /**
     * the step with its lines up to its first talk line replaced by the prefix and a talk line saying the talk key
     * @param {object} step @param {readonly Array[]} prefix @param {string} talkKey
     */
    static _withTalkLine(step, prefix, talkKey) {
        const talkIndex = step.script.findIndex(([command]) => command === "talk");
        if (talkIndex < 0) throw new Error(`npc talk step has no talk line for ${talkKey}`);
        return { ...step, script: [...prefix, ["talk", talkKey, step.script[talkIndex][2]], ...step.script.slice(talkIndex + 1)] };
    }

    /** the NPC of a storyline talk: its table entry, the default one for an NPC outside the table @param {object} npcScripts @param {string} npcId */
    static npcEntry(npcScripts, npcId) {
        return Object.hasOwn(npcScripts.npcs, npcId) ? npcScripts.npcs[npcId] : npcScripts.default;
    }

    /** whether a place opens a companion talk: a scripted bond talk (BondTalkScripts) or a merc room talk (MercRoomTalks) @param {string} placeId */
    static isBondPlace(placeId) {
        return Object.hasOwn(BOND_TALK_SCRIPTS.places, placeId) || Object.hasOwn(MercRoomTalks.PLACES, placeId);
    }

    /** the companion talk of a place: its scripted bond talk, else its merc room talk @param {string} placeId */
    static bondPlaceEntry(placeId) {
        if (Object.hasOwn(BOND_TALK_SCRIPTS.places, placeId)) return BOND_TALK_SCRIPTS.places[placeId];
        if (Object.hasOwn(MercRoomTalks.PLACES, placeId)) return MercRoomTalks.PLACES[placeId];
        throw new Error(`no companion talk at ${placeId}`);
    }

    /**
     * a companion talk's step: a keyword's talk, the first greeting when no talk with the companion is open, else the open talk's greeting,
     * else the topic's step; null = not in the table
     * @param {object} entry the bond place @param {boolean} isTalkOpen @param {string} command @param {number} keywordId
     */
    static bondTalkStep(entry, isTalkOpen, command, keywordId) {
        if (keywordId !== DialogHandler.NO_TALK_KEYWORD) return Object.hasOwn(entry.keywordTalks, keywordId) ? entry.keywordTalks[keywordId] : null;
        if (command === DialogHandler.GREETING_TOPIC) return isTalkOpen ? entry.commands.greeting : entry.firstGreeting;
        return Object.hasOwn(entry.commands, command) ? entry.commands[command] : null;
    }

    /**
     * the bond answers a companion talk's step sends before its dialog, in order
     * @param {{ charRepo: CharRepo }} repos @param {object} entry the bond place @param {string[]} answers @param {bigint} charId
     * @param {number} now unix ms @param {bigint} nowTicks .NET ticks
     */
    static async bondAnswerFramesAsync({ charRepo }, entry, answers, charId, now, nowTicks) {
        const { CharCompanions, CompanionBondProgress, LevelPotionFlag } = TagManager;
        const frames = [];
        for (const answer of answers) {
            if (answer === BOND_ANSWER.COMPANIONS) {
                const { class_id: classId } = CharacterRows.fromRow(await charRepo.selectCharAsync(null, charId));
                frames.push(CharCompanions.serialTalking(TagManager.tagOf(CharCompanions), classId, charId, now, entry.companionClass));
            } else if (answer === BOND_ANSWER.KEYWORD_OFFERED) {
                const { keywordId, keywordState } = entry.offeredKeyword;
                frames.push(LevelPotionFlag.serialOffered(TagManager.tagOf(LevelPotionFlag), keywordId, keywordState, nowTicks));
            } else if (answer === BOND_ANSWER.BOND) {
                frames.push(CompanionBondProgress.serialize(entry.companionClass));
            } else {
                throw new Error(`companion talk answer ${answer} is not known`);
            }
        }
        return frames;
    }

    /**
     * a storyline dialog's button its script does not have: the button's topic and the NPC table's step of it; null = none
     * @param {object} npcScripts @param {StoryCursor} cursor @param {object} entry the open dialog's NPC @param {string} ask @param {number|null} pick
     * @returns {{ topic: string, step: object }|null}
     */
    static npcTopicStepOfStoryButton(npcScripts, cursor, entry, ask, pick) {
        const script = npcScripts.storylines[cursor.storylineKey][cursor.phase][cursor.npc][cursor.variantIndex][cursor.stepIndex].script;
        const buttons = script.filter(([command]) => command === "add_button");
        const topic = ask === DialogHandler.DIALOG_ASK.BUTTON && pick >= 0 && pick < buttons.length ? buttons[pick][2] : null;
        return topic === null || !Object.hasOwn(entry.commands, topic) ? null : { topic, step: entry.commands[topic] };
    }

    /**
     * the step an open dialog falls back to when the table has no step for the ask: the NPC's greeting, the inn welcome for an NPC
     * outside the table or without a greeting
     * @param {object} npcScripts @param {object} entry the open dialog's NPC
     */
    static failoverStep(npcScripts, entry) {
        if (entry === npcScripts.default || entry?.commands?.greeting === undefined) return { script: npcScripts.default.firstGreeting.innWelcome.script };
        return entry.commands.greeting;
    }

    /**
     * the failover step with its talk line drawn as the NPC's greeting (npcTalkLineStepAsync); the inn welcome keeps its own line
     * @param {{ charRepo: CharRepo }} repos @param {object} npcScripts @param {bigint} charId @param {string} npcId the open dialog's NPC id
     * @param {object} entry the open dialog's NPC @param {(choices: readonly string[]) => string} randomPick @returns {Promise<object>}
     */
    static async npcFailoverStepAsync(repos, npcScripts, charId, npcId, entry, randomPick) {
        const step = DialogHandler.failoverStep(npcScripts, entry);
        if (step !== entry?.commands?.greeting) return step;
        return DialogHandler.npcTalkLineStepAsync(repos, charId, npcId, entry, DialogHandler.GREETING_TOPIC, step, randomPick);
    }

    /** the open dialog's pending server command's step; undefined = not in the table @param {object} entry @param {string} name */
    static serverCommandStep(entry, name) {
        return entry.serverCommands?.[name];
    }

    /**
     * a button of the open dialog: its step, or its held form when the char holds the manufacture it names; null = no step
     * @param {object|null} buttons the open dialog's buttons @param {number} buttonIndex @param {(manufactureKey: string) => boolean} holdsManufacture
     */
    static buttonStep(buttons, buttonIndex, holdsManufacture) {
        const offered = buttons?.[String(buttonIndex)];
        if (!offered) return null;
        return offered.whenManufactureHeld !== undefined && holdsManufacture(offered.whenManufactureHeld.manufactureKey) ? offered.whenManufactureHeld : offered;
    }

    /** a server command step's storyline completed @param {Trans} trans @param {CharRepo} charRepo @param {bigint} charId @param {string} storylineKey @param {number} now */
    static async writeStorylineCompletedAsync(trans, charRepo, charId, storylineKey, now) {
        await charRepo.completeCharStorylineAsync(trans, charId, storylineKey, now);
    }

    /** a server command step's manufacture learned @param {Trans} trans @param {CharRepo} charRepo @param {bigint} charId @param {string} manufactureKey @param {bigint} learnedAt */
    static async writeManufactureLearnedAsync(trans, charRepo, charId, manufactureKey, learnedAt) {
        await charRepo.insertCharManufactureAsync(trans, charId, manufactureKey, learnedAt);
    }

    /**
     * a step's NpcDialog: its script with the args resolved, a choice picked at random, {key} filled from values
     * @param {Array} script @param {object} values @param {string} dialogId @param {number} dialogCount the 946 count
     * @param {(choices: any[]) => any} randomPick @returns {Buffer}
     */
    static npcDialogFrame(script, values, dialogId, dialogCount, randomPick) {
        const argText = arg => (arg !== null && typeof arg === "object" ? randomPick(arg.choices) : String(arg).replace(/\{(\w+)\}/g, (all, key) => values[key] ?? all));
        const commands = script.map(([command, arg1, arg2]) => [command, argText(arg1), argText(arg2)]);
        return TagManager.NpcDialog.serialize(commands, dialogId, dialogCount);
    }
}
