import { Tag } from "./Tag.js";

// (a guild supper use's result: 0 = done, else the failure the client shows)
export class GuildSupperUseResult extends Tag {
    static GUID = "274B46B5B9133E658257C97EF52456AD";
    static PRESENT = 1;
    static RESULT_OK = 0;
    static RESULT_FAIL_NOT_USABLE_CHANNEL = 2;
    static RESULT_FAIL_NO_ITEM = 3;
    static RESULT_FAIL_NO_POTION_INFO = 4;

    /** @param {number} tag the packet's wire code @param {number} result @returns {Buffer} the frame bytes */
    static serial(tag, result) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(result)]));
    }
}
