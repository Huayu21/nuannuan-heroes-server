import { SkillUsedEv } from "../Evs/SkillUsedEv.js";
import { TagManager } from "../../../Models/TagManager.js";
import { tableCharId } from "../../../Models/Char/Ids.js";
import { ActivityManager } from "../../../Models/Activity/ActivityManager.js";
import { ActivityPeriod } from "../../../Models/Activity/ActivityPeriod.js";

/*
 * The skill uses of a tick made while a today mission period runs (at the use's occurredAt), counted into the use-skill today mission of
 * each char (one per use, up to the mission's TodayMissionInfo goal count) in one read and one write; after the commit the chars online
 * get the mission's new progress.
 */
export class TodayMissionSystem {
    // the TodayMissionInfo mission whose goal the use_skill reports tick
    static USE_SKILL_TODAY_MISSION_ID = 61;
    static TODAY_MISSION_NOT_REWARDED = 0;
    // a char without a row of the mission has counted nothing and taken no reward
    static UNCOUNTED = 0;
    static UNREWARDED_ROW = false;

    constructor({ logger, db, charRepo, db3Repo, eventRepo, worldTopic }) {
        this._logger = logger;
        this._db = db;
        this._charRepo = charRepo;
        this._db3Repo = db3Repo;
        this._eventRepo = eventRepo;
        this._worldTopic = worldTopic;
    }

    /** @param {object[]} evs every event of the tick */
    async runAsync(evs) {
        const skillUses = evs.filter(ev => ev instanceof SkillUsedEv);
        if (skillUses.length === 0) return;
        const missionId = TodayMissionSystem.USE_SKILL_TODAY_MISSION_ID;
        const changed = [];
        try {
            const periods = await this._eventRepo.selectActivityPeriodsAsync();
            const used = skillUses.filter(ev => ActivityPeriod.runningOf(periods, ActivityManager.TODAY_MISSION_KEY, ev.occurredAt).length > 0);
            if (used.length < skillUses.length) this._logger.log(`rule: ${ActivityManager.TODAY_MISSION_KEY} has no running period at ${skillUses.length - used.length} of ${skillUses.length} skill use(s), those are not counted`);
            if (used.length === 0) return;
            const mission = (await this._db3Repo.selectTodayMissionRewardsAsync()).find(row => row.mission_id === missionId);
            if (mission === undefined) throw new Error(`today mission ${missionId} is not in TodayMissionInfo`);
            const usesOf = new Map();
            for (const ev of used) usesOf.set(ev.charId, (usesOf.has(ev.charId) ? usesOf.get(ev.charId) : 0) + 1);
            const trans = await this._db.beginAsync();
            try {
                const rows = await this._charRepo.selectTodayMissionOfCharsAsync(trans, [...usesOf.keys()].map(tableCharId), missionId);
                const rowOf = new Map(rows.map(row => [row.char_id, row]));
                for (const [charId, uses] of usesOf) {
                    const row = rowOf.has(tableCharId(charId)) ? rowOf.get(tableCharId(charId)) : null;
                    const count = row === null ? TodayMissionSystem.UNCOUNTED : row.mission_count;
                    const isRewarded = row === null ? TodayMissionSystem.UNREWARDED_ROW : row.is_rewarded;
                    // the count rises by one per use, up to the goal count
                    const nextCount = Math.min(count + uses, mission.goal_count);
                    if (nextCount === count) continue;
                    changed.push({ charId, row: { char_id: tableCharId(charId), mission_id: missionId, mission_count: nextCount, is_rewarded: isRewarded } });
                }
                if (changed.length > 0) await this._charRepo.upsertTodayMissionsAsync(trans, changed.map(({ row }) => row));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
        } catch (error) {
            this._logger.logError(`today mission system: ${skillUses.length} skill use event(s) dropped`, error);
            return;
        }
        if (changed.length === 0) return;
        const MissionProgress = TagManager.MissionProgress;
        const snOf = this._worldTopic.onlineSnsOf(changed.map(({ charId }) => charId));
        this._logger.log(`guessed: today mission ${missionId}'s progress is pushed on every count change (${changed.length} char(s), ${snOf.size} online)`);
        for (const { charId, row } of changed) {
            if (!snOf.has(charId)) continue;
            this._worldTopic.pushWorld(snOf.get(charId), [MissionProgress.serialize({ todayMissionId: missionId, progress: row.mission_count, rewarded: TodayMissionSystem.TODAY_MISSION_NOT_REWARDED })], String(TagManager.tagOf(MissionProgress)));
        }
    }
}
