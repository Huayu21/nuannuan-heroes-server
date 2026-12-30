// the box a mail is in: one of char_id (chars_has_mails) and user_id (users_has_mails) is set
export class MailBoxTable {
    /** @type {bigint} */ mail_id;
    /** @type {bigint | null} */ char_id;
    /** @type {number | null} */ user_id;
}
