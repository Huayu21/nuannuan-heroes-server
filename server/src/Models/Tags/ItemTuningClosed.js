import { Tag } from "./Tag.js";

// (an item tuning session closed)
export class ItemTuningClosed extends Tag {
    static GUID = "388E3D2E5D07388B8E3F1749AE30ACF6";
    static PRESENT = 1;

    /** [01][u64 session uid] @param {number} tag the packet's wire code @param {bigint} sessionUid @returns {Buffer} the frame bytes */
    static serial(tag, sessionUid) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u64(sessionUid)]));
    }
}
