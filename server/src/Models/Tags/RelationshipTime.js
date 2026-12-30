import { Tag } from "./Tag.js";

// (the relationship skill time left: none)
export class RelationshipTime extends Tag {
    static GUID = "A83C66D9F5C7377C8B6449A9F9F1BA65";
    static PRESENT = 1;
    static SECONDS_LEFT = 0;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(this.SECONDS_LEFT)]));
    }
}
