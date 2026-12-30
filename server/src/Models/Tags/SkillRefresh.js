import { Tag } from "./Tag.js";

// (the client refreshes its skill state)
export class SkillRefresh extends Tag {
    static GUID = "96042116AD8B3E70AC0E233C4B5D5B86";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT)]));
    }
}
