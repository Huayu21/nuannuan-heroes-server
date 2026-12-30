import { Tag } from "./Tag.js";

// (the verdict on a second password: submitted, or set up)
export class SecondPassword extends Tag {
    static GUID = "F288A526327F3D5CAE479C898A847B01";
    static PRESENT = 1;
    static SUBMITTED = 0;
    static SET_UP = 1;
    static NO_RETRY = -1;

    /** @param {number} tag the packet's wire code @param {boolean} isPassed @param {number} failCount @param {boolean} isSetUp @returns {Buffer} the frame bytes */
    static serial(tag, isPassed, failCount, isSetUp) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(isSetUp ? this.SET_UP : this.SUBMITTED),
            this._u8(isPassed ? 1 : 0),
            this._u32(failCount),
            this._i32(this.NO_RETRY),
        ]));
    }
}
