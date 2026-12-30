import { CharacterRows } from "../Models/Char/CharacterRows.js";
import { ClassType } from "../Models/Char/ClassType.js";
import { ItemRows } from "../Models/Item/ItemRows.js";
import { ItemTab } from "../Models/Item/ItemTab.js";
import { NewCharacterDefaults } from "../Models/Char/NewCharacterDefaults.js";
import { SeedPets } from "../Models/Pets/SeedPets.js";
import { Db3Repo } from "../Repos/Db3/Db3Repo.js";
/** @import { Db, Trans } from "../Repos/Db/Db.js" */
/** @import { UserRepo } from "../Repos/User/UserRepo.js" */
/** @import { CharRepo } from "../Repos/Char/CharRepo.js" */
/** @import { ItemRepo } from "../Repos/Item/ItemRepo.js" */
/** @import { CharsTable } from "../Repos/Char/Tables/CharsTable.js" */
/** @import { SeedPet } from "../Models/Pets/SeedPets.js" */

const TITLE_ACHIEVED_AT = 1767225600000;
const TITLE_STATE_ACQUIRED = 2;
const VOCATION_SKILL_PREFIX_BY_VOCATION = new Map([
    [0, "skill_voc_pl_"],
    [1, "skill_voc_dk_"],
]);
const STORYLINE_FOR_ALL_CLASSES = "all";

