import { Tag } from "./Tag.js";

// (the on-time event dialog command)
export class OnTimeCommand extends Tag {
    static GUID = "A5DA153CA3863F2FB50F9C66BBC4D5A9";
    static PRESENT = 1;
    static EVENT_VALUE = 0;
    static COMMAND = "Clear";

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(this.EVENT_VALUE), this._str(this.COMMAND)]));
    }
}
