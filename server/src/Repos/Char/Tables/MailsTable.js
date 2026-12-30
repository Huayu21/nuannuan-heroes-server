// one row of mails
export class MailsTable {
    /** @type {bigint} */ id;
    /** @type {number} */ mail_type;
    /** @type {bigint | null} */ from_char_id;
    /** @type {string} */ mail_title;
    /** @type {string} */ mail_body;
    /** @type {number} */ charge_gold;
    /** @type {bigint} */ sent_at;
    /** @type {bigint | null} */ expires_at;
    /** @type {boolean} */ is_read;
    /** @type {boolean} */ is_received;
}
