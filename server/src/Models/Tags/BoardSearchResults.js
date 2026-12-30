import { Tag } from "./Tag.js";

// (an exchange search's listings, cheapest first, then the asking request id echoed)
export class BoardSearchResults extends Tag {
    static GUID = "BA56515C9DCD39109134B53D543404AE";
    static PRESENT = 1;
    static NO_MORE_PAGES = 0;
    static ROWS_FOUND = 0;
    static NOTHING_FOUND = 7;
    static LEADING_COLOUR_WORD = 0;
    static UNKNOWN_BYTE_A = 0;
    static UNKNOWN_BYTE_B = 0;

    /**
     * [01][cp n+1] n x LISTING [u32 request id][u8 more pages][u32 0 rows found / 7 nothing found], LISTING =
     * [01][u64 listing id][u64 seller id][str seller][str item class][u64 quantity][u64 unit price][u32 seconds left]
     * [str attributes][u32 0][6 x u32 colours][u8][u8][u64 second seller id][str second seller]
     * @param {number} tag the packet's wire code
     * @param {{ listingId: bigint, sellerId: bigint, sellerName: string, itemClass: string, quantity: number, unitPrice: number,
     *   secondsLeft: number, attributes: string, colours: number[] }[]} listings in answer order
     * @param {number} requestId the search's request id, echoed
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, listings, requestId) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(listings.length + 1),
            ...listings.flatMap(listing => [
                this._u8(this.PRESENT),
                this._u64(listing.listingId),
                this._u64(listing.sellerId),
                this._str(listing.sellerName),
                this._str(listing.itemClass),
                this._u64(BigInt(listing.quantity)),
                this._u64(BigInt(listing.unitPrice)),
                this._u32(listing.secondsLeft),
                this._str(listing.attributes),
                this._u32(this.LEADING_COLOUR_WORD),
                ...listing.colours.map(colour => this._u32(colour >>> 0)),
                this._u8(this.UNKNOWN_BYTE_A),
                this._u8(this.UNKNOWN_BYTE_B),
                this._u64(listing.sellerId),
                this._str(listing.sellerName),
            ]),
            this._u32(requestId),
            this._u8(this.NO_MORE_PAGES),
            this._u32(listings.length === 0 ? this.NOTHING_FOUND : this.ROWS_FOUND),
        ]));
    }
}
