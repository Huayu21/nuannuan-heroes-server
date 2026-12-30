import { TimeUtil } from "../../Utils/TimeUtil.js";
import { MailType } from "./MailType.js";
/** @import { MailTypeTable } from "../../Repos/Db3/Tables/MailTypeTable.js" */

/*
 * A mail one char sends another (pure): its MailTypeInfo row prices it and dates its expiry. The attached item's count and the gold the
 * letter carries (a gold attachment) are what the sender gives up besides the fee; the letter's cash-on-delivery amount is what the
 * receiver pays to take it (the mail's charge_gold).
 */
export class MailSend {
    static GOLD_FEE_UNIT = 100;
    static GOLD_ITEM_CLASS = "gold";
    // the body of a mail sent with no content of its own
    static EMPTY_CONTENT_BODY = "GameUI_heroes_Server_MailFactory_MakeMail_EmptyContent";

    /** the body a sent mail stores: its content, the empty-content body when it has none @param {string | null} content @returns {string} */
    static bodyOf(content) {
        return content === null || content === "" ? MailSend.EMPTY_CONTENT_BODY : content;
    }

    /** @param {MailTypeTable[]} mailTypes @param {number} mailType @returns {MailTypeTable | null} the row of a type a char may send */
    static mailTypeOf(mailTypes, mailType) {
        if (!MailType.CHAR_SENT.includes(mailType)) return null;
        return mailTypes.find(row => row.mail_type === mailType) ?? null;
    }

    /** @param {MailTypeTable} row @param {number} itemCount the attached item's count, 0 = none @param {number} goldAmount the attached gold, 0 = none @returns {number} */
    static feeOf(row, itemCount, goldAmount) {
        // fee = Fee + FeeForItem × itemCount + FeeForGold × goldAmount / 100, rounded down
        return row.fee + row.fee_for_item * itemCount + Math.floor(row.fee_for_gold * goldAmount / MailSend.GOLD_FEE_UNIT);
    }

    /** @param {MailTypeTable} row @param {number} sentAt unix ms @returns {number} unix ms */
    static expiresAtOf(row, sentAt) {
        // expiresAt = sentAt + Expire_in minutes
        return sentAt + TimeUtil.minutes(row.expire_in_minutes);
    }
}
