/** @import { UsersTable } from "./Tables/UsersTable.js" */
/** @import { UsersHasCharsTable } from "./Tables/UsersHasCharsTable.js" */
/** @import { UserCharTable } from "./Tables/UserCharTable.js" */
/** @import { UsersHasItemTabsTable } from "./Tables/UsersHasItemTabsTable.js" */
/** @import { UsersHasTitlesTable } from "./Tables/UsersHasTitlesTable.js" */
/** @import { FamilyTable } from "./Tables/FamilyTable.js" */
/** @import { TakeMailTable } from "../Char/Tables/TakeMailTable.js" */
/** @import { Db, Trans } from "../Db/Db.js" */
/** @import { UserWalletTable } from "./Tables/UserWalletTable.js" */
/** @import { AccountSummaryTable } from "./Tables/AccountSummaryTable.js" */
/** @import { UsersHasExpeditionMissionsTable } from "./Tables/UsersHasExpeditionMissionsTable.js" */
/** @import { UserSettingsTable } from "./Tables/UserSettingsTable.js" */
/** @import { UsersHasMailsTable } from "./Tables/UsersHasMailsTable.js" */

// Accounts: users and what an account has (chars, titles, mails).
export class UserRepo {
    /** @param {Db} db the tables */
    constructor(db) {
        this._db = db;
    }

    /** the account's titles (first acquisition per shared title) @param {number} userId @returns {Promise<UsersHasTitlesTable[]>} by title id */
    async selectUserTitlesAsync(userId) {
        const sql = `
SELECT
    user_id,
    title_id,
    achieved_at,
    achieved_quest_key
FROM users_has_titles
WHERE
    user_id = $1
ORDER BY title_id;
`;
        const { rows } = await this._db.queryAsync(sql, [userId]);
        return rows;
    }

    async insertMissingUserTitlesAsync(trans, userId, titleIds, achievedAt) {
        const sql = `
INSERT INTO users_has_titles (user_id, title_id, achieved_at, achieved_quest_key)
SELECT $1, title_id, $3, NULL
FROM unnest($2::int[]) AS t (title_id)
ON CONFLICT (user_id, title_id) DO NOTHING;
`;
        await trans.queryAsync(sql, [userId, titleIds, achievedAt]);
    }

