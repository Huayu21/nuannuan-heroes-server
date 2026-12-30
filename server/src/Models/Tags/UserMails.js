import { TimeUtil } from "../../Utils/TimeUtil.js";
import { MailTag } from "./MailTag.js";
/** @import { MailboxEntry } from "../../Repos/Char/Tables/MailboxEntry.js" */

// (the account's mailbox with its attachments)
export class UserMails extends MailTag {
    static GUID = "69E9C43BC3B33E59BF5E21DF75DFD868";
    static UNKNOWN_FLAG = 0;
    // the sender of an account mail no char sent (the attendance race, battle pass and today mission rewards)
    static SYSTEM_MAIL_SENDER_NAME = "Heroes_GameUI_MailSender_SYSTEM";

    /** @param {number} tag the packet's wire code @param {MailboxEntry[]} entries newest first @param {number} now unix ms @returns {Buffer} the frame bytes */
    static serial(tag, entries, now) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(entries.length + 1),
            ...entries.flatMap(entry => [this._u8(this.PRESENT), this._mail(entry, now)]),
            this._u32(entries.filter(entry => !entry.mail.is_read).length),
            this._u32(entries.length),
        ]));
    }

    static _mail(entry, now) {
        const { mail } = entry;
        return Buffer.concat([
            this._u64(mail.id),
            this._cp(entry.items.length + 1),
            ...entry.items.flatMap(item => [this._u8(this.PRESENT), this._attachment(item, mail, now, this.NO_ITEM_ID)]),
            this._str(mail.from_char_id === null ? this.SYSTEM_MAIL_SENDER_NAME : this._sender(entry)),
            this._u32(TimeUtil.unixSeconds(Number(mail.sent_at))),
            this._str(mail.mail_title),
            this._str(mail.mail_body),
            this._u32(mail.expires_at === null ? this.NO_EXPIRY : TimeUtil.unixSeconds(Number(mail.expires_at))),
            this._u8(mail.is_read ? 1 : 0),
            this._u32(mail.is_received ? this.TAKEN : this.NOT_TAKEN),
            this._u8(this.UNKNOWN_FLAG),
        ]);
    }
}
