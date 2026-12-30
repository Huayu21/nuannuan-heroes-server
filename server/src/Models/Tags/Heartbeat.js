import { Tag } from "./Tag.js";

// (the echo of the userDS heartbeat)
export class Heartbeat extends Tag {
    static GUID = "678655E8C5AA3176872BA16772D5D698";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, this._u8(this.PRESENT));
    }
}
