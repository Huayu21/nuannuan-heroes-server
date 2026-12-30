import { Tag } from "./Tag.js";

// (an exchange buy's result: the asking request id, the result, the pieces left on the listing)
export class ExchangeBuyResult extends Tag {
    static GUID = "5E2D95F7787F39FDBB208D730DF3CD8D";
    static PRESENT = 1;

    /**
     * [01][u32 request id][u32 result][u32 pieces left on the listing]
     * @param {number} tag the packet's wire code @param {number} requestId the buy's request id, echoed
     * @param {number} result 0 = bought @param {number} piecesLeft @returns {Buffer} the frame bytes
     */
    static serial(tag, requestId, result, piecesLeft) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(requestId), this._u32(result), this._u32(piecesLeft)]));
    }
}
