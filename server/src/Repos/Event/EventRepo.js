import { EventSchema } from "../../Models/Activity/EventSchema.js";
/** @import { Db, Trans } from "../Db/Db.js" */
/** @import { CfgActivityPeriodsTable } from "./Tables/CfgActivityPeriodsTable.js" */
/** @import { EventFeedingStatsTable } from "./Tables/EventFeedingStatsTable.js" */
/** @import { EventAttendanceRaceHistoriesTable } from "./Tables/EventAttendanceRaceHistoriesTable.js" */
/** @import { EventBattlePassHistoriesTable } from "./Tables/EventBattlePassHistoriesTable.js" */
/** @import { EventBattlePassStatsTable } from "./Tables/EventBattlePassStatsTable.js" */
/** @import { EventVendingStatsTable } from "./Tables/EventVendingStatsTable.js" */

/*
 * Events: one schema per event (event_vending, event_feeding, event_battle_pass, event_attendance_race; each with its histories and stats) and the
 * activity periods. The cfg is read once at start and answered from memory (a GM write of the periods reads them again); the player progress
 * is read per call.
 */
export class EventRepo {
    /** @param {Db} db */
    constructor(db) {
        this._db = db;
        this._data = {};
    }

    clearCache() {
        this._data = {};
    }

    /** every activity period @returns {Promise<CfgActivityPeriodsTable[]>} by activity, then by start */
    async selectActivityPeriodsAsync() {
        if (this._data.activityPeriods) return this._data.activityPeriods;
        const sql = `
SELECT
    period_id,
    activity_key,
    db3_id,
    started_at,
    ended_at,
    reward_ended_at
FROM cfg_activity_periods
ORDER BY activity_key, started_at, period_id;
`;
        const { rows } = await this._db.queryAsync(sql);
        this._data.activityPeriods = rows;
        return rows;
    }

    /** a new activity period @param {Trans} trans @param {Omit<CfgActivityPeriodsTable, "period_id">} period @returns {Promise<CfgActivityPeriodsTable>} */
    async insertActivityPeriodAsync(trans, period) {
        const sql = `
INSERT INTO cfg_activity_periods (activity_key, db3_id, started_at, ended_at, reward_ended_at)
VALUES ($1, $2, $3, $4, $5)
RETURNING
    period_id,
    activity_key,
    db3_id,
    started_at,
    ended_at,
    reward_ended_at;
`;
        const { rows } = await trans.queryAsync(sql, [period.activity_key, period.db3_id, period.started_at, period.ended_at, period.reward_ended_at]);
        return rows[0];
    }

    /** an activity period changed @param {Trans} trans @param {CfgActivityPeriodsTable} period @returns {Promise<CfgActivityPeriodsTable | null>} null = no such period */
    async updateActivityPeriodAsync(trans, period) {
        const sql = `
UPDATE cfg_activity_periods
SET
    activity_key = $2,
    db3_id = $3,
    started_at = $4,
    ended_at = $5,
    reward_ended_at = $6
WHERE
    period_id = $1
RETURNING
    period_id,
    activity_key,
    db3_id,
    started_at,
    ended_at,
    reward_ended_at;
`;
        const { rows } = await trans.queryAsync(sql, [period.period_id, period.activity_key, period.db3_id, period.started_at, period.ended_at, period.reward_ended_at]);
        return rows[0] ?? null;
    }

    /** an activity period gone @param {Trans} trans @param {number} periodId @returns {Promise<boolean>} false = no such period */
    async deleteActivityPeriodAsync(trans, periodId) {
        const sql = `
DELETE FROM cfg_activity_periods
WHERE
    period_id = $1
RETURNING
    period_id;
`;
        const { rows } = await trans.queryAsync(sql, [periodId]);
        return rows.length > 0;
    }

    /** the tables of an event schema @param {string} eventSchema one of EventSchema.ALL @returns {Promise<string[]>} by name */
    async selectEventTableNamesAsync(eventSchema) {
        const sql = `
SELECT
    table_name
FROM information_schema.tables
WHERE
    table_schema = $1
    AND table_type = 'BASE TABLE'
ORDER BY table_name;
`;
        const { rows } = await this._db.queryAsync(sql, [eventSchema]);
        return rows.map(row => row.table_name);
    }

    /** every row of the tables gone, in one statement @param {Trans} trans @param {string} eventSchema @param {string[]} tableNames of the schema */
    async deleteEventTableRowsAsync(trans, eventSchema, tableNames) {
        if (tableNames.length === 0) return;
        await trans.queryAsync(`TRUNCATE ${tableNames.map(tableName => `${eventSchema}.${tableName}`).join(", ")};`);
    }

    /** the histories of the char's account in a pass @param {bigint} charId @param {number} passId @returns {Promise<EventBattlePassHistoriesTable[]>} in history order */
    async selectBattlePassHistoriesAsync(charId, passId) {
        const sql = `
SELECT
    history_id,
    user_id,
    char_id,
    db3_id,
    action,
    target_id,
    amount,
    occurred_at
FROM event_battle_pass.histories
WHERE
    user_id = (
        SELECT
            o.user_id
        FROM users_has_chars o
        WHERE
            o.char_id = $1
    )
    AND db3_id = $2
ORDER BY history_id;
`;
        const { rows } = await this._db.queryAsync(sql, [charId, passId]);
        return rows;
    }

