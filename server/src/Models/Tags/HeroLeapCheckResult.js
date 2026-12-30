import { Tag } from "./Tag.js";

export class HeroLeapCheckResult extends Tag {
    static GUID = "DE23A709714A31C8B36F123D56E6341A";
    static PRESENT = 1;
    static UNKNOWN_RESULT = 2;

    /** [01][u32 result]: 0 = the leap dialog opens, else it stays closed @param {number} tag the packet's wire code @param {number} result @returns {Buffer} */
    static serial(tag, result) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(result),
        ]));
    }
}
