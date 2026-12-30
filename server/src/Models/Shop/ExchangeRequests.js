import { ExchangeBuyRequest } from "../Tags/Requests/ExchangeBuyRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

export class ExchangeRequests {
    static TOKEN = Object.freeze({
        BUY: ExchangeBuyRequest.GUID,
    });
    static BUY_BYTES = 33;

    /**
     * [token][01][u64 listing id][u32 pieces][u32 request id]; the request id is the client's counter of its exchange asks
     * @param {Buffer} body
     * @returns {{ listingId: bigint, pieces: number, requestId: number }}
     */
    static readBuy(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("exchange buy: no request");
        if (body.length !== ExchangeRequests.BUY_BYTES) throw new Error(`exchange buy: ${body.length} bytes`);
        return { listingId: body.readBigUInt64BE(17), pieces: body.readUInt32BE(25), requestId: body.readUInt32BE(29) };
    }
}
