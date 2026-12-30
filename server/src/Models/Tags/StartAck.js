import { Tag } from "./Tag.js";

// (the leader's start is taken)
export class StartAck extends Tag {
    static GUID = "95FAD30D39F63852A45E5D76A9A665CF";
    static PRESENT = 1;
    static STARTED = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u8(this.STARTED)]));
    }
}
