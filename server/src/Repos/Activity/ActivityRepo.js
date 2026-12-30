import { Activity } from "../../Models/Activity/Activity.js";
/** @import { Db, Trans } from "../Db/Db.js" */
/** @import { CharsHasShopInfosTable } from "./Tables/CharsHasShopInfosTable.js" */
/** @import { CharsHasQuestsTable } from "./Tables/CharsHasQuestsTable.js" */
/** @import { CharCountsTable } from "./Tables/CharCountsTable.js" */
/** @import { CharVvipGrantsTable } from "./Tables/CharVvipGrantsTable.js" */
/** @import { AttendanceRaceStatsTable } from "./Tables/AttendanceRaceStatsTable.js" */
/** @import { UserOnlineStatsTable } from "./Tables/UserOnlineStatsTable.js" */
/** @import { UsersHasEventNotifyItemsTable } from "./Tables/UsersHasEventNotifyItemsTable.js" */

// The activity schemas (activity_day, activity_week, activity_month, activity_other): what a char did, counts only. A call names its schema
// with an Activity constant.
export class ActivityRepo {
    // the columns of char_counts in each schema that has the table, with the value a new row gets in the columns a write is not about
    static CHAR_COUNT_COLUMNS = Object.freeze({
        [Activity.DAY]: Object.freeze({ core_boost_used_count: 0, guild_attendance_gp: null }),
        [Activity.WEEK]: Object.freeze({ core_boost_used_count: 0 }),
    });

    /** @param {Db} db the tables */
    constructor(db) {
        this._db = db;
    }

    /** the tables of an activity schema @param {string} activity @returns {Promise<string[]>} by name */
    async selectTableNamesAsync(activity) {
        const sql = `
SELECT
    table_name
FROM information_schema.tables
WHERE
    table_schema = $1
    AND table_type = 'BASE TABLE'
ORDER BY table_name;
`;
        const { rows } = await this._db.queryAsync(sql, [activity]);
        return rows.map(row => row.table_name);
    }

    /** every row of the tables gone, in one statement @param {Trans} trans @param {string} activity @param {string[]} tableNames of the schema */
    async deleteActivityTableRowsAsync(trans, activity, tableNames) {
        if (tableNames.length === 0) return;
        await trans.queryAsync(`TRUNCATE ${tableNames.map(tableName => `${activity}.${tableName}`).join(", ")};`);
    }

    /** what the char bought of a ShopInfo.ID, null = nothing @param {string} activity @param {bigint} charId @param {number} shopInfoId @returns {Promise<CharsHasShopInfosTable | null>} */
    async selectCharShopInfoAsync(activity, charId, shopInfoId) {
        const sql = `
SELECT
    char_id,
    shop_info_id,
    bought_count
FROM ${activity}.chars_has_shop_infos
WHERE
    char_id = $1
    AND shop_info_id = $2;
`;
        const { rows } = await this._db.queryAsync(sql, [charId, shopInfoId]);
        return rows[0] ?? null;
    }

    /** the char's count of the ShopInfo.ID, a new row or the old one changed @param {Trans} trans @param {string} activity @param {CharsHasShopInfosTable} purchase */
    async insertCharShopInfoAsync(trans, activity, purchase) {
        const sql = `
INSERT INTO ${activity}.chars_has_shop_infos (
    char_id,
    shop_info_id,
    bought_count
)
VALUES ($1, $2, $3)
ON CONFLICT (char_id, shop_info_id) DO UPDATE SET
    bought_count = EXCLUDED.bought_count;
`;
        await trans.queryAsync(sql, [purchase.char_id, purchase.shop_info_id, purchase.bought_count]);
    }

