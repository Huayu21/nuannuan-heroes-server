import { Tag } from "./Tag.js";

// (the life skill a char has just learned)
export class ManufactureLearned extends Tag {
    static GUID = "243E5731011E3D0ABAAD0B5C9C327BF0";
    static PRESENT = 1;
    static UNKNOWN_TAIL = 0;

    /**
     * @param {number} tag the packet's wire code
     * @param {string} manufactureKey the learned skill
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, manufactureKey) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._str(manufactureKey), this._u32(this.UNKNOWN_TAIL)]));
    }
}
