import { Activity } from "../../Models/Activity/Activity.js";
import { BuffTicket } from "../../Models/Item/BuffTicket.js";
/** @import { UsersTable } from "../User/Tables/UsersTable.js" */
/** @import { CharsTable } from "./Tables/CharsTable.js" */
/** @import { GuildsTable } from "./Tables/GuildsTable.js" */
/** @import { GuildMemberTable } from "./Tables/GuildMemberTable.js" */
/** @import { GuildBoardRowTable } from "./Tables/GuildBoardRowTable.js" */
/** @import { PetPreschoolStayTable } from "./Tables/PetPreschoolStayTable.js" */
/** @import { GuildsHasApplicantsTable } from "./Tables/GuildsHasApplicantsTable.js" */
/** @import { GuildHistoriesTable } from "./Tables/GuildHistoriesTable.js" */
/** @import { GuildsHasCharsTable } from "./Tables/GuildsHasCharsTable.js" */
/** @import { GuildHouseObjectsTable } from "./Tables/GuildHouseObjectsTable.js" */
/** @import { GuildFarmPlotsTable } from "./Tables/GuildFarmPlotsTable.js" */
/** @import { EquipSetsTable } from "./Tables/EquipSetsTable.js" */
/** @import { CharsHasEquipSetsTable } from "./Tables/CharsHasEquipSetsTable.js" */
/** @import { CharsHasItemTabsTable } from "./Tables/CharsHasItemTabsTable.js" */
/** @import { ItemsTable } from "../Item/Tables/ItemsTable.js" */
/** @import { CharsHasSkillsTable } from "./Tables/CharsHasSkillsTable.js" */
/** @import { CharsHasSkillEnhancesTable } from "./Tables/CharsHasSkillEnhancesTable.js" */
/** @import { SkillAwakeningPicksTable } from "./Tables/SkillAwakeningPicksTable.js" */
/** @import { UsersHasCharsTable } from "../User/Tables/UsersHasCharsTable.js" */
/** @import { UsersHasPetBookBuffsTable } from "./Tables/UsersHasPetBookBuffsTable.js" */
/** @import { CharSettingsTable } from "./Tables/CharSettingsTable.js" */
/** @import { CharsHasTitlesTable } from "./Tables/CharsHasTitlesTable.js" */
/** @import { CharsHasPatternsTable } from "./Tables/CharsHasPatternsTable.js" */
/** @import { CharsHasQuestsTable } from "./Tables/CharsHasQuestsTable.js" */
/** @import { CharsHasCoreStacksTable } from "./Tables/CharsHasCoreStacksTable.js" */
/** @import { CharsHasCoreBoostQuestsTable } from "./Tables/CharsHasCoreBoostQuestsTable.js" */
/** @import { CharsHasMarketSearchesTable } from "./Tables/CharsHasMarketSearchesTable.js" */
/** @import { CharsHasQuestCountersTable } from "./Tables/CharsHasQuestCountersTable.js" */
/** @import { CharsHasQuestDifficultiesTable } from "./Tables/CharsHasQuestDifficultiesTable.js" */
/** @import { CharsHasTutorialGuidesTable } from "./Tables/CharsHasTutorialGuidesTable.js" */
/** @import { CharsHasTalkTopicsTable } from "./Tables/CharsHasTalkTopicsTable.js" */
/** @import { CharsHasTalkTopicGoalsTable } from "./Tables/CharsHasTalkTopicGoalsTable.js" */
/** @import { CharsHasEqualQuestMedalsTable } from "./Tables/CharsHasEqualQuestMedalsTable.js" */
/** @import { CharsHasEqualQuestTitlesTable } from "./Tables/CharsHasEqualQuestTitlesTable.js" */
/** @import { CharsHasStorylinesTable } from "./Tables/CharsHasStorylinesTable.js" */
/** @import { DressRoomsTable } from "./Tables/DressRoomsTable.js" */
/** @import { GachaDrawsTable } from "./Tables/GachaDrawsTable.js" */
/** @import { CharsHasMissionGuideMissionsTable } from "./Tables/CharsHasMissionGuideMissionsTable.js" */
/** @import { CharsHasMissionGuideGroupsTable } from "./Tables/CharsHasMissionGuideGroupsTable.js" */
/** @import { CharsHasManufacturesTable } from "./Tables/CharsHasManufacturesTable.js" */
/** @import { CharsHasRecipesTable } from "./Tables/CharsHasRecipesTable.js" */
/** @import { MailsTable } from "./Tables/MailsTable.js" */
/** @import { CharsHasMailsTable } from "./Tables/CharsHasMailsTable.js" */
/** @import { MailsHasItemsTable } from "./Tables/MailsHasItemsTable.js" */
/** @import { UserCharAppearanceTable } from "./Tables/UserCharAppearanceTable.js" */
/** @import { CharAppearanceTable } from "./Tables/CharAppearanceTable.js" */
/** @import { EquipTabTable } from "./Tables/EquipTabTable.js" */
/** @import { QuickSlotsTable } from "./Tables/QuickSlotsTable.js" */
/** @import { ActiveEffectTable } from "./Tables/ActiveEffectTable.js" */
/** @import { CharLevelTable } from "./Tables/CharLevelTable.js" */
/** @import { QuestClearTable } from "./Tables/QuestClearTable.js" */
/** @import { PartyMemberTable } from "./Tables/PartyMemberTable.js" */
/** @import { TimedEffectTable } from "./Tables/TimedEffectTable.js" */
/** @import { TakeMailTable } from "./Tables/TakeMailTable.js" */
/** @import { MailBoxTable } from "./Tables/MailBoxTable.js" */
/** @import { Db, Trans } from "../Db/Db.js" */
/** @import { CharUiOptionTable } from "./Tables/CharUiOptionTable.js" */
/** @import { RankedCharTable } from "./Tables/RankedCharTable.js" */
/** @import { DressItemTable } from "./Tables/DressItemTable.js" */
/** @import { FriendTable } from "./Tables/FriendTable.js" */
/** @import { FriendInviteTable } from "./Tables/FriendInviteTable.js" */
/** @import { AccountDressItemTable } from "./Tables/AccountDressItemTable.js" */
/** @import { MissionProgressTable } from "./Tables/MissionProgressTable.js" */
/** @import { CharsHasMissionsTable } from "../Activity/Tables/CharsHasMissionsTable.js" */
/** @import { GrowthMissionTable } from "./Tables/GrowthMissionTable.js" */
/** @import { RelationshipAchievementTable } from "./Tables/RelationshipAchievementTable.js" */
/** @import { PetsTable } from "./Tables/PetsTable.js" */
/** @import { NamedCharTable } from "./Tables/NamedCharTable.js" */
/** @import { LiveCharClassTable } from "./Tables/LiveCharClassTable.js" */
/** @import { CharsHasMateSkillsTable } from "./Tables/CharsHasMateSkillsTable.js" */
/** @import { CharsHasMatesTable } from "./Tables/CharsHasMatesTable.js" */
/** @import { CharUserTitleTable } from "./Tables/CharUserTitleTable.js" */
/** @import { CharEquipSetItemIdsTable } from "./Tables/CharEquipSetItemIdsTable.js" */
/** @import { CharNameMatchTable } from "./Tables/CharNameMatchTable.js" */
/** @import { ItemClassKeyTable } from "./Tables/ItemClassKeyTable.js" */
/** @import { CharsHasQuestGoalsTable } from "./Tables/CharsHasQuestGoalsTable.js" */

// Characters: chars and what a char has (equipment sets, titles, quests, settings, social, mates, ...).
export class CharRepo {
    /** @param {Db} db the tables */
    constructor(db) {
        this._db = db;
    }

    async upsertAcquiredTitlesAsync(trans, charId, titleIds, titleState, achievedAt) {
        const sql = `
INSERT INTO chars_has_titles (char_id, title_id, title_state, achieved_at, achieved_quest_key, goal_count)
SELECT $1, title_id, $3, $4, NULL, NULL
FROM unnest($2::int[]) AS t (title_id)
ON CONFLICT (char_id, title_id) DO UPDATE
SET title_state = EXCLUDED.title_state, achieved_at = COALESCE(chars_has_titles.achieved_at, EXCLUDED.achieved_at), goal_count = NULL;
`;
        await trans.queryAsync(sql, [charId, titleIds, titleState, achievedAt]);
    }

    /** names ignore case; a deleted char keeps its name @param {string} charName */
    async selectNameExistsAsync(charName) {
        const sql = `
SELECT EXISTS (
    SELECT 1 FROM chars WHERE lower(char_name) = lower($1)
) AS name_exists;
`;
        const { rows } = await this._db.queryAsync(sql, [charName]);
        return rows[0].name_exists;
    }

    /** the titles the char knows or acquired (a hidden, counting one is not listed), by title id @param {bigint} charId @returns {Promise<CharsHasTitlesTable[]>} */
    async selectCharTitlesAsync(charId) {
        const sql = `
SELECT
    char_id,
    title_id,
    title_state,
    achieved_at,
    achieved_quest_key,
    goal_count
FROM chars_has_titles
WHERE
    char_id = $1
    AND title_state > 0
ORDER BY title_id;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** the titles the chars know or acquired (a hidden, counting one is not listed), by char id, title id @param {bigint[]} charIds @returns {Promise<CharsHasTitlesTable[]>} */
    async selectCharTitlesByCharIdsAsync(charIds) {
        if (charIds.length === 0) return [];
        const sql = `
SELECT
    char_id,
    title_id,
    title_state,
    achieved_at,
    achieved_quest_key,
    goal_count
FROM chars_has_titles
WHERE
    char_id = ANY($1::bigint[])
    AND title_state > 0
ORDER BY char_id, title_id;
`;
        const { rows } = await this._db.queryAsync(sql, [charIds]);
        return rows;
    }

    /**
     * counts the char's titles up in one statement, in the Trans: per title count + add, clamped to its goal (target_count); the state is
     * 2 (acquired, at the goal: time = now, quest = questKey, no count), else 1 (known) from reveal_count on (HideUntil, at least 1),
     * else 0 (hidden, counting); a held state never goes down, an acquired title is not written
     * @param {Trans} trans @param {bigint} charId
     * @param {{ title_id: number, add_count: number, target_count: number, reveal_count: number }[]} counts
     * @param {bigint} now unix ms @param {string | null} questKey
     * @returns {Promise<(CharsHasTitlesTable & { state_before: number, count_before: number })[]>} the rows written, with their state and count before
     */
    async addCharTitleCountsAsync(trans, charId, counts, now, questKey) {
        if (counts.length === 0) return [];
        const sql = `
WITH input AS (
    SELECT *
    FROM unnest($2::int[], $3::int[], $4::int[], $5::int[]) AS t (title_id, add_count, target_count, reveal_count)
), before AS (
    SELECT title_id, title_state, goal_count
    FROM chars_has_titles
    WHERE char_id = $1 AND title_id = ANY($2::int[])
), counted AS (
    SELECT i.title_id, i.target_count, i.reveal_count, COALESCE(b.title_state, 0) AS state_before,
        LEAST(COALESCE(b.goal_count, 0) + i.add_count, i.target_count) AS goal_count
    FROM input i
        LEFT JOIN before b USING (title_id)
    WHERE b.title_state IS DISTINCT FROM 2
), written AS (
    INSERT INTO chars_has_titles (char_id, title_id, title_state, achieved_at, achieved_quest_key, goal_count)
    SELECT $1, title_id,
        GREATEST(state_before, CASE WHEN goal_count >= target_count THEN 2 WHEN goal_count >= reveal_count THEN 1 ELSE 0 END),
        CASE WHEN goal_count >= target_count THEN $6::bigint END,
        CASE WHEN goal_count >= target_count THEN $7::text END,
        CASE WHEN goal_count >= target_count THEN NULL ELSE goal_count END
    FROM counted
    ON CONFLICT (char_id, title_id) DO UPDATE
    SET title_state = EXCLUDED.title_state, achieved_at = EXCLUDED.achieved_at, achieved_quest_key = EXCLUDED.achieved_quest_key, goal_count = EXCLUDED.goal_count
    WHERE chars_has_titles.title_state <> 2
    RETURNING char_id, title_id, title_state, achieved_at, achieved_quest_key, goal_count
)
SELECT w.char_id, w.title_id, w.title_state, w.achieved_at, w.achieved_quest_key, w.goal_count,
    COALESCE(b.title_state, 0) AS state_before, COALESCE(b.goal_count, 0) AS count_before
FROM written w
    LEFT JOIN before b USING (title_id)
ORDER BY w.title_id;
`;
        const { rows } = await trans.queryAsync(sql, [
            charId, counts.map(count => count.title_id), counts.map(count => count.add_count), counts.map(count => count.target_count),
            counts.map(count => count.reveal_count), now, questKey,
        ]);
        return rows;
    }

    /** @param {bigint} charId @returns {Promise<CharSettingsTable | null>} null = the char has none */
    async selectCharSettingsAsync(charId) {
        const sql = `
SELECT
    char_id,
    key_binding AS "keyBindingJson",
    console_variable AS "consoleVariableJson",
    chat_tab AS "chatTabJson",
    ui_option,
    notice_board_option AS "noticeBoardOptionJson",
    friend_option AS "friendOptionJson",
    quick_quest_setting AS "quickQuestSettingJson",
    photo_mode_preset AS "photoModePresetJson",
    post_processing_preset AS "postProcessingPresetJson",
    battle_look_rule AS "battleLookRuleJson"
FROM char_settings
WHERE
    char_id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows[0] ?? null;
    }

