import { MailTag } from "./MailTag.js";

// (the result of a take from the account box)
export class TakeUserMail extends MailTag {
    static GUID = "996649645B4730EDA85709A8A53C2B4E";

    /** @param {number} tag the packet's wire code @param {bigint} mailId @param {number} result MailTake.resultOf @returns {Buffer} the frame bytes */
    static serial(tag, mailId, result) {
        return this._takeResult(tag, mailId, result);
    }
}
