import { HotSpringPowderTag } from "./HotSpringPowderTag.js";

// (the answer to a powder poured by the char: its result; 0 shows nothing)
export class HotSpringAddPotionResult extends HotSpringPowderTag {
    static GUID = "DBA4A0C8E1EA3D79B59E048471DA5200";
    static ABSENT = 0;

    /** @param {number} tag the packet's wire code [01][u32 result][str unknown][no powder] @param {number} result HotSpringPour.RESULT @returns {Buffer} the frame bytes */
    static serial(tag, result) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(result), this._str(this.UNKNOWN_TEXT), this._u8(this.ABSENT)]));
    }
}
