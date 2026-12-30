import { Tag } from "./Tag.js";

// (the item burn gauge, the same for everyone)
export class BurnGauge extends Tag {
    static GUID = "797C241ED88434FAAED47F8022D472DE";
    static PRESENT = 1;
    static CURRENT = 535691;
    static THRESHOLD = 4000000;
    static MAXIMUM = 6666667;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(this.CURRENT), this._u32(this.THRESHOLD), this._u32(this.MAXIMUM)]));
    }
}
