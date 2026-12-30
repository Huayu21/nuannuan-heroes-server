import { Tag } from "./Tag.js";

// (the active event notices; no custom events)
export class EventNotices extends Tag {
    static GUID = "31E93C1D98333A2DB4DED9A8D4E989D7";
    static PRESENT = 1;
    static NO_CUSTOM_EVENTS = 0;

    /** @param {number} tag the packet's wire code @param {number[]} eventIds @returns {Buffer} the frame bytes */
    static serial(tag, eventIds) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(eventIds.length + 1),
            ...eventIds.map(eventId => this._u32(eventId)),
            this._cp(this.NO_CUSTOM_EVENTS + 1),
        ]));
    }
}
