import { DyeBuyRequest } from "../Tags/Requests/DyeBuyRequest.js";
import { DyeOfferLookupRequest } from "../Tags/Requests/DyeOfferLookupRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

export class DyeOfferRequests {
    static TOKEN = Object.freeze({
        OFFER_LOOKUP: DyeOfferLookupRequest.GUID,
        BUY: DyeBuyRequest.GUID,
    });
    static BUY_BYTES = 25;
    static U32_BYTES = 4;

    /**
     * [token][01][cp n+1] n x [u32 unknown1][cp m+1] m x [u32 colour 0x00RRGGBB]
     * @param {Buffer} body
     * @returns {{ unknownList1: number[], colours: number[] }}
     */
    static readOfferLookup(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("dye offer lookup: no request");
        const unknownList1 = DyeOfferRequests._readU32List(body, 17);
        const colours = DyeOfferRequests._readU32List(body, unknownList1.end);
        if (colours.end !== body.length) throw new Error(`dye offer lookup: ${body.length} bytes, walked to ${colours.end}`);
        return { unknownList1: unknownList1.values, colours: colours.values };
    }

    /**
     * [token][01][u64 listing uid]
     * @param {Buffer} body
     * @returns {{ listingId: bigint }}
     */
    static readBuy(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("dye buy: no request");
        if (body.length !== DyeOfferRequests.BUY_BYTES) throw new Error(`dye buy: ${body.length} bytes`);
        return { listingId: body.readBigUInt64BE(17) };
    }

    /** @param {Buffer} body @param {number} at @returns {{ values: number[], end: number }} */
    static _readU32List(body, at) {
        const count = WorldWire.readCp(body, at);
        const values = [];
        let end = count.end;
        for (let n = 0; n < count.value - 1; n += 1, end += DyeOfferRequests.U32_BYTES) {
            if (end + DyeOfferRequests.U32_BYTES > body.length) throw new RangeError(`dye offer lookup: u32 past the body at ${end}`);
            values.push(body.readUInt32BE(end));
        }
        return { values, end };
    }
}
