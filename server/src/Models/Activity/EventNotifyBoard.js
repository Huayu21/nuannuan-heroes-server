import { Activity } from "./Activity.js";
import { MissionPeriods } from "../Missions/MissionPeriods.js";
import { TimeUtil } from "../../Utils/TimeUtil.js";
/** @import { EventNotifyTable } from "../../Repos/Db3/Tables/EventNotifyTable.js" */
/** @import { EventNotifyItemTable } from "../../Repos/Db3/Tables/EventNotifyItemTable.js" */
/** @import { UsersHasEventNotifyItemsTable } from "../../Repos/Activity/Tables/UsersHasEventNotifyItemsTable.js" */

/*
 * The event notices of the boot nation (db3 EventNotifyV2Info / EventNotifyV2ItemInfo) as the client lists them. "Today" starts at the
 * daily reset at or before now (MissionPeriods).
 * - the hit-mark events (154): IsHitMark, ending today or later (open-ended included), whatever their start;
 * - the event dialog list (1483): the running events (started, not ended), and the events that ended today with IsContinuousDisplay;
 * - the item slots (155): the EventNotifyV2ItemInfo rows of the events ending today or later, by LimitType then EventItemID, each with the
 *   account's acquired count of its reset period (users_has_event_notify_items of the period's activity schema) and the time left in its
 *   count period: none (all ones) once its event ended or without a reset period; else to the next period end counted from its anchor, the
 *   anchor itself while it lies ahead.
 */
export class EventNotifyBoard {
    static HOUR_MS = 3600000;
    static HOURS_PER_DAY = 24;
    static MINUTES_PER_HOUR = 60;
    static TICKS_PER_MS = 10000n;
    static NO_COUNTDOWN = 0xFFFFFFFFFFFFFFFFn;
    static NO_COUNT = 0;
    static SECOND_COUNT = 0;
    static NO_LIMIT = Object.freeze({ current: 0, limit: 0, periodMinutes: 0, properQuest: 0, flag: 0 });
    static NO_PROPER_QUEST = 0;
    static NO_PERIOD_MINUTES = 0;
    static NO_FLAG = 0;
    static PERIOD_ANCHORS_NOT_IN_DB3 = new Map([
        [268, TimeUtil.utc(2026, 12, 26, 1, 0, 0)],
        [269, TimeUtil.utc(2026, 12, 26, 1, 0, 0)],
        [464, TimeUtil.utc(2026, 12, 29, 1, 0, 0)],
    ]);

    /** today's start: the daily reset at or before now @param {number} now unix ms @returns {bigint} unix ms */
    static todayStartOf(now) {
        return BigInt(TimeUtil.addDays(MissionPeriods.nextDailyReset(now), -1));
    }

    /** @param {{ date_end: bigint | null }} row @param {number} now */
    static _endsTodayOrLater(row, now) {
        return row.date_end === null || row.date_end >= EventNotifyBoard.todayStartOf(now);
    }

    /** @param {{ date_end: bigint | null }} row @param {number} now */
    static _hasEnded(row, now) {
        return row.date_end !== null && row.date_end <= BigInt(now);
    }

    /** @param {EventNotifyTable[]} notifies @param {number} now unix ms @returns {number[]} ascending */
    static hitMarkEventIdsOf(notifies, now) {
        return notifies.filter(notify => notify.is_hit_mark && EventNotifyBoard._endsTodayOrLater(notify, now)).map(notify => notify.event_id).toSorted((a, b) => a - b);
    }

    /** @param {EventNotifyTable[]} notifies @param {number} now unix ms @returns {number[]} ascending */
    static noticeEventIdsOf(notifies, now) {
        const B = EventNotifyBoard;
        const isRunning = notify => notify.date_from <= BigInt(now) && !B._hasEnded(notify, now);
        const isEndedTodayShown = notify => B._hasEnded(notify, now) && B._endsTodayOrLater(notify, now) && notify.is_continuous_display;
        return notifies.filter(notify => isRunning(notify) || isEndedTodayShown(notify)).map(notify => notify.event_id).toSorted((a, b) => a - b);
    }

