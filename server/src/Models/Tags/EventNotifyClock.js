import { Tag } from "./Tag.js";

// (no event ids, the server time)
export class EventNotifyClock extends Tag {
    static GUID = "99BC994F60183B788DF7CADE8B949E75";
    static PRESENT = 1;
    static EMPTY_LIST = 1;

    /** @param {number} tag the packet's wire code @param {number} serverTimeMs ms since 0001-01-01 @returns {Buffer} the frame bytes */
    static serial(tag, serverTimeMs) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._cp(this.EMPTY_LIST), this._u64(BigInt(serverTimeMs))]));
    }
}
