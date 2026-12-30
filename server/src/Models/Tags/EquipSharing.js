import { Tag } from "./Tag.js";

// (the equipment sharing state at the character select: nothing shared)
export class EquipSharing extends Tag {
    static GUID = "E52EBEF9FB9C32448364E70CCCE710CC";
    static PRESENT = 1;
    static NO_CHAR = 0n;
    static NO_CHANGE_TIME = 0;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u64(this.NO_CHAR), this._u64(this.NO_CHAR), this._i32(this.NO_CHANGE_TIME)]));
    }
}