// The grants of the seed, of the GM page's grant buttons and of a char created in game: flows of repository writes on the
// caller's transaction (or the seed's db). A grant never opens a transaction; what it writes from is read before (its
// ...DataAsync), the char's own rows through the caller's transaction. Each grant writes only what is missing or a fixed value.
// Groups: common (the seed's every account and char, and a char created in game with its account), seed-only (initDb), and
// new-character-only (in-game creation, before the common grants).
export class GmHandler {
    static CHARACTER_LEVEL = 125;
    static NEW_CHARACTER_VOCATION = 1;
    static CHARACTER_AP = 1000000;
    static CHARACTER_GOLD_QUANTITY = 1000000000;
    static FATIGUE_POINT_CLASS = "fatigue_point";
    static CHARACTER_FATIGUE_POINT_QUANTITY = 1000;
    static FATIGUE_BONUS_POINT_CLASS = "fatigue_bonus_point";
    static CHARACTER_FATIGUE_BONUS_POINT_QUANTITY = 2000;
    static CHARACTER_FATIGUE_IS_BOUND = true;
    static ACCOUNT_NEXON_CASH = 1000000;
    static ACCOUNT_GOLD_2ND = 900000;
    /** the item tabs every char has open */
    static CHARACTER_ITEM_TABS = Object.freeze([0, 1, 2, 3, 4, 6, 40].map(tabNo => Object.freeze({ tab_no: tabNo, expires_at: null })));
    /** every granted pattern sits in no favourite slot */
    static PATTERN_FAVORITE_SLOT_IDX = null;
    /** the ornament crystals every char holds: one of each, none worn */
    static ORNAMENT_CRYSTAL_QUANTITY = 1;
    static ORNAMENT_CRYSTAL_IS_BOUND = false;
    static ORNAMENT_CRYSTAL_IS_EQUIPPED = false;
    /** the quest counters every char starts with */
    static CHARACTER_QUEST_COUNTERS = Object.freeze(["quest_suicide_balor", "quest_suicide_brigit", "quest_suicide_laura"]
        .map(questKey => Object.freeze({ quest_key: questKey, counter_key: "suicide_squad_revive_rookie", counter_value: 0 })));
    /** the settings row (key bindings, console variables, chat tabs, UI options with the quick emotions, and the rest) every char starts with */
    static CHARACTER_SETTINGS = Object.freeze({
        key_binding: "{\"control_mode\":1,\"bindings\":[{\"button_code\":1,\"bound_command\":\"+quickslot10\"},{\"button_code\":2,\"bound_command\":\"+quickslot1\"},{\"button_code\":3,\"bound_command\":\"+quickslot2\"},{\"button_code\":4,\"bound_command\":\"+quickslot3\"},{\"button_code\":5,\"bound_command\":\"+quickslot4\"},{\"button_code\":6,\"bound_command\":\"+quickslot5\"},{\"button_code\":7,\"bound_command\":\"+quickslot6\"},{\"button_code\":8,\"bound_command\":\"+quickslot7\"},{\"button_code\":9,\"bound_command\":\"+quickslot8\"},{\"button_code\":10,\"bound_command\":\"+quickslot9\"},{\"button_code\":11,\"bound_command\":\"+moveleft\"},{\"button_code\":12,\"bound_command\":\"cc_possessions_ui\"},{\"button_code\":13,\"bound_command\":\"cc_character_ui\"},{\"button_code\":14,\"bound_command\":\"+moveright\"},{\"button_code\":15,\"bound_command\":\"+use\"},{\"button_code\":16,\"bound_command\":\"+aim\"},{\"button_code\":17,\"bound_command\":\"cc_toggle_bonus_goal_hint\"},{\"button_code\":18,\"bound_command\":\"cc_worldmap_showui\"},{\"button_code\":19,\"bound_command\":\"cc_possessions_ui\"},{\"button_code\":20,\"bound_command\":\"show_emotion_expression_dialog\"},{\"button_code\":21,\"bound_command\":\"show_quick_quest_dialog\"},{\"button_code\":22,\"bound_command\":\"cc_interactive_object_showui\"},{\"button_code\":23,\"bound_command\":\"cc_storyline_ui\"},{\"button_code\":24,\"bound_command\":\"cc_quest_ui\"},{\"button_code\":25,\"bound_command\":\"cc_friends_ui\"},{\"button_code\":26,\"bound_command\":\"cc_pet_showui\"},{\"button_code\":27,\"bound_command\":\"+function\"},{\"button_code\":28,\"bound_command\":\"+kick\"},{\"button_code\":29,\"bound_command\":\"+back\"},{\"button_code\":30,\"bound_command\":\"cc_start_menu_ui\"},{\"button_code\":31,\"bound_command\":\"cc_shared_ui\"},{\"button_code\":32,\"bound_command\":\"cc_skill_ui\"},{\"button_code\":33,\"bound_command\":\"+forward\"},{\"button_code\":34,\"bound_command\":\"spskill_next\"},{\"button_code\":35,\"bound_command\":\"cc_toggle_guild_dialog\"},{\"button_code\":36,\"bound_command\":\"+spskill1\"},{\"button_code\":49,\"bound_command\":\"cc_common_showui_toggle\"},{\"button_code\":50,\"bound_command\":\"cc_chatdialog_toggle\"},{\"button_code\":53,\"bound_command\":\"+toggle_whisper_mode\"},{\"button_code\":54,\"bound_command\":\"cc_toggle_trashcan_ui\"},{\"button_code\":60,\"bound_command\":\"cc_toggle_eventnotify_v2_dialog\"},{\"button_code\":61,\"bound_command\":\"cc_cashshop_ui\"},{\"button_code\":65,\"bound_command\":\"+jump\"},{\"button_code\":67,\"bound_command\":\"+switch\"},{\"button_code\":69,\"bound_command\":\"+autorun\"},{\"button_code\":70,\"bound_command\":\"cancelselect\"},{\"button_code\":71,\"bound_command\":\"bandi_capture_toggle\"},{\"button_code\":201,\"bound_command\":\"cc_select_chat_tab 10\"},{\"button_code\":202,\"bound_command\":\"cc_select_chat_tab 1\"},{\"button_code\":203,\"bound_command\":\"cc_select_chat_tab 2\"},{\"button_code\":204,\"bound_command\":\"cc_select_chat_tab 3\"},{\"button_code\":205,\"bound_command\":\"cc_select_chat_tab 4\"},{\"button_code\":206,\"bound_command\":\"cc_select_chat_tab 5\"},{\"button_code\":207,\"bound_command\":\"cc_select_chat_tab 6\"},{\"button_code\":208,\"bound_command\":\"cc_select_chat_tab 7\"},{\"button_code\":209,\"bound_command\":\"cc_select_chat_tab 8\"},{\"button_code\":210,\"bound_command\":\"cc_select_chat_tab 9\"},{\"button_code\":257,\"bound_command\":\"cc_select_chat_tab\"},{\"button_code\":492,\"bound_command\":\"cc_postprocessing_load_preset 0\"},{\"button_code\":493,\"bound_command\":\"cc_postprocessing_load_preset 1\"},{\"button_code\":494,\"bound_command\":\"cc_postprocessing_load_preset 2\"},{\"button_code\":495,\"bound_command\":\"cc_postprocessing_load_preset 3\"},{\"button_code\":496,\"bound_command\":\"cc_postprocessing_load_preset 4\"},{\"button_code\":497,\"bound_command\":\"cc_postprocessing_load_preset 5\"},{\"button_code\":498,\"bound_command\":\"cc_postprocessing_load_preset 6\"},{\"button_code\":499,\"bound_command\":\"cc_postprocessing_load_preset 7\"},{\"button_code\":500,\"bound_command\":\"cc_postprocessing_load_preset 8\"},{\"button_code\":79,\"bound_command\":\"+sprint\"},{\"button_code\":81,\"bound_command\":\"+info\"},{\"button_code\":92,\"bound_command\":\"cc_quick_chat_action 1;\"},{\"button_code\":93,\"bound_command\":\"cc_quick_chat_action 2;\"},{\"button_code\":94,\"bound_command\":\"cc_quick_chat_action 3;\"},{\"button_code\":95,\"bound_command\":\"cc_quick_chat_action 4;\"},{\"button_code\":96,\"bound_command\":\"cc_use_emotion_quick_slot 0\"},{\"button_code\":97,\"bound_command\":\"cc_use_emotion_quick_slot 1\"},{\"button_code\":98,\"bound_command\":\"cc_use_emotion_quick_slot 2\"},{\"button_code\":99,\"bound_command\":\"cc_use_emotion_quick_slot 3\"},{\"button_code\":100,\"bound_command\":\"cc_use_emotion_quick_slot 4\"},{\"button_code\":101,\"bound_command\":\"cc_use_emotion_quick_slot 5\"},{\"button_code\":102,\"bound_command\":\"cc_use_emotion_quick_slot 6\"},{\"button_code\":103,\"bound_command\":\"cc_send_ready_message\"},{\"button_code\":107,\"bound_command\":\"jpeg\"},{\"button_code\":108,\"bound_command\":\"+attack\"},{\"button_code\":109,\"bound_command\":\"+smash\"},{\"button_code\":110,\"bound_command\":\"+quickslot_toggle\"},{\"button_code\":113,\"bound_command\":\"+cam_control_mousewheel_up\"},{\"button_code\":114,\"bound_command\":\"+cam_control_mousewheel_down\"}]}",
        console_variable: "{\"cl_showfps\":1,\"cl_showTutorial\":0,\"close_cam_mode_battle_active\":1,\"do_not_disturb_all_mail\":0,\"do_not_disturb_invite\":0,\"do_not_disturb_whisper\":0,\"Do_Not_Show_Recommend_Friend\":0,\"draw_extend01_quickslot\":1,\"draw_extend02_quickslot\":1,\"draw_extend03_quickslot\":0,\"Draw_Monster_Outline\":0,\"enterLastSector\":1,\"frame_limit_unlock\":1,\"hhud_no_draw_ornament_in_battle\":0,\"hhud_no_draw_pattern_in_battle\":0,\"input_aim_at_player_direction\":0,\"input_align_camera_at_party_member_select\":0,\"input_align_view_after_throw\":0,\"input_align_view_attacker\":0,\"input_align_view_monster_fixcampos\":0,\"input_align_view_to_command_direction\":0,\"input_attack_attackstrong_is_handaction\":0,\"input_attack_jump_is_kick\":0,\"input_attack_to_camera_direction\":0,\"input_auto_targeting\":1,\"input_boss_chase_cam\":0,\"input_camera_dodging_against_the_wall\":0,\"input_pressing_handaction_is_aiming\":0,\"input_return_vertical_camera_move\":0,\"input_rotate_camera_with_move_lr\":0,\"input_show_boss_naming\":1,\"input_subweapon_throw_immediately\":1,\"input_xbox_pad_vibration\":0,\"intput_hint_action_ui\":1,\"is_clock_enable\":1,\"ItemPopup_Alternate_Control\":1,\"magnify_npctalkdialog\":0,\"off_inside\":0,\"option_hide_BottonButtonsR\":0,\"option_hide_damage\":0,\"option_hide_hotkey_help_on_alt\":0,\"option_hide_others_damage\":1,\"option_is_hidden_BonusGoalHint\":0,\"option_is_hidden_BottomBars\":0,\"option_is_hidden_CharacterGauge\":0,\"option_is_hidden_ChatPanel\":0,\"option_is_hidden_GiantRaidMemberCount\":0,\"option_is_hidden_HUDEtc\":0,\"option_is_hidden_HUDHelp\":0,\"option_is_hidden_HUDSpeechBubble\":0,\"option_is_hidden_MiniMap\":0,\"option_is_hidden_PartyMemberList\":0,\"option_is_hidden_PartyMembersBuff\":0,\"option_is_hidden_PartyMembersName\":0,\"option_is_hidden_QuestInfo\":0,\"option_is_hidden_QuickSlot\":0,\"option_is_hidden_StatusEffect\":0,\"option_is_hidden_StatusEffectToolTip\":0,\"option_is_hidden_Timer\":0,\"option_lock_BattleUI\":0,\"option_lock_SystemUI\":0,\"option_show_ui_on_press_alt\":1,\"quick_ready\":0,\"show_foot_print\":0}",
        chat_tab: "[{\"channel_type\":0,\"target_id\":\"18446744073709551615\",\"tab_name\":\"全部\",\"tab_subject\":\"\",\"general_no\":0},{\"channel_type\":2,\"target_id\":\"18446744073709551615\",\"tab_name\":\"組隊\",\"tab_subject\":\"\",\"general_no\":0},{\"channel_type\":10,\"target_id\":\"18446744073709551615\",\"tab_name\":\"宣傳\",\"tab_subject\":\"\",\"general_no\":0},{\"channel_type\":3,\"target_id\":\"18446744073709551615\",\"tab_name\":\"公會\",\"tab_subject\":\"\",\"general_no\":0},{\"channel_type\":7,\"target_id\":\"18446744073709551615\",\"tab_name\":\"喇叭\",\"tab_subject\":\"\",\"general_no\":0},{\"channel_type\":5,\"target_id\":\"18446744073709551615\",\"tab_name\":\"系統\",\"tab_subject\":\"\",\"general_no\":0}]",
        ui_option: "{\"quickEmotion\":[4,5,6,1,3,2,7], \"onlyMainStoryShow\":true, \"winnerListState\":1, \"newEquipDisableTime\":0, \"saveRelayState\":true, \"extendQuickSlot1\":true, \"extendQuickSlot2\":true, \"extendQuickSlot3\":false, \"chatWidth\":40, \"chatHeight\":0, \"autoFindPath\":true, \"tradeLastRegisterRemainDays\":1, \"tradeLastRegistTircoinRemainDays\":1, \"movablechatWidth\":0, \"movablechatHeight\":0, \"movablechatPosX\":454, \"movablechatPosY\":641 }",
        notice_board_option: "[1,0,1]",
        friend_option: "{\"notify_to_friends\":1,\"notify_to_player\":1,\"do_not_disturb\":0}",
        quick_quest_setting: "{\"filter_options\":[],\"current_tab\":0}",
        photo_mode_preset: null,
        post_processing_preset: null,
        battle_look_rule: null,
    });
    /** the Elach medal of every Elach quest: gold, cleared without a potion */
    static EQUAL_QUEST_MEDAL = Object.freeze({ medal: 3, is_no_potion: true });
    /** the mate body groups of a mate the char gets */
    static MATE_BODY_GROUPS = Object.freeze({ body_group1_idx: 0, body_group2_idx: 0, body_group3_idx: 0, body_group4_idx: 0 });
    /** the pet book buff picks every account starts with */
    static ACCOUNT_PET_BOOK_BUFFS = Object.freeze([Object.freeze({ slot_idx: 0, buff_id: 1 }), Object.freeze({ slot_idx: 1, buff_id: 7 })]);
    /** the shared item tabs every account has open */
    static ACCOUNT_SHARED_ITEM_TABS = Object.freeze([Object.freeze({ tab_no: 30, expires_at: null })]);
    /** the quest row of the db3 fill: every quest cleared once, the suicide squad quests SUICIDE_SQUAD_QUEST_CLEAR_COUNT times; a held row is raised to it */
    static FULL_QUEST = Object.freeze({ clear_count: 1, newbie_support_buff_count: 0, is_unlocked: true, is_revealed: true, last_played_at: null });
    static SUICIDE_SQUAD_QUEST_CLEAR_COUNT = 100;
    /** the quest goal row of the db3 fill */
    static FULL_QUEST_GOAL = Object.freeze({ goal_bits: 4, ap_step_count: 1, achieved_at: 1767225600000 });
    /** the storyline row of the db3 fill: completed (the 1051 list leaves completed rows out: a finished storyline drops from the list) */
    static FULL_STORYLINE = Object.freeze({ phase: null, story_state: 1, goal_text_key: null, completed_at: TITLE_ACHIEVED_AT });

