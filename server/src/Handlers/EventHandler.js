/** @import { EventRepo } from "../Repos/Event/EventRepo.js" */
/** @import { ActivityRepo } from "../Repos/Activity/ActivityRepo.js" */
/** @import { Db3Repo } from "../Repos/Db3/Db3Repo.js" */
/** @import { FeedingGradeTable } from "../Repos/Db3/Tables/FeedingGradeTable.js" */
/** @import { CfgActivityPeriodsTable } from "../Repos/Event/Tables/CfgActivityPeriodsTable.js" */
/** @import { AttendanceRaceRewardTable } from "../Repos/Db3/Tables/AttendanceRaceRewardTable.js" */
/** @import { BattlePassLineRewardTable } from "../Repos/Db3/Tables/BattlePassLineRewardTable.js" */
import { AttendanceRaceSheet } from "../Models/Activity/AttendanceRaceSheet.js";
import { BattlePassMissions } from "../Models/Activity/BattlePassMissions.js";
import { GainedItems } from "../Models/Item/GainedItems.js";
import { MailType } from "../Models/Mail/MailType.js";
import { EventNotifyBoard } from "../Models/Activity/EventNotifyBoard.js";

// The account's records of the event schemas (attendance race, feeding) as the Tags send them.
export class EventHandler {
    static NO_PLAYED_MS = 0n;
    static SECOND_MS = 1000n;
    static NO_COUNT = 0;
    static DAY_MS = 86400000;
    static REWARD_IS_BOUND = false;
    static NO_CHARGE_GOLD = 0;
    static ATTENDANCE_RACE_REWARD_MAIL_TITLE = "GameUI_Heroes_AttendanceRace_PastReward_MailText";
    static ATTENDANCE_RACE_REWARD_MAIL_BODY_KEY = "GameUI_Heroes_AttendanceRace_PastReward_MailMsg";
    static ATTENDANCE_RACE_REWARD_MAIL_DAYS = 30;
    static BATTLE_PASS_REWARD_MAIL_DAYS = 7;

    /**
     * the account's event item slots (EventNotifyBoard.slotsOf): the boot-nation EventNotifyV2ItemInfo rows listed today, each with the
     * account's acquired count of its reset period
     * @param {{ activityRepo: ActivityRepo, db3Repo: Db3Repo }} deps @param {bigint} charId @param {number} now unix ms
     * @returns {Promise<{ event_item_id: number, count: number, second_count: number, remaining_ticks: bigint }[]>}
     */
    static async eventNotifySlotsAsync({ activityRepo, db3Repo }, charId, now) {
        const items = await db3Repo.selectEventNotifyItemsAsync();
        const rowsByActivity = new Map();
        for (const activity of new Set(EventNotifyBoard.listedItemsOf(items, now).map(item => EventNotifyBoard.activityOf(item)))) {
            rowsByActivity.set(activity, await activityRepo.selectUserEventNotifyItemsOfCharAsync(activity, charId));
        }
        return EventNotifyBoard.slotsOf(items, EventNotifyBoard.countOf(rowsByActivity), now);
    }

    /**
     * the attendance race of the char's account in the race period's version, from the sheet (event_attendance_race.histories) and today's
     * state (activity_day.attendance_race_stats: today's online time)
     * @param {{ logger: object, eventRepo: EventRepo, activityRepo: ActivityRepo, db3Repo: Db3Repo }} deps @param {bigint} charId
     * @param {CfgActivityPeriodsTable} period the race period @param {number} now unix ms
     * @returns {Promise<{ event_version: number, played_ms: bigint, is_rewarded: boolean, attended_count: number, login_days: number, missed_days: number }>}
     */
    static async attendanceRaceAsync({ logger, eventRepo, activityRepo, db3Repo }, charId, period, now) {
        const eventVersion = period.db3_id;
        const version = (await db3Repo.selectAttendanceRaceVersionsAsync()).find(row => row.event_version === eventVersion);
        if (version === undefined) throw new Error(`attendance race ${eventVersion} is not in AttendanceRaceVersionInfo`);
        const startedAt = Number(period.started_at);
        const histories = await eventRepo.selectAttendanceRaceHistoriesAsync(charId, eventVersion);
        const todayStats = await activityRepo.selectAttendanceRaceStatsAsync(charId, eventVersion);
        if (todayStats === undefined) logger.log(`rule: attendance race ${eventVersion} has no row today of the account of char ${charId}: 0 ms played`);
        const playedMs = todayStats === undefined ? EventHandler.NO_PLAYED_MS : BigInt(todayStats.played_ms);
        const isTodayPlayed = playedMs >= BigInt(version.delay_seconds) * EventHandler.SECOND_MS;
        const isClaimedToday = AttendanceRaceSheet.isClaimedToday(histories, startedAt, version.period_minutes, now);
        const loginDays = AttendanceRaceSheet.loginDaysOf(histories, startedAt, version.period_minutes);
        return {
            event_version: eventVersion,
            played_ms: playedMs,
            is_rewarded: isClaimedToday,
            attended_count: AttendanceRaceSheet.attendedCountOf(histories, isTodayPlayed, isClaimedToday),
            login_days: loginDays,
            missed_days: AttendanceRaceSheet.missedDaysOf(AttendanceRaceSheet.dayOf(startedAt, version.period_minutes, now), loginDays),
        };
    }