    /** @param {EventNotifyItemTable[]} items @param {number} now unix ms @returns {EventNotifyItemTable[]} by LimitType, then EventItemID */
    static listedItemsOf(items, now) {
        return items.filter(item => EventNotifyBoard._endsTodayOrLater(item, now)).toSorted((a, b) => a.limit_type - b.limit_type || a.event_item_id - b.event_item_id);
    }

    /** the activity schema of an item's count: its reset period in days (hours / 24), no period = activity_other @param {EventNotifyItemTable} item @returns {string} */
    static activityOf(item) {
        return item.reset_period_hours === null ? Activity.OTHER : Activity.ofPeriodDays(item.reset_period_hours / EventNotifyBoard.HOURS_PER_DAY);
    }

    /**
     * the account's acquired count of every item, from its rows of each activity schema
     * @param {Map<string, UsersHasEventNotifyItemsTable[]>} rowsByActivity @returns {(item: EventNotifyItemTable) => number}
     */
    static countOf(rowsByActivity) {
        return item => {
            const rows = rowsByActivity.has(EventNotifyBoard.activityOf(item)) ? rowsByActivity.get(EventNotifyBoard.activityOf(item)) : [];
            const row = rows.find(candidate => candidate.event_item_id === item.event_item_id);
            return row === undefined ? EventNotifyBoard.NO_COUNT : row.acquired_count;
        };
    }

    /** the .NET ticks left in the item's count period, NO_COUNTDOWN = none @param {EventNotifyItemTable} item @param {number} now unix ms @returns {bigint} */
    static remainingTicksOf(item, now) {
        const B = EventNotifyBoard;
        if (item.reset_period_hours === null || B._hasEnded(item, now)) return B.NO_COUNTDOWN;
        const anchor = B.PERIOD_ANCHORS_NOT_IN_DB3.has(item.event_item_id) ? B.PERIOD_ANCHORS_NOT_IN_DB3.get(item.event_item_id) : Number(item.date_from);
        const periodMs = item.reset_period_hours * B.HOUR_MS;
        // the period end = the anchor while it lies ahead, else anchor + (floor((now - anchor) / period) + 1) x period
        const end = anchor > now ? anchor : anchor + (Math.floor((now - anchor) / periodMs) + 1) * periodMs;
        return BigInt(end - now) * B.TICKS_PER_MS;
    }

    /**
     * the item slots of the list
     * @param {EventNotifyItemTable[]} items @param {(item: EventNotifyItemTable) => number} countOf @param {number} now unix ms
     * @returns {{ event_item_id: number, count: number, second_count: number, remaining_ticks: bigint }[]}
     */
    static slotsOf(items, countOf, now) {
        return EventNotifyBoard.listedItemsOf(items, now).map(item => ({
            event_item_id: item.event_item_id, count: countOf(item), second_count: EventNotifyBoard.SECOND_COUNT, remaining_ticks: EventNotifyBoard.remainingTicksOf(item, now),
        }));
    }

    /** the listed item a dropped item class counts for, null = none @param {EventNotifyItemTable[]} items @param {string} itemClass @param {number} now unix ms */
    static itemOfClass(items, itemClass, now) {
        return EventNotifyBoard.listedItemsOf(items, now).find(item => item.item_class_key === itemClass) ?? null;
    }

    /**
     * a drop's event limit block: the account's acquired count of the item in its period after the drop, its LimitCount and its reset period
     * in minutes (hours x 60); NO_LIMIT for an item without a slot
     * @param {EventNotifyItemTable | null} item @param {number} acquiredAfter
     */
    static eventDropOf(item, acquiredAfter) {
        const B = EventNotifyBoard;
        if (item === null) return B.NO_LIMIT;
        return {
            current: acquiredAfter, limit: item.limit_count, periodMinutes: item.reset_period_hours === null ? B.NO_PERIOD_MINUTES : item.reset_period_hours * B.MINUTES_PER_HOUR,
            properQuest: B.NO_PROPER_QUEST, flag: B.NO_FLAG,
        };
    }
}