    /** the account's mail headers newest first, with the sending char's name @param {number} userId */
    async selectUserMailsAsync(userId) {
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
FROM users_has_mails b
    JOIN mails m ON m.id = b.mail_id
    LEFT JOIN chars c ON c.id = m.from_char_id
WHERE
    b.user_id = $1
ORDER BY m.id DESC;
`;
        const { rows } = await this._db.queryAsync(sql, [userId]);
        return rows;
    }

    /** @param {number} userId @returns {Promise<UsersTable | null>} */
    async selectUserAsync(userId) {
        const sql = `
SELECT
    id,
    sn,
    family_id,
    family_name,
    second_password,
    wallet_gold,
    nexon_cash,
    gold_2nd,
    payment_mileage,
    expedition_level,
    expedition_exp,
    relic_points,
    relic_points_today,
    created_at,
    last_login_at,
    returned_at,
    cafe_type
FROM users
WHERE
    id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [userId]);
        return rows[0] ?? null;
    }

    /** the account of a login name @param {string} sn @returns {Promise<UsersTable | null>} */
    async selectUserBySnAsync(sn) {
        const sql = `
SELECT
    id,
    sn,
    family_id,
    family_name,
    second_password,
    wallet_gold,
    nexon_cash,
    gold_2nd,
    payment_mileage,
    expedition_level,
    expedition_exp,
    relic_points,
    relic_points_today,
    created_at,
    last_login_at,
    returned_at,
    cafe_type
FROM users
WHERE
    sn = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [sn]);
        return rows[0] ?? null;
    }

    /** id left undefined = the next account serial @param {Trans} trans @param {UsersTable} user @returns {Promise<UsersTable>} the stored row */
    async insertUserAsync(trans, user) {
        const sql = `
INSERT INTO users (
    id,
    sn,
    family_id,
    family_name,
    second_password,
    wallet_gold,
    nexon_cash,
    gold_2nd,
    payment_mileage,
    expedition_level,
    expedition_exp,
    relic_points,
    relic_points_today,
    created_at,
    last_login_at,
    returned_at,
    cafe_type
)
VALUES (
    COALESCE($1, nextval('users_id_seq')::int), $2, COALESCE($3, nextval(pg_get_serial_sequence('users', 'family_id'))), $4, $5, $6, $7, $8, $9, $10,
    $11, $12, $13, $14, $15, $16, $17
)
RETURNING
    id,
    sn,
    family_id,
    family_name,
    second_password,
    wallet_gold,
    nexon_cash,
    gold_2nd,
    payment_mileage,
    expedition_level,
    expedition_exp,
    relic_points,
    relic_points_today,
    created_at,
    last_login_at,
    returned_at,
    cafe_type;
`;
        const { rows } = await trans.queryAsync(sql, [
            user.id, user.sn, user.family_id, user.family_name, user.second_password, user.wallet_gold, user.nexon_cash, user.gold_2nd, user.payment_mileage, user.expedition_level,
            user.expedition_exp, user.relic_points, user.relic_points_today, user.created_at, user.last_login_at, user.returned_at, user.cafe_type,
        ]);
        return rows[0];
    }

    /** a char pick of the account: its last login, and its return state's start @param {Trans} trans @param {number} userId @param {bigint} lastLoginAt unix ms @param {bigint | null} returnedAt unix ms, null = never */
    async updateUserLoginAsync(trans, userId, lastLoginAt, returnedAt) {
        const sql = `
UPDATE users
SET
    last_login_at = $2,
    returned_at = $3
WHERE
    id = $1;
`;
        await trans.queryAsync(sql, [userId, lastLoginAt, returnedAt]);
    }

    /**
     * the account's nexon cash and second gold set, only while its nexon cash is 0
     * @param {Db | Trans} trans @param {number} userId @param {number} nexonCash @param {number} gold2nd
     * @returns {Promise<number>} the accounts changed
     */
    async updateUserWalletWhenNoCashAsync(trans, userId, nexonCash, gold2nd) {
        const sql = `
UPDATE users
SET
    nexon_cash = $2,
    gold_2nd = $3
WHERE
    id = $1
    AND nexon_cash = 0
RETURNING id;
`;
        const { rows } = await trans.queryAsync(sql, [userId, nexonCash, gold2nd]);
        return rows.length;
    }

    /** @param {Trans} trans @param {UsersTable} user every column */
    async updateUserAsync(trans, user) {
        const sql = `
UPDATE users
SET
    sn = $2,
    family_id = $3,
    family_name = $4,
    second_password = $5,
    wallet_gold = $6,
    nexon_cash = $7,
    gold_2nd = $8,
    payment_mileage = $9,
    expedition_level = $10,
    expedition_exp = $11,
    relic_points = $12,
    relic_points_today = $13,
    created_at = $14,
    last_login_at = $15,
    returned_at = $16,
    cafe_type = $17
WHERE
    id = $1;
`;
        await trans.queryAsync(sql, [
            user.id, user.sn, user.family_id, user.family_name, user.second_password, user.wallet_gold, user.nexon_cash, user.gold_2nd, user.payment_mileage, user.expedition_level,
            user.expedition_exp, user.relic_points, user.relic_points_today, user.created_at, user.last_login_at, user.returned_at, user.cafe_type,
        ]);
    }

    /** @param {number} userId @returns {Promise<UserSettingsTable | null>} the account's UIInfo document */
    async selectUserUiLayoutAsync(userId) {
        const sql = `
SELECT
    user_id,
    ui_layout
FROM user_settings
WHERE
    user_id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [userId]);
        return rows[0] ?? null;
    }

    /** the account's UIInfo document where it has none yet @param {Trans} trans @param {number} userId @param {string} uiLayout */
    async insertMissingUserUiLayoutAsync(trans, userId, uiLayout) {
        const sql = `
INSERT INTO user_settings (user_id, ui_layout)
VALUES ($1, $2)
ON CONFLICT (user_id) DO UPDATE
SET ui_layout = EXCLUDED.ui_layout
WHERE user_settings.ui_layout IS NULL;
`;
        await trans.queryAsync(sql, [userId, uiLayout]);
    }

    /** the account's UIInfo document as uploaded @param {Trans} trans @param {number} userId @param {string} uiLayout */
    async upsertUserUiLayoutAsync(trans, userId, uiLayout) {
        const sql = `
INSERT INTO user_settings (user_id, ui_layout)
VALUES ($1, $2)
ON CONFLICT (user_id) DO UPDATE
SET
    ui_layout = excluded.ui_layout;
`;
        await trans.queryAsync(sql, [userId, uiLayout]);
    }

    async updateFamilyNameIfUnsetAsync(trans, userId, familyName) {
        await trans.queryAsync("UPDATE users SET family_name = COALESCE(family_name, $2) WHERE id = $1;", [userId, familyName]);
    }

    async insertUserCharAsync(trans, userChar) {
        const sql = `
INSERT INTO users_has_chars (
    char_id,
    user_id,
    sort_order
)
VALUES ($1, $2, $3);
`;
        await trans.queryAsync(sql, [userChar.char_id, userChar.user_id, userChar.sort_order]);
    }

    /** the owner row of a live char @param {bigint} charId @returns {Promise<UsersHasCharsTable | null>} */
    async selectUserCharAsync(charId) {
        const sql = `
SELECT
    o.char_id,
    o.user_id,
    o.sort_order
FROM users_has_chars o
    JOIN chars c ON c.id = o.char_id
WHERE
    o.char_id = $1
    AND c.deleted_at IS NULL;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows[0] ?? null;
    }

    /** the owner rows of the live chars @param {bigint[]} charIds @returns {Promise<UsersHasCharsTable[]>} */
    async selectUserCharsByCharIdsAsync(charIds) {
        if (charIds.length === 0) return [];
        const sql = `
SELECT
    o.char_id,
    o.user_id,
    o.sort_order
FROM users_has_chars o
    JOIN chars c ON c.id = o.char_id
WHERE
    o.char_id = ANY($1::bigint[])
    AND c.deleted_at IS NULL;
`;
        const { rows } = await this._db.queryAsync(sql, [charIds]);
        return rows;
    }

    /** the account's live chars with their freeze time @param {number} userId @returns {Promise<UserCharTable[]>} in character select order */
    async selectUserCharsAsync(userId) {
        const sql = `
SELECT
    o.char_id,
    o.user_id,
    o.sort_order,
    c.deleting_at
FROM users_has_chars o
    JOIN chars c ON c.id = o.char_id
WHERE
    o.user_id = $1
    AND c.deleted_at IS NULL
ORDER BY o.sort_order;
`;
        const { rows } = await this._db.queryAsync(sql, [userId]);
        return rows;
    }

    async nextCharSortOrderAsync(trans, userId) {
        await trans.queryAsync("SELECT id FROM users WHERE id = $1 FOR UPDATE", [userId]);
        const { rows } = await trans.queryAsync(`
SELECT COALESCE(MAX(o.sort_order), -1) + 1 AS sort_order
FROM users_has_chars o
JOIN chars c ON c.id = o.char_id
WHERE o.user_id = $1 AND c.deleted_at IS NULL;
`, [userId]);
        return rows[0].sort_order;
    }

    /** the first accounts in sn order with their count of live chars @param {number} limit @returns {Promise<AccountSummaryTable[]>} */
    async selectAccountSummariesAsync(limit) {
        const sql = `
SELECT
    u.sn,
    u.family_name,
    COUNT(c.id)::int AS char_count
FROM users u
    LEFT JOIN users_has_chars uc ON uc.user_id = u.id
    LEFT JOIN chars c ON c.id = uc.char_id AND c.deleted_at IS NULL
GROUP BY u.id
ORDER BY u.sn
LIMIT $1;
`;
        const { rows } = await this._db.queryAsync(sql, [limit]);
        return rows;
    }

    /** @param {Trans} trans @param {UsersHasItemTabsTable} userItemTab */
    async insertUserItemTabAsync(trans, userItemTab) {
        const sql = `
INSERT INTO users_has_item_tabs (
    user_id,
    tab_no,
    expires_at
)
VALUES ($1, $2, $3);
`;
        await trans.queryAsync(sql, [userItemTab.user_id, userItemTab.tab_no, userItemTab.expires_at]);
    }

    /** the shared item tabs the account does not have @param {Trans} trans @param {number} userId @param {{ tab_no: number, expires_at: bigint | null }[]} tabs @returns {Promise<number>} the rows inserted */
    async insertMissingUserItemTabsAsync(trans, userId, tabs) {
        const sql = `
INSERT INTO users_has_item_tabs (user_id, tab_no, expires_at)
SELECT $1, tab_no, expires_at
FROM unnest($2::int[], $3::bigint[]) AS t (tab_no, expires_at)
ON CONFLICT (user_id, tab_no) DO NOTHING
RETURNING user_id;
`;
        const { rows } = await trans.queryAsync(sql, [userId, tabs.map(tab => tab.tab_no), tabs.map(tab => tab.expires_at)]);
        return rows.length;
    }

    /** @param {Trans} trans @param {UsersHasMailsTable} userMail */
    async insertUserMailAsync(trans, userMail) {
        const sql = `
INSERT INTO users_has_mails (
    mail_id,
    user_id
)
VALUES ($1, $2);
`;
        await trans.queryAsync(sql, [userMail.mail_id, userMail.user_id]);
    }

    /** the mail in the mailbox of the char's account @param {bigint} charId @param {bigint} mailId @returns {Promise<TakeMailTable | null>} null = the box has no such mail */
    async selectUserMailToTakeAsync(charId, mailId) {
        const sql = `
SELECT
    m.id,
    m.charge_gold,
    m.expires_at,
    m.is_received
FROM users_has_chars o
    JOIN users_has_mails b ON b.user_id = o.user_id
    JOIN mails m ON m.id = b.mail_id
WHERE
    o.char_id = $1
    AND b.mail_id = $2;
`;
        const { rows } = await this._db.queryAsync(sql, [charId, mailId]);
        return rows[0] ?? null;
    }

    /** the family of the char's account @param {bigint} charId @returns {Promise<FamilyTable | null>} null = no such char */
    async selectUserFamilyAsync(charId) {
        const sql = `
SELECT
    u.family_id,
    u.family_name
FROM users_has_chars o
    JOIN users u ON u.id = o.user_id
WHERE
    o.char_id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows[0] ?? null;
    }

    /** the currencies of the char's account @param {bigint} charId @returns {Promise<UserWalletTable>} */
    async selectUserWalletAsync(charId) {
        const sql = `
SELECT
    u.nexon_cash,
    u.gold_2nd,
    u.payment_mileage
FROM users_has_chars o
    JOIN users u ON u.id = o.user_id
WHERE
    o.char_id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows[0];
    }

    /** @param {Trans} trans @param {UsersHasExpeditionMissionsTable} mission */
    async insertUserExpeditionMissionAsync(trans, mission) {
        await trans.queryAsync(
            "INSERT INTO users_has_expedition_missions (user_id, slot_no, mission_key, mission_state, ends_at, expedition_points, condition_keys) VALUES ($1, $2, $3, $4, $5, $6, $7);",
            [mission.user_id, mission.slot_no, mission.mission_key, mission.mission_state, mission.ends_at, mission.expedition_points, mission.condition_keys]);
    }

    /** @param {number} userId @returns {Promise<UsersHasExpeditionMissionsTable[]>} by slot */
    async selectUserExpeditionMissionsAsync(userId) {
        const sql = `
SELECT
    user_id,
    slot_no,
    mission_key,
    mission_state,
    ends_at,
    expedition_points,
    condition_keys
FROM users_has_expedition_missions
WHERE
    user_id = $1
ORDER BY slot_no;
`;
        const { rows } = await this._db.queryAsync(sql, [userId]);
        return rows;
    }

    /** @param {number} userId @returns {Promise<UsersTable>} */
    async selectUserByIdAsync(userId) {
        const sql = `
SELECT
    id, sn, family_id, family_name, second_password, wallet_gold, nexon_cash, gold_2nd, payment_mileage,
    expedition_level, expedition_exp, relic_points, relic_points_today, created_at, last_login_at, returned_at, cafe_type
FROM users
WHERE
    id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [userId]);
        if (rows.length === 0) throw new Error(`no user ${userId}`);
        return rows[0];
    }

    /** @param {number} userId @param {number} slot @returns {Promise<UsersHasExpeditionMissionsTable | null>} */
    async selectUserExpeditionMissionAsync(userId, slot) {
        const { rows } = await this._db.queryAsync("SELECT user_id, slot_no, mission_key, mission_state, ends_at, expedition_points, condition_keys FROM users_has_expedition_missions WHERE user_id = $1 AND slot_no = $2;", [userId, slot]);
        return rows[0] ?? null;
    }

    /** the slot's mission starts now under its member @param {Trans} trans @param {number} userId @param {number} slot @param {number} now unix ms @param {number} durationSec @param {number} points */
    async updateStartedExpeditionMissionAsync(trans, userId, slot, now, durationSec, points) {
        await trans.queryAsync(
            "UPDATE users_has_expedition_missions SET mission_state = 1, ends_at = $3, expedition_points = $4 WHERE user_id = $1 AND slot_no = $2;",
            [userId, slot, now + durationSec * 1000, points]);
    }

    async updateCollectedExpeditionMissionAsync(trans, userId, slot, nextMissionKey) {
        await trans.queryAsync(
            "UPDATE users_has_expedition_missions SET mission_state = 0, mission_key = $3, ends_at = NULL, expedition_points = 0 WHERE user_id = $1 AND slot_no = $2;",
            [userId, slot, nextMissionKey]);
    }

    async selectUserCharIdsAsync(trans, userId) {
        const { rows } = await trans.queryAsync("SELECT char_id FROM users_has_chars WHERE user_id = $1;", [userId]);
        return rows.map(row => row.char_id);
    }

    /** @param {Trans} trans @param {number} userId @param {number} catalogId @param {bigint} ownerCharId @param {number} now unix ms */
    async insertDressItemAsync(trans, userId, catalogId, ownerCharId, now) {
        await trans.queryAsync(
            "INSERT INTO users_has_dress_items (user_id, catalog_id, owner_char_id, granted_at) VALUES ($1, $2, $3, $4) ON CONFLICT DO NOTHING;",
            [userId, catalogId, ownerCharId, now]);
    }

    /** @param {number} userId @returns {Promise<Map<number, bigint[]>>} catalog id -> its owner char ids in grant order */
    async selectUserDressOwnersAsync(userId) {
        const { rows } = await this._db.queryAsync("SELECT catalog_id, owner_char_id FROM users_has_dress_items WHERE user_id = $1 ORDER BY catalog_id, granted_at, owner_char_id;", [userId]);
        const owners = new Map();
        for (const row of rows) {
            if (!owners.has(row.catalog_id)) owners.set(row.catalog_id, []);
            owners.get(row.catalog_id).push(row.owner_char_id);
        }
        return owners;
    }
}

