/** @import { CfgActivityPeriodsTable } from "../../Repos/Event/Tables/CfgActivityPeriodsTable.js" */

/*
 * The activity periods (cfg_activity_periods): the server's own switch of every activity. One row = one period of one activity, the
 * next periods are more rows inserted ahead through the GM API; the server never turns a day or resets anything by itself. A period is
 * running while started_at <= now < ended_at (progress counts) and rewardable while started_at <= now < reward_ended_at (rewards and
 * exchanges are taken). Of several running (rewardable) periods of one activity the latest started one is used.
 */
export class ActivityPeriod {
    /** @param {CfgActivityPeriodsTable} period @param {number} now unix ms */
    static isRunning(period, now) {
        return BigInt(period.started_at) <= BigInt(now) && BigInt(now) < BigInt(period.ended_at);
    }

    /** @param {CfgActivityPeriodsTable} period @param {number} now unix ms */
    static isRewardable(period, now) {
        return BigInt(period.started_at) <= BigInt(now) && BigInt(now) < BigInt(period.reward_ended_at);
    }

    /** the running periods of an activity @param {CfgActivityPeriodsTable[]} periods @param {string} activityKey @param {number} now unix ms @returns {CfgActivityPeriodsTable[]} the latest started first */
    static runningOf(periods, activityKey, now) {
        return ActivityPeriod._latestStartedFirst(periods.filter(period => period.activity_key === activityKey && ActivityPeriod.isRunning(period, now)));
    }

    /** the rewardable periods of an activity @param {CfgActivityPeriodsTable[]} periods @param {string} activityKey @param {number} now unix ms @returns {CfgActivityPeriodsTable[]} the latest started first */
    static rewardableOf(periods, activityKey, now) {
        return ActivityPeriod._latestStartedFirst(periods.filter(period => period.activity_key === activityKey && ActivityPeriod.isRewardable(period, now)));
    }

    static _latestStartedFirst(periods) {
        return periods.toSorted((a, b) => (BigInt(a.started_at) < BigInt(b.started_at) ? 1 : BigInt(a.started_at) > BigInt(b.started_at) ? -1 : b.period_id - a.period_id));
    }
}
