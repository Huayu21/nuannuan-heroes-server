/** @import { EventAttendanceRaceHistoriesTable } from "../../Repos/Event/Tables/EventAttendanceRaceHistoriesTable.js" */

/*
 * The attendance sheet of an account in a race: its event_attendance_race.histories. claim_reward = a cell claimed (target_id = the cell,
 * db3 AttendanceRaceReward RewardID; occurred_at = when), login = the account logged in on that race day. The race days are counted from
 * the race period's start, one db3 Period long each.
 */
export class AttendanceRaceSheet {
    static CLAIM_REWARD = "claim_reward";
    static LOGIN = "login";
    static MINUTE_MS = 60000;
    static TODAY_PENDING = 1;
    static NOTHING_PENDING = 0;
    static ONCE = 1;

    /** race day = floor((at - start) / (Period minutes * 60000)) @param {number} periodStartedAt unix ms @param {number} periodMinutes @param {number} at unix ms */
    static dayOf(periodStartedAt, periodMinutes, at) {
        return Math.floor((at - periodStartedAt) / (periodMinutes * AttendanceRaceSheet.MINUTE_MS));
    }

    /** the distinct cells claimed @param {EventAttendanceRaceHistoriesTable[]} histories */
    static claimedCellCountOf(histories) {
        return new Set(histories.filter(history => history.action === AttendanceRaceSheet.CLAIM_REWARD).map(history => history.target_id)).size;
    }

    /** @param {EventAttendanceRaceHistoriesTable[]} histories @param {number} periodStartedAt @param {number} periodMinutes @param {number} now */
    static isClaimedToday(histories, periodStartedAt, periodMinutes, now) {
        const today = AttendanceRaceSheet.dayOf(periodStartedAt, periodMinutes, now);
        return histories.some(history => history.action === AttendanceRaceSheet.CLAIM_REWARD
            && AttendanceRaceSheet.dayOf(periodStartedAt, periodMinutes, Number(history.occurred_at)) === today);
    }

    /**
     * the days attended = the cells claimed + 1 while today's online time is done and today's cell not claimed yet
     * @param {EventAttendanceRaceHistoriesTable[]} histories @param {boolean} isTodayPlayed @param {boolean} isClaimedToday
     */
    static attendedCountOf(histories, isTodayPlayed, isClaimedToday) {
        return AttendanceRaceSheet.claimedCellCountOf(histories) + (isTodayPlayed && !isClaimedToday ? AttendanceRaceSheet.TODAY_PENDING : AttendanceRaceSheet.NOTHING_PENDING);
    }

    /** whether the sheet has a login on the race day of now @param {EventAttendanceRaceHistoriesTable[]} histories @param {number} periodStartedAt @param {number} periodMinutes @param {number} now */
    static isLoggedInToday(histories, periodStartedAt, periodMinutes, now) {
        const today = AttendanceRaceSheet.dayOf(periodStartedAt, periodMinutes, now);
        return histories.some(history => history.action === AttendanceRaceSheet.LOGIN
            && AttendanceRaceSheet.dayOf(periodStartedAt, periodMinutes, Number(history.occurred_at)) === today);
    }

    /** the login days = the distinct race days with a login @param {EventAttendanceRaceHistoriesTable[]} histories @param {number} periodStartedAt @param {number} periodMinutes */
    static loginDaysOf(histories, periodStartedAt, periodMinutes) {
        return new Set(histories.filter(history => history.action === AttendanceRaceSheet.LOGIN)
            .map(history => AttendanceRaceSheet.dayOf(periodStartedAt, periodMinutes, Number(history.occurred_at)))).size;
    }

    /** missed days = (today's race day + 1) - login days @param {number} today the race day of now @param {number} loginDays */
    static missedDaysOf(today, loginDays) {
        return today + 1 - loginDays;
    }
}
