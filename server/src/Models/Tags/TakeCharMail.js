import { MailTag } from "./MailTag.js";

// (the result of a take from the char box)
export class TakeCharMail extends MailTag {
    static GUID = "41B78A5375E83A6B970A0F95B938BAF1";

    /** @param {number} tag the packet's wire code @param {bigint} mailId @param {number} result MailTake.resultOf @returns {Buffer} the frame bytes */
    static serial(tag, mailId, result) {
        return this._takeResult(tag, mailId, result);
    }
}