    /**
     * what grantCommonAccountAsync writes from, read before the caller's transaction: the seed's pets and the pet kinds the account
     * holds
     * @param {CharRepo} charRepo @param {Db3Repo} db3Repo @param {number} userId
     * @returns {Promise<{ seedPets: SeedPet[], heldPetInfoIds: Set<number> }>}
     */
    static async grantCommonAccountDataAsync(charRepo, db3Repo, userId) {
        return {
            seedPets: SeedPets.petsOf(await db3Repo.selectPetsAsync(), await db3Repo.selectPetLevelsAsync(), await db3Repo.selectPetSkillsAsync(), Db3Repo.PET_BOOK_MARK),
            heldPetInfoIds: new Set(await charRepo.selectUserPetInfoIdsAsync(userId)),
        };
    }

    /**
     * the account grants every seeded account and the account of a char created in game get: the wallet, the pets, the pet book
     * buffs, the shared item tabs
     * @param {Db | Trans} trans @param {{ userRepo: UserRepo, charRepo: CharRepo }} repos @param {number} userId
     * @param {Awaited<ReturnType<typeof GmHandler.grantCommonAccountDataAsync>>} accountData
     * @returns {Promise<{ walletsGranted: number, petsGranted: number, petSkillsGranted: number, petBookBuffsGranted: number, sharedItemTabsGranted: number }>}
     */
    static async grantCommonAccountAsync(trans, { userRepo, charRepo }, userId, { seedPets, heldPetInfoIds }) {
        const walletsGranted = await GmHandler.grantStarterWalletAsync(trans, userRepo, userId);
        const { petsGranted, petSkillsGranted } = await GmHandler.grantMissingPetsAsync(trans, charRepo, userId, seedPets, heldPetInfoIds);
        const petBookBuffsGranted = await GmHandler.grantPetBookBuffsAsync(trans, charRepo, userId);
        const sharedItemTabsGranted = await GmHandler.grantSharedItemTabsAsync(trans, userRepo, userId);
        return { walletsGranted, petsGranted, petSkillsGranted, petBookBuffsGranted, sharedItemTabsGranted };
    }