    /** the char's plain counts, null = none yet (every count 0) @param {string} activity @param {bigint} charId @returns {Promise<CharCountsTable | null>} */
    async selectCharCountsAsync(activity, charId) {
        const sql = `
SELECT
    char_id,
    ${Object.keys(ActivityRepo._charCountColumnsOf(activity)).join(",\n    ")}
FROM ${activity}.char_counts
WHERE
    char_id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows[0] ?? null;
    }

    /** the char's core boost uses grown by usedCount, a new row when it has none @param {Trans} trans @param {string} activity @param {bigint} charId @param {number} usedCount */
    async upsertCharCoreBoostUsedCountAsync(trans, activity, charId, usedCount) {
        await this._upsertCharCountAsync(trans, activity, charId, "core_boost_used_count", usedCount, `${activity}.char_counts.core_boost_used_count + EXCLUDED.core_boost_used_count`);
    }

    /** the GP the char's guild attendance gave, a new row when it has none @param {Trans} trans @param {string} activity @param {bigint} charId @param {number} attendanceGp */
    async upsertCharGuildAttendanceGpAsync(trans, activity, charId, attendanceGp) {
        await this._upsertCharCountAsync(trans, activity, charId, "guild_attendance_gp", attendanceGp, "EXCLUDED.guild_attendance_gp");
    }

    // one column of char_counts written (updatedValueSql on an existing row); a new row writes every column of the schema
    async _upsertCharCountAsync(trans, activity, charId, writtenColumn, value, updatedValueSql) {
        const newRow = ActivityRepo._charCountColumnsOf(activity);
        if (!Object.hasOwn(newRow, writtenColumn)) throw new Error(`${activity}.char_counts has no ${writtenColumn}`);
        const columns = Object.keys(newRow);
        const values = columns.map(column => (column === writtenColumn ? value : newRow[column]));
        const sql = `
INSERT INTO ${activity}.char_counts (
    char_id,
    ${columns.join(",\n    ")}
)
VALUES ($1, ${columns.map((column, index) => `$${index + 2}`).join(", ")})
ON CONFLICT (char_id) DO UPDATE SET
    ${writtenColumn} = ${updatedValueSql};
`;
        await trans.queryAsync(sql, [charId, ...values]);
    }

    static _charCountColumnsOf(activity) {
        const columns = ActivityRepo.CHAR_COUNT_COLUMNS[activity];
        if (columns === undefined) throw new Error(`${activity} has no char_counts`);
        return columns;
    }

    /** the quests the char played @param {string} activity @param {bigint} charId @returns {Promise<CharsHasQuestsTable[]>} */
    async selectCharQuestsAsync(activity, charId) {
        const sql = `
SELECT
    char_id,
    quest_key,
    play_count
FROM ${activity}.chars_has_quests
WHERE
    char_id = $1;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** the quests the chars played @param {string} activity @param {bigint[]} charIds @returns {Promise<CharsHasQuestsTable[]>} by char id, quest key */
    async selectCharQuestsByCharIdsAsync(activity, charIds) {
        if (charIds.length === 0) return [];
        const sql = `
SELECT
    char_id,
    quest_key,
    play_count
FROM ${activity}.chars_has_quests
WHERE
    char_id = ANY($1::bigint[])
ORDER BY char_id, quest_key;
`;
        const { rows } = await this._db.queryAsync(sql, [charIds]);
        return rows;
    }

    /** the VVIP service grants of the chars today (activity_day), a char without a row has none @param {bigint[]} charIds @returns {Promise<CharVvipGrantsTable[]>} */
    async selectCharVvipGrantsAsync(charIds) {
        const sql = `
SELECT
    char_id,
    day_granted_at,
    fatigue_topped_up_at
FROM ${Activity.DAY}.char_vvip_grants
WHERE
    char_id = ANY($1::bigint[]);
`;
        const { rows } = await this._db.queryAsync(sql, [charIds]);
        return rows;
    }

    /**
     * the attendance race of the char's account today (activity_day) in a version
     * @param {bigint} charId @param {number} eventVersion @returns {Promise<AttendanceRaceStatsTable | undefined>} no row = nothing played today
     */
    async selectAttendanceRaceStatsAsync(charId, eventVersion) {
        const sql = `
SELECT
    user_id,
    event_version,
    played_ms
FROM ${Activity.DAY}.attendance_race_stats
WHERE
    user_id = (
        SELECT
            user_id
        FROM users_has_chars
        WHERE
            char_id = $1
    )
    AND event_version = $2;
`;
        const { rows } = await this._db.queryAsync(sql, [charId, eventVersion]);
        return rows[0];
    }

    /**
     * the accounts' attendance race today in a version (activity_day.attendance_race_stats)
     * @param {number[]} userIds @param {number} eventVersion @returns {Promise<AttendanceRaceStatsTable[]>} no row = nothing played today
     */
    async selectAttendanceRaceStatsOfUsersAsync(userIds, eventVersion) {
        const sql = `
SELECT
    user_id,
    event_version,
    played_ms
FROM ${Activity.DAY}.attendance_race_stats
WHERE
    user_id = ANY($1::int[])
    AND event_version = $2;
`;
        const { rows } = await this._db.queryAsync(sql, [userIds, eventVersion]);
        return rows;
    }

    /** the accounts' attendance race today (activity_day), new rows or the old ones changed, in one statement @param {Trans} trans @param {AttendanceRaceStatsTable[]} rows */
    async upsertAttendanceRaceStatsAsync(trans, rows) {
        const sql = `
INSERT INTO ${Activity.DAY}.attendance_race_stats (user_id, event_version, played_ms)
SELECT
    *
FROM unnest($1::int[], $2::int[], $3::bigint[])
ON CONFLICT (user_id, event_version) DO UPDATE
SET
    played_ms = excluded.played_ms;
`;
        await trans.queryAsync(sql, [
            rows.map(row => row.user_id),
            rows.map(row => row.event_version),
            rows.map(row => row.played_ms),
        ]);
    }

    /** the account of the char's time in the world today (activity_day), null = none yet @param {bigint} charId @returns {Promise<UserOnlineStatsTable | null>} */
    async selectUserOnlineStatOfCharAsync(charId) {
        const sql = `
SELECT
    user_id,
    online_ms
FROM ${Activity.DAY}.user_online_stats
WHERE
    user_id = (
        SELECT
            user_id
        FROM users_has_chars
        WHERE
            char_id = $1
    );
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows[0] ?? null;
    }

    /** the accounts' time in the world today (activity_day) @param {number[]} userIds @returns {Promise<UserOnlineStatsTable[]>} no row = 0 ms */
    async selectUserOnlineStatsOfUsersAsync(userIds) {
        const sql = `
SELECT
    user_id,
    online_ms
FROM ${Activity.DAY}.user_online_stats
WHERE
    user_id = ANY($1::int[]);
`;
        const { rows } = await this._db.queryAsync(sql, [userIds]);
        return rows;
    }

    /** the accounts' time in the world today (activity_day), new rows or the old ones changed, in one statement @param {Trans} trans @param {UserOnlineStatsTable[]} rows */
    async upsertUserOnlineStatsAsync(trans, rows) {
        const sql = `
INSERT INTO ${Activity.DAY}.user_online_stats (user_id, online_ms)
SELECT
    *
FROM unnest($1::int[], $2::bigint[])
ON CONFLICT (user_id) DO UPDATE
SET
    online_ms = excluded.online_ms;
`;
        await trans.queryAsync(sql, [rows.map(row => row.user_id), rows.map(row => row.online_ms)]);
    }

    /**
     * what the account of the char acquired of event notify items since the schema was last reset
     * @param {string} activity @param {bigint} charId @returns {Promise<UsersHasEventNotifyItemsTable[]>} no row = nothing acquired
     */
    async selectUserEventNotifyItemsOfCharAsync(activity, charId) {
        const sql = `
SELECT
    user_id,
    event_item_id,
    acquired_count
FROM ${activity}.users_has_event_notify_items
WHERE
    user_id = (
        SELECT
            user_id
        FROM users_has_chars
        WHERE
            char_id = $1
    )
ORDER BY event_item_id;
`;
        const { rows } = await this._db.queryAsync(sql, [charId]);
        return rows;
    }

    /** the accounts' acquired counts of event notify items, new rows or the old ones changed, in one statement @param {Trans} trans @param {string} activity @param {UsersHasEventNotifyItemsTable[]} rows */
    async upsertUserEventNotifyItemsAsync(trans, activity, rows) {
        const sql = `
INSERT INTO ${activity}.users_has_event_notify_items (user_id, event_item_id, acquired_count)
SELECT
    *
FROM unnest($1::int[], $2::int[], $3::int[])
ON CONFLICT (user_id, event_item_id) DO UPDATE
SET
    acquired_count = excluded.acquired_count;
`;
        await trans.queryAsync(sql, [rows.map(row => row.user_id), rows.map(row => row.event_item_id), rows.map(row => row.acquired_count)]);
    }

    /** the chars' VVIP service grants today (activity_day), new rows or the old ones changed, in one statement @param {Trans} trans @param {CharVvipGrantsTable[]} rows */
    async upsertCharVvipGrantsAsync(trans, rows) {
        const sql = `
INSERT INTO ${Activity.DAY}.char_vvip_grants (char_id, day_granted_at, fatigue_topped_up_at)
SELECT
    *
FROM unnest($1::bigint[], $2::bigint[], $3::bigint[])
ON CONFLICT (char_id) DO UPDATE
SET
    day_granted_at = excluded.day_granted_at,
    fatigue_topped_up_at = excluded.fatigue_topped_up_at;
`;
        await trans.queryAsync(sql, [
            rows.map(row => row.char_id),
            rows.map(row => row.day_granted_at),
            rows.map(row => row.fatigue_topped_up_at),
        ]);
    }
}