    /** the char's mail headers newest first, with the sending char's name @param {bigint} charId */
    async selectCharMailsAsync(charId) {
        const sql = `
SELECT
    m.id,
    m.mail_type,
    m.from_char_id,
    m.mail_title,
    m.mail_body,
    m.charge_gold,
    m.sent_at,
    m.expires_at,
    m.is_read,
    m.is_received,
    c.char_name AS sender_char_name
FROM chars_has_mails b
    JOIN mails m ON m.id = b.mail_id
    LEFT JOIN chars c ON c.id = m.from_char_id
WHERE
    b.char_id = $1
ORDER BY m.id DESC;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** the mails of the types the char sent to chars, newest first, with the receiving char's name @param {bigint} charId @param {readonly number[]} mailTypes */
    async selectCharSentMailsAsync(charId, mailTypes) {
        const sql = `
SELECT
    m.id,
    m.mail_type,
    m.from_char_id,
    m.mail_title,
    m.mail_body,
    m.charge_gold,
    m.sent_at,
    m.expires_at,
    m.is_read,
    m.is_received,
    c.char_name AS receiver_char_name
FROM mails m
    JOIN chars_has_mails b ON b.mail_id = m.id
    JOIN chars c ON c.id = b.char_id
WHERE
    m.from_char_id = $1
    AND m.mail_type = ANY($2)
ORDER BY m.id DESC;
`;
        const { rows } = await this._db.queryAsync(sql, [charId, mailTypes]);
        return rows;
    }

    /** the char's skills and vocation skills (rank 0 has no row) @param {bigint} charId @returns {Promise<CharsHasSkillsTable[]>} */
    async selectCharSkillsAsync(charId) {
        const sql = `
SELECT
    char_id,
    skill_key,
    skill_rank
FROM chars_has_skills
WHERE
    char_id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** the chars' skills and vocation skills (rank 0 has no row), by char id, skill key @param {bigint[]} charIds @returns {Promise<CharsHasSkillsTable[]>} */
    async selectCharSkillsByCharIdsAsync(charIds) {
        if (charIds.length === 0) return [];
        const sql = `
SELECT
    char_id,
    skill_key,
    skill_rank
FROM chars_has_skills
WHERE
    char_id = ANY($1::bigint[])
ORDER BY char_id, skill_key;
`;
        const { rows } = await this._db.queryAsync(sql, [charIds]);
        return rows;
    }

    /** a live char, null when deleted @param {Trans | null} trans null = the repo's own connection @param {bigint} charId @returns {Promise<CharsTable | null>} */
    async selectCharAsync(trans, charId) {
        const db = trans === null ? this._db : trans;
        const sql = `
SELECT
    id,
    char_name,
    class_id,
    char_level,
    exp,
    exp_today,
    created_at,
    vocation,
    title_id,
    title_color_idx,
    free_title,
    equip_set_id,
    base_body_item_id,
    base_hair_item_id,
    base_eyebrow_item_id,
    base_inner_item_id,
    body_item_id,
    hair_item_id,
    eyebrow_item_id,
    inner_item_id,
    scar_item_id,
    face_painting_item_id,
    body_painting_item_id,
    make_up_item_id,
    badge_item_id,
    epaulet_a_item_id,
    epaulet_b_item_id,
    lens_item_id,
    avatar_head_item_id,
    avatar_upper_item_id,
    avatar_lower_item_id,
    avatar_hand_item_id,
    avatar_leg_item_id,
    avatar_weapon_item_id,
    avatar_rear_item_id,
    avatar_tail_item_id,
    avatar_sub_weapon_item_id,
    spirit_item_id,
    ap,
    vocation_tp,
    transform_gauge,
    skill_enhance_points,
    sp_skill_slots AS "sp_skill_slotsJson",
    look_options AS "look_optionsJson",
    equipped_pattern_id,
    equipped_pattern_side,
    summoned_pet_id,
    selected_mate_id,
    last_logout_at,
    interaction_id,
    interaction_ends_at,
    interaction_emotion_id,
    interaction_progress,
    expedition_slot_no,
    deleted_at
FROM chars
WHERE
    id = $1
    AND deleted_at IS NULL;
`;
        const { rows } = await db.queryAsync(sql, [charId]);
        return rows[0] ?? null;
    }

    /** the live chars whose name contains the text (any case), by name @param {string} nameText @returns {Promise<CharNameMatchTable[]>} */
    async selectCharsByNameContainingAsync(nameText) {
        const sql = `
SELECT
    c.id,
    c.char_name,
    c.class_id,
    c.char_level,
    u.sn
FROM chars c
    JOIN users_has_chars uc ON uc.char_id = c.id
    JOIN users u ON u.id = uc.user_id
WHERE
    strpos(lower(c.char_name), lower($1)) > 0
    AND c.deleted_at IS NULL
ORDER BY c.char_name
LIMIT 50;
`;
        const { rows } = await this._db.queryAsync(sql, [nameText]);
        return rows;
    }

    /** the live ones of charIds @param {bigint[]} charIds @returns {Promise<CharsTable[]>} */
    async selectCharsAsync(charIds) {
        const sql = `
SELECT
    id,
    char_name,
    class_id,
    char_level,
    exp,
    exp_today,
    created_at,
    vocation,
    title_id,
    title_color_idx,
    free_title,
    equip_set_id,
    base_body_item_id,
    base_hair_item_id,
    base_eyebrow_item_id,
    base_inner_item_id,
    body_item_id,
    hair_item_id,
    eyebrow_item_id,
    inner_item_id,
    scar_item_id,
    face_painting_item_id,
    body_painting_item_id,
    make_up_item_id,
    badge_item_id,
    epaulet_a_item_id,
    epaulet_b_item_id,
    lens_item_id,
    avatar_head_item_id,
    avatar_upper_item_id,
    avatar_lower_item_id,
    avatar_hand_item_id,
    avatar_leg_item_id,
    avatar_weapon_item_id,
    avatar_rear_item_id,
    avatar_tail_item_id,
    avatar_sub_weapon_item_id,
    spirit_item_id,
    ap,
    vocation_tp,
    transform_gauge,
    skill_enhance_points,
    sp_skill_slots AS "sp_skill_slotsJson",
    look_options AS "look_optionsJson",
    equipped_pattern_id,
    equipped_pattern_side,
    summoned_pet_id,
    selected_mate_id,
    last_logout_at,
    interaction_id,
    interaction_ends_at,
    interaction_emotion_id,
    interaction_progress,
    expedition_slot_no,
    deleted_at
FROM chars
WHERE
    id = ANY($1)
    AND deleted_at IS NULL;
`;
        const { rows } = await this._db.queryAsync(sql, [charIds]);
        return rows;
    }

    /** the goals the char reached @param {bigint} charId @returns {Promise<CharsHasQuestGoalsTable[]>} */
    async selectCharQuestGoalsAsync(charId) {
        const sql = `
SELECT
    char_id,
    goal_id,
    goal_bits,
    ap_step_count,
    achieved_at
FROM chars_has_quest_goals
WHERE
    char_id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** @param {Trans} trans @param {CharsTable} char @returns {Promise<CharsTable>} the stored row with its new id */
    async insertCharAsync(trans, char) {
        const sql = `
INSERT INTO chars (
    char_name,
    class_id,
    char_level,
    exp,
    exp_today,
    created_at,
    vocation,
    title_id,
    title_color_idx,
    free_title,
    equip_set_id,
    base_body_item_id,
    base_hair_item_id,
    base_eyebrow_item_id,
    base_inner_item_id,
    body_item_id,
    hair_item_id,
    eyebrow_item_id,
    inner_item_id,
    scar_item_id,
    face_painting_item_id,
    body_painting_item_id,
    make_up_item_id,
    badge_item_id,
    epaulet_a_item_id,
    epaulet_b_item_id,
    lens_item_id,
    avatar_head_item_id,
    avatar_upper_item_id,
    avatar_lower_item_id,
    avatar_hand_item_id,
    avatar_leg_item_id,
    avatar_weapon_item_id,
    avatar_rear_item_id,
    avatar_tail_item_id,
    avatar_sub_weapon_item_id,
    spirit_item_id,
    ap,
    vocation_tp,
    transform_gauge,
    skill_enhance_points,
    sp_skill_slots,
    equipped_pattern_id,
    summoned_pet_id,
    selected_mate_id,
    last_logout_at,
    interaction_id,
    interaction_ends_at,
    interaction_emotion_id,
    interaction_progress,
    expedition_slot_no,
    look_options
)
VALUES (
    $1, $2, $3, $4, $5, $6, $7, $8, $9, $10,
    $11, $12, $13, $14, $15, $16, $17, $18, $19, $20,
    $21, $22, $23, $24, $25, $26, $27, $28, $29, $30,
    $31, $32, $33, $34, $35, $36, $37, $38, $39, $40,
    $41, $42, $43, $44, $45, $46, $47, $48, $49, $50,
    $51, $52
)
RETURNING
    id,
    char_name,
    class_id,
    char_level,
    exp,
    exp_today,
    created_at,
    vocation,
    title_id,
    title_color_idx,
    free_title,
    equip_set_id,
    base_body_item_id,
    base_hair_item_id,
    base_eyebrow_item_id,
    base_inner_item_id,
    body_item_id,
    hair_item_id,
    eyebrow_item_id,
    inner_item_id,
    scar_item_id,
    face_painting_item_id,
    body_painting_item_id,
    make_up_item_id,
    badge_item_id,
    epaulet_a_item_id,
    epaulet_b_item_id,
    lens_item_id,
    avatar_head_item_id,
    avatar_upper_item_id,
    avatar_lower_item_id,
    avatar_hand_item_id,
    avatar_leg_item_id,
    avatar_weapon_item_id,
    avatar_rear_item_id,
    avatar_tail_item_id,
    avatar_sub_weapon_item_id,
    spirit_item_id,
    ap,
    vocation_tp,
    transform_gauge,
    skill_enhance_points,
    sp_skill_slots AS "sp_skill_slotsJson",
    look_options AS "look_optionsJson",
    equipped_pattern_id,
    equipped_pattern_side,
    summoned_pet_id,
    selected_mate_id,
    last_logout_at,
    interaction_id,
    interaction_ends_at,
    interaction_emotion_id,
    interaction_progress,
    expedition_slot_no,
    deleted_at;
`;
        const { rows } = await trans.queryAsync(sql, [
            char.char_name, char.class_id, char.char_level, char.exp, char.exp_today, char.created_at, char.vocation, char.title_id, char.title_color_idx,
            char.free_title, char.equip_set_id, char.base_body_item_id, char.base_hair_item_id, char.base_eyebrow_item_id, char.base_inner_item_id, char.body_item_id, char.hair_item_id,
            char.eyebrow_item_id, char.inner_item_id, char.scar_item_id, char.face_painting_item_id, char.body_painting_item_id, char.make_up_item_id, char.badge_item_id,
            char.epaulet_a_item_id, char.epaulet_b_item_id, char.lens_item_id, char.avatar_head_item_id, char.avatar_upper_item_id, char.avatar_lower_item_id, char.avatar_hand_item_id,
            char.avatar_leg_item_id, char.avatar_weapon_item_id, char.avatar_rear_item_id, char.avatar_tail_item_id, char.avatar_sub_weapon_item_id, char.spirit_item_id, char.ap,
            char.vocation_tp, char.transform_gauge, char.skill_enhance_points, char.sp_skill_slotsJson, char.equipped_pattern_id, char.summoned_pet_id,
            char.selected_mate_id, char.last_logout_at, char.interaction_id, char.interaction_ends_at, char.interaction_emotion_id, char.interaction_progress, char.expedition_slot_no,
            char.look_optionsJson,
        ]);
        return rows[0];
    }

    /** @param {Trans} trans @param {CharsTable} char every column */
    async updateCharAsync(trans, char) {
        const sql = `
UPDATE chars
SET
    char_name = $2,
    class_id = $3,
    char_level = $4,
    exp = $5,
    exp_today = $6,
    created_at = $7,
    vocation = $8,
    title_id = $9,
    title_color_idx = $10,
    free_title = $11,
    equip_set_id = $12,
    base_body_item_id = $13,
    base_hair_item_id = $14,
    base_eyebrow_item_id = $15,
    base_inner_item_id = $16,
    body_item_id = $17,
    hair_item_id = $18,
    eyebrow_item_id = $19,
    inner_item_id = $20,
    scar_item_id = $21,
    face_painting_item_id = $22,
    body_painting_item_id = $23,
    make_up_item_id = $24,
    badge_item_id = $25,
    epaulet_a_item_id = $26,
    epaulet_b_item_id = $27,
    lens_item_id = $28,
    avatar_head_item_id = $29,
    avatar_upper_item_id = $30,
    avatar_lower_item_id = $31,
    avatar_hand_item_id = $32,
    avatar_leg_item_id = $33,
    avatar_weapon_item_id = $34,
    avatar_rear_item_id = $35,
    avatar_tail_item_id = $36,
    avatar_sub_weapon_item_id = $37,
    spirit_item_id = $38,
    ap = $39,
    vocation_tp = $40,
    transform_gauge = $41,
    skill_enhance_points = $42,
    sp_skill_slots = $43,
    equipped_pattern_id = $44,
    summoned_pet_id = $45,
    selected_mate_id = $46,
    last_logout_at = $47,
    interaction_id = $48,
    interaction_ends_at = $49,
    interaction_emotion_id = $50,
    interaction_progress = $51,
    expedition_slot_no = $52,
    deleted_at = $53,
    look_options = $54
WHERE
    id = $1;
`;
        await trans.queryAsync(sql, [
            char.id, char.char_name, char.class_id, char.char_level, char.exp, char.exp_today, char.created_at, char.vocation, char.title_id, char.title_color_idx,
            char.free_title, char.equip_set_id, char.base_body_item_id, char.base_hair_item_id, char.base_eyebrow_item_id, char.base_inner_item_id, char.body_item_id, char.hair_item_id,
            char.eyebrow_item_id, char.inner_item_id, char.scar_item_id, char.face_painting_item_id, char.body_painting_item_id, char.make_up_item_id, char.badge_item_id,
            char.epaulet_a_item_id, char.epaulet_b_item_id, char.lens_item_id, char.avatar_head_item_id, char.avatar_upper_item_id, char.avatar_lower_item_id, char.avatar_hand_item_id,
            char.avatar_leg_item_id, char.avatar_weapon_item_id, char.avatar_rear_item_id, char.avatar_tail_item_id, char.avatar_sub_weapon_item_id, char.spirit_item_id, char.ap,
            char.vocation_tp, char.transform_gauge, char.skill_enhance_points, char.sp_skill_slotsJson, char.equipped_pattern_id, char.summoned_pet_id,
            char.selected_mate_id, char.last_logout_at, char.interaction_id, char.interaction_ends_at, char.interaction_emotion_id, char.interaction_progress, char.expedition_slot_no,
            char.deleted_at,
            char.look_optionsJson,
        ]);
    }

    /** @param {Trans} trans @param {bigint} charId @param {bigint} equipSetId */
    async updateCharEquipSetAsync(trans, charId, equipSetId) {
        const sql = `
UPDATE chars
SET
    equip_set_id = $2,
    look_options = (SELECT e.look_options FROM equip_sets e WHERE e.id = $2)
WHERE
    id = $1;
`;
        await trans.queryAsync(sql, [charId, equipSetId]);
    }

    /** the char's session end: every disconnect writes it @param {bigint} charId @param {bigint} at unix ms */
    async updateLastLogoutAsync(charId, at) {
        await this._db.queryAsync("UPDATE chars SET last_logout_at = $2 WHERE id = $1;", [charId, at]);
    }

    async updateCharLookOptionsAsync(trans, charId, lookOptionsJson) {
        const sql = `
UPDATE chars
SET
    look_options = $2
WHERE
    id = $1
RETURNING equip_set_id;
`;
        const { rows } = await trans.queryAsync(sql, [charId, lookOptionsJson]);
        return rows[0]?.equip_set_id ?? null;
    }

    async updateEquipSetLookOptionsAsync(trans, equipSetId, lookOptionsJson) {
        await trans.queryAsync("UPDATE equip_sets SET look_options = $2 WHERE id = $1;", [equipSetId, lookOptionsJson]);
    }

    /** the char leaves every list; its row stays @param {Trans} trans @param {bigint} charId @param {bigint} deletedAt unix ms */
    async updateCharDeletedAtAsync(trans, charId, deletedAt) {
        const sql = `
UPDATE chars
SET
    deleted_at = $2
WHERE
    id = $1;
`;
        await trans.queryAsync(sql, [charId, deletedAt]);
    }

    /** @param {Trans} trans @param {bigint} charId a live char @param {bigint} deletingAt unix ms */
    async updateCharDeletingAtAsync(trans, charId, deletingAt) {
        const sql = `
UPDATE chars
SET
    deleting_at = $2
WHERE
    id = $1
    AND deleted_at IS NULL;
`;
        await trans.queryAsync(sql, [charId, deletingAt]);
    }

    async cancelCharDeletionAsync(trans, charId, deletingAt) {
        const { rowCount } = await trans.queryAsync(
            "UPDATE chars SET deleting_at = NULL WHERE id = $1 AND deleted_at IS NULL AND deleting_at = $2;",
            [charId, deletingAt],
        );
        return rowCount === 1;
    }

    /** @param {Trans | null} trans null = the repo's own connection @param {bigint} equipSetId @returns {Promise<EquipSetsTable | null>} */
    async selectEquipSetAsync(trans, equipSetId) {
        const db = trans === null ? this._db : trans;
        const sql = `
SELECT
    id,
    set_name,
    right_hand,
    left_hand,
    sub_weapon,
    head,
    upper,
    lower,
    hand,
    leg,
    rhod,
    insignia,
    right_finger,
    left_finger,
    earring,
    belt,
    charm,
    artifact,
    right_wrist,
    left_wrist,
    necklace,
    look_options,
    quick_slots
FROM equip_sets
WHERE
    id = $1;
`;
        const { rows } = await db.queryAsync(sql, [equipSetId]);
        if (rows.length === 0) return null;
        const [row] = rows;
        return {
            id: row.id,
            set_name: row.set_name,
            right_handJson: row.right_hand,
            left_handJson: row.left_hand,
            sub_weaponJson: row.sub_weapon,
            headJson: row.head,
            upperJson: row.upper,
            lowerJson: row.lower,
            handJson: row.hand,
            legJson: row.leg,
            rhodJson: row.rhod,
            insigniaJson: row.insignia,
            right_fingerJson: row.right_finger,
            left_fingerJson: row.left_finger,
            earringJson: row.earring,
            beltJson: row.belt,
            charmJson: row.charm,
            artifactJson: row.artifact,
            right_wristJson: row.right_wrist,
            left_wristJson: row.left_wrist,
            necklaceJson: row.necklace,
            look_optionsJson: row.look_options,
            quick_slotsJson: row.quick_slots,
        };
    }

    /** @param {Trans} trans @param {EquipSetsTable} equipSet @returns {Promise<{ id: bigint }>} the new id */
    async insertEquipSetAsync(trans, equipSet) {
        const sql = `
INSERT INTO equip_sets (
    set_name,
    right_hand,
    left_hand,
    sub_weapon,
    head,
    upper,
    lower,
    hand,
    leg,
    rhod,
    insignia,
    right_finger,
    left_finger,
    earring,
    belt,
    charm,
    artifact,
    right_wrist,
    left_wrist,
    necklace,
    look_options,
    quick_slots
)
VALUES (
    $1, $2, $3, $4, $5, $6, $7, $8, $9, $10,
    $11, $12, $13, $14, $15, $16, $17, $18, $19, $20,
    $21, $22
)
RETURNING
    id;
`;
        const { rows } = await trans.queryAsync(sql, [
            equipSet.set_name,
            equipSet.right_handJson,
            equipSet.left_handJson,
            equipSet.sub_weaponJson,
            equipSet.headJson,
            equipSet.upperJson,
            equipSet.lowerJson,
            equipSet.handJson,
            equipSet.legJson,
            equipSet.rhodJson,
            equipSet.insigniaJson,
            equipSet.right_fingerJson,
            equipSet.left_fingerJson,
            equipSet.earringJson,
            equipSet.beltJson,
            equipSet.charmJson,
            equipSet.artifactJson,
            equipSet.right_wristJson,
            equipSet.left_wristJson,
            equipSet.necklaceJson,
            equipSet.look_optionsJson,
            equipSet.quick_slotsJson,
        ]);
        return rows[0];
    }

    /** @param {Trans} trans @param {EquipSetsTable} equipSet every column */
    async updateEquipSetAsync(trans, equipSet) {
        const sql = `
UPDATE equip_sets
SET
    set_name = $2,
    right_hand = $3,
    left_hand = $4,
    sub_weapon = $5,
    head = $6,
    upper = $7,
    lower = $8,
    hand = $9,
    leg = $10,
    rhod = $11,
    insignia = $12,
    right_finger = $13,
    left_finger = $14,
    earring = $15,
    belt = $16,
    charm = $17,
    artifact = $18,
    right_wrist = $19,
    left_wrist = $20,
    necklace = $21,
    look_options = $22,
    quick_slots = $23
WHERE
    id = $1;
`;
        await trans.queryAsync(sql, [
            equipSet.id,
            equipSet.set_name,
            equipSet.right_handJson,
            equipSet.left_handJson,
            equipSet.sub_weaponJson,
            equipSet.headJson,
            equipSet.upperJson,
            equipSet.lowerJson,
            equipSet.handJson,
            equipSet.legJson,
            equipSet.rhodJson,
            equipSet.insigniaJson,
            equipSet.right_fingerJson,
            equipSet.left_fingerJson,
            equipSet.earringJson,
            equipSet.beltJson,
            equipSet.charmJson,
            equipSet.artifactJson,
            equipSet.right_wristJson,
            equipSet.left_wristJson,
            equipSet.necklaceJson,
            equipSet.look_optionsJson,
            equipSet.quick_slotsJson,
        ]);
    }

    /** renaming changes only the name @param {Trans} trans @param {bigint} equipSetId @param {string} setName */
    async updateEquipSetNameAsync(trans, equipSetId, setName) {
        const sql = `
UPDATE equip_sets
SET
    set_name = $2
WHERE
    id = $1;
`;
        await trans.queryAsync(sql, [equipSetId, setName]);
    }

    /** @param {Trans} trans @param {CharsHasEquipSetsTable} charEquipSet */
    async insertCharEquipSetAsync(trans, charEquipSet) {
        const sql = `
INSERT INTO chars_has_equip_sets (
    equip_set_id,
    char_id,
    sort_order
)
VALUES ($1, $2, $3);
`;
        await trans.queryAsync(sql, [charEquipSet.equip_set_id, charEquipSet.char_id, charEquipSet.sort_order]);
    }

    /** @param {Trans} trans @param {CharsHasItemTabsTable} charItemTab */
    async insertCharItemTabAsync(trans, charItemTab) {
        const sql = `
INSERT INTO chars_has_item_tabs (
    char_id,
    tab_no,
    expires_at
)
VALUES ($1, $2, $3);
`;
        await trans.queryAsync(sql, [charItemTab.char_id, charItemTab.tab_no, charItemTab.expires_at]);
    }

    /** the rows in one statement @param {Trans} trans @param {CharsHasSkillsTable[]} charSkills */
    async insertCharSkillsAsync(trans, charSkills) {
        const sql = `
INSERT INTO chars_has_skills (
    char_id,
    skill_key,
    skill_rank
)
SELECT
    *
FROM unnest($1::bigint[], $2::text[], $3::int[]);
`;
        await trans.queryAsync(sql, [
            charSkills.map(skill => skill.char_id),
            charSkills.map(skill => skill.skill_key),
            charSkills.map(skill => skill.skill_rank),
        ]);
    }

    /** the char's skill awakenings @param {bigint} charId @returns {Promise<CharsHasSkillEnhancesTable[]>} */
    async selectCharSkillEnhancesAsync(charId) {
        const sql = `
SELECT
    char_id,
    skill_key,
    skill_enhance_key,
    is_activated,
    points
FROM chars_has_skill_enhances
WHERE
    char_id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** the skill's awakening, replacing the one it had @param {Trans} trans @param {CharsHasSkillEnhancesTable} enhance */
    async upsertCharSkillEnhanceAsync(trans, enhance) {
        const sql = `
INSERT INTO chars_has_skill_enhances (char_id, skill_key, skill_enhance_key, is_activated, points)
VALUES ($1, $2, $3, $4, $5)
ON CONFLICT (char_id, skill_key) DO UPDATE
SET skill_enhance_key = EXCLUDED.skill_enhance_key,
    is_activated = EXCLUDED.is_activated,
    points = EXCLUDED.points;
`;
        await trans.queryAsync(sql, [enhance.char_id, enhance.skill_key, enhance.skill_enhance_key, enhance.is_activated, enhance.points]);
    }

    /** the char's skill awakening pick @param {bigint} charId @returns {Promise<SkillAwakeningPicksTable | null>} */
    async selectSkillAwakeningPickAsync(charId) {
        const sql = `
SELECT
    char_id,
    skill_key,
    stone_item_id,
    is_activated
FROM skill_awakening_picks
WHERE
    char_id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows[0] ?? null;
    }

    /** the char's skill awakening pick, replacing the one it had @param {Trans} trans @param {SkillAwakeningPicksTable} pick */
    async upsertSkillAwakeningPickAsync(trans, pick) {
        const sql = `
INSERT INTO skill_awakening_picks (char_id, skill_key, stone_item_id, is_activated)
VALUES ($1, $2, $3, $4)
ON CONFLICT (char_id) DO UPDATE
SET skill_key = EXCLUDED.skill_key,
    stone_item_id = EXCLUDED.stone_item_id,
    is_activated = EXCLUDED.is_activated;
`;
        await trans.queryAsync(sql, [pick.char_id, pick.skill_key, pick.stone_item_id, pick.is_activated]);
    }

    /** @param {Trans} trans @param {bigint} charId */
    async updateSkillAwakeningPickActivatedAsync(trans, charId) {
        const sql = `
UPDATE skill_awakening_picks
SET
    is_activated = true
WHERE
    char_id = $1;
`;
        await trans.queryAsync(sql, [charId]);
    }

    async deleteCharSkillsStartingWithAsync(trans, charId, skillKeyPrefix) {
        await trans.queryAsync("DELETE FROM chars_has_skills WHERE char_id = $1 AND starts_with(skill_key, $2);", [charId, skillKeyPrefix]);
    }

    async upsertCharSkillsAsync(trans, charId, skills) {
        const sql = `
INSERT INTO chars_has_skills (char_id, skill_key, skill_rank)
SELECT $1, skill_key, skill_rank
FROM unnest($2::text[], $3::int[]) AS skills (skill_key, skill_rank)
ON CONFLICT (char_id, skill_key) DO UPDATE
SET skill_rank = EXCLUDED.skill_rank;
`;
        await trans.queryAsync(sql, [charId, skills.map(skill => skill.skill_key), skills.map(skill => skill.skill_rank)]);
    }

    /** the rows in one statement @param {Trans} trans @param {CharsHasQuestsTable[]} charQuests */
    async insertCharQuestsAsync(trans, charQuests) {
        const sql = `
INSERT INTO chars_has_quests (
    char_id,
    quest_key,
    clear_count,
    newbie_support_buff_count,
    is_unlocked,
    is_revealed,
    last_played_at
)
SELECT
    *
FROM unnest($1::bigint[], $2::text[], $3::int[], $4::int[], $5::boolean[], $6::boolean[], $7::bigint[]);
`;
        await trans.queryAsync(sql, [
            charQuests.map(quest => quest.char_id),
            charQuests.map(quest => quest.quest_key),
            charQuests.map(quest => quest.clear_count),
            charQuests.map(quest => quest.newbie_support_buff_count),
            charQuests.map(quest => quest.is_unlocked),
            charQuests.map(quest => quest.is_revealed),
            charQuests.map(quest => quest.last_played_at),
        ]);
    }

    /** @param {Trans} trans @param {MailsTable} mail @returns {Promise<MailsTable>} the stored row with its new id */
    async insertMailAsync(trans, mail) {
        const sql = `
INSERT INTO mails (
    mail_type,
    from_char_id,
    mail_title,
    mail_body,
    charge_gold,
    sent_at,
    expires_at,
    is_read,
    is_received
)
VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
RETURNING
    id,
    mail_type,
    from_char_id,
    mail_title,
    mail_body,
    charge_gold,
    sent_at,
    expires_at,
    is_read,
    is_received;
`;
        const { rows } = await trans.queryAsync(sql, [
            mail.mail_type, mail.from_char_id, mail.mail_title, mail.mail_body, mail.charge_gold, mail.sent_at, mail.expires_at, mail.is_read, mail.is_received,
        ]);
        return rows[0];
    }

    /** @param {Trans} trans @param {CharsHasMailsTable} charMail */
    async insertCharMailAsync(trans, charMail) {
        const sql = `
INSERT INTO chars_has_mails (
    mail_id,
    char_id
)
VALUES ($1, $2);
`;
        await trans.queryAsync(sql, [charMail.mail_id, charMail.char_id]);
    }

    /** @param {Trans} trans @param {MailsHasItemsTable} mailItem */
    async insertMailItemAsync(trans, mailItem) {
        const sql = `
INSERT INTO mails_has_items (
    item_id,
    mail_id,
    sort_order
)
VALUES ($1, $2, $3);
`;
        await trans.queryAsync(sql, [mailItem.item_id, mailItem.mail_id, mailItem.sort_order]);
    }

    /** the appearance of the account's live chars, in character select order @param {number} userId @returns {Promise<UserCharAppearanceTable[]>} */
    async selectCharAppearancesAsync(userId) {
        const sql = `
SELECT
    c.id,
    c.char_name,
    c.class_id,
    c.char_level,
    c.exp,
    c.exp_today,
    c.created_at,
    c.deleting_at,
    c.vocation,
    c.free_title,
    c.equipped_pattern_id,
    c.summoned_pet_id,
    c.selected_mate_id,
    c.equip_set_id,
    c.base_body_item_id,
    c.base_hair_item_id,
    c.base_eyebrow_item_id,
    c.base_inner_item_id,
    c.body_item_id,
    c.hair_item_id,
    c.eyebrow_item_id,
    c.inner_item_id,
    c.scar_item_id,
    c.face_painting_item_id,
    c.body_painting_item_id,
    c.make_up_item_id,
    c.lens_item_id,
    c.avatar_head_item_id,
    c.avatar_upper_item_id,
    c.avatar_lower_item_id,
    c.avatar_hand_item_id,
    c.avatar_leg_item_id,
    c.avatar_weapon_item_id,
    c.avatar_rear_item_id,
    c.avatar_tail_item_id,
    c.spirit_item_id,
    (e.right_hand::json->>'item_id')::bigint AS right_hand_item_id,
    (e.left_hand::json->>'item_id')::bigint AS left_hand_item_id,
    (e.head::json->>'item_id')::bigint AS head_item_id,
    (e.upper::json->>'item_id')::bigint AS upper_item_id,
    (e.lower::json->>'item_id')::bigint AS lower_item_id,
    (e.hand::json->>'item_id')::bigint AS hand_item_id,
    (e.leg::json->>'item_id')::bigint AS leg_item_id,
    c.look_options AS "look_optionsJson",
    gc.guild_id,
    g.guild_name
FROM users_has_chars u
    JOIN chars c ON c.id = u.char_id
    JOIN equip_sets e ON e.id = c.equip_set_id
    LEFT JOIN guilds_has_chars gc ON gc.char_id = c.id
    LEFT JOIN guilds g ON g.id = gc.guild_id
WHERE
    u.user_id = $1
    AND c.deleted_at IS NULL
ORDER BY u.sort_order;
`;
        const { rows } = await this._db.queryAsync(sql, [userId]);
        return rows;
    }

    /** the mail in the char's mailbox @param {bigint} charId @param {bigint} mailId @returns {Promise<TakeMailTable | null>} null = the box has no such mail */
    async selectCharMailToTakeAsync(charId, mailId) {
        const sql = `
SELECT
    m.id,
    m.charge_gold,
    m.expires_at,
    m.is_received
FROM chars_has_mails b
    JOIN mails m ON m.id = b.mail_id
WHERE
    b.char_id = $1
    AND b.mail_id = $2;
`;
        const { rows } = await this._db.queryAsync(sql, [charId, mailId]);
        return rows[0] ?? null;
    }

    /** the read / received flags of a mail of either box @param {Trans} trans @param {{ id: bigint, is_read: boolean, is_received: boolean }} mail */
    async updateMailTakenAsync(trans, mail) {
        const sql = `
UPDATE mails
SET
    is_read = $2,
    is_received = $3
WHERE
    id = $1;
`;
        await trans.queryAsync(sql, [mail.id, mail.is_read, mail.is_received]);
    }

    /** the box a mail is in @param {bigint} mailId @returns {Promise<MailBoxTable | null>} null = no such mail */
    async selectMailBoxAsync(mailId) {
        const sql = `
SELECT
    m.id AS mail_id,
    cm.char_id,
    um.user_id
FROM mails m
    LEFT JOIN chars_has_mails cm ON cm.mail_id = m.id
    LEFT JOIN users_has_mails um ON um.mail_id = m.id
WHERE
    m.id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [mailId]);
        return rows[0] ?? null;
    }

    /** its box row and attachment links go with it; the attached items rows stay @param {Trans} trans @param {bigint} mailId */
    async deleteMailAsync(trans, mailId) {
        const sql = `
DELETE FROM mails
WHERE
    id = $1;
`;
        await trans.queryAsync(sql, [mailId]);
    }

    /** a live char with its account, set in use and guild @param {bigint} charId @returns {Promise<CharAppearanceTable | null>} */
    async selectCharAppearanceAsync(charId) {
        const sql = `
SELECT
    c.id,
    o.user_id,
    c.char_name,
    c.class_id,
    c.char_level,
    c.exp,
    c.created_at,
    c.vocation,
    c.title_id,
    c.title_color_idx,
    c.free_title,
    c.equipped_pattern_id,
    c.summoned_pet_id,
    c.selected_mate_id,
    c.base_body_item_id,
    c.base_hair_item_id,
    c.base_eyebrow_item_id,
    c.base_inner_item_id,
    c.body_item_id,
    c.hair_item_id,
    c.eyebrow_item_id,
    c.inner_item_id,
    c.scar_item_id,
    c.face_painting_item_id,
    c.body_painting_item_id,
    c.make_up_item_id,
    c.lens_item_id,
    c.avatar_head_item_id,
    c.avatar_upper_item_id,
    c.avatar_lower_item_id,
    c.avatar_hand_item_id,
    c.avatar_leg_item_id,
    c.avatar_weapon_item_id,
    c.avatar_rear_item_id,
    c.avatar_tail_item_id,
    c.spirit_item_id,
    (e.right_hand::json->>'item_id')::bigint AS right_hand_item_id,
    (e.left_hand::json->>'item_id')::bigint AS left_hand_item_id,
    (e.head::json->>'item_id')::bigint AS head_item_id,
    (e.upper::json->>'item_id')::bigint AS upper_item_id,
    (e.lower::json->>'item_id')::bigint AS lower_item_id,
    (e.hand::json->>'item_id')::bigint AS hand_item_id,
    (e.leg::json->>'item_id')::bigint AS leg_item_id,
    c.look_options AS "look_optionsJson",
    gc.guild_id,
    g.guild_name,
    u.family_id,
    u.family_name,
    u.created_at AS user_created_at,
    u.returned_at AS user_returned_at,
    u.cafe_type
FROM chars c
    JOIN users_has_chars o ON o.char_id = c.id
    JOIN users u ON u.id = o.user_id
    JOIN equip_sets e ON e.id = c.equip_set_id
    LEFT JOIN guilds_has_chars gc ON gc.char_id = c.id
    LEFT JOIN guilds g ON g.id = gc.guild_id
WHERE
    c.id = $1
    AND c.deleted_at IS NULL;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows[0] ?? null;
    }

    /** the char's equipment set tabs in tab order, is_selected = the set in use @param {bigint} charId @returns {Promise<EquipTabTable[]>} */
    async selectEquipTabsAsync(charId) {
        const sql = `
SELECT
    s.equip_set_id,
    e.set_name,
    s.equip_set_id = c.equip_set_id AS is_selected
FROM chars_has_equip_sets s
    JOIN equip_sets e ON e.id = s.equip_set_id
    JOIN chars c ON c.id = s.char_id
WHERE
    s.char_id = $1
ORDER BY s.sort_order;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** the set in use and its filled quick slots @param {bigint} charId @returns {Promise<QuickSlotsTable>} */
    async selectQuickSlotsAsync(charId) {
        const sql = `
SELECT
    e.id AS equip_set_id,
    e.quick_slots AS "quick_slotsJson"
FROM chars c
    JOIN equip_sets e ON e.id = c.equip_set_id
WHERE
    c.id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows[0];
    }

    /** @param {Trans} trans @param {bigint} equipSetId @param {Record<string, string>} quickSlots the filled slots */
    async updateQuickSlotsAsync(trans, equipSetId, quickSlotsJson) {
        const sql = `
UPDATE equip_sets
SET
    quick_slots = $2
WHERE
    id = $1;
`;
        await trans.queryAsync(sql, [equipSetId, quickSlotsJson]);
    }

    /** @param {bigint} charId @returns {Promise<CharsHasQuestsTable[]>} */
    async selectCharQuestsAsync(charId) {
        const sql = `
SELECT
    char_id,
    quest_key,
    clear_count,
    newbie_support_buff_count,
    is_unlocked,
    is_revealed,
    last_played_at
FROM chars_has_quests
WHERE
    char_id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** @param {bigint} charId @returns {Promise<CharsHasQuestDifficultiesTable[]>} */
    async selectQuestDifficultiesAsync(charId) {
        const sql = `
SELECT
    quest_key,
    difficulty,
    member_count,
    clear_seconds
FROM chars_has_quest_difficulties
WHERE
    char_id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** @param {bigint} charId @returns {Promise<CharsHasQuestCountersTable[]>} */
    async selectQuestCountersAsync(charId) {
        const sql = `
SELECT
    quest_key,
    counter_key,
    counter_value
FROM chars_has_quest_counters
WHERE
    char_id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** @param {bigint} charId @returns {Promise<QuestClearTable[]>} */
    async selectSuicideSquadClearsAsync(charId) {
        const sql = `
SELECT
    quest_key,
    clear_count
FROM chars_has_quests
WHERE
    char_id = $1
    AND quest_key LIKE 'quest\\_suicide\\_%';
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** @param {bigint[]} charIds @returns {Promise<(QuestClearTable & { char_id: bigint })[]>} by char id, quest key */
    async selectSuicideSquadClearsByCharIdsAsync(charIds) {
        if (charIds.length === 0) return [];
        const sql = `
SELECT
    char_id,
    quest_key,
    clear_count
FROM chars_has_quests
WHERE
    char_id = ANY($1::bigint[])
    AND quest_key LIKE 'quest\\_suicide\\_%'
ORDER BY char_id, quest_key;
`;
        const { rows } = await this._db.queryAsync(sql, [charIds]);
        return rows;
    }

    /**
     * the effects still running on every char of the char's account
     * @param {bigint} charId @param {bigint} now unix ms @returns {Promise<{ char_id: string, status_effect_key: string }[]>}
     */
    async selectAccountActiveEffectsAsync(charId, now) {
        const sql = `
SELECT
    s.char_id,
    s.status_effect_key
FROM users_has_chars o
    JOIN users_has_chars ao ON ao.user_id = o.user_id
    JOIN chars_has_status_effects s ON s.char_id = ao.char_id
WHERE
    o.char_id = $1
    AND s.expires_at > $2
ORDER BY s.char_id, s.status_effect_key;
`;
        const { rows } = await this._db.queryAsync(sql, [charId, now]);
        return rows;
    }

    /**
     * the effects still running; an effect paused by another running one (BuffTicket.PAUSED_BY) is left out
     * @param {bigint} charId @param {bigint} now unix ms @returns {Promise<ActiveEffectTable[]>}
     */
    async selectActiveEffectsAsync(charId, now) {
        const paused = Object.entries(BuffTicket.PAUSED_BY);
        const sql = `
SELECT
    effect.status_effect_key AS type,
    effect.effect_level AS level
FROM chars_has_status_effects effect
WHERE
    effect.char_id = $1
    AND effect.expires_at > $2
    AND NOT EXISTS (
        SELECT
            1
        FROM chars_has_status_effects pausing
        JOIN unnest($3::text[], $4::text[]) AS pause (paused_key, pausing_key) ON pause.pausing_key = pausing.status_effect_key
        WHERE
            pausing.char_id = effect.char_id
            AND pause.paused_key = effect.status_effect_key
            AND pausing.expires_at > $2
    )
ORDER BY effect.status_effect_key;
`;
        const { rows } = await this._db.queryAsync(sql, [charId, now, paused.map(([key]) => key), paused.map(([, key]) => key)]);
        return rows;
    }

    /** the char has the effect at the level until expiresAt, over its running one of that key @param {Trans} trans @param {bigint} charId @param {string} statusEffectKey @param {number} effectLevel @param {bigint} expiresAt unix ms */
    async upsertStatusEffectAsync(trans, charId, statusEffectKey, effectLevel, expiresAt) {
        const sql = `
INSERT INTO chars_has_status_effects (char_id, status_effect_key, effect_level, expires_at)
VALUES ($1, $2, $3, $4)
ON CONFLICT (char_id, status_effect_key) DO UPDATE
SET
    effect_level = EXCLUDED.effect_level,
    expires_at = EXCLUDED.expires_at;
`;
        await trans.queryAsync(sql, [charId, statusEffectKey, effectLevel, expiresAt]);
    }

    /**
     * the live chars of at least minLevel whose account has a char with the status effect still running at now
     * @param {string} statusEffectKey @param {number} minLevel @param {bigint} now unix ms
     * @returns {Promise<{ id: bigint, class_id: number }[]>} by id
     */
    async selectLeveledCharsOfAccountStatusEffectAsync(statusEffectKey, minLevel, now) {
        const sql = `
SELECT
    c.id,
    c.class_id
FROM chars c
    JOIN users_has_chars o ON o.char_id = c.id
WHERE
    c.deleted_at IS NULL
    AND c.char_level >= $2
    AND EXISTS (
        SELECT
            1
        FROM users_has_chars ao
            JOIN chars_has_status_effects s ON s.char_id = ao.char_id
        WHERE
            ao.user_id = o.user_id
            AND s.status_effect_key = $1
            AND s.expires_at > $3
    )
ORDER BY c.id;
`;
        const { rows } = await this._db.queryAsync(sql, [statusEffectKey, minLevel, now]);
        return rows;
    }

    /** the char's effect of the key ends @param {Trans} trans @param {bigint} charId @param {string} statusEffectKey */
    async deleteStatusEffectAsync(trans, charId, statusEffectKey) {
        const sql = `
DELETE FROM chars_has_status_effects
WHERE
    char_id = $1
    AND status_effect_key = $2;
`;
        await trans.queryAsync(sql, [charId, statusEffectKey]);
    }

    /** what a party packet shows of a char @param {bigint} charId @returns {Promise<PartyMemberTable>} */
    async selectPartyMemberAsync(charId) {
        const sql = `
SELECT
    c.id,
    o.user_id,
    c.char_name,
    c.class_id,
    c.char_level,
    u.family_id,
    u.family_name,
    u.created_at AS user_created_at,
    u.returned_at AS user_returned_at,
    gc.guild_id,
    g.guild_name
FROM chars c
    JOIN users_has_chars o ON o.char_id = c.id
    JOIN users u ON u.id = o.user_id
    LEFT JOIN guilds_has_chars gc ON gc.char_id = c.id
    LEFT JOIN guilds g ON g.id = gc.guild_id
WHERE
    c.id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows[0];
    }

    /**
     * the char's running timed effects, the first to end first; an effect paused by another running one (BuffTicket.PAUSED_BY) is left out
     * @param {bigint} charId @param {bigint} now unix ms @returns {Promise<TimedEffectTable[]>}
     */
    async selectTimedEffectsAsync(charId, now) {
        const paused = Object.entries(BuffTicket.PAUSED_BY);
        const sql = `
SELECT
    effect.status_effect_key,
    effect.effect_level,
    effect.expires_at
FROM chars_has_status_effects effect
WHERE
    effect.char_id = $1
    AND effect.expires_at > $2
    AND NOT EXISTS (
        SELECT
            1
        FROM chars_has_status_effects pausing
        JOIN unnest($3::text[], $4::text[]) AS pause (paused_key, pausing_key) ON pause.pausing_key = pausing.status_effect_key
        WHERE
            pausing.char_id = effect.char_id
            AND pause.paused_key = effect.status_effect_key
            AND pausing.expires_at > $2
    )
ORDER BY effect.expires_at;
`;
        const { rows } = await this._db.queryAsync(sql, [charId, now, paused.map(([key]) => key), paused.map(([, key]) => key)]);
        return rows;
    }

    /**
     * the char's running rows of some status effects, paused ones included
     * @param {bigint} charId @param {string[]} statusEffectKeys @param {bigint} now unix ms @returns {Promise<TimedEffectTable[]>}
     */
    async selectRunningStatusEffectsAsync(charId, statusEffectKeys, now) {
        const sql = `
SELECT
    status_effect_key,
    effect_level,
    expires_at
FROM chars_has_status_effects
WHERE
    char_id = $1
    AND status_effect_key = ANY($2::text[])
    AND expires_at > $3
ORDER BY expires_at;
`;
        const { rows } = await this._db.queryAsync(sql, [charId, statusEffectKeys, now]);
        return rows;
    }

    /** @param {bigint} charId @returns {Promise<CharUiOptionTable | undefined>} no row = the char has no settings */
    async selectCharUiOptionAsync(charId) {
        const sql = `
SELECT
    ui_option
FROM char_settings
WHERE
    char_id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows[0];
    }

    /** the UI option JSON text verbatim @param {Trans} trans @param {bigint} charId @param {string} uiOption */
    async insertCharUiOptionAsync(trans, charId, uiOption) {
        await insertCharSettingAsync(trans, "ui_option", charId, uiOption);
    }

    async insertCharKeyBindingAsync(trans, charId, keyBindingJson) {
        await insertCharSettingAsync(trans, "key_binding", charId, keyBindingJson);
    }

    async insertCharConsoleVariableAsync(trans, charId, consoleVariableJson) {
        await insertCharSettingAsync(trans, "console_variable", charId, consoleVariableJson);
    }

    async insertCharChatTabAsync(trans, charId, chatTabJson) {
        await insertCharSettingAsync(trans, "chat_tab", charId, chatTabJson);
    }

    async insertCharPhotoModePresetAsync(trans, charId, presetJson) {
        await insertCharSettingAsync(trans, "photo_mode_preset", charId, presetJson);
    }

    async upsertCharPostProcessingPresetAsync(trans, charId, presetJson) {
        await insertCharSettingAsync(trans, "post_processing_preset", charId, presetJson);
    }

    async insertCharBattleLookRuleAsync(trans, charId, ruleJson) {
        await insertCharSettingAsync(trans, "battle_look_rule", charId, ruleJson);
    }

    /** the live ones of ranked chars @param {bigint[]} charIds @returns {Promise<RankedCharTable[]>} */
    async selectRankedCharsAsync(charIds) {
        const sql = `
SELECT
    id,
    char_name,
    class_id
FROM chars
WHERE
    id = ANY($1)
    AND deleted_at IS NULL;
`;
        const { rows } = await this._db.queryAsync(sql, [charIds]);
        return rows;
    }

    /** the items without expiry of every live char @returns {Promise<DressItemTable[]>} */
    async selectDressItemsAsync() {
        const sql = `
SELECT
    c.id,
    c.char_name,
    c.class_id,
    i.val::jsonb ->> 'item_class_key' AS item_class_key
FROM chars c
    JOIN chars_has_items ci ON ci.char_id = c.id
    JOIN items i ON i.id = ci.item_id
WHERE
    c.deleted_at IS NULL
    AND (i.val::jsonb ->> 'expires_at') IS NULL;
`;
        const { rows } = await this._db.queryAsync(sql);
        return rows;
    }

    /** @param {bigint} charId @param {string} questKey @returns {Promise<CharsHasQuestsTable | null>} null = the char has no row of it */
    async selectCharQuestAsync(charId, questKey) {
        const sql = `
SELECT
    char_id,
    quest_key,
    clear_count,
    newbie_support_buff_count,
    is_unlocked,
    is_revealed,
    last_played_at
FROM chars_has_quests
WHERE
    char_id = $1
    AND quest_key = $2;
`;
        const { rows } = await this._db.queryAsync(sql, [charId, questKey]);
        return rows[0] ?? null;
    }

    /** the classes of a char's items without expiry @param {bigint} charId @returns {Promise<ItemClassKeyTable[]>} */
    async selectOwnDressItemClassesAsync(charId) {
        const sql = `
SELECT
    i.val::jsonb ->> 'item_class_key' AS item_class_key
FROM chars_has_items ci
    JOIN items i ON i.id = ci.item_id
WHERE
    ci.char_id = $1
    AND (i.val::jsonb ->> 'expires_at') IS NULL;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** the char's live friends by friend id @param {bigint} charId @returns {Promise<FriendTable[]>} */
    async selectFriendsAsync(charId) {
        const sql = `
SELECT
    f.friend_char_id,
    o.user_id,
    c.char_name,
    u.family_name,
    u.family_id,
    c.char_level,
    c.last_logout_at,
    f.friend_info::json->>'value_u64' AS friend_value,
    (f.friend_info::json->>'value_u32')::bigint AS friend_value_2,
    f.friend_info::json->>'memo' AS memo
FROM chars_has_friends f
    JOIN chars c ON c.id = f.friend_char_id
    JOIN users_has_chars o ON o.char_id = c.id
    JOIN users u ON u.id = o.user_id
WHERE
    f.char_id = $1
    AND c.deleted_at IS NULL
ORDER BY f.friend_char_id;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** the invites the char sent to live chars, oldest first @param {bigint} charId @returns {Promise<FriendInviteTable[]>} */
    async selectSentInvitesAsync(charId) {
        const sql = `
SELECT
    i.to_char_id AS friend_char_id,
    o.user_id,
    c.char_name,
    u.family_name,
    u.family_id,
    c.char_level,
    c.last_logout_at,
    i.invite_message,
    i.invited_at
FROM friend_invites i
    JOIN chars c ON c.id = i.to_char_id
    JOIN users_has_chars o ON o.char_id = c.id
    JOIN users u ON u.id = o.user_id
WHERE
    i.from_char_id = $1
    AND c.deleted_at IS NULL
ORDER BY i.invited_at;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** the invites the char received from live chars, oldest first @param {bigint} charId @returns {Promise<FriendInviteTable[]>} */
    async selectReceivedInvitesAsync(charId) {
        const sql = `
SELECT
    i.from_char_id AS friend_char_id,
    o.user_id,
    c.char_name,
    u.family_name,
    u.family_id,
    c.char_level,
    c.last_logout_at,
    i.invite_message,
    i.invited_at
FROM friend_invites i
    JOIN chars c ON c.id = i.from_char_id
    JOIN users_has_chars o ON o.char_id = c.id
    JOIN users u ON u.id = o.user_id
WHERE
    i.to_char_id = $1
    AND c.deleted_at IS NULL
ORDER BY i.invited_at;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** the item classes used for the char's owned emotions, in the order it got them @param {bigint} charId @param {number} tabNo @returns {Promise<ItemClassKeyTable[]>} */
    async selectFurnitureItemClassesAsync(charId, tabNo) {
        const sql = `
SELECT
    i.val::jsonb ->> 'item_class_key' AS item_class_key
FROM chars_has_items ci
    JOIN items i ON i.id = ci.item_id
WHERE
    ci.char_id = $1
    AND ci.tab_no = $2
GROUP BY item_class_key
ORDER BY min(ci.item_id);
`;
        const { rows } = await this._db.queryAsync(sql, [charId, tabNo]);
        return rows;
    }

    /** @param {bigint} charId @returns {Promise<ItemClassKeyTable[]>} */
    async selectEmotionActsAsync(charId) {
        const sql = `
SELECT
    item_class_key
FROM chars_has_emotion_acts
WHERE
    char_id = $1
ORDER BY item_class_key;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    async selectOwnedEmotionActsAsync(trans, charIds) {
        const sql = `
SELECT char_id, item_class_key
FROM chars_has_emotion_acts
WHERE char_id = ANY($1::bigint[]);
`;
        const { rows } = await trans.queryAsync(sql, [charIds]);
        return rows;
    }

    async insertEmotionActAsync(trans, charId, itemClassKey) {
        const sql = `
INSERT INTO chars_has_emotion_acts (char_id, item_class_key)
VALUES ($1, $2);
`;
        await trans.queryAsync(sql, [charId, itemClassKey]);
    }

    async upsertEmotionActAsync(trans, charId, itemClassKey) {
        const sql = `
INSERT INTO chars_has_emotion_acts (char_id, item_class_key)
VALUES ($1, $2)
ON CONFLICT (char_id, item_class_key) DO NOTHING;
`;
        await trans.queryAsync(sql, [charId, itemClassKey]);
    }

    /** the account's qualifying expedition members @param {number} userId @param {number} requiredLevel @returns {Promise<{char_id: bigint, char_name: string, class_id: number, char_level: number, expedition_slot_no: number | null}[]>} */
    async selectAccountExpeditionRosterAsync(userId) {
        const sql = `
SELECT
    c.id AS char_id,
    c.char_name,
    c.class_id,
    c.char_level,
    c.expedition_slot_no
FROM users_has_chars o
    JOIN chars c ON c.id = o.char_id
WHERE
    o.user_id = $1
    AND c.deleted_at IS NULL
ORDER BY c.char_level DESC, c.id;
`;
        const { rows } = await this._db.queryAsync(sql, [userId]);
        return rows;
    }

    /** the live chars of the char's account @param {bigint} charId @returns {Promise<CharIdTable[]>} */
    async selectAccountCharIdsAsync(charId) {
        const sql = `
SELECT
    c.id
FROM users_has_chars o
    JOIN chars c ON c.id = o.char_id
WHERE
    o.user_id = (
        SELECT
            user_id
        FROM users_has_chars
        WHERE
            char_id = $1
    )
    AND c.deleted_at IS NULL;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** the items without expiry of the live chars of the char's account @param {bigint} charId @returns {Promise<AccountDressItemTable[]>} */
    async selectAccountDressItemsAsync(charId) {
        const sql = `
SELECT
    c.id AS char_id,
    i.val::jsonb ->> 'item_class_key' AS item_class_key
FROM users_has_chars o
    JOIN chars c ON c.id = o.char_id
    JOIN chars_has_items ci ON ci.char_id = c.id
    JOIN items i ON i.id = ci.item_id
WHERE
    o.user_id = (
        SELECT
            user_id
        FROM users_has_chars
        WHERE
            char_id = $1
    )
    AND c.deleted_at IS NULL
    AND (i.val::jsonb ->> 'expires_at') IS NULL;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** the char's today missions (activity_day) @param {bigint} charId @returns {Promise<MissionProgressTable[]>} */
    async selectTodayMissionsAsync(charId) {
        const sql = `
SELECT
    mission_id,
    mission_count,
    is_rewarded
FROM ${Activity.DAY}.chars_has_missions
WHERE
    char_id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** the char's weekly (activity_week) and monthly (activity_month) missions @param {bigint} charId @returns {Promise<MissionProgressTable[]>} */
    async selectPeriodicMissionsAsync(charId) {
        const sql = `
SELECT
    mission_id,
    mission_count,
    is_rewarded
FROM ${Activity.WEEK}.chars_has_missions
WHERE
    char_id = $1
UNION ALL
SELECT
    mission_id,
    mission_count,
    is_rewarded
FROM ${Activity.MONTH}.chars_has_missions
WHERE
    char_id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /**
     * a periodic mission's progress, a new row or the old one changed, in the schema of the mission's period type
     * (Activity.ofPeriodicMissionPeriodType)
     * @param {Trans} trans @param {string} activity @param {bigint} charId @param {MissionProgressTable} progress
     */
    async upsertPeriodicMissionAsync(trans, activity, charId, progress) {
        const sql = `
INSERT INTO ${activity}.chars_has_missions (char_id, mission_id, mission_count, is_rewarded)
VALUES ($1, $2, $3, $4)
ON CONFLICT (char_id, mission_id) DO UPDATE
SET
    mission_count = excluded.mission_count,
    is_rewarded = excluded.is_rewarded;
`;
        await trans.queryAsync(sql, [charId, progress.mission_id, progress.mission_count, progress.is_rewarded]);
    }

    /** @param {bigint} charId @returns {Promise<GrowthMissionTable[]>} */
    async selectGrowthMissionsAsync(charId) {
        const sql = `
SELECT
    mission_type,
    mission_no,
    is_rewarded
FROM chars_has_growth_missions
WHERE
    char_id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** @param {bigint} charId @returns {Promise<CharsHasTutorialGuidesTable[]>} by guide */
    async selectTutorialGuidesAsync(charId) {
        const sql = `
SELECT
    guide_id,
    is_done
FROM chars_has_tutorial_guides
WHERE
    char_id = $1
ORDER BY guide_id;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /**
     * the assignment quests the char is offered, one per assignment group (db3 AssignmentGroupInfo); for now charId is not used:
     * every char is offered the same four
     * @param {bigint} charId @returns {Promise<{ assignment_group: string, quest_key: string }[]>} in send order
     */
    async selectOfferedAssignmentQuestsAsync(charId) {
        return [
            { assignment_group: "guard", quest_key: "assignment_guard_01" },
            { assignment_group: "recon", quest_key: "assignment_normal_recon" },
            { assignment_group: "supply", quest_key: "assignment_supply_02" },
            { assignment_group: "volunteer", quest_key: "assignment_volunteer_02" },
        ];
    }

    /**
     * the char's relationship achievements; for now charId is not used: every char has the cfg_relationship_achievements ones,
     * none progressed
     * @param {bigint} charId @returns {Promise<RelationshipAchievementTable[]>} in send order
     */
    async selectRelationshipAchievementsAsync(charId) {
        const sql = `
SELECT
    relationship_achievement_id,
    0 AS progress,
    false AS is_completed,
    false AS is_rewarded
FROM cfg_relationship_achievements
ORDER BY sort_order;
`;
        const { rows } = await this._db.queryAsync(sql);
        return rows;
    }

    /** @param {bigint} charId @returns {Promise<CharsHasMissionGuideMissionsTable[]>} by group and mission */
    async selectMissionGuideMissionsAsync(charId) {
        const sql = `
SELECT
    group_id,
    mission_id,
    mission_count,
    is_done
FROM chars_has_mission_guide_missions
WHERE
    char_id = $1
ORDER BY group_id, mission_id;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** @param {bigint} charId @returns {Promise<CharsHasMissionGuideGroupsTable[]>} by group */
    async selectMissionGuideGroupsAsync(charId) {
        const sql = `
SELECT
    group_id
FROM chars_has_mission_guide_groups
WHERE
    char_id = $1
ORDER BY group_id;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** a started mission-guide mission set done @param {Trans} trans @param {bigint} charId @param {{ groupId: number, missionId: number }} mission */
    async updateMissionGuideMissionDoneAsync(trans, charId, { groupId, missionId }) {
        const sql = `
UPDATE chars_has_mission_guide_missions
SET
    is_done = true
WHERE
    char_id = $1
    AND group_id = $2
    AND mission_id = $3;
`;
        await trans.queryAsync(sql, [charId, groupId, missionId]);
    }

    /** a completed growth mission set rewarded @param {Trans} trans @param {bigint} charId @param {{ missionType: number, missionNo: number }} mission */
    async updateGrowthMissionRewardedAsync(trans, charId, { missionType, missionNo }) {
        const sql = `
UPDATE chars_has_growth_missions
SET
    is_rewarded = true
WHERE
    char_id = $1
    AND mission_type = $2
    AND mission_no = $3;
`;
        await trans.queryAsync(sql, [charId, missionType, missionNo]);
    }

    /** @param {number} userId @returns {Promise<CharLevelTable[]>} the account's live chars */
    /** the levels of the live chars of the char's account @param {bigint} charId @returns {Promise<{ char_level: number }[]>} */
    async selectAccountCharLevelsOfCharAsync(charId) {
        const sql = `
SELECT
    c.char_level
FROM users_has_chars o
    JOIN chars c ON c.id = o.char_id
WHERE
    o.user_id = (
        SELECT
            user_id
        FROM users_has_chars
        WHERE
            char_id = $1
    )
    AND c.deleted_at IS NULL;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    async selectAccountCharLevelsAsync(userId) {
        const sql = `
SELECT
    c.class_id,
    c.char_level
FROM users_has_chars o
    JOIN chars c ON c.id = o.char_id
WHERE
    o.user_id = $1
    AND c.deleted_at IS NULL;
`;
        const { rows } = await this._db.queryAsync(sql, [userId]);
        return rows;
    }

    /** @param {bigint} charId @returns {Promise<CharsHasTalkTopicsTable[]>} oldest first */
    async selectTalkTopicsAsync(charId) {
        const sql = `
SELECT
    talk_topic_id,
    acquired_at
FROM chars_has_talk_topics
WHERE
    char_id = $1
ORDER BY acquired_at, talk_topic_id;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** @param {bigint} charId @returns {Promise<CharsHasTalkTopicGoalsTable[]>} by goal */
    async selectTalkTopicGoalsAsync(charId) {
        const sql = `
SELECT
    talk_topic_id,
    goal_id,
    goal_count
FROM chars_has_talk_topic_goals
WHERE
    char_id = $1
ORDER BY goal_id;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** @param {bigint} charId @returns {Promise<CharsHasPatternsTable[]>} by pattern */
    async selectCharPatternsAsync(charId) {
        const sql = `
SELECT
    pattern_id,
    favorite_slot_idx
FROM chars_has_patterns
WHERE
    char_id = $1
ORDER BY pattern_id;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** @param {bigint} charId @returns {Promise<CharsHasEqualQuestMedalsTable[]>} by equal quest */
    async selectEqualQuestMedalsAsync(charId) {
        const sql = `
SELECT
    equal_quest_id,
    medal,
    is_no_potion
FROM chars_has_equal_quest_medals
WHERE
    char_id = $1
ORDER BY equal_quest_id;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** the char's Elach title progress @param {bigint} charId @returns {Promise<CharsHasEqualQuestTitlesTable[]>} by title */
    async selectEqualQuestTitlesAsync(charId) {
        const sql = `
SELECT
    title_id,
    progress
FROM chars_has_equal_quest_titles
WHERE
    char_id = $1
ORDER BY title_id;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** @param {bigint} charId @returns {Promise<CharsHasCoreStacksTable[]>} */
    async selectCoreStacksAsync(charId) {
        const sql = `
SELECT
    quest_key,
    core_stack
FROM chars_has_core_stacks
WHERE
    char_id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** @param {bigint} charId @returns {Promise<CharsHasCoreBoostQuestsTable[]>} the quests the char boosts */
    async selectCoreBoostKeysAsync(charId) {
        const sql = `
SELECT
    quest_key
FROM chars_has_core_boost_quests
WHERE
    char_id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** @param {bigint} charId @returns {Promise<CharsHasStorylinesTable[]>} the char's storylines not completed */
    async selectCharStorylinesAsync(charId) {
        const sql = `
SELECT
    storyline_key,
    phase,
    story_state,
    goal_text_key
FROM chars_has_storylines
WHERE
    char_id = $1
    AND completed_at IS NULL;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** @param {bigint} charId @returns {Promise<{ storyline_key: string }[]>} the char's completed storylines */
    async selectCompletedCharStorylinesAsync(charId) {
        const sql = `
SELECT
    storyline_key
FROM chars_has_storylines
WHERE
    char_id = $1
    AND completed_at IS NOT NULL;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** a storyline the char starts or moves on @param {Trans} trans @param {bigint} charId @param {CharsHasStorylinesTable} storyline */
    async insertCharStorylineAsync(trans, charId, storyline) {
        const sql = `
INSERT INTO chars_has_storylines (char_id, storyline_key, phase, story_state, goal_text_key)
VALUES ($1, $2, $3, $4, $5)
ON CONFLICT (char_id, storyline_key) DO UPDATE
SET
    phase = excluded.phase,
    story_state = excluded.story_state,
    goal_text_key = excluded.goal_text_key;
`;
        await trans.queryAsync(sql, [charId, storyline.storyline_key, storyline.phase, storyline.story_state, storyline.goal_text_key]);
    }

    /** the char's storyline marked completed @param {Trans} trans @param {bigint} charId @param {string} storylineKey @param {number} completedAt unix ms */
    async completeCharStorylineAsync(trans, charId, storylineKey, completedAt) {
        const sql = `
UPDATE chars_has_storylines
SET
    completed_at = $3
WHERE
    char_id = $1
    AND storyline_key = $2;
`;
        await trans.queryAsync(sql, [charId, storylineKey, completedAt]);
    }

    /** the char's storyline row removed (a storyline its script deletes) @param {Trans} trans @param {bigint} charId @param {string} storylineKey */
    async deleteCharStorylineAsync(trans, charId, storylineKey) {
        const sql = `
DELETE FROM chars_has_storylines
WHERE
    char_id = $1
    AND storyline_key = $2;
`;
        await trans.queryAsync(sql, [charId, storylineKey]);
    }

    /** a tutorial guide of the char done or not, a new row or the old one changed @param {Trans} trans @param {bigint} charId @param {number} guideId @param {boolean} isDone */
    async upsertTutorialGuideAsync(trans, charId, guideId, isDone) {
        const sql = `
INSERT INTO chars_has_tutorial_guides (char_id, guide_id, is_done)
VALUES ($1, $2, $3)
ON CONFLICT (char_id, guide_id) DO UPDATE
SET
    is_done = excluded.is_done;
`;
        await trans.queryAsync(sql, [charId, guideId, isDone]);
    }

    /** one today mission's rows (activity_day) of the chars, inside the transaction @param {Trans} trans @param {bigint[]} charIds @param {number} missionId @returns {Promise<CharsHasMissionsTable[]>} */
    async selectTodayMissionOfCharsAsync(trans, charIds, missionId) {
        const sql = `
SELECT
    char_id,
    mission_id,
    mission_count,
    is_rewarded
FROM ${Activity.DAY}.chars_has_missions
WHERE
    char_id = ANY($1::bigint[])
    AND mission_id = $2;
`;
        const { rows } = await trans.queryAsync(sql, [charIds, missionId]);
        return rows;
    }

    /** today missions' progress (activity_day), new rows or the old ones changed, in one statement @param {Trans} trans @param {CharsHasMissionsTable[]} rows */
    async upsertTodayMissionsAsync(trans, rows) {
        const sql = `
INSERT INTO ${Activity.DAY}.chars_has_missions (char_id, mission_id, mission_count, is_rewarded)
SELECT
    *
FROM unnest($1::bigint[], $2::int[], $3::int[], $4::boolean[])
ON CONFLICT (char_id, mission_id) DO UPDATE
SET
    mission_count = excluded.mission_count,
    is_rewarded = excluded.is_rewarded;
`;
        await trans.queryAsync(sql, [
            rows.map(row => row.char_id),
            rows.map(row => row.mission_id),
            rows.map(row => row.mission_count),
            rows.map(row => row.is_rewarded),
        ]);
    }

    /** a today mission's progress (activity_day), a new row or the old one changed @param {Trans} trans @param {bigint} charId @param {MissionProgressTable} progress */
    async upsertTodayMissionAsync(trans, charId, progress) {
        const sql = `
INSERT INTO ${Activity.DAY}.chars_has_missions (char_id, mission_id, mission_count, is_rewarded)
VALUES ($1, $2, $3, $4)
ON CONFLICT (char_id, mission_id) DO UPDATE
SET
    mission_count = excluded.mission_count,
    is_rewarded = excluded.is_rewarded;
`;
        await trans.queryAsync(sql, [charId, progress.mission_id, progress.mission_count, progress.is_rewarded]);
    }

    /** @param {bigint} charId @returns {Promise<DressRoomsTable | null>} the char's dress room, null = no row (an empty cart, no colours) */
    async selectDressRoomAsync(charId) {
        const sql = `
SELECT
    char_id,
    cart_json,
    favorite_colours_json
FROM dress_rooms
WHERE
    char_id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows[0] ?? null;
    }

    /** the char's dress room made @param {Trans} trans @param {bigint} charId @param {string} cartJson @param {string} favoriteColoursJson */
    async insertDressRoomAsync(trans, charId, cartJson, favoriteColoursJson) {
        const sql = `
INSERT INTO dress_rooms (char_id, cart_json, favorite_colours_json)
VALUES ($1, $2, $3);
`;
        await trans.queryAsync(sql, [charId, cartJson, favoriteColoursJson]);
    }

    /** the char's whole dress cart written @param {Trans} trans @param {bigint} charId @param {string} cartJson */
    async updateDressRoomCartAsync(trans, charId, cartJson) {
        const sql = `
UPDATE dress_rooms
SET
    cart_json = $2
WHERE
    char_id = $1;
`;
        await trans.queryAsync(sql, [charId, cartJson]);
    }

    /** the char's favourite colours written whole @param {Trans} trans @param {bigint} charId @param {string} favoriteColoursJson */
    async updateDressRoomFavoriteColoursAsync(trans, charId, favoriteColoursJson) {
        const sql = `
UPDATE dress_rooms
SET
    favorite_colours_json = $2
WHERE
    char_id = $1;
`;
        await trans.queryAsync(sql, [charId, favoriteColoursJson]);
    }

    /** @param {bigint} charId @returns {Promise<GachaDrawsTable[]>} the char's gacha draws not taken yet, oldest first */
    async selectGachaDrawsAsync(charId) {
        const sql = `
SELECT
    id,
    char_id,
    data_json,
    created_at,
    is_taken
FROM gacha_draws
WHERE
    char_id = $1
    AND NOT is_taken
ORDER BY id;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** a gacha draw written (a new draw: a new row, not taken) @param {Trans} trans @param {bigint} charId @param {string} dataJson @param {number} createdAt unix ms */
    async upsertGachaDrawAsync(trans, charId, dataJson, createdAt) {
        const sql = `
INSERT INTO gacha_draws (char_id, data_json, created_at, is_taken)
VALUES ($1, $2, $3, false)
ON CONFLICT (id) DO UPDATE
SET
    data_json = excluded.data_json;
`;
        await trans.queryAsync(sql, [charId, dataJson, createdAt]);
    }

    /** a gacha draw taken (is_taken) @param {Trans} trans @param {bigint} drawId */
    async takeGachaDrawAsync(trans, drawId) {
        const sql = `
UPDATE gacha_draws
SET
    is_taken = true
WHERE
    id = $1;
`;
        await trans.queryAsync(sql, [drawId]);
    }

    /** the preschool stay of a pet of the char's account, null = none @param {bigint} charId @returns {Promise<PetPreschoolStayTable | null>} */
    async selectAccountPetPreschoolStayAsync(charId) {
        const sql = `
SELECT
    s.pet_id,
    s.deposited_at,
    p.pet_level
FROM users_has_chars o
    JOIN pets p ON p.user_id = o.user_id
    JOIN pet_preschool_stays s ON s.pet_id = p.id
WHERE
    o.char_id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows[0] ?? null;
    }

    /** @param {Trans} trans @param {PetPreschoolStayTable} stay */
    async insertPetPreschoolStayAsync(trans, stay) {
        await trans.queryAsync("INSERT INTO pet_preschool_stays (pet_id, deposited_at) VALUES ($1, $2);", [stay.pet_id, stay.deposited_at]);
    }

    /** @param {Trans} trans @param {bigint} petId */
    async deletePetPreschoolStayAsync(trans, petId) {
        await trans.queryAsync("DELETE FROM pet_preschool_stays WHERE pet_id = $1;", [petId]);
    }

    /** a char's application to a guild, null = none @param {bigint} guildId @param {bigint} charId @returns {Promise<GuildsHasApplicantsTable | null>} */
    async selectGuildApplicantAsync(guildId, charId) {
        const { rows } = await this._db.queryAsync("SELECT guild_id, char_id, applied_at, message FROM guilds_has_applicants WHERE guild_id = $1 AND char_id = $2;", [guildId, charId]);
        return rows[0] ?? null;
    }

    /** @param {Trans} trans @param {GuildsHasApplicantsTable} applicant */
    async insertGuildApplicantAsync(trans, applicant) {
        await trans.queryAsync("INSERT INTO guilds_has_applicants (guild_id, char_id, applied_at, message) VALUES ($1, $2, $3, $4);", [applicant.guild_id, applicant.char_id, applicant.applied_at, applicant.message]);
    }

    /** a guild's latest history entries, oldest first @param {bigint} guildId @param {number} limit @returns {Promise<GuildHistoriesTable[]>} */
    async selectGuildHistoriesAsync(guildId, limit) {
        const sql = `
SELECT
    id,
    guild_id,
    unknown2,
    unknown3,
    unknown4,
    unknown5
FROM (
    SELECT
        id,
        guild_id,
        unknown2,
        unknown3,
        unknown4,
        unknown5
    FROM guild_histories
    WHERE
        guild_id = $1
    ORDER BY unknown5 DESC, id DESC
    LIMIT $2
) latest
ORDER BY unknown5, id;
`;
        const { rows } = await this._db.queryAsync(sql, [guildId, limit]);
        return rows;
    }

    /** @param {bigint} charId @returns {Promise<PetsTable[]>} the pets of the char's account by id, each with its skill rows (wire order: learned slots first, the auto rows last) */
    async selectOwnerPetsAsync(charId) {
        const sql = `
SELECT
    p.id,
    p.user_id,
    p.pet_info_id,
    p.pet_name,
    p.pet_level,
    p.exp,
    p.hunger,
    p.active_seconds_left,
    COALESCE(
        json_agg(json_build_object('pet_skill_id', s.pet_skill_id, 'slot_no', s.slot_no, 'skill_value', s.skill_value)
                 ORDER BY (s.slot_no = 0), s.slot_no, s.pet_skill_id) FILTER (WHERE s.pet_id IS NOT NULL),
        '[]'
    ) AS skills
FROM users_has_chars o
    JOIN pets p ON p.user_id = o.user_id
    LEFT JOIN pets_has_skills s ON s.pet_id = p.id
WHERE
    o.char_id = $1
GROUP BY p.id
ORDER BY p.id;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** @param {number} userId @returns {Promise<number[]>} the PetInfo ids the account holds a pet of, ascending */
    async selectUserPetInfoIdsAsync(userId) {
        const sql = `
SELECT DISTINCT pet_info_id
FROM pets
WHERE
    user_id = $1
ORDER BY pet_info_id;
`;
        const { rows } = await this._db.queryAsync(sql, [userId]);
        return rows.map(row => row.pet_info_id);
    }

    /**
     * @param {Trans} trans @param {number} userId
     * @param {{ pet_info_id: number, pet_name: string, pet_level: number, exp: number, hunger: number, active_seconds_left: number }} pet
     * @returns {Promise<bigint>} the pet's id
     */
    async insertPetAsync(trans, userId, pet) {
        const sql = `
INSERT INTO pets (user_id, pet_info_id, pet_name, pet_level, exp, hunger, active_seconds_left)
VALUES ($1, $2, $3, $4, $5, $6, $7)
RETURNING id;
`;
        const { rows } = await trans.queryAsync(sql, [userId, pet.pet_info_id, pet.pet_name, pet.pet_level, pet.exp, pet.hunger, pet.active_seconds_left]);
        return BigInt(rows[0].id);
    }

    /** @param {Trans} trans @param {bigint} petId @param {{ pet_skill_id: number, slot_no: number, skill_value: number }[]} skills */
    async insertPetSkillsAsync(trans, petId, skills) {
        const sql = `
INSERT INTO pets_has_skills (pet_id, pet_skill_id, slot_no, skill_value)
SELECT $1, t.pet_skill_id, t.slot_no, t.skill_value
FROM unnest($2::int[], $3::int[], $4::int[]) AS t (pet_skill_id, slot_no, skill_value);
`;
        await trans.queryAsync(sql, [petId, skills.map(skill => skill.pet_skill_id), skills.map(skill => skill.slot_no), skills.map(skill => skill.skill_value)]);
    }

    /** @param {bigint} charId @returns {Promise<UsersHasPetBookBuffsTable[]>} the buffs the char's account picked */
    async selectPetBookPicksAsync(charId) {
        const sql = `
SELECT
    b.slot_idx,
    b.buff_id
FROM users_has_chars o
    JOIN users_has_pet_book_buffs b ON b.user_id = o.user_id
WHERE
    o.char_id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** @param {bigint} charId @returns {Promise<CharsHasManufacturesTable[]>} in the order learned */
    async selectCharManufacturesAsync(charId) {
        const sql = `
SELECT
    manufacture_key,
    exp,
    learned_at
FROM chars_has_manufactures
WHERE
    char_id = $1
ORDER BY learned_at, manufacture_key COLLATE "C";
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /**
     * a manufacture the char learns, with no exp yet; one the char already holds stays as it is
     * @param {Trans} trans @param {bigint} charId @param {string} manufactureKey @param {bigint} learnedAt unix ms
     */
    async insertCharManufactureAsync(trans, charId, manufactureKey, learnedAt) {
        const sql = `
INSERT INTO chars_has_manufactures (char_id, manufacture_key, exp, learned_at)
VALUES ($1, $2, 0, $3)
ON CONFLICT (char_id, manufacture_key) DO NOTHING;
`;
        await trans.queryAsync(sql, [charId, manufactureKey, learnedAt]);
    }

    /** @param {bigint} charId @returns {Promise<CharsHasRecipesTable[]>} by key */
    async selectCharRecipesAsync(charId) {
        const sql = `
SELECT
    recipe_key
FROM chars_has_recipes
WHERE
    char_id = $1
ORDER BY recipe_key COLLATE "C";
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** @param {bigint} charId @returns {Promise<CharsHasMarketSearchesTable[]>} the last search first */
    async selectMarketSearchTextsAsync(charId) {
        const sql = `
SELECT
    search_text
FROM chars_has_market_searches
WHERE
    char_id = $1
ORDER BY searched_at DESC;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** the live char with exactly this name, else null @param {string} charName @returns {Promise<NamedCharTable | null>} */
    async selectCharOfNameAsync(charName) {
        const sql = `
SELECT
    id,
    char_name,
    char_level,
    class_id,
    last_logout_at
FROM chars
WHERE
    char_name = $1
    AND deleted_at IS NULL;
`;
        const { rows } = await this._db.queryAsync(sql, [charName]);
        return rows[0] ?? null;
    }

    /** every live char @returns {Promise<LiveCharClassTable[]>} database order */
    async selectLiveCharClassesAsync() {
        const sql = `
SELECT
    id,
    class_id
FROM chars
WHERE
    deleted_at IS NULL;
`;
        const { rows } = await this._db.queryAsync(sql);
        return rows;
    }

    /** @param {bigint[]} charIds @returns {Promise<PartyMemberTable[]>} no order */
    async selectPartyMembersAsync(charIds) {
        const sql = `
SELECT
    c.id,
    o.user_id,
    c.char_name,
    c.class_id,
    c.char_level,
    u.family_id,
    u.family_name,
    u.created_at AS user_created_at,
    u.returned_at AS user_returned_at,
    gc.guild_id,
    g.guild_name
FROM chars c
    JOIN users_has_chars o ON o.char_id = c.id
    JOIN users u ON u.id = o.user_id
    LEFT JOIN guilds_has_chars gc ON gc.char_id = c.id
    LEFT JOIN guilds g ON g.id = gc.guild_id
WHERE
    c.id = ANY($1);
`;
        const { rows } = await this._db.queryAsync(sql, [charIds]);
        return rows;
    }

    /** @param {bigint} charId @returns {Promise<CharUserTitleTable[]>} the titles of the char's account */
    async selectCharUserTitlesAsync(charId) {
        const sql = `
SELECT
    t.title_id
FROM users_has_chars u
    JOIN users_has_titles t ON t.user_id = u.user_id
WHERE
    u.char_id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** @param {bigint[]} charIds @returns {Promise<(CharUserTitleTable & { char_id: bigint })[]>} the titles of the chars' accounts, by char id, title id */
    async selectCharUserTitlesByCharIdsAsync(charIds) {
        if (charIds.length === 0) return [];
        const sql = `
SELECT
    u.char_id,
    t.title_id
FROM users_has_chars u
    JOIN users_has_titles t ON t.user_id = u.user_id
WHERE
    u.char_id = ANY($1::bigint[])
ORDER BY u.char_id, t.title_id;
`;
        const { rows } = await this._db.queryAsync(sql, [charIds]);
        return rows;
    }

    /** @param {bigint} charId @param {bigint | null} petId @returns {Promise<PetsTable | null>} the pet, of the char's account */
    async selectCharPetAsync(charId, petId) {
        const sql = `
SELECT
    p.id,
    p.user_id,
    p.pet_info_id,
    p.pet_name,
    p.pet_level,
    p.exp,
    p.hunger,
    p.active_seconds_left
FROM users_has_chars o
    JOIN pets p ON p.user_id = o.user_id
WHERE
    o.char_id = $1
    AND p.id = $2;
`;
        const { rows } = await this._db.queryAsync(sql, [charId, petId]);
        return rows[0] ?? null;
    }

    /** the pets of the chars' accounts whose id is in petIds, by char id, pet id @param {bigint[]} charIds @param {bigint[]} petIds @returns {Promise<(PetsTable & { char_id: bigint })[]>} */
    async selectCharPetsByCharIdsAsync(charIds, petIds) {
        if (charIds.length === 0 || petIds.length === 0) return [];
        const sql = `
SELECT
    o.char_id,
    p.id,
    p.user_id,
    p.pet_info_id,
    p.pet_name,
    p.pet_level,
    p.exp,
    p.hunger,
    p.active_seconds_left
FROM users_has_chars o
    JOIN pets p ON p.user_id = o.user_id
WHERE
    o.char_id = ANY($1::bigint[])
    AND p.id = ANY($2::bigint[])
ORDER BY o.char_id, p.id;
`;
        const { rows } = await this._db.queryAsync(sql, [charIds, petIds]);
        return rows;
    }

    /** @param {bigint} charId @returns {Promise<(CharsHasMatesTable & { is_selected: boolean })[]>} the char's mates by mate id */
    async selectCharMatesAsync(charId) {
        const sql = `
SELECT
    m.char_id,
    m.mate_id,
    m.body_group1_idx,
    m.body_group2_idx,
    m.body_group3_idx,
    m.body_group4_idx,
    m.mate_id IS NOT DISTINCT FROM c.selected_mate_id AS is_selected
FROM chars_has_mates m
    JOIN chars c ON c.id = m.char_id
WHERE
    m.char_id = $1
ORDER BY m.mate_id;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** the chars' mates, by char id, mate id @param {bigint[]} charIds @returns {Promise<(CharsHasMatesTable & { is_selected: boolean })[]>} */
    async selectCharMatesByCharIdsAsync(charIds) {
        if (charIds.length === 0) return [];
        const sql = `
SELECT
    m.char_id,
    m.mate_id,
    m.body_group1_idx,
    m.body_group2_idx,
    m.body_group3_idx,
    m.body_group4_idx,
    m.mate_id IS NOT DISTINCT FROM c.selected_mate_id AS is_selected
FROM chars_has_mates m
    JOIN chars c ON c.id = m.char_id
WHERE
    m.char_id = ANY($1::bigint[])
ORDER BY m.char_id, m.mate_id;
`;
        const { rows } = await this._db.queryAsync(sql, [charIds]);
        return rows;
    }

    /** @param {bigint} charId @returns {Promise<CharsHasMateSkillsTable[]>} the mate skill ranks the char learned (rank 0 has no row) */
    async selectCharMateSkillsAsync(charId) {
        const sql = `
SELECT
    char_id,
    mate_skill_id,
    skill_rank
FROM chars_has_mate_skills
WHERE
    char_id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** the mate skill ranks the chars learned (rank 0 has no row), by char id, mate skill id @param {bigint[]} charIds @returns {Promise<CharsHasMateSkillsTable[]>} */
    async selectCharMateSkillsByCharIdsAsync(charIds) {
        if (charIds.length === 0) return [];
        const sql = `
SELECT
    char_id,
    mate_skill_id,
    skill_rank
FROM chars_has_mate_skills
WHERE
    char_id = ANY($1::bigint[])
ORDER BY char_id, mate_skill_id;
`;
        const { rows } = await this._db.queryAsync(sql, [charIds]);
        return rows;
    }

    /** the equipped title and its colour (the title equip / colour asks persist here) */
    async updateCharTitleAsync(trans, charId, titleId, colourIdx) {
        const sql = `
UPDATE chars
SET
    title_id = $2,
    title_color_idx = $3
WHERE
    id = $1;
`;
        await trans.queryAsync(sql, [charId, titleId, colourIdx]);
    }

    /** @param {Trans} trans @param {bigint} charId @param {number} patternId @param {number | null} favoriteSlotIdx null = not a favourite */
    async updateCharPatternFavoriteSlotAsync(trans, charId, patternId, favoriteSlotIdx) {
        const sql = `
UPDATE chars_has_patterns
SET
    favorite_slot_idx = $3
WHERE
    char_id = $1
    AND pattern_id = $2;
`;
        await trans.queryAsync(sql, [charId, patternId, favoriteSlotIdx]);
    }

    /** @param {Trans} trans @param {bigint} charId @param {number} patternId 0 = none worn @param {number} slot 0 left, 1 right */
    async updateCharEquippedPatternAsync(trans, charId, patternId, slot) {
        const sql = `
UPDATE chars
SET
    equipped_pattern_id = $2,
    equipped_pattern_side = $3
WHERE
    id = $1;
`;
        await trans.queryAsync(sql, [charId, patternId, slot]);
    }

    /** @param {Trans} trans @param {bigint} charId @param {number | null} mateId the picked mate, null = none */
    async updateCharSelectedMateAsync(trans, charId, mateId) {
        const sql = `
UPDATE chars
SET
    selected_mate_id = $2
WHERE
    id = $1;
`;
        await trans.queryAsync(sql, [charId, mateId]);
    }

    /** @param {Trans} trans @param {bigint} charId @param {number} mateId @param {number} groupNo 1..4 @param {number} value the group's new idx */
    async updateCharMateBodyAsync(trans, charId, mateId, groupNo, value) {
        const column = `body_group${groupNo}_idx`;
        const sql = `
UPDATE chars_has_mates
SET
    "${column}" = $3
WHERE
    char_id = $1
    AND mate_id = $2;
`;
        await trans.queryAsync(sql, [charId, mateId, value]);
    }

    /**
     * the settings row of a char that has none (the JSON texts by column, null = none); a char's own row is kept
     * @param {Trans} trans @param {bigint} charId @param {Record<string, string | null>} settings @returns {Promise<number>} the rows inserted
     */
    async insertMissingCharSettingsAsync(trans, charId, settings) {
        const sql = `
INSERT INTO char_settings (
    char_id,
    key_binding,
    console_variable,
    chat_tab,
    ui_option,
    notice_board_option,
    friend_option,
    quick_quest_setting,
    photo_mode_preset,
    post_processing_preset,
    battle_look_rule
)
VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
ON CONFLICT (char_id) DO NOTHING
RETURNING char_id;
`;
        const { rows } = await trans.queryAsync(sql, [charId, settings.key_binding, settings.console_variable, settings.chat_tab, settings.ui_option,
            settings.notice_board_option, settings.friend_option, settings.quick_quest_setting, settings.photo_mode_preset,
            settings.post_processing_preset, settings.battle_look_rule]);
        return rows.length;
    }

    /** the item tabs the char does not have @param {Trans} trans @param {bigint} charId @param {{ tab_no: number, expires_at: bigint | null }[]} tabs @returns {Promise<number>} the rows inserted */
    async insertMissingCharItemTabsAsync(trans, charId, tabs) {
        const sql = `
INSERT INTO chars_has_item_tabs (char_id, tab_no, expires_at)
SELECT $1, tab_no, expires_at
FROM unnest($2::int[], $3::bigint[]) AS t (tab_no, expires_at)
ON CONFLICT (char_id, tab_no) DO NOTHING
RETURNING char_id;
`;
        const { rows } = await trans.queryAsync(sql, [charId, tabs.map(tab => tab.tab_no), tabs.map(tab => tab.expires_at)]);
        return rows.length;
    }

    /** the quest counters the char has no row of @param {Trans} trans @param {bigint} charId @param {{ quest_key: string, counter_key: string, counter_value: number }[]} counters @returns {Promise<number>} the rows inserted */
    async insertMissingCharQuestCountersAsync(trans, charId, counters) {
        const sql = `
INSERT INTO chars_has_quest_counters (char_id, quest_key, counter_key, counter_value)
SELECT $1, quest_key, counter_key, counter_value
FROM unnest($2::text[], $3::text[], $4::int[]) AS c (quest_key, counter_key, counter_value)
ON CONFLICT (char_id, quest_key, counter_key) DO NOTHING
RETURNING char_id;
`;
        const { rows } = await trans.queryAsync(sql, [charId, counters.map(row => row.quest_key), counters.map(row => row.counter_key), counters.map(row => row.counter_value)]);
        return rows.length;
    }

    /** the Elach medals the char has no row of @param {Trans} trans @param {bigint} charId @param {{ equal_quest_id: number, medal: number, is_no_potion: boolean }[]} medals @returns {Promise<number>} the rows inserted */
    async insertMissingCharEqualQuestMedalsAsync(trans, charId, medals) {
        const sql = `
INSERT INTO chars_has_equal_quest_medals (char_id, equal_quest_id, medal, is_no_potion)
SELECT $1, equal_quest_id, medal, is_no_potion
FROM unnest($2::int[], $3::int[], $4::boolean[]) AS m (equal_quest_id, medal, is_no_potion)
ON CONFLICT (char_id, equal_quest_id) DO NOTHING
RETURNING char_id;
`;
        const { rows } = await trans.queryAsync(sql, [charId, medals.map(row => row.equal_quest_id), medals.map(row => row.medal), medals.map(row => row.is_no_potion)]);
        return rows.length;
    }

    /** the Elach title progresses the char has no row of @param {Trans} trans @param {bigint} charId @param {{ title_id: number, progress: number }[]} titles @returns {Promise<number>} the rows inserted */
    async insertMissingCharEqualQuestTitlesAsync(trans, charId, titles) {
        const sql = `
INSERT INTO chars_has_equal_quest_titles (char_id, title_id, progress)
SELECT $1, title_id, progress
FROM unnest($2::int[], $3::int[]) AS t (title_id, progress)
ON CONFLICT (char_id, title_id) DO NOTHING
RETURNING char_id;
`;
        const { rows } = await trans.queryAsync(sql, [charId, titles.map(row => row.title_id), titles.map(row => row.progress)]);
        return rows.length;
    }

    /** the patterns the char has no row of @param {Trans} trans @param {bigint} charId @param {{ pattern_id: number, favorite_slot_idx: number | null }[]} patterns @returns {Promise<number>} the rows inserted */
    async insertMissingCharPatternsAsync(trans, charId, patterns) {
        const sql = `
INSERT INTO chars_has_patterns (char_id, pattern_id, favorite_slot_idx)
SELECT $1, pattern_id, favorite_slot_idx
FROM unnest($2::int[], $3::int[]) AS p (pattern_id, favorite_slot_idx)
ON CONFLICT (char_id, pattern_id) DO NOTHING
RETURNING char_id;
`;
        const { rows } = await trans.queryAsync(sql, [charId, patterns.map(row => row.pattern_id), patterns.map(row => row.favorite_slot_idx)]);
        return rows.length;
    }

    /**
     * the mates the char has no row of (the picked mate stays the char's)
     * @param {Trans} trans @param {bigint} charId
     * @param {{ mate_id: number, body_group1_idx: number, body_group2_idx: number, body_group3_idx: number, body_group4_idx: number }[]} mates
     * @returns {Promise<number>} the rows inserted
     */
    async insertMissingCharMatesAsync(trans, charId, mates) {
        const sql = `
INSERT INTO chars_has_mates (char_id, mate_id, body_group1_idx, body_group2_idx, body_group3_idx, body_group4_idx)
SELECT $1, mate_id, body_group1_idx, body_group2_idx, body_group3_idx, body_group4_idx
FROM unnest($2::int[], $3::int[], $4::int[], $5::int[], $6::int[]) AS m (mate_id, body_group1_idx, body_group2_idx, body_group3_idx, body_group4_idx)
ON CONFLICT (char_id, mate_id) DO NOTHING
RETURNING char_id;
`;
        const { rows } = await trans.queryAsync(sql, [charId, mates.map(row => row.mate_id), mates.map(row => row.body_group1_idx), mates.map(row => row.body_group2_idx),
            mates.map(row => row.body_group3_idx), mates.map(row => row.body_group4_idx)]);
        return rows.length;
    }

    /** the mate skill ranks the char has no row of @param {Trans} trans @param {bigint} charId @param {{ mate_skill_id: number, skill_rank: number }[]} skills @returns {Promise<number>} the rows inserted */
    async insertMissingCharMateSkillsAsync(trans, charId, skills) {
        const sql = `
INSERT INTO chars_has_mate_skills (char_id, mate_skill_id, skill_rank)
SELECT $1, mate_skill_id, skill_rank
FROM unnest($2::int[], $3::int[]) AS s (mate_skill_id, skill_rank)
ON CONFLICT (char_id, mate_skill_id) DO NOTHING
RETURNING char_id;
`;
        const { rows } = await trans.queryAsync(sql, [charId, skills.map(row => row.mate_skill_id), skills.map(row => row.skill_rank)]);
        return rows.length;
    }

    /** the pet book buff picks of the slots the account has not picked @param {Trans} trans @param {number} userId @param {{ slot_idx: number, buff_id: number }[]} buffs @returns {Promise<number>} the rows inserted */
    async insertMissingUserPetBookBuffsAsync(trans, userId, buffs) {
        const sql = `
INSERT INTO users_has_pet_book_buffs (user_id, slot_idx, buff_id)
SELECT $1, slot_idx, buff_id
FROM unnest($2::int[], $3::int[]) AS b (slot_idx, buff_id)
ON CONFLICT (user_id, slot_idx) DO NOTHING
RETURNING user_id;
`;
        const { rows } = await trans.queryAsync(sql, [userId, buffs.map(row => row.slot_idx), buffs.map(row => row.buff_id)]);
        return rows.length;
    }

    /**
     * every given quest of the char, cleared at least clear_count times: a missing row is inserted, a held row keeps its fields and its
     * clear_count is raised to the given one when lower; one statement
     * @param {Trans} trans @param {bigint} charId
     * @param {{ quest_key: string, clear_count: number, newbie_support_buff_count: number, is_unlocked: boolean, is_revealed: boolean, last_played_at: bigint | null }[]} quests
     * @returns {Promise<number>} the rows written
     */
    async upsertClearedCharQuestsAsync(trans, charId, quests) {
        const sql = `
INSERT INTO chars_has_quests (
    char_id,
    quest_key,
    clear_count,
    newbie_support_buff_count,
    is_unlocked,
    is_revealed,
    last_played_at
)
SELECT $1, quest_key, clear_count, newbie_support_buff_count, is_unlocked, is_revealed, last_played_at
FROM unnest($2::text[], $3::int[], $4::int[], $5::boolean[], $6::boolean[], $7::bigint[]) AS q (quest_key, clear_count, newbie_support_buff_count, is_unlocked, is_revealed, last_played_at)
ON CONFLICT (char_id, quest_key) DO UPDATE SET clear_count = GREATEST(chars_has_quests.clear_count, EXCLUDED.clear_count)
RETURNING char_id;
`;
        const { rows } = await trans.queryAsync(sql, [
            charId,
            quests.map(quest => quest.quest_key),
            quests.map(quest => quest.clear_count),
            quests.map(quest => quest.newbie_support_buff_count),
            quests.map(quest => quest.is_unlocked),
            quests.map(quest => quest.is_revealed),
            quests.map(quest => quest.last_played_at),
        ]);
        return rows.length;
    }

    /**
     * the quests the char has no row of, given: not cleared, unlocked, not revealed
     * @param {Trans} trans @param {bigint} charId @param {string[]} questKeys @returns {Promise<number>} the rows inserted
     */
    async insertMissingCharQuestsAsync(trans, charId, questKeys) {
        if (questKeys.length === 0) return 0;
        const sql = `
INSERT INTO chars_has_quests (char_id, quest_key, clear_count, newbie_support_buff_count, is_unlocked, is_revealed, last_played_at)
SELECT $1, quest_key, 0, 0, true, false, NULL
FROM unnest($2::text[]) AS q (quest_key)
ON CONFLICT (char_id, quest_key) DO NOTHING
RETURNING char_id;
`;
        const { rows } = await trans.queryAsync(sql, [charId, questKeys]);
        return rows.length;
    }

    /**
     * a quest cleared once more: its clear count up by one and revealed, a new row (unlocked) at one clear
     * @param {Trans} trans @param {bigint} charId @param {string} questKey
     */
    async upsertCharQuestClearAsync(trans, charId, questKey) {
        const sql = `
INSERT INTO chars_has_quests (char_id, quest_key, clear_count, newbie_support_buff_count, is_unlocked, is_revealed, last_played_at)
VALUES ($1, $2, 1, 0, true, true, NULL)
ON CONFLICT (char_id, quest_key) DO UPDATE
SET
    clear_count = chars_has_quests.clear_count + 1,
    is_revealed = true;
`;
        await trans.queryAsync(sql, [charId, questKey]);
    }

    /** the time a quest of the char was last played @param {Trans} trans @param {bigint} charId @param {string} questKey @param {bigint} lastPlayedAt unix ms */
    async updateCharQuestLastPlayedAtAsync(trans, charId, questKey, lastPlayedAt) {
        const sql = `
UPDATE chars_has_quests
SET
    last_played_at = $3
WHERE
    char_id = $1
    AND quest_key = $2;
`;
        await trans.queryAsync(sql, [charId, questKey, lastPlayedAt]);
    }

    /**
     * growth missions completed, the ones the char has no row of
     * @param {Trans} trans @param {bigint} charId @param {{ mission_type: number, mission_no: number, is_rewarded: boolean }[]} missions @returns {Promise<number>} the rows inserted
     */
    async insertMissingCharGrowthMissionsAsync(trans, charId, missions) {
        if (missions.length === 0) return 0;
        const sql = `
INSERT INTO chars_has_growth_missions (char_id, mission_type, mission_no, is_rewarded)
SELECT $1, mission_type, mission_no, is_rewarded
FROM unnest($2::int[], $3::int[], $4::boolean[]) AS m (mission_type, mission_no, is_rewarded)
ON CONFLICT (char_id, mission_type, mission_no) DO NOTHING
RETURNING char_id;
`;
        const { rows } = await trans.queryAsync(sql, [charId, missions.map(row => row.mission_type), missions.map(row => row.mission_no), missions.map(row => row.is_rewarded)]);
        return rows.length;
    }

    /**
     * every quest row of the char cleared at least the given times (rows below it are raised, the rest keep theirs)
     * @param {Trans} trans @param {bigint} charId @param {number} clearCount @returns {Promise<number>} the rows raised
     */
    async updateCharQuestsClearedAtLeastAsync(trans, charId, clearCount) {
        const sql = `
UPDATE chars_has_quests
SET clear_count = $2
WHERE
    char_id = $1
    AND clear_count < $2
RETURNING char_id;
`;
        const { rows } = await trans.queryAsync(sql, [charId, clearCount]);
        return rows.length;
    }

    /**
     * the quest goal rows the char has no row of, in one statement
     * @param {Trans} trans @param {bigint} charId
     * @param {{ goal_id: number, goal_bits: number, ap_step_count: number, achieved_at: number }[]} goals
     * @returns {Promise<number>} the rows inserted
     */
    async insertMissingCharQuestGoalsAsync(trans, charId, goals) {
        const sql = `
INSERT INTO chars_has_quest_goals (
    char_id,
    goal_id,
    goal_bits,
    ap_step_count,
    achieved_at
)
SELECT $1, goal_id, goal_bits, ap_step_count, achieved_at
FROM unnest($2::int[], $3::int[], $4::int[], $5::bigint[]) AS g (goal_id, goal_bits, ap_step_count, achieved_at)
ON CONFLICT (char_id, goal_id) DO NOTHING
RETURNING char_id;
`;
        const { rows } = await trans.queryAsync(sql, [
            charId,
            goals.map(goal => goal.goal_id),
            goals.map(goal => goal.goal_bits),
            goals.map(goal => goal.ap_step_count),
            goals.map(goal => goal.achieved_at),
        ]);
        return rows.length;
    }

    /**
     * the storyline rows the char has no row of, in one statement
     * @param {Trans} trans @param {bigint} charId
     * @param {{ storyline_key: string, phase: string | null, story_state: number, goal_text_key: string | null, completed_at: bigint | null }[]} storylines
     * @returns {Promise<number>} the rows inserted
     */
    async insertMissingCharStorylinesAsync(trans, charId, storylines) {
        const sql = `
INSERT INTO chars_has_storylines (
    char_id,
    storyline_key,
    phase,
    story_state,
    goal_text_key,
    completed_at
)
SELECT $1, storyline_key, phase, story_state, goal_text_key, completed_at
FROM unnest($2::text[], $3::text[], $4::int[], $5::text[], $6::bigint[]) AS s (storyline_key, phase, story_state, goal_text_key, completed_at)
ON CONFLICT (char_id, storyline_key) DO NOTHING
RETURNING char_id;
`;
        const { rows } = await trans.queryAsync(sql, [
            charId,
            storylines.map(storyline => storyline.storyline_key),
            storylines.map(storyline => storyline.phase),
            storylines.map(storyline => storyline.story_state),
            storylines.map(storyline => storyline.goal_text_key),
            storylines.map(storyline => storyline.completed_at),
        ]);
        return rows.length;
    }

    /**
     * every storyline of the char still at a phase (in progress) marked completed; the phase-less listed ones (finished, unlocks)
     * stay listed @param {Trans} trans @param {bigint} charId @param {number} completedAt unix ms @returns {Promise<number>} the rows completed
     */
    async updateCharPhasedStorylinesCompletedAsync(trans, charId, completedAt) {
        const sql = `
UPDATE chars_has_storylines
SET completed_at = $2
WHERE
    char_id = $1
    AND phase IS NOT NULL
    AND completed_at IS NULL
RETURNING char_id;
`;
        const { rows } = await trans.queryAsync(sql, [charId, completedAt]);
        return rows.length;
    }

    /** @param {Trans} trans @param {bigint} charId @param {number} mateSkillId @param {number} skillRank */
    async insertCharMateSkillAsync(trans, charId, mateSkillId, skillRank) {
        const sql = `
INSERT INTO chars_has_mate_skills (
    char_id,
    mate_skill_id,
    skill_rank
)
VALUES ($1, $2, $3)
ON CONFLICT (char_id, mate_skill_id) DO
UPDATE
SET skill_rank = excluded.skill_rank;
`;
        await trans.queryAsync(sql, [charId, mateSkillId, skillRank]);
    }

    /** @param {Trans} trans @param {bigint} charId @param {string} skillKey @param {number} skillRank */
    async insertCharSkillAsync(trans, charId, skillKey, skillRank) {
        const sql = `
INSERT INTO chars_has_skills (
    char_id,
    skill_key,
    skill_rank
)
VALUES ($1, $2, $3)
ON CONFLICT (char_id, skill_key) DO
UPDATE
SET skill_rank = excluded.skill_rank;
`;
        await trans.queryAsync(sql, [charId, skillKey, skillRank]);
    }

    /** @param {Trans} trans @param {bigint} charId @param {number} charLevel @param {bigint} exp the exp inside charLevel */
    async updateCharLevelExpAsync(trans, charId, charLevel, exp) {
        const sql = `
UPDATE chars
SET
    char_level = $2,
    exp = $3
WHERE
    id = $1;
`;
        await trans.queryAsync(sql, [charId, charLevel, exp]);
    }

    /** @param {Trans} trans @param {bigint} charId @param {number} vocation -1 none, 0 paladin, 1 dark knight */
    async updateCharVocationAsync(trans, charId, vocation) {
        const sql = `
UPDATE chars
SET
    vocation = $2
WHERE
    id = $1;
`;
        await trans.queryAsync(sql, [charId, vocation]);
    }

    /** @param {Trans} trans @param {bigint} charId @param {number} ap */
    async updateCharApAsync(trans, charId, ap) {
        const sql = `
UPDATE chars
SET
    ap = $2
WHERE
    id = $1;
`;
        await trans.queryAsync(sql, [charId, ap]);
    }

    /**
     * @param {Trans} trans @param {bigint} charId
     * @param {{ interaction_id: number | null, interaction_ends_at: bigint | null, interaction_emotion_id: number | null, interaction_progress: number | null }} interaction
     */
    async updateCharInteractionAsync(trans, charId, interaction) {
        const sql = `
UPDATE chars
SET
    interaction_id = $2,
    interaction_ends_at = $3,
    interaction_emotion_id = $4,
    interaction_progress = $5
WHERE
    id = $1;
`;
        await trans.queryAsync(sql, [charId, interaction.interaction_id, interaction.interaction_ends_at, interaction.interaction_emotion_id, interaction.interaction_progress]);
    }

    /** @param {Trans} trans @param {bigint} charId @param {number} points the shared skill awakening points */
    async updateCharSkillEnhancePointsAsync(trans, charId, points) {
        const sql = `
UPDATE chars
SET
    skill_enhance_points = $2
WHERE
    id = $1;
`;
        await trans.queryAsync(sql, [charId, points]);
    }

    /** @param {Trans} trans @param {bigint} charId @param {bigint | null} petId the summoned pet of the char's account, null = unsummoned */
    async updateCharSummonedPetAsync(trans, charId, petId) {
        const sql = `
UPDATE chars
SET
    summoned_pet_id = $2
WHERE
    id = $1;
`;
        await trans.queryAsync(sql, [charId, petId]);
    }

    /** @param {bigint} charId @returns {Promise<CharEquipSetItemIdsTable[]>} the worn items of each of the char's equipment sets */
    async selectCharEquipSetItemIdsAsync(charId) {
        const sql = `
SELECT
    (e.right_hand::json->>'item_id')::bigint AS right_hand_item_id,
    (e.left_hand::json->>'item_id')::bigint AS left_hand_item_id,
    (e.sub_weapon::json->>'item_id')::bigint AS sub_weapon_item_id,
    (e.head::json->>'item_id')::bigint AS head_item_id,
    (e.upper::json->>'item_id')::bigint AS upper_item_id,
    (e.lower::json->>'item_id')::bigint AS lower_item_id,
    (e.hand::json->>'item_id')::bigint AS hand_item_id,
    (e.leg::json->>'item_id')::bigint AS leg_item_id,
    (e.rhod::json->>'item_id')::bigint AS rhod_item_id,
    (e.insignia::json->>'item_id')::bigint AS insignia_item_id,
    (e.right_finger::json->>'item_id')::bigint AS right_finger_item_id,
    (e.left_finger::json->>'item_id')::bigint AS left_finger_item_id,
    (e.earring::json->>'item_id')::bigint AS earring_item_id,
    (e.belt::json->>'item_id')::bigint AS belt_item_id,
    (e.charm::json->>'item_id')::bigint AS charm_item_id,
    (e.artifact::json->>'item_id')::bigint AS artifact_item_id,
    (e.right_wrist::json->>'item_id')::bigint AS right_wrist_item_id,
    (e.left_wrist::json->>'item_id')::bigint AS left_wrist_item_id,
    (e.necklace::json->>'item_id')::bigint AS necklace_item_id
FROM chars_has_equip_sets s
    JOIN equip_sets e ON e.id = s.equip_set_id
WHERE
    s.char_id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** @param {Trans} trans @param {bigint} charId @param {number} slot the expedition mission slot */
    async updateCharExpeditionSlotAsync(trans, charId, slot) {
        await trans.queryAsync("UPDATE chars SET expedition_slot_no = $2 WHERE id = $1;", [charId, slot]);
    }

    async updateCollectedExpeditionMembersAsync(trans, charIds, slot) {
        await trans.queryAsync("UPDATE chars SET expedition_slot_no = NULL WHERE expedition_slot_no = $1 AND id = ANY($2);", [slot, charIds]);
    }

    /** a name write: the slot takes the name and moves to the end of the slot list @param {Trans} trans @param {bigint} charId @param {number} slot @param {string} name @param {number} updatedAt unix ms */
    async insertOutfitSlotNameAsync(trans, charId, slot, name, updatedAt) {
        await trans.queryAsync(
            "INSERT INTO chars_has_outfit_slots (char_id, slot_no, name, updated_at) VALUES ($1, $2, $3, $4) ON CONFLICT (char_id, slot_no) DO UPDATE SET name = excluded.name, updated_at = excluded.updated_at;",
            [charId, slot, name, updatedAt]);
    }

    /** the slot row when the char has none yet; an existing row keeps its name and place @param {Trans} trans @param {bigint} charId @param {number} slot @param {string} name @param {number} updatedAt unix ms */
    async insertOutfitSlotIfMissingAsync(trans, charId, slot, name, updatedAt) {
        await trans.queryAsync(
            "INSERT INTO chars_has_outfit_slots (char_id, slot_no, name, updated_at) VALUES ($1, $2, $3, $4) ON CONFLICT (char_id, slot_no) DO NOTHING;",
            [charId, slot, name, updatedAt]);
    }

    async deleteOutfitSlotPartsAsync(trans, charId, slot) {
        await trans.queryAsync("DELETE FROM chars_has_outfit_parts WHERE char_id = $1 AND slot_no = $2;", [charId, slot]);
    }

    /** @param {Trans} trans @param {bigint} charId @param {number} slot @param {number} partId @param {bigint} itemId @param {string} itemValJson */
    async insertOutfitSlotPartAsync(trans, charId, slot, partId, itemId, itemValJson) {
        await trans.queryAsync(
            "INSERT INTO chars_has_outfit_parts (char_id, slot_no, part_id, item_id, item_val_json) VALUES ($1, $2, $3, $4, $5);",
            [charId, slot, partId, itemId, itemValJson]);
    }

    /**
     * one part written into the slot, the slot's other parts kept
     * @param {Trans} trans @param {bigint} charId @param {number} slot @param {number} partId @param {bigint} itemId @param {string} itemValJson
     */
    async upsertOutfitSlotPartAsync(trans, charId, slot, partId, itemId, itemValJson) {
        await trans.queryAsync(
            "INSERT INTO chars_has_outfit_parts (char_id, slot_no, part_id, item_id, item_val_json) VALUES ($1, $2, $3, $4, $5) ON CONFLICT (char_id, slot_no, part_id) DO UPDATE SET item_id = excluded.item_id, item_val_json = excluded.item_val_json;",
            [charId, slot, partId, itemId, itemValJson]);
    }

    /** @param {bigint} charId @returns {Promise<{ slot_no: number, name: string, updated_at: bigint }[]>} */
    async selectOutfitSlotsAsync(charId) {
        const { rows } = await this._db.queryAsync("SELECT slot_no, name, updated_at FROM chars_has_outfit_slots WHERE char_id = $1 ORDER BY updated_at, slot_no;", [charId]);
        return rows;
    }

    /** @param {bigint} charId @returns {Promise<{ slot_no: number, part_id: number, item_id: bigint, item_val_json: string }[]>} */
    async selectOutfitPartsAsync(charId) {
        const { rows } = await this._db.queryAsync("SELECT slot_no, part_id, item_id, item_val_json FROM chars_has_outfit_parts WHERE char_id = $1 ORDER BY slot_no, part_id;", [charId]);
        return rows;
    }

    /** the guild a char is in, null = none @param {bigint} charId @returns {Promise<GuildsTable | null>} */
    async selectGuildOfCharAsync(charId) {
        const sql = `
SELECT
    g.id,
    g.guild_name,
    g.notice,
    g.introduction,
    g.guild_level,
    g.fund,
    g.unknown_counter,
    g.guild_gp,
    g.updated_at
FROM guilds_has_chars gc
    JOIN guilds g ON g.id = gc.guild_id
WHERE
    gc.char_id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows[0] ?? null;
    }

    /** the guilds with their master and live member count, by id @param {number} masterRank @param {number} limit @returns {Promise<GuildBoardRowTable[]>} */
    async selectGuildBoardAsync(masterRank, limit) {
        const sql = `
SELECT
    g.id,
    g.guild_name,
    g.notice,
    g.introduction,
    m.char_id AS master_char_id,
    mc.char_name AS master_char_name,
    (SELECT count(*)::int FROM guilds_has_chars gc JOIN chars c ON c.id = gc.char_id WHERE gc.guild_id = g.id AND c.deleted_at IS NULL) AS member_count
FROM guilds g
    JOIN guilds_has_chars m ON m.guild_id = g.id AND m.member_rank = $2
    JOIN chars mc ON mc.id = m.char_id
WHERE
    mc.deleted_at IS NULL
ORDER BY
    g.id
LIMIT $1;
`;
        const { rows } = await this._db.queryAsync(sql, [limit, masterRank]);
        return rows;
    }

    /** one guild with its master and live member count @param {bigint} guildId @param {number} masterRank @returns {Promise<GuildBoardRowTable | null>} */
    async selectGuildProfileAsync(guildId, masterRank) {
        const sql = `
SELECT
    g.id,
    g.guild_name,
    g.notice,
    g.introduction,
    m.char_id AS master_char_id,
    mc.char_name AS master_char_name,
    (SELECT count(*)::int FROM guilds_has_chars gc JOIN chars c ON c.id = gc.char_id WHERE gc.guild_id = g.id AND c.deleted_at IS NULL) AS member_count
FROM guilds g
    JOIN guilds_has_chars m ON m.guild_id = g.id AND m.member_rank = $2
    JOIN chars mc ON mc.id = m.char_id
WHERE
    g.id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [guildId, masterRank]);
        return rows[0] ?? null;
    }

    /** the char out of its guild @param {Trans} trans @param {bigint} charId */
    async deleteGuildMemberAsync(trans, charId) {
        await trans.queryAsync("DELETE FROM guilds_has_chars WHERE char_id = $1;", [charId]);
    }

    /** the live chars of a guild, by rank @param {bigint} guildId @returns {Promise<GuildMemberTable[]>} */
    async selectGuildMembersAsync(guildId) {
        const sql = `
SELECT
    gc.char_id,
    gc.guild_id,
    c.char_name,
    u.family_name,
    u.family_id,
    c.char_level,
    gc.member_rank,
    gc.member_title,
    gc.guild_mission_contribution,
    gc.farm_water_contribution,
    gc.fund_donation,
    c.last_logout_at
FROM guilds_has_chars gc
    JOIN chars c ON c.id = gc.char_id
    JOIN users_has_chars o ON o.char_id = c.id
    JOIN users u ON u.id = o.user_id
WHERE
    gc.guild_id = $1
    AND c.deleted_at IS NULL
ORDER BY
    gc.member_rank,
    gc.char_id;
`;
        const { rows } = await this._db.queryAsync(sql, [guildId]);
        return rows;
    }

    /** @param {bigint} guildId @returns {Promise<GuildHouseObjectsTable[]>} */
    async selectGuildHouseObjectsAsync(guildId) {
        const { rows } = await this._db.queryAsync("SELECT guild_id, object_id, object_state FROM guild_house_objects WHERE guild_id = $1 ORDER BY object_id;", [guildId]);
        return rows;
    }

    /** @param {bigint} guildId @param {number} plotId @returns {Promise<GuildFarmPlotsTable | null>} */
    async selectGuildFarmPlotAsync(guildId, plotId) {
        const { rows } = await this._db.queryAsync("SELECT guild_id, plot_id, plot_type, plot_state, ready_at FROM guild_farm_plots WHERE guild_id = $1 AND plot_id = $2;", [guildId, plotId]);
        return rows[0] ?? null;
    }

    /** @param {Trans} trans @param {GuildFarmPlotsTable} plot */
    async updateGuildFarmPlotAsync(trans, plot) {
        await trans.queryAsync("UPDATE guild_farm_plots SET plot_type = $3, plot_state = $4, ready_at = $5 WHERE guild_id = $1 AND plot_id = $2;",
            [plot.guild_id, plot.plot_id, plot.plot_type, plot.plot_state, plot.ready_at]);
    }

    /** @param {Trans} trans @param {bigint} charId @param {bigint} contribution */
    async updateGuildMemberFarmWaterContributionAsync(trans, charId, contribution) {
        await trans.queryAsync("UPDATE guilds_has_chars SET farm_water_contribution = $2 WHERE char_id = $1;", [charId, contribution]);
    }

    /** the member's guild mission contribution grown by addedGp @param {Trans} trans @param {bigint} charId @param {bigint} addedGp */
    async updateGuildMemberMissionContributionAsync(trans, charId, addedGp) {
        await trans.queryAsync("UPDATE guilds_has_chars SET guild_mission_contribution = guild_mission_contribution + $2 WHERE char_id = $1;", [charId, addedGp]);
    }

    /** the guild's GP grown by addedGp, never past maxGuildPoint @param {Trans} trans @param {bigint} guildId @param {bigint} addedGp @param {bigint} maxGuildPoint */
    async updateGuildGpAsync(trans, guildId, addedGp, maxGuildPoint) {
        // guild GP = min(guild GP + added GP, MaxGuildPoint)
        await trans.queryAsync("UPDATE guilds SET guild_gp = LEAST(guild_gp + $2, $3) WHERE id = $1;", [guildId, addedGp, maxGuildPoint]);
    }

    /** @param {bigint} guildId @returns {Promise<GuildFarmPlotsTable[]>} */
    async selectGuildFarmPlotsAsync(guildId) {
        const { rows } = await this._db.queryAsync("SELECT guild_id, plot_id, plot_type, plot_state, ready_at FROM guild_farm_plots WHERE guild_id = $1 ORDER BY plot_id;", [guildId]);
        return rows;
    }

    /** every guild, by id @returns {Promise<GuildsTable[]>} */
    async selectGuildsAsync() {
        const { rows } = await this._db.queryAsync("SELECT id, guild_name, notice, introduction, guild_level, fund, unknown_counter, guild_gp, updated_at FROM guilds ORDER BY id;");
        return rows;
    }

    /** @param {bigint} guildId @returns {Promise<GuildsTable | null>} */
    async selectGuildAsync(guildId) {
        const { rows } = await this._db.queryAsync("SELECT id, guild_name, notice, introduction, guild_level, fund, unknown_counter, guild_gp, updated_at FROM guilds WHERE id = $1;", [guildId]);
        return rows[0] ?? null;
    }

    /** the guild of a name, null = none @param {string} guildName @returns {Promise<GuildsTable | null>} */
    async selectGuildByNameAsync(guildName) {
        const { rows } = await this._db.queryAsync("SELECT id, guild_name, notice, introduction, guild_level, fund, unknown_counter, guild_gp, updated_at FROM guilds WHERE guild_name = $1;", [guildName]);
        return rows[0] ?? null;
    }

    /** @param {Trans} trans @param {Omit<GuildsTable, "id">} guild @returns {Promise<bigint>} the guild's id */
    async insertGuildAsync(trans, guild) {
        const sql = `
INSERT INTO guilds (guild_name, notice, introduction, guild_level, fund, unknown_counter, guild_gp, updated_at)
VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
RETURNING id;
`;
        const { rows } = await trans.queryAsync(sql, [guild.guild_name, guild.notice, guild.introduction, guild.guild_level, guild.fund, guild.unknown_counter, guild.guild_gp, guild.updated_at]);
        return BigInt(rows[0].id);
    }

    /** @param {Trans} trans @param {bigint} guildId @param {string} notice @param {bigint} updatedAt unix ms */
    async updateGuildNoticeAsync(trans, guildId, notice, updatedAt) {
        await trans.queryAsync("UPDATE guilds SET notice = $2, updated_at = $3 WHERE id = $1;", [guildId, notice, updatedAt]);
    }

    /** @param {Trans} trans @param {bigint} guildId @param {string} introduction @param {bigint} updatedAt unix ms */
    async updateGuildIntroductionAsync(trans, guildId, introduction, updatedAt) {
        await trans.queryAsync("UPDATE guilds SET introduction = $2, updated_at = $3 WHERE id = $1;", [guildId, introduction, updatedAt]);
    }

    /** @param {Trans} trans @param {Omit<GuildHistoriesTable, "id">} history */
    async insertGuildHistoryAsync(trans, history) {
        await trans.queryAsync("INSERT INTO guild_histories (guild_id, unknown2, unknown3, unknown4, unknown5) VALUES ($1, $2, $3, $4, $5);",
            [history.guild_id, history.unknown2, history.unknown3, history.unknown4, history.unknown5]);
    }

    /** @param {Trans} trans @param {GuildsHasCharsTable} member */
    async insertGuildMemberAsync(trans, member) {
        await trans.queryAsync(
            "INSERT INTO guilds_has_chars (char_id, guild_id, member_rank, member_title, guild_mission_contribution, farm_water_contribution, fund_donation) VALUES ($1, $2, $3, $4, $5, $6, $7);",
            [member.char_id, member.guild_id, member.member_rank, member.member_title, member.guild_mission_contribution, member.farm_water_contribution, member.fund_donation]);
    }
}

async function insertCharSettingAsync(trans, column, charId, text) {
    const sql = `
INSERT INTO char_settings (char_id, ${column})
VALUES ($1, $2)
ON CONFLICT (char_id) DO UPDATE
SET
    ${column} = excluded.${column};
`;
    await trans.queryAsync(sql, [charId, text]);
}
