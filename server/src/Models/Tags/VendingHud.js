import { TimeUtil } from "../../Utils/TimeUtil.js";
import { Tag } from "./Tag.js";

// (the vending machine HUD: the event of the running vending period, no count, the next 01:00 UTC refresh)
export class VendingHud extends Tag {
    static GUID = "AE17E30AAE9A3CF89FD4D97013162463";
    static PRESENT = 1;
    static COUNT = 0;
    static DAILY_RESET = TimeUtil.utc(2026, 1, 1, 1, 0, 0);

    /** @param {number} tag the packet's wire code @param {number} eventId the vending period's db3_id @param {number} now unix ms @returns {Buffer} the frame bytes */
    static serial(tag, eventId, now) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(eventId),
            this._u32(this.COUNT),
            this._u32(TimeUtil.unixSeconds(TimeUtil.nextBoundary(this.DAILY_RESET, TimeUtil.days(1), now))),
        ]));
    }
}
