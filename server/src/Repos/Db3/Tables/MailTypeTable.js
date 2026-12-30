// one row of db3 MailTypeInfo: what sending a mail of the type costs and how long it stays (the express columns are not kept)
export class MailTypeTable {
    /** @type {number} */ mail_type;
    /** @type {string} */ description;
    /** @type {number} */ expire_in_minutes;
    /** @type {number} */ fee;
    /** @type {number} */ fee_for_item;
    /** @type {number} */ fee_for_gold;
}
