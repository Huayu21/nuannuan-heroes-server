import { Tag } from "./Tag.js";

// (the last equipment transfer: never)
export class NoEquipTransfer extends Tag {
    static GUID = "46B95B7F4EA13593A6EE146AD0F9274D";
    static PRESENT = 1;
    static LAST_GIVE_TIME = 0;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(this.LAST_GIVE_TIME)]));
    }
}
