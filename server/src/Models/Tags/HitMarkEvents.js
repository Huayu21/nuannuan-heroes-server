import { Tag } from "./Tag.js";

// (the events marked as hit on the event notify button)
export class HitMarkEvents extends Tag {
    static GUID = "9048A46DB9093757943983A741BE69C9";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {number[]} eventIds @returns {Buffer} the frame bytes */
    static serial(tag, eventIds) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(eventIds.length + 1),
            ...eventIds.map(eventId => this._u32(eventId)),
        ]));
    }
}
