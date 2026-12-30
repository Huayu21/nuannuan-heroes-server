import { Tag } from "./Tag.js";

export class VendingLimits extends Tag {
    static GUID = "ADEFDB8885F739DBB0DDB72EF7F253F8";
    static PRESENT = 1;
    static EMPTY_LIST = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(this.EMPTY_LIST),
        ]));
    }
}
