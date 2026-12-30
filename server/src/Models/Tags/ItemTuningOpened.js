import { Tag } from "./Tag.js";

// (an item tuning session opened on an item)
export class ItemTuningOpened extends Tag {
    static GUID = "D6C42E15D6723D698F7B30774861CECE";
    static PRESENT = 1;
    static DIALOG_STATE = 1;

    /** [01][u32 1][u64 session uid][u64 target uid] @param {number} tag the packet's wire code @param {bigint} sessionUid @param {bigint} targetUid @returns {Buffer} the frame bytes */
    static serial(tag, sessionUid, targetUid) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(this.DIALOG_STATE), this._u64(sessionUid), this._u64(targetUid)]));
    }
}
