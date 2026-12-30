import { MailTakeAccountMailRequest } from "../Tags/Requests/MailTakeAccountMailRequest.js";
import { MailTakeCharMailRequest } from "../Tags/Requests/MailTakeCharMailRequest.js";
import { MailOpenRequest } from "../Tags/Requests/MailOpenRequest.js";
import { MailDetailRequest } from "../Tags/Requests/MailDetailRequest.js";
import { MailRecipientQueryRequest } from "../Tags/Requests/MailRecipientQueryRequest.js";
import { MailSendRequest } from "../Tags/Requests/MailSendRequest.js";
import { MailSendCompletedRequest } from "../Tags/Requests/MailSendCompletedRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";
// World c2s mail requests (payload after the 16-byte token): one take = one mail with all of its attachments.
export class MailRequests {
    static TOKEN = Object.freeze({
        TAKE_ACCOUNT_MAIL: MailTakeAccountMailRequest.GUID,
        TAKE_CHAR_MAIL: MailTakeCharMailRequest.GUID,
        OPEN: MailOpenRequest.GUID,
        DETAIL: MailDetailRequest.GUID,
        RECIPIENT_QUERY: MailRecipientQueryRequest.GUID,
        SEND: MailSendRequest.GUID,
        SEND_COMPLETED: MailSendCompletedRequest.GUID,
    });
    static OPEN_BYTES = 25;
    static NO_ATTACHMENT_CP = 1;
    static ONE_ATTACHMENT_CP = 2;

    /** [token][01][u64 mailId] — open (read) a mail of either box @param {Buffer} body @returns {bigint} the mail id */
    static open2(body) {
        if (body.length !== MailRequests.OPEN_BYTES) throw new Error(`open mail: ${body.length} bytes`);
        return body.readBigUInt64BE(17);
    }

    /** [token][01][u64 mailId] — one mail of the char's mailbox opened in full @param {Buffer} body @returns {bigint} the mail id */
    static detail2(body) {
        if (body.length !== MailRequests.OPEN_BYTES) throw new Error(`mail detail: ${body.length} bytes`);
        return body.readBigUInt64BE(17);
    }

    /** [token][01][u64 mailId] @param {Buffer} body @returns {bigint} the mail id */
    static takeUserMail2(body) {
        if (body.length !== 25) throw new Error(`take user mail: ${body.length} bytes`);
        return body.readBigUInt64BE(17);
    }

    /** [token][01][u64 mailId][u8]; the trailing u8 is 0 from the UI, meaning unknown @param {Buffer} body @returns {bigint} the mail id */
    static takeCharMail2(body) {
        if (body.length !== 26) throw new Error(`take char mail: ${body.length} bytes`);
        return body.readBigUInt64BE(17);
    }

    /** [token][01][str recipient name] — the compose window's recipient query @param {Buffer} body @returns {string | null} the name asked */
    static recipientQuery2(body) {
        WorldWire.readPresence(body, 16);
        const { text, end } = WorldWire.readStr(body, 17);
        if (end !== body.length) throw new Error(`mail recipient query: ${body.length - end} trailing bytes`);
        return text;
    }

    /**
     * [token][01][u8 mailType][str recipient][str title][str content][cp attachments + 1], cp 2: [01][u64 itemId][str itemClass][u32 amount],
     * then on both forms [u32 goldAmount][u32 codAmount] — the gold the letter carries and the letter's cash-on-delivery the receiver pays to take it
     * @param {Buffer} body
     * @returns {{ mailType: number, recipientName: string | null, title: string | null, content: string | null,
     *   attachment: { itemId: bigint, itemClass: string | null, amount: number } | null, goldAmount: number, codAmount: number }}
     *   attachment null = no attachment
     */
    static send2(body) {
        WorldWire.readPresence(body, 16);
        const mailType = body.readUInt8(17);
        const recipient = WorldWire.readStr(body, 18);
        const title = WorldWire.readStr(body, recipient.end);
        const content = WorldWire.readStr(body, title.end);
        const attachments = WorldWire.readCp(body, content.end);
        let at = attachments.end;
        let attachment = null;
        if (attachments.value === MailRequests.ONE_ATTACHMENT_CP) {
            if (!WorldWire.readPresence(body, at)) throw new Error(`mail send: absent attachment at ${at}`);
            const itemId = body.readBigUInt64BE(at + 1);
            const itemClass = WorldWire.readStr(body, at + 9);
            at = itemClass.end;
            attachment = { itemId, itemClass: itemClass.text, amount: body.readUInt32BE(at) };
            at += 4;
        } else if (attachments.value !== MailRequests.NO_ATTACHMENT_CP) {
            throw new Error(`mail send: attachment cp ${attachments.value}`);
        }
        const goldAmount = body.readUInt32BE(at);
        const codAmount = body.readUInt32BE(at + 4);
        at += 8;
        if (at !== body.length) throw new Error(`mail send: ${body.length - at} trailing bytes`);
        return { mailType, recipientName: recipient.text, title: title.text, content: content.text, attachment, goldAmount, codAmount };
    }

    /** [token][01] — follows every send @param {Buffer} body */
    static sendCompleted2(body) {
        WorldWire.readPresence(body, 16);
        if (body.length !== 17) throw new Error(`mail send completed: ${body.length - 17} trailing bytes`);
    }
}
