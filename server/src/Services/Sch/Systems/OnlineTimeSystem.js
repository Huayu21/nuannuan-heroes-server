import { AttendanceRaceBattleActivity } from "../../../Models/Activity/Battle/AttendanceRaceBattleActivity.js";
import { TagManager } from "../../../Models/TagManager.js";
import { tableCharId } from "../../../Models/Char/Ids.js";
import { ActivityPeriodHandler } from "../../../Handlers/ActivityPeriodHandler.js";
import { EventHandler } from "../../../Handlers/EventHandler.js";

/*
 * The accounts' online time: every minute (and once more at the moment an account's attendance race time reaches the race version's
 * DelaySec inside the minute) every account gets the in-world time its chars spent since the last run (WorldTopic.takeInWorldMs: real time
 * in the world, nothing at the char select or offline) added to today's time in the world (activity_day.user_online_stats) and, while a
 * race period runs, to today's attendance race time (activity_day.attendance_race_stats), every account read first and written in one
 * transaction. An account whose race time reaches DelaySec in a run gets its race (208) pushed to its char online after the commit.
 */
export class OnlineTimeSystem {
    static MINUTE_MS = 60000;
    static SECOND_MS = 1000n;
    static NO_PLAYED_MS = 0n;
    static NO_TIMER = null;

    constructor({ logger, runtime, db, userRepo, eventRepo, activityRepo, db3Repo, worldTopic }) {
        this._logger = logger;
        this._runtime = runtime;
        this._db = db;
        this._userRepo = userRepo;
        this._eventRepo = eventRepo;
        this._activityRepo = activityRepo;
        this._db3Repo = db3Repo;
        this._worldTopic = worldTopic;
        this._isRuleLogged = false;
        // the runs one after another (the minute tick and the completion timer share the in-world time)
        this._runs = Promise.resolve();
        this._cancelCompletionRun = OnlineTimeSystem.NO_TIMER;
    }

    /** the minute tick @param {number} now unix ms of the tick */
    async runAsync(now) {
        await this._queueRunAsync(now);
    }

    _queueRunAsync(now) {
        this._runs = this._runs.then(() => this._runOnceAsync(now));
        return this._runs;
    }

