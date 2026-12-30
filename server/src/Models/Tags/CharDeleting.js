import { Tag } from "./Tag.js";

// (the answer: the char, by its roster creation second, is frozen or deleted)
export class CharDeleting extends Tag {
    static GUID = "978DEAF0F8823E0C8D2CD333AE6DFB9B";
    static PRESENT = 1;
    static STATE_DELETED = 1;
    static STATE_FROZEN = 2;
    static UNKNOWN_WORD = 0;

    /**
     * @param {number} tag the packet's wire code @param {number} createdAt the roster's creation second of the char
     * @param {number} state STATE_FROZEN (a live char's first delete) or STATE_DELETED (a frozen char's delete)
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, createdAt, state) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(createdAt), this._u32(state), this._u32(this.UNKNOWN_WORD)]));
    }
}
