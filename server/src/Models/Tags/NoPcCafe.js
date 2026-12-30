import { Tag } from "./Tag.js";

// (PC cafe u32, account secured u8: no cafe, not secured)
export class NoPcCafe extends Tag {
    static GUID = "8DD62AAAE90537C4ABFBDF6B247AD35F";
    static PRESENT = 1;
    static PC_CAFE = 0;
    static ACCOUNT_SECURED = 0;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(this.PC_CAFE), this._u8(this.ACCOUNT_SECURED)]));
    }
}
