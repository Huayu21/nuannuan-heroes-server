import { Tag } from "./Tag.js";

// (the second password state at the character select: at login and before every roster; an account without one is asked
// for its first setup and counts as passed)
export class SecondPasswordState extends Tag {
    static GUID = "D6F34AD8BAB530F592255847A4DC160E";
    static PRESENT = 1;
    static UNKNOWN_FLAG_13 = 0;
    static UNKNOWN_VALUE_04 = 0;
    static NOT_RESTRICTED = -1;

    /** @param {number} tag the packet's wire code @param {boolean} hasSecondPassword @param {boolean} isPassed @returns {Buffer} the frame bytes */
    static serial(tag, hasSecondPassword, isPassed) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(hasSecondPassword ? 0 : 1),
            this._u8(hasSecondPassword ? 1 : 0),
            this._u8(isPassed ? 1 : 0),
            this._u8(this.UNKNOWN_FLAG_13),
            this._u32(this.UNKNOWN_VALUE_04),
            this._i32(this.NOT_RESTRICTED),
        ]));
    }
}
