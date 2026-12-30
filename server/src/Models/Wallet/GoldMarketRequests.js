import { GoldMarketBuyRequest } from "../Tags/Requests/GoldMarketBuyRequest.js";
import { GoldMarketMySellOrdersRequest } from "../Tags/Requests/GoldMarketMySellOrdersRequest.js";
import { GoldMarketOpenRequest } from "../Tags/Requests/GoldMarketOpenRequest.js";
import { GoldMarketSellRequest } from "../Tags/Requests/GoldMarketSellRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

// World c2s gold-market asks (payload after the 16-byte token). Open asks for the offer table
export class GoldMarketRequests {
    static TOKEN = Object.freeze({
        OPEN: GoldMarketOpenRequest.GUID, // answered by the offer table
        BUY: GoldMarketBuyRequest.GUID,
        SELL: GoldMarketSellRequest.GUID,
        MY_SELL_ORDERS: GoldMarketMySellOrdersRequest.GUID,
    });
    static MY_SELL_ORDERS_BYTES = 17;

    /** [token][01][u8 page] @param {Buffer} body @returns {number} the asked page */
    static open2(body) {
        if (body.length !== 18) throw new Error(`gold market open: ${body.length} bytes`);
        return body[17];
    }

    /** [token][01][cp n+1][n x [u64 offerId][u32 lots]] @param {Buffer} body @returns {{ offerId: bigint, lots: number }[]} */
    static buy2(body) {
        const count = WorldWire.readCp(body, 17);
        const asks = [];
        let offset = count.end;
        for (let index = 0; index < count.value - 1; index += 1) {
            if (offset + 12 > body.length) throw new Error(`gold buy: past the body at ${offset}`);
            asks.push({ offerId: body.readBigUInt64BE(offset), lots: body.readUInt32BE(offset + 8) });
            offset += 12;
        }
        if (offset !== body.length) throw new Error(`gold buy: ${body.length - offset} trailing bytes`);
        return asks;
    }

    /** [token][01] @param {Buffer} body */
    static mySellOrders2(body) {
        if (body.length !== GoldMarketRequests.MY_SELL_ORDERS_BYTES) throw new Error(`gold market my sell orders: ${body.length} bytes`);
        if (!WorldWire.readPresence(body, 16)) throw new Error("gold market my sell orders: no request");
    }

    /** [token][01][u32 price][u32 durationMinutes][u32 lots] @param {Buffer} body @returns {{ price: number, durationMinutes: number, lots: number }} */
    static sell2(body) {
        if (body.length !== 29) throw new Error(`gold sell: ${body.length} bytes`);
        return { price: body.readUInt32BE(17), durationMinutes: body.readUInt32BE(21), lots: body.readUInt32BE(25) };
    }
}
