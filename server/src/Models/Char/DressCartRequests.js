import { DressCartAddRequest } from "../Tags/Requests/DressCartAddRequest.js";
import { DressCartPriceQuery } from "../Tags/Requests/DressCartPriceQuery.js";
import { DressCartRemoveRequest } from "../Tags/Requests/DressCartRemoveRequest.js";
import { DressCartStateRequest } from "../Tags/Requests/DressCartStateRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

export class DressCartRequests {
    static TOKEN = Object.freeze({
        STATE: DressCartStateRequest.GUID,
        ADD: DressCartAddRequest.GUID,
        REMOVE: DressCartRemoveRequest.GUID,
        PRICE_QUERY: DressCartPriceQuery.GUID,
    });
    static BARE_ASK_BYTES = 17;
    static REMOVE_ASK_BYTES = 21;

    /** [token][01] — the dress cart asked (the dress room entered) @param {Buffer} body */
    static state2(body) {
        if (!WorldWire.readPresence(body, 16) || body.length !== DressCartRequests.BARE_ASK_BYTES) throw new Error(`dress cart state: ${body.length} bytes`);
    }

    /**
     * [token][01][u32 cartIndex, -1 = a new row][str productKey][bool unknownFlag][str serialization]
     * @param {Buffer} body
     * @returns {{ cartIndex: number, row: { product_key: string, unknown_flag: boolean, serialization: string } }}
     */
    static add2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("dress cart add: no request");
        if (body.length < 22) throw new Error(`dress cart add: ${body.length} bytes`);
        const cartIndex = body.readUInt32BE(17);
        const product = WorldWire.readStr(body, 21);
        if (body[product.end] > 0x01) throw new Error(`dress cart add: flag ${body[product.end]}`);
        const serialization = WorldWire.readStr(body, product.end + 1);
        if (serialization.end !== body.length) throw new Error(`dress cart add: ${body.length - serialization.end} trailing bytes`);
        if (product.text === null || serialization.text === null) throw new Error("dress cart add: a null text");
        return { cartIndex, row: { product_key: product.text, unknown_flag: body[product.end] === 0x01, serialization: serialization.text } };
    }

    /** [token][01][u32 cartIndex] @param {Buffer} body @returns {{ cartIndex: number }} */
    static remove2(body) {
        if (!WorldWire.readPresence(body, 16) || body.length !== DressCartRequests.REMOVE_ASK_BYTES) throw new Error(`dress cart remove: ${body.length} bytes`);
        return { cartIndex: body.readUInt32BE(17) };
    }

    /**
     * [token][01][cp n+1] n x [01][u32 cartIndex][str productKey][bool unknownFlag] — the checkout screen opened on these rows
     * @param {Buffer} body
     * @returns {{ rows: { cartIndex: number, productKey: string }[] }}
     */
    static priceQuery2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("dress cart price query: no request");
        const count = WorldWire.readCp(body, 17);
        let at = count.end;
        const rows = [];
        for (let n = 0; n < count.value - 1; n += 1) {
            if (!WorldWire.readPresence(body, at)) throw new Error(`dress cart price query: row ${n} absent`);
            const cartIndex = body.readUInt32BE(at + 1);
            const product = WorldWire.readStr(body, at + 5);
            if (product.text === null || body[product.end] > 0x01) throw new Error(`dress cart price query: row ${n}`);
            rows.push({ cartIndex, productKey: product.text });
            at = product.end + 1;
        }
        if (at !== body.length) throw new Error(`dress cart price query: ${body.length - at} trailing bytes`);
        return { rows };
    }
}