    /**
     * the feeding of the account in an event: its grade and the gauge inside the grade
     * @param {{ logger: object, eventRepo: EventRepo, db3Repo: Db3Repo }} deps @param {number} userId @param {number} eventId
     * @returns {Promise<{ grade: number, gauge_count: number }>}
     */
    static async feedingAsync({ logger, eventRepo, db3Repo }, userId, eventId) {
        const feeding = await eventRepo.selectFeedingStatsAsync(userId, eventId);
        if (feeding === undefined) logger.log(`rule: feeding event ${eventId} has no row of account ${userId}: fed 0 times`);
        const fedCount = feeding === undefined ? EventHandler.NO_COUNT : feeding.fed_count;
        return EventHandler.feedingGradeOf((await db3Repo.selectFeedingGradesAsync()).filter(row => row.event_id === eventId), fedCount);
    }

    /**
     * grade = 1 + the number of grades whose cumulative GaugeCount <= fedCount, capped at the last grade;
     * gauge = fedCount - the cumulative GaugeCount of the grades below the grade
     * @param {FeedingGradeTable[]} grades the event's, by grade @param {number} fedCount @returns {{ grade: number, gauge_count: number }}
     */
    static feedingGradeOf(grades, fedCount) {
        const cumulativeGauges = grades.reduce((sums, row) => [...sums, (sums.length === 0 ? 0 : sums[sums.length - 1]) + row.gauge_count], []);
        const reachedCount = cumulativeGauges.filter(sum => sum <= fedCount).length;
        const grade = grades.length > 0 && reachedCount === grades.length ? grades.length : 1 + reachedCount;
        return { grade, gauge_count: fedCount - (grade === 1 ? 0 : cumulativeGauges[grade - 2]) };
    }

    /**
     * the mail of a race cell's reward: a system mail of the account, its attachment the AttendanceRaceReward item (the key's attributes
     * kept: EXPIRE = its expiry), expiring ATTENDANCE_RACE_REWARD_MAIL_DAYS after now
     * @param {Db3Repo} db3Repo @param {AttendanceRaceRewardTable} reward @param {number} now unix ms
     * @returns {Promise<{ mail: object, items: { category: string, val: object }[] }>}
     */
    static async attendanceRaceRewardMailAsync(db3Repo, reward, now) {
        const E = EventHandler;
        const body = `${E.ATTENDANCE_RACE_REWARD_MAIL_BODY_KEY},"${reward.reward_item_key}","${reward.reward_count}"`;
        return await E._rewardMailAsync(db3Repo, { title: E.ATTENDANCE_RACE_REWARD_MAIL_TITLE, body, itemKey: reward.reward_item_key, quantity: reward.reward_count, days: E.ATTENDANCE_RACE_REWARD_MAIL_DAYS }, now);
    }

    /**
     * the mail of one level's reward of a battle pass line: a system mail of the account, its attachment the line level's
     * BattlePassV2LineLevelRewardInfo item, expiring BATTLE_PASS_REWARD_MAIL_DAYS after now
     * @param {Db3Repo} db3Repo @param {BattlePassLineRewardTable} reward @param {number} now unix ms
     * @returns {Promise<{ mail: object, items: { category: string, val: object }[] }>}
     */
    static async battlePassRewardMailAsync(db3Repo, reward, now) {
        const E = EventHandler;
        const title = `GameUI_Heroes_BattlePassV2_${reward.line_id}_Reward_Mail_Title`;
        const body = `GameUI_Heroes_BattlePassV2_${reward.line_id}_Reward_Mail_Content,${reward.level},"${reward.reward_item_key}",${reward.reward_count}`;
        return await E._rewardMailAsync(db3Repo, { title, body, itemKey: reward.reward_item_key, quantity: reward.reward_count, days: E.BATTLE_PASS_REWARD_MAIL_DAYS }, now);
    }

    /**
     * the account's missions of the battle pass period, loaded to take goal progress (BattlePassMissions)
     * @param {{ eventRepo: EventRepo, db3Repo: Db3Repo }} deps @param {bigint} charId a char of the account @param {number} userId the account
     * @param {CfgActivityPeriodsTable} period the battle pass period @returns {Promise<BattlePassMissions>}
     */
    static async battlePassMissionsAsync({ eventRepo, db3Repo }, charId, userId, period) {
        const passId = period.db3_id;
        return BattlePassMissions.ofRows({
            userId, passId, passStartedAt: Number(period.started_at),
            goals: (await db3Repo.selectBattlePassGoalsAsync()).filter(goal => goal.pass_id === passId),
            stats: await eventRepo.selectBattlePassStatsAsync(charId, passId),
            histories: await eventRepo.selectBattlePassHistoriesAsync(charId, passId),
        });
    }

    // a system mail with one reward item; expires_at = now + days * DAY_MS
    static async _rewardMailAsync(db3Repo, { title, body, itemKey, quantity, days }, now) {
        const gained = { itemKey, quantity, isBound: EventHandler.REWARD_IS_BOUND, colours: null, expiresAt: null };
        const { category, val } = GainedItems.grantOf(gained, await db3Repo.selectItemClassesAsync(), await db3Repo.selectEquipItemsAsync());
        return {
            mail: {
                mail_type: MailType.SYSTEM, from_char_id: null, mail_title: title, mail_body: body, charge_gold: EventHandler.NO_CHARGE_GOLD, sent_at: BigInt(now),
                expires_at: BigInt(now) + BigInt(days * EventHandler.DAY_MS), is_read: false, is_received: false,
            },
            items: [{ category, val }],
        };
    }
}
