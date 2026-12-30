import { TimeUtil } from "../../Utils/TimeUtil.js";

// the daily, weekly and monthly resets of the missions, and the missions a period picks
export class MissionPeriods {
    static RESET_HOUR_UTC = 1;
    static WEEKLY_RESET_DAY = TimeUtil.TUESDAY;
    static MONTHLY_RESET_DAY = 1;
    static FIRST_DAILY_RESET = TimeUtil.utc(2026, 1, 1, this.RESET_HOUR_UTC, 0, 0);
    static FIRST_WEEKLY_RESET = TimeUtil.utc(2026, 1, 6, this.RESET_HOUR_UTC, 0, 0);
    static FIRST_MONTH_YEAR = 2026;

    /** @param {number} now unix ms @returns {number} unix ms */
    static nextDailyReset(now) {
        const today = TimeUtil.addHours(TimeUtil.startOfUtcDay(now), this.RESET_HOUR_UTC);
        return today > now ? today : TimeUtil.addDays(today, 1);
    }

    /** @param {number} now unix ms @returns {number} unix ms */
    static nextWeeklyReset(now) {
        let reset = this.nextDailyReset(now);
        while (TimeUtil.utcDayOfWeek(reset) !== this.WEEKLY_RESET_DAY) reset = TimeUtil.addDays(reset, 1);
        return reset;
    }

    /** @param {number} now unix ms @returns {number} unix ms */
    static nextMonthlyReset(now) {
        const resetIn = monthStart => TimeUtil.addHours(TimeUtil.addDays(monthStart, this.MONTHLY_RESET_DAY - 1), this.RESET_HOUR_UTC);
        const thisMonth = resetIn(TimeUtil.startOfUtcMonth(now));
        return thisMonth > now ? thisMonth : resetIn(TimeUtil.addUtcMonths(TimeUtil.startOfUtcMonth(now), 1));
    }

    /** @param {number} now unix ms @returns {number} the day running at now, counted from the first reset */
    static dayIndex(now) {
        return Math.floor((now - this.FIRST_DAILY_RESET) / TimeUtil.days(1));
    }

    /** @param {number} now unix ms @returns {number} the week running at now, counted from the first reset */
    static weekIndex(now) {
        return Math.floor((now - this.FIRST_WEEKLY_RESET) / TimeUtil.days(7));
    }

    /** @param {number} now unix ms @returns {number} the month running at now, counted from January of the first year */
    static monthIndex(now) {
        const periodStart = new Date(TimeUtil.addUtcMonths(this.nextMonthlyReset(now), -1));
        return (periodStart.getUTCFullYear() - this.FIRST_MONTH_YEAR) * 12 + periodStart.getUTCMonth();
    }

    /**
     * count rows (by mission id) starting at periodIndex x count, wrapping; every row when there are no more than count
     * @template {{ mission_id: number }} Row
     * @param {Row[]} rows
     * @param {number} count
     * @param {number} periodIndex
     * @returns {Row[]} by mission id
     */
    static pick(rows, count, periodIndex) {
        const byId = (a, b) => a.mission_id - b.mission_id;
        const ordered = rows.toSorted(byId);
        if (ordered.length <= count) return ordered;
        const start = (((periodIndex * count) % ordered.length) + ordered.length) % ordered.length;
        return Array.from({ length: count }, (_, offset) => ordered[(start + offset) % ordered.length]).toSorted(byId);
    }
}
