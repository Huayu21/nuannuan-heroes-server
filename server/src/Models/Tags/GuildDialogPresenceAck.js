import { Tag } from "./Tag.js";

// (the guild dialog presence acknowledged)
export class GuildDialogPresenceAck extends Tag {
    static GUID = "48FB06936B713318BF8681BEB8091ED3";
    static PRESENT = 1;
    // the u8 after the presence byte
    static UNKNOWN_ACK_BYTE = 1;

    /** [01][u8 unknown] @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u8(this.UNKNOWN_ACK_BYTE)]));
    }
}