    /**
     * ACCOUNT_NEXON_CASH and ACCOUNT_GOLD_2ND, only while the account's nexon cash is 0
     * @param {Db | Trans} trans @param {UserRepo} userRepo @param {number} userId @returns {Promise<number>} the accounts changed
     */
    static async grantStarterWalletAsync(trans, userRepo, userId) {
        return await userRepo.updateUserWalletWhenNoCashAsync(trans, userId, GmHandler.ACCOUNT_NEXON_CASH, GmHandler.ACCOUNT_GOLD_2ND);
    }

    /**
     * a pet of every seed kind the account does not hold yet, with its skills
     * @param {Db | Trans} trans @param {CharRepo} charRepo @param {number} userId @param {SeedPet[]} seedPets @param {Set<number>} heldPetInfoIds
     * @returns {Promise<{ petsGranted: number, petSkillsGranted: number }>}
     */
    static async grantMissingPetsAsync(trans, charRepo, userId, seedPets, heldPetInfoIds) {
        return await GmHandler.insertAccountPetsAsync(trans, charRepo, userId, seedPets.filter(pet => !heldPetInfoIds.has(pet.pet_info_id)));
    }

    /**
     * ACCOUNT_PET_BOOK_BUFFS of the slots the account has not picked
     * @param {Db | Trans} trans @param {CharRepo} charRepo @param {number} userId @returns {Promise<number>} the picks written
     */
    static async grantPetBookBuffsAsync(trans, charRepo, userId) {
        return await charRepo.insertMissingUserPetBookBuffsAsync(trans, userId, GmHandler.ACCOUNT_PET_BOOK_BUFFS);
    }

    /**
     * ACCOUNT_SHARED_ITEM_TABS the account does not have
     * @param {Db | Trans} trans @param {UserRepo} userRepo @param {number} userId @returns {Promise<number>} the rows written
     */
    static async grantSharedItemTabsAsync(trans, userRepo, userId) {
        return await userRepo.insertMissingUserItemTabsAsync(trans, userId, GmHandler.ACCOUNT_SHARED_ITEM_TABS);
    }

    /**
     * what grantCommonCharacterAsync writes from, read before the caller's transaction: the level, the categories of the tab 101
     * items, the db3 emotions, item class infos and titles, the db3 fill of the quests (every quest of a quest set, every
     * quest goal, every storyline with its class restriction), every mate with the skills of its groups at their top rank, and
     * every Elach quest and Elach title, every pattern of the language (PatternInfoV2) and every ornament crystal (OrnamentAcquireInfo)
     * with its category; db3 must have the level
     * @param {Db3Repo} db3Repo
     * @returns {Promise<{ charLevel: number, fatiguePointCategory: string, fatigueBonusPointCategory: string,
     *   emotions: object[], itemClasses: object[], titles: object[], fullQuests: object[], fullQuestGoals: object[],
     *   storylines: { storyline_key: string, class_restriction: string | null }[], mates: object[], mateSkills: object[],
     *   suicideSquadQuests: object[], equalQuestMedals: object[], equalQuestTitles: object[], patterns: { pattern_id: number, favorite_slot_idx: null }[],
     *   ornamentCrystals: { item_class_key: string, category: string }[] }>}
     */
    static async grantCommonCharacterDataAsync(db3Repo) {
        const charLevel = GmHandler.CHARACTER_LEVEL;
        if (!(await db3Repo.selectLevelExpsAsync()).some(row => row.char_level === charLevel)) throw new Error(`db3 has no level ${charLevel}`);
        const itemClassRows = await db3Repo.selectItemClassesAsync();
        const categoryOf = itemClassKey => {
            const category = itemClassRows.find(row => row.item_class_key === itemClassKey)?.category;
            if (category === undefined) throw new Error(`db3 has no item class ${itemClassKey}`);
            return category;
        };
        const suicideSquadQuestKeys = new Set((await db3Repo.selectSuicideSquadQuestsAsync()).map(row => row.quest_key));
        const fullQuests = (await db3Repo.selectQuestsAsync())
            .filter(quest => quest.quest_set !== null)
            .map(quest => ({
                ...GmHandler.FULL_QUEST,
                quest_key: quest.quest_key,
                clear_count: suicideSquadQuestKeys.has(quest.quest_key) ? GmHandler.SUICIDE_SQUAD_QUEST_CLEAR_COUNT : GmHandler.FULL_QUEST.clear_count,
            }));
        const fullQuestGoals = (await db3Repo.selectQuestGoalsAsync()).map(goal => ({ ...GmHandler.FULL_QUEST_GOAL, goal_id: goal.goal_id }));
        const mateInfos = await db3Repo.selectMatesAsync();
        const mateSkillGroupIds = new Set(mateInfos.flatMap(mate => mate.skill_group_ids));
        const topRankBySkill = new Map();
        for (const rank of await db3Repo.selectMateSkillRanksAsync()) topRankBySkill.set(rank.mate_skill_id, Math.max(topRankBySkill.get(rank.mate_skill_id) ?? 0, rank.skill_rank));
        const mateSkills = (await db3Repo.selectMateSkillsAsync())
            .filter(skill => mateSkillGroupIds.has(skill.skill_group_id) && topRankBySkill.has(skill.mate_skill_id))
            .map(skill => ({ mate_skill_id: skill.mate_skill_id, skill_rank: topRankBySkill.get(skill.mate_skill_id) }));
        return {
            charLevel,
            fatiguePointCategory: categoryOf(GmHandler.FATIGUE_POINT_CLASS),
            fatigueBonusPointCategory: categoryOf(GmHandler.FATIGUE_BONUS_POINT_CLASS),
            emotions: await db3Repo.selectEmotionsAsync(),
            itemClasses: await db3Repo.selectItemClassInfosAsync(),
            titles: await db3Repo.selectTitlesAsync(),
            fullQuests,
            fullQuestGoals,
            suicideSquadQuests: fullQuests.filter(quest => suicideSquadQuestKeys.has(quest.quest_key)),
            storylines: await db3Repo.selectStorylinesAsync(),
            mates: mateInfos.map(mate => ({ ...GmHandler.MATE_BODY_GROUPS, mate_id: mate.mate_id })),
            mateSkills,
            equalQuestMedals: (await db3Repo.selectEqualQuestsAsync()).map(quest => ({ ...GmHandler.EQUAL_QUEST_MEDAL, equal_quest_id: quest.equal_quest_id })),
            // progress = the title's match value, so every Elach title is reached
            equalQuestTitles: (await db3Repo.selectEqualQuestTitlesAsync()).map(title => ({ title_id: title.title_id, progress: Number(title.match_value) })),
            patterns: (await db3Repo.selectPatternsAsync()).map(pattern => ({ pattern_id: pattern.pattern_id, favorite_slot_idx: GmHandler.PATTERN_FAVORITE_SLOT_IDX })),
            ornamentCrystals: (await db3Repo.selectOrnamentItemsAsync()).map(row => ({ item_class_key: row.item_class_key, category: categoryOf(row.item_class_key) })),
        };
    }

