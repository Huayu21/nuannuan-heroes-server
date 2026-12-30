import { MailTag } from "./MailTag.js";
import { CharMails } from "./CharMails.js";
/** @import { MailboxEntry } from "../../Repos/Char/Tables/MailboxEntry.js" */

// (one mail of the char's mailbox opened: its kind, its first attachment, its sender, title and body key)
export class CharMailDetail extends MailTag {
    static GUID = "99F58ED5AB49372EB0F2C8A28F4CB3BF";
    static NO_ATTACHMENT = 0;
    static HAS_ATTACHMENT = 1;
    // the u8 after the attachment
    static UNKNOWN1 = 2;
    // the trailing u32
    static UNKNOWN2 = 0;

    /** @param {number} tag the packet's wire code @param {MailboxEntry} entry @param {number} now unix ms @returns {Buffer} the frame bytes */
    static serial(tag, entry, now) {
        const { mail } = entry;
        const [attachment] = entry.items;
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u64(mail.id),
            this._u8(mail.mail_type),
            ...(attachment === undefined ? [this._u8(this.NO_ATTACHMENT)] : [this._u8(this.HAS_ATTACHMENT), this._attachment(attachment, mail, now, attachment.id)]),
            this._u8(this.UNKNOWN1),
            this._str(mail.from_char_id === null ? CharMails.systemSenderOf(mail) : this._sender(entry)),
            this._str(mail.mail_title),
            this._str(mail.mail_body),
            this._u32(this.UNKNOWN2),
        ]));
    }
}
