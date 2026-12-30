import { Tag } from "./Tag.js";

// (no shared pet foods, the full list)
export class NoPetFoods extends Tag {
    static GUID = "20670C64D1753FCBA532B0190B483667";
    static PRESENT = 1;
    static EMPTY_LIST = 1;
    static FULL_LIST = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._cp(this.EMPTY_LIST), this._u8(this.FULL_LIST)]));
    }
}
