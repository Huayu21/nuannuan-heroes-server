import { Tag } from "./Tag.js";

export class GoldOffers extends Tag {
    static GUID = "A5FFA36321293B4E982A43C0D833532C";
    static PRESENT = 1;
    static ONE = 1;
    static ZERO = 0;

    /**
     * @param {number} tag the packet's wire code
     * @param {{ offerId: bigint, lotsRemaining: number, priceHeroCoin: number, secondsRemaining: number }[]} offers
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, offers) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(offers.length + 1),
            ...offers.flatMap(offer => [
                this._u64(offer.offerId),
                this._u8(this.ONE),
                this._u64(offer.offerId),
                this._u32(offer.lotsRemaining),
                this._u32(this.ZERO),
                this._u32(offer.priceHeroCoin),
                this._u32(offer.secondsRemaining),
            ]),
        ]));
    }
}
