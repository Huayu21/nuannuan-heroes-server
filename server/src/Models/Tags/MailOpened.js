import { Tag } from "./Tag.js";

// a mail opened (read): [01][u64 mail id]
export class MailOpened extends Tag {
    static GUID = "7D441F8752E63F5BB482C5A0CE7C14CB";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {bigint} mailId the ask's mail, echoed @returns {Buffer} the frame bytes */
    static serial(tag, mailId) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u64(mailId)]));
    }
}
