import { Tag } from "./Tag.js";

// (the account's wallet fund)
export class AccountFund extends Tag {
    static GUID = "8941F0D2E5D8362D86DED2B835DBFF17";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {bigint} fund @returns {Buffer} the frame bytes */
    static serial(tag, fund) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u64(fund)]));
    }
}
