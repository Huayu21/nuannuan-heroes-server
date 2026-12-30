import { Tag } from "./Tag.js";

// (no quick quests)
export class NoQuickQuests extends Tag {
    static GUID = "BB7FEFD56F35328B89F14C1BB0184838";
    static PRESENT = 1;
    static EMPTY_LIST = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._cp(this.EMPTY_LIST), this._cp(this.EMPTY_LIST)]));
    }
}