    /**
     * the progress grants of the full-progress char (a seeded char, a GM-made char, the main-story pick): the level, then the full
     * quests (the db3 fill)
     * @param {Db | Trans} trans @param {CharRepo} charRepo @param {CharsTable} char
     * @param {Awaited<ReturnType<typeof GmHandler.grantCommonCharacterDataAsync>>} characterData
     * @returns {Promise<{ leveled: CharsTable, questRowsFilled: number }>}
     */
    static async grantFullProgressCharacterAsync(trans, charRepo, char, characterData) {
        const leveled = await GmHandler.grantLevelAsync(trans, charRepo, char, characterData.charLevel);
        const questRowsFilled = await GmHandler.grantFullQuestsAsync(trans, charRepo, leveled, characterData);
        return { leveled, questRowsFilled };
    }

    /**
     * the char grants every char gets whatever its progress: AP, gold and fatigue, the furniture and emotion acts, the titles at
     * its level, every mate with its skills at the top rank, every Elach medal and title, the suicide squad quests, the default
     * quest counters, every pattern, one of each ornament crystal, item tabs and settings row (the UI options with the quick emotions)
     * @param {Db | Trans} trans @param {{ userRepo: UserRepo, charRepo: CharRepo, itemRepo: ItemRepo }} repos
     * @param {bigint} charId @param {number} userId the char's account
     * @param {Awaited<ReturnType<typeof GmHandler.grantCommonCharacterDataAsync>>} characterData
     * @returns {Promise<{ emotionItemsGranted: number, titlesGranted: number, defaultRowsWritten: number }>}
     */
    static async grantCommonCharacterAsync(trans, { userRepo, charRepo, itemRepo }, charId, userId, characterData) {
        const { fatiguePointCategory, fatigueBonusPointCategory, emotions, itemClasses, titles } = characterData;
        const char = CharacterRows.fromRow(await charRepo.selectCharAsync(trans, charId));
        if (char === null || char === undefined) throw new Error(`char ${charId} is missing`);
        await GmHandler.grantApAsync(trans, charRepo, charId);
        await GmHandler.grantGoldAsync(trans, itemRepo, charId);
        await GmHandler.grantFatiguePointAsync(trans, itemRepo, charId, fatiguePointCategory);
        await GmHandler.grantFatigueBonusPointAsync(trans, itemRepo, charId, fatigueBonusPointCategory);
        const emotionItemsGranted = await GmHandler.grantMissingOwnedEmotionItemsAsync(trans, { charRepo, itemRepo }, [{ id: charId, class_id: char.class_id }], emotions, itemClasses);
        const titlesGranted = await GmHandler.grantAllTitlesAsync(trans, { charRepo, userRepo }, [{ id: charId, class_id: char.class_id, char_level: char.char_level, user_id: userId }], titles);
        const defaultRowsWritten = await GmHandler.grantMatesAsync(trans, charRepo, charId, characterData)
            + await GmHandler.grantEqualQuestRecordsAsync(trans, charRepo, charId, characterData)
            + await charRepo.upsertClearedCharQuestsAsync(trans, charId, characterData.suicideSquadQuests)
            + await charRepo.insertMissingCharQuestCountersAsync(trans, charId, GmHandler.CHARACTER_QUEST_COUNTERS)
            + await charRepo.insertMissingCharPatternsAsync(trans, charId, characterData.patterns)
            + await GmHandler.grantOrnamentCrystalsAsync(trans, itemRepo, charId, characterData.ornamentCrystals)
            + await charRepo.insertMissingCharItemTabsAsync(trans, charId, GmHandler.CHARACTER_ITEM_TABS)
            + await charRepo.insertMissingCharSettingsAsync(trans, charId, GmHandler.CHARACTER_SETTINGS);
        return { emotionItemsGranted, titlesGranted, defaultRowsWritten };
    }

    /**
     * one tab 101 item (no slot) and its ornament_items row of each ornament crystal class the char holds none of, not worn
     * @param {Db | Trans} trans @param {ItemRepo} itemRepo @param {bigint} charId
     * @param {{ item_class_key: string, category: string }[]} ornamentCrystals category: db3 ItemClassInfo.Category
     * @returns {Promise<number>} the crystals granted
     */
    static async grantOrnamentCrystalsAsync(trans, itemRepo, charId, ornamentCrystals) {
        const tabNo = ItemTab.charTab101.no;
        let granted = 0;
        for (const { item_class_key: itemClassKey, category } of ornamentCrystals) {
            if ((await itemRepo.selectCharItemsOfClassInTabAsync(trans, charId, tabNo, itemClassKey)).length > 0) continue;
            const val = { item_class_key: itemClassKey, quantity: GmHandler.ORNAMENT_CRYSTAL_QUANTITY, is_bound: GmHandler.ORNAMENT_CRYSTAL_IS_BOUND };
            const item = await itemRepo.insertItemAsync(trans, ItemRows.toRow({ category, val }));
            await itemRepo.insertCharItemAsync(trans, { item_id: item.id, char_id: charId, tab_no: tabNo, slot_idx: null });
            await itemRepo.insertOrnamentItemAsync(trans, { item_id: item.id, char_id: charId, is_equipped: GmHandler.ORNAMENT_CRYSTAL_IS_EQUIPPED });
            granted++;
        }
        return granted;
    }

