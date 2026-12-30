import { Tag } from "./Tag.js";
import { TimeUtil } from "../../Utils/TimeUtil.js";
/** @import { FeedingDialogueTable } from "../../Repos/Db3/Tables/FeedingDialogueTable.js" */
/** @import { FeedingEventTable } from "../../Repos/Db3/Tables/FeedingEventTable.js" */

// (the account's feeding event of the running feeding period: grade, gauge and the dialogue of the current term)
export class FeedingEvent extends Tag {
    static GUID = "17C91314ADE03AAF9C47B1521F702D7E";
    static PRESENT = 1;
    static NO_TEXT = 0;
    static EVENT_FLAG = 1;

    /**
     * @param {number} tag the packet's wire code
     * @param {number} eventId the feeding period's db3_id
     * @param {{ grade: number, gauge_count: number }} feeding the account's grade and the gauge inside it (EventHandler.feedingAsync)
     * @param {FeedingEventTable | null} event
     * @param {FeedingDialogueTable[]} dialogues every event's
     * @param {number} now unix ms
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, eventId, feeding, event, dialogues, now) {
        const eventDialogues = dialogues.filter(row => row.event_id === eventId).toSorted((a, b) => a.dialogue_id - b.dialogue_id);
        const termMs = TimeUtil.seconds(event?.dialogue_term_seconds ?? 0);
        const dialogue = termMs === 0 || eventDialogues.length === 0 ? null : eventDialogues[Math.floor(now / termMs) % eventDialogues.length];
        const remainingSeconds = dialogue === null ? 0 : event.dialogue_term_seconds - Math.floor((now % termMs) / 1000);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(eventId),
            this._u32(feeding.grade),
            this._u32(feeding.gauge_count),
            this._u32(dialogue?.condition_id ?? 0),
            this._u32(dialogue?.dialogue_id ?? 0),
            this._cp(this.NO_TEXT),
            this._u8(this.EVENT_FLAG),
            this._u64(BigInt(remainingSeconds)),
        ]));
    }
}
