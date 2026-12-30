import { Tag } from "./Tag.js";

// the compose window's recipient found: [01][u8 unknown][str recipient name][u8 class id][u32 level]
export class MailRecipient extends Tag {
    static GUID = "A3D55D893AD932CD8C37E6496F980599";
    static PRESENT = 1;
    // the u8 before the recipient's name
    static UNKNOWN_RECIPIENT_BYTE = 1;

    /** @param {number} tag the packet's wire code @param {{ char_name: string, class_id: number, char_level: number }} recipient @returns {Buffer} the frame bytes */
    static serial(tag, recipient) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(this.UNKNOWN_RECIPIENT_BYTE),
            this._str(recipient.char_name),
            this._u8(recipient.class_id),
            this._u32(recipient.char_level),
        ]));
    }
}