    async _runOnceAsync(now) {
        const O = OnlineTimeSystem;
        let period = null;
        let done = [];
        let nextCompletionMs = null;
        try {
            const takenMsByCharId = this._worldTopic.takeInWorldMs(now);
            period = await ActivityPeriodHandler.runningPeriodAsync({ logger: this._logger, eventRepo: this._eventRepo }, AttendanceRaceBattleActivity.KEY, now);
            const onlineCharIds = [];
            for (const sn of this._worldTopic.pickedSns()) {
                const charId = this._worldTopic.session(sn).charId;
                if (charId !== null) onlineCharIds.push(charId);
            }
            const userIdByCharId = new Map();
            const charIds = [...new Set([...takenMsByCharId.keys(), ...onlineCharIds])];
            const tableCharIdOf = new Map(charIds.map(charId => [charId, tableCharId(charId)]));
            if (charIds.length > 0) {
                const userChars = await this._userRepo.selectUserCharsByCharIdsAsync([...tableCharIdOf.values()]);
                for (const userChar of userChars) userIdByCharId.set(String(userChar.char_id), userChar.user_id);
            }
            const userIdOf = charId => userIdByCharId.get(tableCharIdOf.get(charId).toString());
            const takenMsByUser = new Map();
            for (const [charId, ms] of takenMsByCharId) {
                const userId = userIdOf(charId);
                if (userId === undefined) continue;
                takenMsByUser.set(userId, (takenMsByUser.has(userId) ? takenMsByUser.get(userId) : 0n) + BigInt(ms));
            }
            const onlineCharIdOfUser = new Map();
            for (const charId of onlineCharIds) {
                const userId = userIdOf(charId);
                if (userId !== undefined && !onlineCharIdOfUser.has(userId)) onlineCharIdOfUser.set(userId, charId);
            }
            const takenUserIds = [...takenMsByUser.keys()];
            const onlineOf = new Map((await this._activityRepo.selectUserOnlineStatsOfUsersAsync(takenUserIds)).map(row => [row.user_id, BigInt(row.online_ms)]));
            const onlineRows = takenUserIds.map(userId => ({ user_id: userId, online_ms: (onlineOf.has(userId) ? onlineOf.get(userId) : O.NO_PLAYED_MS) + takenMsByUser.get(userId) }));
            let raceRows = [];
            if (period !== null) {
                const version = (await this._db3Repo.selectAttendanceRaceVersionsAsync()).find(row => row.event_version === period.db3_id);
                if (version === undefined) throw new Error(`attendance race ${period.db3_id} is not in AttendanceRaceVersionInfo`);
                const userIds = [...new Set([...takenUserIds, ...onlineCharIdOfUser.keys()])];
                const playedOf = new Map((await this._activityRepo.selectAttendanceRaceStatsOfUsersAsync(userIds, period.db3_id)).map(row => [row.user_id, BigInt(row.played_ms)]));
                const delayMs = BigInt(version.delay_seconds) * O.SECOND_MS;
                const playedBeforeOf = userId => (playedOf.has(userId) ? playedOf.get(userId) : O.NO_PLAYED_MS);
                raceRows = takenUserIds.map(userId => ({ user_id: userId, event_version: period.db3_id, played_ms: playedBeforeOf(userId) + takenMsByUser.get(userId) }));
                done = raceRows.filter(row => row.played_ms >= delayMs && playedBeforeOf(row.user_id) < delayMs && onlineCharIdOfUser.has(row.user_id)).map(row => onlineCharIdOfUser.get(row.user_id));
                const playedAfterOf = new Map(raceRows.map(row => [row.user_id, row.played_ms]));
                for (const userId of onlineCharIdOfUser.keys()) {
                    const left = delayMs - (playedAfterOf.has(userId) ? playedAfterOf.get(userId) : playedBeforeOf(userId));
                    if (left > 0n && left <= BigInt(O.MINUTE_MS) && (nextCompletionMs === null || Number(left) < nextCompletionMs)) nextCompletionMs = Number(left);
                }
                if (!this._isRuleLogged && takenUserIds.length > 0) {
                    this._isRuleLogged = true;
                    this._logger.log(`rule: attendance race ${period.db3_id} online time = the real in-world time of the account's chars (the char select and offline not counted), added every minute and at the moment DelaySec is reached`);
                    this._logger.log(`guessed: attendance race ${period.db3_id} online time counts for every account (the race version's LevelLimit is not applied)`);
                }
            }
            if (onlineRows.length > 0) {
                const trans = await this._db.beginAsync();
                try {
                    await this._activityRepo.upsertUserOnlineStatsAsync(trans, onlineRows);
                    if (raceRows.length > 0) await this._activityRepo.upsertAttendanceRaceStatsAsync(trans, raceRows);
                    await trans.commitAsync();
                } catch (error) {
                    await trans.rollbackAsync();
                    throw error;
                }
            }
        } catch (error) {
            this._logger.logError("online time system: run dropped", error);
            return;
        }
        this._scheduleCompletionRun(nextCompletionMs);
        if (done.length === 0) return;
        const AttendanceRace = TagManager.AttendanceRace;
        const deps = { logger: this._logger, eventRepo: this._eventRepo, activityRepo: this._activityRepo, db3Repo: this._db3Repo };
        const snOf = this._worldTopic.onlineSnsOf(done);
        for (const charId of done) {
            if (!snOf.has(charId)) continue;
            try {
                const race = await EventHandler.attendanceRaceAsync(deps, tableCharId(charId), period, now);
                this._logger.log(`rule: attendance race ${period.db3_id} online time done today, the race (208) pushed to char ${charId}`);
                this._worldTopic.pushWorld(snOf.get(charId), [AttendanceRace.serialize(race, await this._db3Repo.selectAttendanceRaceVersionsAsync())], String(TagManager.tagOf(AttendanceRace)));
            } catch (error) {
                this._logger.logError(`online time system: race push of char ${charId} failed`, error);
            }
        }
    }

    // one more run at the moment the first account online reaches DelaySec before the next minute tick; null = none this minute
    _scheduleCompletionRun(leftMs) {
        if (this._cancelCompletionRun !== OnlineTimeSystem.NO_TIMER) this._cancelCompletionRun();
        this._cancelCompletionRun = OnlineTimeSystem.NO_TIMER;
        if (leftMs === null) return;
        this._cancelCompletionRun = this._runtime.after(leftMs, () => {
            this._cancelCompletionRun = OnlineTimeSystem.NO_TIMER;
            this._queueRunAsync(this._runtime.nowUnixMs()).catch(error => this._logger.logError("online time system: completion run failed", error));
        });
    }
}
