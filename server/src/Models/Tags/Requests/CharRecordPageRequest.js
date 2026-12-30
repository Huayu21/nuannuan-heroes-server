import { WorldWire } from "../../Wires/WorldWire.js";

// (a character's record rows asked: [token][01][str char name])
export class CharRecordPageRequest {
    static GUID = "04C3A2AC48FA3D8B8AF9C67AE90A9332";
    static TOKEN_LENGTH = 16;

    /** @param {Buffer} body @returns {{ charName: string } | null} null = not that grammar */
    static read(body) {
        if (body.length <= this.TOKEN_LENGTH + 1 || !WorldWire.readPresence(body, this.TOKEN_LENGTH)) return null;
        const { text, end } = WorldWire.readStr(body, this.TOKEN_LENGTH + 1);
        if (text === null || end !== body.length) return null;
        return { charName: text };
    }
}
