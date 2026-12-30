import { Tag } from "./Tag.js";

export class DyeOfferRecords extends Tag {
    static GUID = "CD93C12F06FC3B849F4DE1568B4DAC16";
    static PRESENT = 1;
    static UNKNOWN_FLAG = 1;

    /**
     * [01][cp n+1] n x OFFER, OFFER = [01][u64 listing uid][str item class][u64 unit price][u32 colour 0x00RRGGBB][u8 unknown flag]
     * @param {number} tag the packet's wire code
     * @param {{ listingId: bigint, itemClass: string, unitPrice: number, colour: number }[]} offers in answer order
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, offers) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(offers.length + 1),
            ...offers.flatMap(offer => [
                this._u8(this.PRESENT),
                this._u64(offer.listingId),
                this._str(offer.itemClass),
                this._u64(BigInt(offer.unitPrice)),
                this._u32(offer.colour),
                this._u8(this.UNKNOWN_FLAG),
            ]),
        ]));
    }
}
