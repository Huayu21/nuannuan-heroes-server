import { TimeUtil } from "../../Utils/TimeUtil.js";
import { MailTag } from "./MailTag.js";
import { MailType } from "../Mail/MailType.js";
/** @import { MailboxEntry } from "../../Repos/Char/Tables/MailboxEntry.js" */

// (the char's mailbox with its attachments and their item ids, then its sent folder; serial leaves the sent folder empty)
export class CharMails extends MailTag {
    static GUID = "6AEE7D3AFF2D356482B41741F41CB231";
    static EMPTY_LIST = 1;
    // the sender name of a system mail (no sending char)
    static SYSTEM_MAIL_SENDER_NAME = "Heroes_GameUI_MailSender_GM";
    // the sender of a story mail
    static STORY_MAIL_SENDER_NAME = "Heroes_GameUI_MailSender_SYSTEM";
    static NO_SENT_MAILS = Object.freeze([]);
    // the sent mail's u8 after its send time
    static UNKNOWN_SENT_BYTE = 0;
    // the sent mail's first u32 after that byte: by whether the mail carries attachments
    static UNKNOWN_SENT_WORD_WITHOUT_ATTACHMENTS = 0;
    static UNKNOWN_SENT_WORD_WITH_ATTACHMENTS = 1;
    // the sent mail's second u32 after that byte
    static UNKNOWN_SENT_SECOND_WORD = 0;

    /** @param {number} tag the packet's wire code @param {MailboxEntry[]} entries newest first @param {string} charName @param {number} now unix ms @returns {Buffer} the frame bytes */
    static serial(tag, entries, charName, now) {
        return this.serialWithSentMails(tag, entries, this.NO_SENT_MAILS, charName, now);
    }

    /**
     * @param {number} tag the packet's wire code @param {MailboxEntry[]} entries newest first
     * @param {{ mail: object, receiverCharName: string, items: object[] }[]} sentEntries the char's sent folder, newest first (MailHandler.charSentMailsAsync)
     * @param {string} charName @param {number} now unix ms @returns {Buffer} the frame bytes
     */
    static serialWithSentMails(tag, entries, sentEntries, charName, now) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(entries.length + 1),
            ...entries.flatMap(entry => [this._u8(this.PRESENT), this._charMail(entry, charName, now)]),
            this._cp(sentEntries.length + 1),
            ...sentEntries.flatMap(entry => [this._u8(this.PRESENT), this._sentMail(entry, charName, now)]),
            this._u32(entries.filter(entry => !entry.mail.is_read).length),
        ]));
    }

    static _sentMail(entry, charName, now) {
        const { mail } = entry;
        return Buffer.concat([
            this._u64(mail.id),
            this._u8(mail.mail_type),
            this._str(charName),
            this._str(entry.receiverCharName),
            this._str(mail.mail_title),
            this._u32(mail.expires_at === null ? this.NO_EXPIRY : Math.max(0, TimeUtil.remainingSeconds(Number(mail.expires_at), now))),
            this._u32(TimeUtil.unixSeconds(Number(mail.sent_at))),
            this._u8(this.UNKNOWN_SENT_BYTE),
            this._u32(entry.items.length === 0 ? this.UNKNOWN_SENT_WORD_WITHOUT_ATTACHMENTS : this.UNKNOWN_SENT_WORD_WITH_ATTACHMENTS),
            this._u32(this.UNKNOWN_SENT_SECOND_WORD),
            this._cp(entry.items.length + 1),
            ...entry.items.flatMap(item => [this._u8(this.PRESENT), this._attachment(item, mail, now, item.id)]),
        ]);
    }

    /** the sender name of a mail no char sent @param {object} mail @returns {string} */
    static systemSenderOf(mail) {
        return mail.mail_type === MailType.STORY ? this.STORY_MAIL_SENDER_NAME : this.SYSTEM_MAIL_SENDER_NAME;
    }

    static _charMail(entry, charName, now) {
        const { mail } = entry;
        return Buffer.concat([
            this._u64(mail.id),
            this._u8(mail.mail_type),
            this._str(mail.from_char_id === null ? this.systemSenderOf(mail) : this._sender(entry)),
            this._str(charName),
            this._str(mail.mail_title),
            this._u32(mail.expires_at === null ? this.NO_EXPIRY : Math.max(0, TimeUtil.remainingSeconds(Number(mail.expires_at), now))),
            this._u32(TimeUtil.unixSeconds(Number(mail.sent_at))),
            this._u8(mail.is_read ? 1 : 0),
            this._u32(mail.is_received ? this.TAKEN : this.NOT_TAKEN),
            this._u32(mail.charge_gold),
            this._cp(entry.items.length + 1),
            ...entry.items.flatMap(item => [this._u8(this.PRESENT), this._attachment(item, mail, now, item.id)]),
        ]);
    }
}