    /** AP set to CHARACTER_AP @param {Db | Trans} trans @param {CharRepo} charRepo @param {bigint} charId */
    static async grantApAsync(trans, charRepo, charId) {
        await charRepo.updateCharApAsync(trans, charId, GmHandler.CHARACTER_AP);
    }

    /**
     * the account gold of the char's account (AccountGold) raised to CHARACTER_GOLD_QUANTITY when it holds less, never lowered
     * @param {Db | Trans} trans @param {ItemRepo} itemRepo @param {bigint} charId
     */
    static async grantGoldAsync(trans, itemRepo, charId) {
        const held = ItemRows.fromRow(await itemRepo.selectAccountGoldAsync(trans, charId));
        if (held.val.quantity < GmHandler.CHARACTER_GOLD_QUANTITY) await itemRepo.updateItemAsync(trans, ItemRows.toRow({ ...held, val: { ...held.val, quantity: GmHandler.CHARACTER_GOLD_QUANTITY } }));
    }

    /**
     * the char's fatigue points (its tab 101 fatigue_point item) set to CHARACTER_FATIGUE_POINT_QUANTITY; a char without one gets a new one
     * @param {Db | Trans} trans @param {ItemRepo} itemRepo @param {bigint} charId @param {string} category db3 ItemClassInfo.Category of fatigue_point
     */
    static async grantFatiguePointAsync(trans, itemRepo, charId, category) {
        await GmHandler.grantTab101ItemQuantityAsync(trans, itemRepo, charId,
            { itemClassKey: GmHandler.FATIGUE_POINT_CLASS, category, quantity: GmHandler.CHARACTER_FATIGUE_POINT_QUANTITY, isBound: GmHandler.CHARACTER_FATIGUE_IS_BOUND });
    }

    /**
     * the char's fatigue bonus points (its tab 101 fatigue_bonus_point item) set to CHARACTER_FATIGUE_BONUS_POINT_QUANTITY; a char
     * without one gets a new one
     * @param {Db | Trans} trans @param {ItemRepo} itemRepo @param {bigint} charId @param {string} category db3 ItemClassInfo.Category of fatigue_bonus_point
     */
    static async grantFatigueBonusPointAsync(trans, itemRepo, charId, category) {
        await GmHandler.grantTab101ItemQuantityAsync(trans, itemRepo, charId,
            { itemClassKey: GmHandler.FATIGUE_BONUS_POINT_CLASS, category, quantity: GmHandler.CHARACTER_FATIGUE_BONUS_POINT_QUANTITY, isBound: GmHandler.CHARACTER_FATIGUE_IS_BOUND });
    }

    /**
     * the char's tab 101 item of the class (its first by id) set to the quantity; a char without one gets a new one (no slot)
     * @param {Db | Trans} trans @param {ItemRepo} itemRepo @param {bigint} charId
     * @param {{ itemClassKey: string, category: string, quantity: number, isBound: boolean }} item category: db3 ItemClassInfo.Category
     */
    static async grantTab101ItemQuantityAsync(trans, itemRepo, charId, { itemClassKey, category, quantity, isBound }) {
        const tabNo = ItemTab.charTab101.no;
        const [held] = ItemRows.fromRows(await itemRepo.selectCharItemsOfClassInTabAsync(trans, charId, tabNo, itemClassKey));
        if (held !== undefined) {
            await itemRepo.updateItemAsync(trans, ItemRows.toRow({ ...held, val: { ...held.val, quantity } }));
            return;
        }
        const val = { item_class_key: itemClassKey, quantity, is_bound: isBound };
        const item = await itemRepo.insertItemAsync(trans, ItemRows.toRow({ category, val }));
        await itemRepo.insertCharItemAsync(trans, { item_id: item.id, char_id: charId, tab_no: tabNo, slot_idx: null });
    }

    /**
     * the db3 quests, quest goals and storylines (of all classes or the char's class) the char still has no row of
     * @param {Db | Trans} trans @param {CharRepo} charRepo @param {{ id: bigint, class_id: number }} char
     * @param {{ fullQuests: object[], fullQuestGoals: object[], storylines: { storyline_key: string, class_restriction: string | null }[] }} questData
     * @returns {Promise<number>} the rows inserted
     */
    static async grantFullQuestsAsync(trans, charRepo, char, { fullQuests, fullQuestGoals, storylines }) {
        const classKey = Object.entries(ClassType).find(([, classId]) => classId === char.class_id)?.[0];
        if (classKey === undefined) throw new Error(`char ${char.id}: unknown class ${char.class_id}`);
        const fullStorylines = storylines
            .filter(row => row.class_restriction === STORYLINE_FOR_ALL_CLASSES || row.class_restriction === classKey)
            .map(row => ({ ...GmHandler.FULL_STORYLINE, storyline_key: row.storyline_key }));
        return await charRepo.upsertClearedCharQuestsAsync(trans, char.id, fullQuests)
            + await charRepo.updateCharQuestsClearedAtLeastAsync(trans, char.id, GmHandler.FULL_QUEST.clear_count)
            + await charRepo.insertMissingCharQuestGoalsAsync(trans, char.id, fullQuestGoals)
            + await charRepo.insertMissingCharStorylinesAsync(trans, char.id, fullStorylines)
            + await charRepo.updateCharPhasedStorylinesCompletedAsync(trans, char.id, GmHandler.FULL_STORYLINE.completed_at);
    }

