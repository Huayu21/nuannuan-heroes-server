import { Tag } from "./Tag.js";

// (the char's available AP after a settlement)
export class ActionPoints extends Tag {
    static GUID = "7E1A6A9784023BA49C02F7E20BEF1BE2";
    static PRESENT = 1;
    static MEDITATION_AP_TIME = 2130000n;
    static NO_MEDITATION = 0n;
    static QUERIED_MEDITATION_AP_TIME = 3510000n;
    // the meditation time every AP answer carries: a fixed 60 minutes
    static FIXED_MEDITATION_TIME = 3600000n;
    static AP_CAP = 0xFFFFFFFF;

    /** @param {number} tag the packet's wire code @param {number} ap @param {bigint} meditationApTime @returns {Buffer} the frame bytes */
    static serial(tag, ap, meditationApTime) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u64(meditationApTime), this._u32(ap), this._u32(this.AP_CAP)]));
    }
}
