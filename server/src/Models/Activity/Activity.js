import { PeriodicMissionGoals } from "../Missions/PeriodicMissionGoals.js";

const PERIOD_DAYS = Object.freeze({ DAY: 1, WEEK: 7 });

/*
 * The activity schemas: what a char did (bought of a shop limit, battles played, missions progressed, ...), counts only, one schema per
 * reset bucket. An outside schedule resets a schema through the GM API (DELETE activities/day | week | month | other) by emptying every
 * table in it; activity_other is basically never reset.
 */
export class Activity {
    static DAY = "activity_day";
    static WEEK = "activity_week";
    static MONTH = "activity_month";
    static OTHER = "activity_other";
    static ALL = Object.freeze([Activity.DAY, Activity.WEEK, Activity.MONTH, Activity.OTHER]);

    /** the schema of a db3 period: 1 day = activity_day, 7 days = activity_week, any other = activity_other @param {number} periodDays */
    static ofPeriodDays(periodDays) {
        if (periodDays === PERIOD_DAYS.DAY) return Activity.DAY;
        if (periodDays === PERIOD_DAYS.WEEK) return Activity.WEEK;
        return Activity.OTHER;
    }

    /** the schema of a db3 PeriodicMissionInfo.PeriodType: weekly = activity_week, monthly = activity_month @param {number} periodType */
    static ofPeriodicMissionPeriodType(periodType) {
        if (periodType === PeriodicMissionGoals.WEEKLY) return Activity.WEEK;
        if (periodType === PeriodicMissionGoals.MONTHLY) return Activity.MONTH;
        throw new Error(`periodic mission period type ${periodType} has no activity schema`);
    }

    /** today's plays of every quest (quest_clear_count) @param {{ play_count: number }[]} rows @returns {number} */
    static todayPlayCount(rows) {
        return rows.reduce((sum, quest) => sum + quest.play_count, 0);
    }
}
