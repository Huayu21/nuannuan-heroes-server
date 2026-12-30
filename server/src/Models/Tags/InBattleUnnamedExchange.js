import { Tag } from "./Tag.js";

// (an exchange inside a battle whose meaning is not proven: the client's word and flag, the server's fixed word and flag)
export class InBattleUnnamedExchange extends Tag {
    static GUID = "6E57615CD148354D9FC904E334BF0DBA";
    static PRESENT = 1;
    static UNKNOWN_ANSWER_WORD = 719;
    static UNKNOWN_ANSWER_FLAG = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(this.UNKNOWN_ANSWER_WORD), this._u8(this.UNKNOWN_ANSWER_FLAG)]));
    }
}
