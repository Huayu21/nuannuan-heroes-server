import { Tag } from "./Tag.js";

// (the fatigue bonus of a furniture use)
export class FatigueBonus extends Tag {
    static GUID = "5FEA82566CAB321BAE726A4151D17AF1";
    static PRESENT = 1;
    static UNKNOWN_FLAG = 0;

    /** @param {number} tag the packet's wire code @param {number} bonus @returns {Buffer} the frame bytes */
    static serial(tag, bonus) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u8(this.UNKNOWN_FLAG), this._u32(bonus)]));
    }
}
