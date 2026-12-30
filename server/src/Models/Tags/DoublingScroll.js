import { Tag } from "./Tag.js";

// (the doubling scroll schedule: nothing scheduled, stamped with the time of the load)
export class DoublingScroll extends Tag {
    static GUID = "699661CFEF953F9ABC2F72962E9FF1AA";
    static PRESENT = 1;
    static EMPTY_LIST = 1;
    static NO_TEXT = "";
    static UNKNOWN_VALUE = 0;
    static NO_FLAG = 0;
    static DETAIL_KIND = 5;
    static NO_TIME = 0n;
    static ENTRY_LISTS_A = 7;
    static ENTRY_LISTS_B = 6;
    static BIND_GOLD = 0;

    /** @param {number} tag the packet's wire code @param {string} timeText the UTC+8 text of now @returns {Buffer} the frame bytes */
    static serial(tag, timeText) {
        const empty = this._cp(this.EMPTY_LIST);
        const unknown = this._u32(this.UNKNOWN_VALUE);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            unknown,
            this._str(this.NO_TEXT),
            empty,
            empty,
            this._str(timeText),
            unknown,
            unknown,
            unknown,
            this._u8(this.PRESENT),
            this._str(this.NO_TEXT),
            unknown,
            this._u8(this.NO_FLAG),
            this._u8(this.DETAIL_KIND),
            unknown,
            unknown,
            empty,
            ...Array(this.ENTRY_LISTS_A).fill(empty),
            this._u64(this.NO_TIME),
            unknown,
            unknown,
            empty,
            empty,
            ...Array(this.ENTRY_LISTS_B).fill(empty),
            unknown,
            unknown,
            unknown,
            unknown,
            empty,
            this._u32(this.BIND_GOLD),
        ]));
    }
}
