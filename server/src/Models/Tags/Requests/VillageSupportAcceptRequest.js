import { WorldWire } from "../../Wires/WorldWire.js";

// (a village support assignment accepted: [token][01][str quest key][01][the assignment record], the record ending in the companion's
// class (u32) and two flags)
export class VillageSupportAcceptRequest {
    static GUID = "92CDB0E0AE443BAABF529D2B7B11A2A3";
    static TOKEN_LENGTH = 16;
    static MIN_RECORD_LENGTH = 84;
    static COMPANION_CLASS_FROM_END = 6;

    /** @param {Buffer} body @returns {{ questKey: string, companionClass: number } | null} null = not that grammar */
    static read(body) {
        if (body.length <= this.TOKEN_LENGTH + 1 || !WorldWire.readPresence(body, this.TOKEN_LENGTH)) return null;
        const { text, end } = WorldWire.readStr(body, this.TOKEN_LENGTH + 1);
        if (text === null || body.length < end + this.MIN_RECORD_LENGTH || !WorldWire.readPresence(body, end)) return null;
        return { questKey: text, companionClass: body.readUInt32BE(body.length - this.COMPANION_CLASS_FROM_END) };
    }
}
