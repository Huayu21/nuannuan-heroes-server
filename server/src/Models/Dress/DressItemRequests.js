import { DressAmpleColourSaveRequest } from "../Tags/Requests/DressAmpleColourSaveRequest.js";
import { DressItemGrantItemRequest } from "../Tags/Requests/DressItemGrantItemRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

export class DressItemRequests {
    static TOKEN = Object.freeze({
        GRANT_ITEM: DressItemGrantItemRequest.GUID,
        AMPLE_COLOUR_SAVE: DressAmpleColourSaveRequest.GUID,
    });

    /**
     * [token][01][catalogId u32be][targetUid u64be] — grant the dress-room catalog item to the account char
     * @param {Buffer} body
     * @returns {{ catalogId: number, targetUid: bigint }}
     */
    static grantItem2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("dress grant: no request");
        if (body.length !== 29) throw new Error(`dress grant: ${body.length} bytes`);
        return { catalogId: body.readUInt32BE(17), targetUid: body.readBigUInt64BE(21) };
    }

    /**
     * [token][01][itemUid u64be][colorSlotIndex u32be][colour1..3 u32be][u32be 0 x3][usesBasicColours u8] — the ample colours saved onto an item
     * @param {Buffer} body
     * @returns {{ itemUid: bigint, colorSlotIndex: number, colours: number[], usesBasicColours: boolean }}
     */
    static ampleColourSave2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("dress ample colour save: no request");
        if (body.length !== 54) throw new Error(`dress ample colour save: ${body.length} bytes`);
        return { itemUid: body.readBigUInt64BE(17), colorSlotIndex: body.readUInt32BE(25), colours: [body.readUInt32BE(29), body.readUInt32BE(33), body.readUInt32BE(37)], usesBasicColours: body[53] === 1 };
    }
}
