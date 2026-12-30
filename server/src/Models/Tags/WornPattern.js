import { Tag } from "./Tag.js";

// (the char's worn pattern: its id and slot, 0 left / 1 right; at load none is worn)
export class WornPattern extends Tag {
    static GUID = "3E257B50B6BA32A880A5DE23037F140B";
    static PRESENT = 1;
    static NO_USE = -1;

    /** @param {number} tag the packet's wire code @param {number} patternId @param {number} slot @returns {Buffer} the frame bytes */
    static serial(tag, patternId, slot) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._i32(patternId), this._i32(slot)]));
    }
}
