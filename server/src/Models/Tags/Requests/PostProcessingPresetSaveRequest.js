import { WorldWire } from "../../Wires/WorldWire.js";

// [token][01][01][u32 slotIndex][str configJson]: the post processing config put into the preset slot slotIndex
export class PostProcessingPresetSaveRequest {
    static GUID = "B111FCA8B2E233D9B7430C2FFFA1D4B1";

    /** @param {Buffer} body @returns {{ slotIndex: number, configJson: string } | null} null = not that grammar */
    static read(body) {
        if (body.length < 23 || body[16] !== 1 || body[17] !== 1) return null;
        try {
            const config = WorldWire.readStr(body, 22);
            if (config.text === null || config.end !== body.length) return null;
            return { slotIndex: body.readUInt32BE(18), configJson: config.text };
        } catch {
            return null;
        }
    }
}