    /** the missions of a pass of the char's account @param {bigint} charId @param {number} passId @returns {Promise<EventBattlePassStatsTable[]>} */
    async selectBattlePassStatsAsync(charId, passId) {
        const sql = `
SELECT
    user_id,
    pass_id,
    mission_id,
    progress,
    cleared_count,
    period_count
FROM event_battle_pass.stats
WHERE
    user_id = (
        SELECT
            o.user_id
        FROM users_has_chars o
        WHERE
            o.char_id = $1
    )
    AND pass_id = $2;
`;
        const { rows } = await this._db.queryAsync(sql, [charId, passId]);
        return rows;
    }

    /**
     * @param {number} userId
     * @param {number} eventId
     * @returns {Promise<EventFeedingStatsTable | undefined>} no row = the account has not fed yet
     */
    async selectFeedingStatsAsync(userId, eventId) {
        const sql = `
SELECT
    user_id,
    event_id,
    fed_count
FROM event_feeding.stats
WHERE
    user_id = $1
    AND event_id = $2;
`;
        const { rows } = await this._db.queryAsync(sql, [userId, eventId]);
        return rows[0];
    }

    /** the char's progress per mission group of a vending event @param {bigint} charId @param {number} eventId @returns {Promise<EventVendingStatsTable[]>} by group */
    async selectVendingStatsAsync(charId, eventId) {
        const sql = `
SELECT
    char_id,
    event_id,
    mission_group_id,
    progress
FROM event_vending.stats
WHERE
    char_id = $1
    AND event_id = $2
ORDER BY mission_group_id;
`;
        const { rows } = await this._db.queryAsync(sql, [charId, eventId]);
        return rows;
    }

    /** the attendance race histories of the char's account in a version (its sheet and chance uses) @param {bigint} charId @param {number} eventVersion @returns {Promise<EventAttendanceRaceHistoriesTable[]>} by history */
    async selectAttendanceRaceHistoriesAsync(charId, eventVersion) {
        const sql = `
SELECT
    history_id,
    user_id,
    char_id,
    db3_id,
    action,
    target_id,
    amount,
    occurred_at
FROM event_attendance_race.histories
WHERE
    user_id = (
        SELECT
            user_id
        FROM users_has_chars
        WHERE
            char_id = $1
    )
    AND db3_id = $2
ORDER BY history_id;
`;
        const { rows } = await this._db.queryAsync(sql, [charId, eventVersion]);
        return rows;
    }

    /** new histories of the battle pass, in one statement @param {Trans} trans @param {Omit<EventBattlePassHistoriesTable, "history_id">[]} rows */
    async insertBattlePassHistoriesAsync(trans, rows) {
        await EventRepo._insertHistoriesAsync(trans, EventSchema.BATTLE_PASS, rows);
    }

    /** the accounts' missions of a pass, new rows or the old ones changed, in one statement @param {Trans} trans @param {EventBattlePassStatsTable[]} rows */
    async upsertBattlePassStatsAsync(trans, rows) {
        const sql = `
INSERT INTO event_battle_pass.stats (user_id, pass_id, mission_id, progress, cleared_count, period_count)
SELECT
    *
FROM unnest($1::int[], $2::int[], $3::int[], $4::int[], $5::int[], $6::int[])
ON CONFLICT (user_id, pass_id, mission_id) DO UPDATE
SET
    progress = excluded.progress,
    cleared_count = excluded.cleared_count,
    period_count = excluded.period_count;
`;
        await trans.queryAsync(sql, [
            rows.map(row => row.user_id),
            rows.map(row => row.pass_id),
            rows.map(row => row.mission_id),
            rows.map(row => row.progress),
            rows.map(row => row.cleared_count),
            rows.map(row => row.period_count),
        ]);
    }

    /** new histories of the attendance race, in one statement @param {Trans} trans @param {Omit<EventAttendanceRaceHistoriesTable, "history_id">[]} rows */
    async insertAttendanceRaceHistoriesAsync(trans, rows) {
        await EventRepo._insertHistoriesAsync(trans, EventSchema.ATTENDANCE_RACE, rows);
    }

    // rows into <eventSchema>.histories (every event schema has the same histories columns)
    static async _insertHistoriesAsync(trans, eventSchema, rows) {
        const sql = `
INSERT INTO ${eventSchema}.histories (user_id, char_id, db3_id, action, target_id, amount, occurred_at)
SELECT
    *
FROM unnest($1::int[], $2::bigint[], $3::int[], $4::text[], $5::int[], $6::int[], $7::bigint[]);
`;
        await trans.queryAsync(sql, [
            rows.map(row => row.user_id),
            rows.map(row => row.char_id),
            rows.map(row => row.db3_id),
            rows.map(row => row.action),
            rows.map(row => row.target_id),
            rows.map(row => row.amount),
            rows.map(row => row.occurred_at),
        ]);
    }
}
