import { WorldWire } from "../../Wires/WorldWire.js";

// [token][01][u64 featherItemUid][str targetName]: the feather item featherItemUid used on the party member named targetName
export class PartyFeatherUseRequest {
    static GUID = "421FC76FB26A3615B44647697826CB79";

    /** @param {Buffer} body @returns {{ featherItemUid: bigint, targetName: string } | null} null = not that grammar */
    static read(body) {
        if (body.length < 26 || body[16] !== 1) return null;
        try {
            const target = WorldWire.readStr(body, 25);
            if (target.text === null || target.end !== body.length) return null;
            return { featherItemUid: body.readBigUInt64BE(17), targetName: target.text };
        } catch {
            return null;
        }
    }
}
