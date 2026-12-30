import { Tag } from "./Tag.js";

// (the event item list: a world load's full list, every listed event item slot with the account's count and the time left in its count
// period; after a settlement, the state of one event dialog, the same event for everyone)
export class EventCountdowns extends Tag {
    static GUID = "6CD81431346D387F98678349546D41D1";
    static PRESENT = 1;
    static UNKNOWN_VALUE_04 = 0;
    static NO_COUNTDOWN = 0xFFFFFFFFFFFFFFFFn;
    static IS_FULL_LIST = 1;
    static NOTIFY_EVENT_IDS = Object.freeze([419]);
    static NOTIFY_UNKNOWN_COUNT_00 = 2;
    static IS_NOT_FULL_LIST = 0;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes of the settlement's one event */
    static serialNotify(tag) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(this.NOTIFY_EVENT_IDS.length + 1),
            ...this.NOTIFY_EVENT_IDS.flatMap(eventId => [
                this._u32(eventId),
                this._u8(this.PRESENT),
                this._u32(this.NOTIFY_UNKNOWN_COUNT_00),
                this._u32(this.UNKNOWN_VALUE_04),
                this._u64(this.NO_COUNTDOWN),
            ]),
            this._u8(this.IS_NOT_FULL_LIST),
        ]));
    }

    /**
     * the full list: every listed event item slot (EventNotifyBoard.slotsOf)
     * @param {number} tag the packet's wire code
     * @param {{ event_item_id: number, count: number, second_count: number, remaining_ticks: bigint }[]} slots in list order
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, slots) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(slots.length + 1),
            ...slots.flatMap(slot => [
                this._u32(slot.event_item_id),
                this._u8(this.PRESENT),
                this._u32(slot.count),
                this._u32(slot.second_count),
                this._u64(slot.remaining_ticks),
            ]),
            this._u8(this.IS_FULL_LIST),
        ]));
    }
}