    /**
     * every db3 mate and the top rank of its skills the char has no row of (the picked mate stays the char's)
     * @param {Db | Trans} trans @param {CharRepo} charRepo @param {bigint} charId @param {{ mates: object[], mateSkills: object[] }} mateData
     * @returns {Promise<number>} the rows written
     */
    static async grantMatesAsync(trans, charRepo, charId, { mates, mateSkills }) {
        return await charRepo.insertMissingCharMatesAsync(trans, charId, mates)
            + await charRepo.insertMissingCharMateSkillsAsync(trans, charId, mateSkills);
    }

    /**
     * every Elach quest's medal (EQUAL_QUEST_MEDAL) and every Elach title reached, of those the char has no row of
     * @param {Db | Trans} trans @param {CharRepo} charRepo @param {bigint} charId
     * @param {{ equalQuestMedals: object[], equalQuestTitles: object[] }} equalQuestData @returns {Promise<number>} the rows written
     */
    static async grantEqualQuestRecordsAsync(trans, charRepo, charId, { equalQuestMedals, equalQuestTitles }) {
        return await charRepo.insertMissingCharEqualQuestMedalsAsync(trans, charId, equalQuestMedals)
            + await charRepo.insertMissingCharEqualQuestTitlesAsync(trans, charId, equalQuestTitles);
    }

    /**
     * what grantNewCharacterOnlyAsync writes from, read before the service opens its transaction: the vocation, the db3 class
     * skills, skill ranks and vocation skill ranks
     * @param {Db3Repo} db3Repo
     * @returns {Promise<{ vocation: number, classSkills: object[], skillRanks: object[], vocationSkillRanks: object[] }>}
     */
    static async grantNewCharacterOnlyDataAsync(db3Repo) {
        return {
            vocation: GmHandler.NEW_CHARACTER_VOCATION,
            classSkills: await db3Repo.selectClassSkillsAsync(),
            skillRanks: await db3Repo.selectSkillRanksAsync(),
            vocationSkillRanks: await db3Repo.selectVocationSkillRanksAsync(),
        };
    }

    /**
     * the grants only a char created in game gets, before the common ones: the vocation, then the max class and vocation skills
     * of that vocation
     * @param {Trans} trans @param {CharRepo} charRepo @param {CharsTable} char the row CharHandler.addCharAsync stored
     * @param {Awaited<ReturnType<typeof GmHandler.grantNewCharacterOnlyDataAsync>>} newCharacterData
     * @returns {Promise<number>} the skill rows written
     */
    static async grantNewCharacterOnlyAsync(trans, charRepo, char, { vocation, classSkills, skillRanks, vocationSkillRanks }) {
        const vocationed = await GmHandler.grantVocationAsync(trans, charRepo, char, vocation);
        return await GmHandler.grantMaxClassAndVocationSkillsAsync(trans, charRepo, [{ id: vocationed.id, class_id: vocationed.class_id, vocation: vocationed.vocation }], classSkills, skillRanks, vocationSkillRanks);
    }

    /**
     * the class skills at the max, a vocation's skills at the max when the char has one; the vocation is not changed
     * @param {Trans} trans @param {CharRepo} charRepo @param {CharsTable} char
     * @param {Awaited<ReturnType<typeof GmHandler.grantNewCharacterOnlyDataAsync>>} newCharacterData
     * @returns {Promise<number>} the skill rows written
     */
    static async grantMaxSkillsAsync(trans, charRepo, char, { classSkills, skillRanks, vocationSkillRanks }) {
        return await GmHandler.grantMaxClassAndVocationSkillsAsync(trans, charRepo, [{ id: char.id, class_id: char.class_id, vocation: char.vocation }], classSkills, skillRanks, vocationSkillRanks);
    }

    /**
     * the char at the level with exp 0 inside it and exp today 0, every other column as the row read
     * @param {Db | Trans} trans @param {CharRepo} charRepo @param {CharsTable} char @param {number} charLevel
     * @returns {Promise<CharsTable>} the row written
     */
    static async grantLevelAsync(trans, charRepo, char, charLevel) {
        const leveled = { ...char, char_level: charLevel, exp: 0n, exp_today: 0 };
        await charRepo.updateCharAsync(trans, CharacterRows.toCharRow(leveled));
        return leveled;
    }

    /**
     * the char in the vocation, every other column as the row read
     * @param {Db | Trans} trans @param {CharRepo} charRepo @param {CharsTable} char @param {number} vocation
     * @returns {Promise<CharsTable>} the row written
     */
    static async grantVocationAsync(trans, charRepo, char, vocation) {
        const vocationed = { ...char, vocation };
        await charRepo.updateCharAsync(trans, CharacterRows.toCharRow(vocationed));
        return vocationed;
    }

    /**
     * each pet of the list as a new pet of the account, with its skill rows, in the list's order
     * @param {Db | Trans} trans @param {CharRepo} charRepo @param {number} userId @param {SeedPet[]} seedPets
     * @returns {Promise<{ petsGranted: number, petSkillsGranted: number }>}
     */
    static async insertAccountPetsAsync(trans, charRepo, userId, seedPets) {
        let petsGranted = 0;
        let petSkillsGranted = 0;
        for (const { skills, ...pet } of seedPets) {
            const petId = await charRepo.insertPetAsync(trans, userId, pet);
            await charRepo.insertPetSkillsAsync(trans, petId, skills);
            petsGranted += 1;
            petSkillsGranted += skills.length;
        }
        return { petsGranted, petSkillsGranted };
    }

