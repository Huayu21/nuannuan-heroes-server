/** @import { MailsTable } from "./MailsTable.js" */
/** @import { ItemsTable } from "../../Item/Tables/ItemsTable.js" */

export class MailboxEntry {
    /** @type {MailsTable} */ mail;
    /** @type {string | null} */ senderCharName;
    /** @type {ItemsTable[]} */ items;
}
