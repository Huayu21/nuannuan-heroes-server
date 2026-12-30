import { ShopBuyRequest } from "../Tags/Requests/ShopBuyRequest.js";
import { ShopOpenBoxRequest } from "../Tags/Requests/ShopOpenBoxRequest.js";
import { ShopOpenShopRequest } from "../Tags/Requests/ShopOpenShopRequest.js";
import { ShopSellRequest } from "../Tags/Requests/ShopSellRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

// World c2s shop requests (payload after the 16-byte token), opened by open_shop <shop>.
export class ShopRequests {
    static TOKEN = Object.freeze({
        OPEN_SHOP: ShopOpenShopRequest.GUID,
        BUY: ShopBuyRequest.GUID,
        SELL: ShopSellRequest.GUID,
        OPEN_BOX: ShopOpenBoxRequest.GUID,
    });

    /** the shop whose catalog the client asks: [token][01][str shop] @param {Buffer} body @returns {string} */
    static openShop2(body) {
        if (body[16] !== 1) throw new Error("open shop: no request");
        return WorldWire.readStr(body, 17).text;
    }

    // buy: entryIndex = the entry's ShopInfo.Order, count = how many times the entry is bought; the tail is i64 -1
    /** [token][01][str shop][u32 entryIndex][u32 count][u64] @param {Buffer} body @returns {{ shop: string, entryIndex: number, count: number }} */
    static buy2(body) {
        const { text, end } = WorldWire.readStr(body, 17);
        if (end + 16 !== body.length) throw new Error(`shop buy: ${body.length - end - 16} trailing bytes`);
        return { shop: text, entryIndex: body.readUInt32BE(end), count: body.readUInt32BE(end + 4) };
    }

    /** [token][01][u64 itemId][u32 count] @param {Buffer} body @returns {{ itemId: bigint, count: number }} */
    static sell2(body) {
        if (body.length !== 29) throw new Error(`shop sell: ${body.length} bytes`);
        return { itemId: body.readBigUInt64BE(17), count: body.readUInt32BE(25) };
    }
}
