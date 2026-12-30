import { ActivityPeriod } from "../Models/Activity/ActivityPeriod.js";
/** @import { EventRepo } from "../Repos/Event/EventRepo.js" */
/** @import { CfgActivityPeriodsTable } from "../Repos/Event/Tables/CfgActivityPeriodsTable.js" */

// The period an activity uses at a time (its db3_id is the db3 row/version the activity runs), read from the EventRepo cache.
export class ActivityPeriodHandler {
    /**
     * the running period of an activity, the latest started of several
     * @param {{ logger: object, eventRepo: EventRepo }} deps @param {string} activityKey @param {number} now unix ms
     * @returns {Promise<CfgActivityPeriodsTable | null>} null = no period runs
     */
    static async runningPeriodAsync({ logger, eventRepo }, activityKey, now) {
        return ActivityPeriodHandler._latestOf(logger, "running", activityKey, ActivityPeriod.runningOf(await eventRepo.selectActivityPeriodsAsync(), activityKey, now));
    }

    /**
     * the rewardable period of an activity (its rewards and exchanges), the latest started of several
     * @param {{ logger: object, eventRepo: EventRepo }} deps @param {string} activityKey @param {number} now unix ms
     * @returns {Promise<CfgActivityPeriodsTable | null>} null = no period is rewardable
     */
    static async rewardablePeriodAsync({ logger, eventRepo }, activityKey, now) {
        return ActivityPeriodHandler._latestOf(logger, "rewardable", activityKey, ActivityPeriod.rewardableOf(await eventRepo.selectActivityPeriodsAsync(), activityKey, now));
    }

    static _latestOf(logger, state, activityKey, periods) {
        if (periods.length === 0) return null;
        if (periods.length > 1) logger.log(`guessed: ${periods.length} ${state} periods of ${activityKey} (${periods.map(period => period.period_id).join(", ")}): the latest started, period ${periods[0].period_id}, is used`);
        return periods[0];
    }
}
