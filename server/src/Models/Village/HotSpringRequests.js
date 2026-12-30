import { HotSpringAddPotionRequest } from "../Tags/Requests/HotSpringAddPotionRequest.js";
import { HotSpringBatheRequest } from "../Tags/Requests/HotSpringBatheRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

export class HotSpringRequests {
    static TOKEN = Object.freeze({
        ADD_POTION: HotSpringAddPotionRequest.GUID, // console hotspring_add_potion
        BATHE: HotSpringBatheRequest.GUID,
    });
    static ADD_POTION_BYTES = 37;

    /**
     * [token][01][u64 channel][u32 town][u64 itemId]
     * @param {Buffer} body
     * @returns {{ channel: number, town: number, itemId: bigint }}
     */
    static addPotion2(body) {
        if (body.length !== HotSpringRequests.ADD_POTION_BYTES) throw new Error(`hot spring add potion: ${body.length} bytes`);
        if (!WorldWire.readPresence(body, 16)) throw new Error("hot spring add potion: no request");
        return { channel: Number(body.readBigUInt64BE(17)), town: body.readUInt32BE(25), itemId: body.readBigUInt64BE(29) };
    }

    /**
     * [token][01][u64 channel][u32 town][str potion item class]
     * @param {Buffer} body
     * @returns {{ channel: number, town: number, itemClass: string }}
     */
    static bathe2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("hot spring bathe: no request");
        const { text, end } = WorldWire.readStr(body, 29);
        if (end !== body.length) throw new Error(`hot spring bathe: ${body.length - end} trailing bytes`);
        return { channel: Number(body.readBigUInt64BE(17)), town: body.readUInt32BE(25), itemClass: text ?? "" };
    }
}
