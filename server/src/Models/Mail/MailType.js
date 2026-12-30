// The mail types the server sends (the mails.mail_type byte)
export class MailType {
    static TEXT = 1;
    static ITEM = 2;
    static ITEM_CHARGE = 3;
    // the mail carrying a letter's cash-on-delivery gold to its sender once the receiver pays it
    static CHARGE_PAY = 4;
    // the types a char sends to a char (its sent folder lists them)
    static CHAR_SENT = Object.freeze([MailType.TEXT, MailType.ITEM, MailType.ITEM_CHARGE]);
    static GM = 11;
    static SYSTEM = 26;
    static MISSION = 34;
    static STORY = 57;
    static AUCTION_BUY_GIVE = 46;
    static AUCTION_SOLD = 47;
}
