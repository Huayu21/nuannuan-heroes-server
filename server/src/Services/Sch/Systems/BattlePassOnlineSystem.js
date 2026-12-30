import { BattlePassBattleActivity } from "../../../Models/Activity/Battle/BattlePassBattleActivity.js";
import { BattlePassMissions } from "../../../Models/Activity/BattlePassMissions.js";
import { TagManager } from "../../../Models/TagManager.js";
import { tableCharId } from "../../../Models/Char/Ids.js";
import { ActivityPeriodHandler } from "../../../Handlers/ActivityPeriodHandler.js";
import { EventHandler } from "../../../Handlers/EventHandler.js";
import { PartyHandler } from "../../../Handlers/PartyHandler.js";

/*
 * The battle pass every minute while a battle pass period runs: every account with a char online counts one minute of its PlayTimeMinute
 * missions (BattlePassMissions), every account read first and written in one transaction; after the commit only the online chars whose
 * account's battle pass changed in this tick get their battle pass (1604), unchanged ones are skipped.
 */
export class BattlePassOnlineSystem {
    static PLAYED_MINUTES = 1;

    constructor({ logger, db, userRepo, eventRepo, db3Repo, worldTopic }) {
        this._logger = logger;
        this._db = db;
        this._userRepo = userRepo;
        this._eventRepo = eventRepo;
        this._db3Repo = db3Repo;
        this._worldTopic = worldTopic;
        this._isMinuteRuleLogged = false;
    }

    /** @param {number} now unix ms of the tick */
    async runAsync(now) {
        let period;
        const online = [];
        const changedUserIds = new Set();
        try {
            period = await ActivityPeriodHandler.runningPeriodAsync({ logger: this._logger, eventRepo: this._eventRepo }, BattlePassBattleActivity.KEY, now);
            if (period === null) return;
            const users = new Set();
            const stats = [];
            const clears = [];
            for (const sn of this._worldTopic.pickedSns()) {
                const topicCharId = this._worldTopic.session(sn).charId;
                if (topicCharId === null) continue;
                const entry = { sn, topicCharId, userId: null };
                online.push(entry);
                const charId = tableCharId(topicCharId);
                const userChar = await this._userRepo.selectUserCharAsync(charId);
                if (userChar !== null) entry.userId = userChar.user_id;
                if (userChar === null || users.has(userChar.user_id)) continue;
                users.add(userChar.user_id);
                const missions = await EventHandler.battlePassMissionsAsync({ eventRepo: this._eventRepo, db3Repo: this._db3Repo }, charId, userChar.user_id, period);
                missions.add(goal => goal.kind === BattlePassMissions.GOAL.PLAY_TIME_MINUTE, BattlePassOnlineSystem.PLAYED_MINUTES, { charId, now });
                if (missions.changedStats().length > 0 || missions.newClears().length > 0) changedUserIds.add(userChar.user_id);
                stats.push(...missions.changedStats());
                clears.push(...missions.newClears());
            }
            if (stats.length > 0 || clears.length > 0) {
                const trans = await this._db.beginAsync();
                try {
                    if (stats.length > 0) await this._eventRepo.upsertBattlePassStatsAsync(trans, stats);
                    if (clears.length > 0) await this._eventRepo.insertBattlePassHistoriesAsync(trans, clears);
                    await trans.commitAsync();
                } catch (error) {
                    await trans.rollbackAsync();
                    throw error;
                }
            }
            if (!this._isMinuteRuleLogged && users.size > 0) {
                this._isMinuteRuleLogged = true;
                this._logger.log(`guessed: battle pass ${period.db3_id} PlayTimeMinute counts one minute a tick for every account with a char online; the battle pass (1604) goes to every char online each tick`);
            }
        } catch (error) {
            this._logger.logError("battle pass online system: tick dropped", error);
            return;
        }
        const BattlePass = TagManager.BattlePass;
        for (const { sn, topicCharId, userId } of online) {
            if (userId === null || !changedUserIds.has(userId)) continue;
            try {
                const pass = await PartyHandler.battlePassAsync({ logger: this._logger, eventRepo: this._eventRepo, db3Repo: this._db3Repo }, tableCharId(topicCharId), period, now);
                this._worldTopic.pushWorld(sn, [BattlePass.serialize(pass)], String(TagManager.tagOf(BattlePass)));
            } catch (error) {
                this._logger.logError(`battle pass online system: battle pass push of char ${topicCharId} failed`, error);
            }
        }
    }
}