    /**
     * the furniture (tab 105 items) and emotion acts of the chars' classes each char does not hold yet
     * @param {Db | Trans} trans @param {{ charRepo: CharRepo, itemRepo: ItemRepo }} repos
     * @param {{ id: bigint, class_id: number }[]} chars @param {object[]} emotions db3 emotions @param {object[]} itemClasses db3 item class infos
     * @returns {Promise<number>} the items and acts granted
     */
    static async grantMissingOwnedEmotionItemsAsync(trans, { charRepo, itemRepo }, chars, emotions, itemClasses) {
        const infoByItemClass = new Map(itemClasses.map(row => [row.item_class, row]));
        const classKeyById = new Map(Object.entries(ClassType).map(([key, id]) => [id, key]));
        const charIds = chars.map(char => char.id);
        const itemTab = ItemTab.charTab105.no;
        const heldRows = ItemRows.fromRows(await itemRepo.selectCharItemsInTabAsync(trans, charIds, itemTab));
        const heldByChar = Map.groupBy(heldRows, row => row.char_id);
        const actsByChar = Map.groupBy(await charRepo.selectOwnedEmotionActsAsync(trans, charIds), row => row.char_id);
        let granted = 0;
        for (const char of chars) {
            const held = heldByChar.get(char.id) ?? [];
            const ownedEmotionItemClasses = new Set([
                ...held.map(row => row.val.item_class_key),
                ...(actsByChar.get(char.id) ?? []).map(row => row.item_class_key),
            ]);
            const classKey = classKeyById.get(char.class_id);
            const missing = [...new Set(emotions
                .filter(row => row.required_class_key === "" || row.required_class_key.toLowerCase() === classKey)
                .map(row => row.required_item_class_key))]
                .filter(itemClass => !ownedEmotionItemClasses.has(itemClass))
                .sort();
            const infoOf = itemClass => {
                const info = infoByItemClass.get(itemClass);
                if (info === undefined) throw new Error(`emotion item class ${itemClass} has no db3 item class info`);
                return info;
            };

            const furniture = missing.filter(itemClass => infoOf(itemClass).category === "OBJECT");
            const acts = missing.filter(itemClass => infoOf(itemClass).category !== "OBJECT");
            const takenSlotIdx = new Set(held.map(row => row.slot_idx));
            let slotIdx = 0;
            for (const itemClass of furniture) {
                const val = { item_class_key: itemClass, quantity: 1, is_bound: false };
                const item = await itemRepo.insertItemAsync(trans, ItemRows.toRow({ category: infoOf(itemClass).category, val }));
                while (takenSlotIdx.has(slotIdx)) slotIdx += 1;
                takenSlotIdx.add(slotIdx);
                await itemRepo.insertCharItemAsync(trans, { item_id: item.id, char_id: char.id, tab_no: itemTab, slot_idx: slotIdx });
                granted += 1;
            }
            for (const itemClass of acts) {
                await charRepo.insertEmotionActAsync(trans, char.id, itemClass);
                granted += 1;
            }
        }
        return granted;
    }

    /**
     * every enabled class skill at the top skill level, and every skill of the char's vocation at its top rank
     * @param {Db | Trans} trans @param {CharRepo} charRepo @param {{ id: bigint, class_id: number, vocation: number }[]} chars
     * @param {object[]} classSkills @param {object[]} skillRanks @param {object[]} vocationSkillRanks db3 rows
     * @returns {Promise<number>} the skill rows written
     */
    static async grantMaxClassAndVocationSkillsAsync(trans, charRepo, chars, classSkills, skillRanks, vocationSkillRanks) {
        const enabledSkillRanks = skillRanks.filter(row => !row.is_disabled);
        if (enabledSkillRanks.length === 0) throw new Error("db3 has no enabled skill ranks");
        const maxSkillLevel = Math.max(...enabledSkillRanks.map(row => row.min_level));
        const maxVocationRankBySkill = new Map();
        for (const row of vocationSkillRanks) {
            if (row.skill_rank < 1) continue;
            maxVocationRankBySkill.set(row.skill_key, Math.max(maxVocationRankBySkill.get(row.skill_key) ?? 0, row.skill_rank));
        }
        let applied = 0;
        for (const char of chars) {
            const classRows = NewCharacterDefaults.skills(char.class_id, maxSkillLevel, classSkills, skillRanks);
            if (classRows.length === 0) throw new Error(`char ${char.id}: class ${char.class_id} has no enabled skills`);
            const skillRankByKey = new Map(classRows.map(row => [row.skill_key, row.skill_rank]));
            const vocationPrefix = char.vocation === -1 ? null : VOCATION_SKILL_PREFIX_BY_VOCATION.get(char.vocation);
            if (char.vocation !== -1 && vocationPrefix === undefined) throw new Error(`char ${char.id}: unknown vocation ${char.vocation}`);
            const maxVocationSkills = vocationPrefix === null ? [] : [...maxVocationRankBySkill]
                .filter(([skillKey]) => skillKey.startsWith(vocationPrefix))
                .toSorted(([a], [b]) => a.localeCompare(b));
            if (vocationPrefix !== null && maxVocationSkills.length === 0) throw new Error(`db3 has no skill ranks for vocation ${char.vocation}`);
            for (const [skillKey, skillRank] of maxVocationSkills) skillRankByKey.set(skillKey, skillRank);
            const skills = [...skillRankByKey].toSorted(([a], [b]) => a.localeCompare(b))
                .map(([skill_key, skill_rank]) => ({ skill_key, skill_rank }));
            await charRepo.upsertCharSkillsAsync(trans, char.id, skills);
            applied += skills.length;
        }
        return applied;
    }

    /**
     * every title of the char's class its level reaches, acquired; the shared ones on the account too
     * @param {Db | Trans} trans @param {{ charRepo: CharRepo, userRepo: UserRepo }} repos
     * @param {{ id: bigint, class_id: number, char_level: number, user_id: number }[]} chars @param {object[]} titles db3 titles
     * @returns {Promise<number>} the titles granted
     */
    static async grantAllTitlesAsync(trans, { charRepo, userRepo }, chars, titles) {
        let granted = 0;
        for (const char of chars) {
            const held = titles.filter(title => ((BigInt(title.class_mask) >> BigInt(char.class_id)) & 1n) === 1n && title.required_level <= char.char_level);
            const own = held.map(title => title.title_id);
            const account = held.filter(title => title.is_shared).map(title => title.title_id);
            await charRepo.upsertAcquiredTitlesAsync(trans, char.id, own, TITLE_STATE_ACQUIRED, TITLE_ACHIEVED_AT);
            await userRepo.insertMissingUserTitlesAsync(trans, char.user_id, account, TITLE_ACHIEVED_AT);
            granted += held.length;
        }
        return granted;
    }

    /**
     * the char row with its name, level, exp (inside the level) and AP replaced, every other column as the row read
     * @param {Trans} trans @param {CharRepo} charRepo @param {CharsTable} char
     * @param {{ charName: string, charLevel: number, exp: bigint, ap: number }} values
     */
    static async updateCharNameLevelExpApAsync(trans, charRepo, char, { charName, charLevel, exp, ap }) {
        await charRepo.updateCharAsync(trans, CharacterRows.toCharRow({ ...char, char_name: charName, char_level: charLevel, exp, ap }));
    }
}
