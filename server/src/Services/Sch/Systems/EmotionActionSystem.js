import { TagManager } from "../../../Models/TagManager.js";
import { ActivityManager } from "../../../Models/Activity/ActivityManager.js";
import { ActivityPeriod } from "../../../Models/Activity/ActivityPeriod.js";

/*
 * The emotion action event, every minute while an emotion action period runs: each online char gets the event every 30 minutes and every
 * 4 hours, counted from the tick the char was first seen online (memory only: a char that leaves starts over when it comes back, and every
 * char starts over when no period runs). The event pushes the frame that opens the client's emotion dialog (MallWindowAck emotion
 * expression) to the char's world lane. No table, no transaction.
 */
export class EmotionActionSystem {
    static HALF_HOUR_MS = 30 * 60000;
    static FOUR_HOURS_MS = 4 * 3600000;

    constructor({ logger, eventRepo, worldTopic }) {
        this._logger = logger;
        this._eventRepo = eventRepo;
        this._worldTopic = worldTopic;
        // topic char id -> { enteredAt: unix ms first seen online, halfHoursFired, fourHoursFired }
        this._timers = new Map();
    }

    /** @param {number} now unix ms of the tick */
    async runAsync(now) {
        try {
            if (ActivityPeriod.runningOf(await this._eventRepo.selectActivityPeriodsAsync(), ActivityManager.EMOTION_ACTION_KEY, now).length === 0) {
                if (this._timers.size > 0) this._logger.log(`rule: ${ActivityManager.EMOTION_ACTION_KEY} has no running period, the timers of ${this._timers.size} char(s) start over`);
                this._timers.clear();
                return;
            }
            const snOf = this._uncheckedOnlineChars();
            for (const charId of [...this._timers.keys()]) if (!snOf.has(charId)) this._timers.delete(charId);
            for (const charId of snOf.keys()) {
                if (!this._timers.has(charId)) {
                    this._timers.set(charId, { enteredAt: now, halfHoursFired: 0, fourHoursFired: 0 });
                    this._logger.log(`unchecked: emotion action timers of char ${charId} start at ${now}`);
                    continue;
                }
                this._uncheckedFireDueEvents(charId, now);
            }
        } catch (error) {
            this._logger.logError("emotion action system: tick dropped", error);
        }
    }

    // the online chars by their sn: the picked sessions' chars
    _uncheckedOnlineChars() {
        const snOf = new Map();
        for (const sn of this._worldTopic.pickedSns()) {
            const charId = this._worldTopic.session(sn).charId;
            if (charId !== null) snOf.set(charId, sn);
        }
        return snOf;
    }

    _uncheckedFireDueEvents(charId, now) {
        const E = EmotionActionSystem;
        const timer = this._timers.get(charId);
        // the periods passed since the char was first seen = floor(elapsed / period)
        const halfHours = Math.floor((now - timer.enteredAt) / E.HALF_HOUR_MS);
        const fourHours = Math.floor((now - timer.enteredAt) / E.FOUR_HOURS_MS);
        const due = [...Array(halfHours - timer.halfHoursFired).fill("30 minutes"), ...Array(fourHours - timer.fourHoursFired).fill("4 hours")];
        timer.halfHoursFired = halfHours;
        timer.fourHoursFired = fourHours;
        if (due.length === 0) return;
        const sn = this._worldTopic.snOfChar(charId);
        const MallWindowAck = TagManager.MallWindowAck;
        for (const period of due) {
            this._logger.log(`unchecked: emotion action event (every ${period}) pushed to char ${charId} (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [MallWindowAck.serialEmotionExpression(TagManager.tagOf(MallWindowAck))], String(TagManager.tagOf(MallWindowAck)));
        }
    }
}
