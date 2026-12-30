import { MailType } from "../Models/Mail/MailType.js";

export class MailHandler {
    static async charMailsAsync(charRepo, itemRepo, charId) {
        return await MailHandler._mailboxAsync(itemRepo, await charRepo.selectCharMailsAsync(charId));
    }

    /** the char's sent folder: the mails it sent to chars, each with its receiver's name and its attachments */
    static async charSentMailsAsync(charRepo, itemRepo, charId) {
        const headers = await charRepo.selectCharSentMailsAsync(charId, MailType.CHAR_SENT);
        if (headers.length === 0) return [];
        const attachments = await itemRepo.selectMailAttachmentsAsync(headers.map(header => header.id));
        const byMail = Map.groupBy(attachments, item => item.mail_id);
        return headers.map(({ receiver_char_name: receiverCharName, ...mail }) => ({
            mail,
            receiverCharName,
            items: byMail.get(mail.id)?.map(({ mail_id, ...item }) => item) ?? [],
        }));
    }

    static async userMailsAsync(userRepo, itemRepo, userId) {
        return await MailHandler._mailboxAsync(itemRepo, await userRepo.selectUserMailsAsync(userId));
    }

    static async _mailboxAsync(itemRepo, headers) {
        if (headers.length === 0) return [];
        const attachments = await itemRepo.selectMailAttachmentsAsync(headers.map(header => header.id));
        const byMail = Map.groupBy(attachments, item => item.mail_id);
        return headers.map(({ sender_char_name: senderCharName, ...mail }) => ({
            mail,
            senderCharName,
            items: byMail.get(mail.id)?.map(({ mail_id, ...item }) => item) ?? [],
        }));
    }
}
