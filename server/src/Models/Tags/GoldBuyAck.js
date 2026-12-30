import { Tag } from "./Tag.js";

export class GoldBuyAck extends Tag {
    static GUID = "8240D3D4A5363A1EA7AB62AC367B42B3";
    static PRESENT = 1;
    // placeholder: a refused buy answers no lots
    static NOTHING_BOUGHT = 0n;

    /** @param {number} tag the packet's wire code @param {bigint} lots the lots total of the filled ask @returns {Buffer} the frame bytes */
    static serial(tag, lots) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u64(lots)]));
    }
}
