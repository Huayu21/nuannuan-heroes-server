import { Tag } from "./Tag.js";

// (a guild house action's result: 0 = done, else the failure the client shows)
export class GuildHouseResult extends Tag {
    static GUID = "88378C7F4945331D99789690FDEB12F2";
    static PRESENT = 1;
    static RESULT_OK = 0;
    static RESULT_FAIL_EXCEPTION_OCCUR = 1;
    static RESULT_FAIL_GUILD_MEMBER = 3;
    static RESULT_STATE_NOT_IN_HOUSE = 6;
    static RESULT_VENDING_FAIL = 8;

    /** @param {number} tag the packet's wire code @param {number} result @returns {Buffer} the frame bytes */
    static serial(tag, result) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u8(result)]));
    }
}
