import { BattleCompletedEv } from "../Evs/BattleCompletedEv.js";
import { CharLoggedInEv } from "../Evs/CharLoggedInEv.js";
import { AttendanceRaceBattleActivity } from "../../../Models/Activity/Battle/AttendanceRaceBattleActivity.js";
import { AttendanceRaceSheet } from "../../../Models/Activity/AttendanceRaceSheet.js";
import { TagManager } from "../../../Models/TagManager.js";
import { tableCharId } from "../../../Models/Char/Ids.js";
import { ActivityPeriodHandler } from "../../../Handlers/ActivityPeriodHandler.js";
import { EventHandler } from "../../../Handlers/EventHandler.js";

/*
 * The attendance race's part of the events of a tick, while a race period runs at the event's occurredAt.
 * A world load: the account's sheet gets its login of that race day (event_attendance_race.histories, one login a race day), every login of
 * the tick read first and written in one transaction; after the commit the chars online get their race (208).
 * A won battle: no rule of it is wired, so a running one does nothing more (no transaction).
 */
export class AttendanceRaceSystem {
    static NO_TARGET = null;

    constructor({ logger, db, userRepo, eventRepo, activityRepo, db3Repo, worldTopic }) {
        this._logger = logger;
        this._db = db;
        this._userRepo = userRepo;
        this._eventRepo = eventRepo;
        this._activityRepo = activityRepo;
        this._db3Repo = db3Repo;
        this._worldTopic = worldTopic;
    }

    /** @param {object[]} evs every event of the tick */
    async runAsync(evs) {
        await this._loginsAsync(evs.filter(ev => ev instanceof CharLoggedInEv));
        await this._battlesAsync(evs.filter(ev => ev instanceof BattleCompletedEv));
    }

    async _loginsAsync(logins) {
        if (logins.length === 0) return;
        const written = [];
        try {
            const periodDeps = { logger: this._logger, eventRepo: this._eventRepo };
            const versions = await this._db3Repo.selectAttendanceRaceVersionsAsync();
            // user id + race version -> the login planned this tick (the first world load of the account wins)
            const plannedByAccount = new Map();
            for (const ev of logins) {
                const period = await ActivityPeriodHandler.runningPeriodAsync(periodDeps, AttendanceRaceBattleActivity.KEY, ev.occurredAt);
                if (period === null) continue;
                const charId = tableCharId(ev.charId);
                const userChar = await this._userRepo.selectUserCharAsync(charId);
                if (userChar === null) continue;
                const version = versions.find(row => row.event_version === period.db3_id);
                if (version === undefined) throw new Error(`attendance race ${period.db3_id} is not in AttendanceRaceVersionInfo`);
                const key = `${userChar.user_id}|${period.db3_id}`;
                if (plannedByAccount.has(key)) continue;
                const histories = await this._eventRepo.selectAttendanceRaceHistoriesAsync(charId, period.db3_id);
                if (AttendanceRaceSheet.isLoggedInToday(histories, Number(period.started_at), version.period_minutes, ev.occurredAt)) continue;
                plannedByAccount.set(key, {
                    charId: ev.charId, period,
                    row: {
                        user_id: userChar.user_id, char_id: charId, db3_id: period.db3_id, action: AttendanceRaceSheet.LOGIN, target_id: AttendanceRaceSystem.NO_TARGET,
                        amount: AttendanceRaceSheet.ONCE, occurred_at: BigInt(ev.occurredAt),
                    },
                });
            }
            const planned = [...plannedByAccount.values()];
            if (planned.length === 0) return;
            const trans = await this._db.beginAsync();
            try {
                await this._eventRepo.insertAttendanceRaceHistoriesAsync(trans, planned.map(entry => entry.row));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            written.push(...planned);
        } catch (error) {
            this._logger.logError(`the attendance race system: ${logins.length} world load event(s) dropped`, error);
            return;
        }
        this._logger.log(`rule: attendance race login of ${written.length} account(s) written on their race day`);
        await this._pushRacesAsync(written);
    }

    // the race of every char online among the entries (208), as it stands after the write
    async _pushRacesAsync(entries) {
        const AttendanceRace = TagManager.AttendanceRace;
        const deps = { logger: this._logger, eventRepo: this._eventRepo, activityRepo: this._activityRepo, db3Repo: this._db3Repo };
        const snOf = this._worldTopic.onlineSnsOf(entries.map(entry => entry.charId));
        for (const entry of entries) {
            if (!snOf.has(entry.charId)) continue;
            try {
                const now = Number(entry.row.occurred_at);
                const race = await EventHandler.attendanceRaceAsync(deps, tableCharId(entry.charId), entry.period, now);
                this._logger.log(`guessed: the race (208) is pushed again after its login of the race day is written (char ${entry.charId})`);
                this._worldTopic.pushWorld(snOf.get(entry.charId), [AttendanceRace.serialize(race, await this._db3Repo.selectAttendanceRaceVersionsAsync())], String(TagManager.tagOf(AttendanceRace)));
            } catch (error) {
                this._logger.logError(`the attendance race system: race push of char ${entry.charId} failed`, error);
            }
        }
    }

    async _battlesAsync(completed) {
        if (completed.length === 0) return;
        try {
            const deps = { db3Repo: this._db3Repo, eventRepo: this._eventRepo };
            const running = [];
            for (const ev of completed) if (await AttendanceRaceBattleActivity.isRunningAtAsync(deps, ev.occurredAt)) running.push(ev);
            if (running.length === 0) return;
            this._logger.log(`guessed: activity ${AttendanceRaceBattleActivity.KEY} runs at ${running.length} of ${completed.length} won battle(s); it has no rule wired, nothing done`);
        } catch (error) {
            this._logger.logError(`the attendance race system: ${completed.length} battle completed event(s) dropped`, error);
        }
    }
}
