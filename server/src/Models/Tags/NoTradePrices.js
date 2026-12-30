import { Tag } from "./Tag.js";

// (exchange prices per item: this server has no market statistics)
export class NoTradePrices extends Tag {
    static GUID = "EE9E5F43D9123DADA523843609DF1833";
    static ROUTE = Buffer.from(this.GUID, "hex");
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this.ROUTE, this._u8(this.PRESENT), this._cp(1)]));
    }
}
