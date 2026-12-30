import { Tag } from "./Tag.js";

// the send ask answered: [01][u32 unknown]
export class MailSendAck extends Tag {
    static GUID = "265E34BD620A377E93E02EA0A378010E";
    static PRESENT = 1;
    // the u32 after the presence byte
    static UNKNOWN_SEND_WORD = 0xFFFFFFFF;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(this.UNKNOWN_SEND_WORD)]));
    }
}
