import { Tag } from "./Tag.js";

// (no equipment rental)
export class NoEquipRental extends Tag {
    static GUID = "C4DF60E24D07335A916C3DDF6A1B1511";
    static PRESENT = 1;
    static NO_FLAG = 0;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u8(this.NO_FLAG), this._u8(this.NO_FLAG)]));
    }
}
