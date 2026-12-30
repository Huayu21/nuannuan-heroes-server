import { WorldWire } from "../../Wires/WorldWire.js";

// (a hero path season quest departed: [token][01][str quest key])
export class HeroPathQuestStartRequest {
    static GUID = "21B1C8DBEB453179813DA54778C3A36E";
    static TOKEN_LENGTH = 16;

    /** @param {Buffer} body @returns {{ questKey: string } | null} null = not that grammar */
    static read(body) {
        if (body.length <= this.TOKEN_LENGTH + 1 || !WorldWire.readPresence(body, this.TOKEN_LENGTH)) return null;
        const { text, end } = WorldWire.readStr(body, this.TOKEN_LENGTH + 1);
        if (text === null || end !== body.length) return null;
        return { questKey: text };
    }
}
