import { WorldWire } from "../../Wires/WorldWire.js";

// (a battle animation report: [token][01][u32 unknown1: 0 = the char's own report][u32 target][str animation][01 flag][u32 damage]
// [i32 x][i32 y][u32 unknown6][u32 unknown7])
export class BattleAnimationReportRequest {
    static GUID = "D00C3BC7E10D35B2A0A20C4B90E5C99C";
    static TOKEN_LENGTH = 16;
    static TAIL_LENGTH = 1 + 4 * 5;
    static NO_TARGET = 0xFFFFFFFF;
    static KILL_FLAG = 1;

    /** @param {Buffer} body @returns {{ unknown1: number, targetId: number, animationName: string } | null} null = not that grammar */
    static read(body) {
        const start = this.TOKEN_LENGTH;
        if (body.length < start + 1 + 4 + 4 + 1 || !WorldWire.readPresence(body, start)) return null;
        const unknown1 = body.readUInt32BE(start + 1);
        const targetId = body.readUInt32BE(start + 5);
        const { text, end } = WorldWire.readStr(body, start + 9);
        if (text === null || end + this.TAIL_LENGTH !== body.length) return null;
        return { unknown1, targetId, animationName: text };
    }

    /** the kill form: a target named and the flag after the animation 1 @param {Buffer} body @returns {boolean} */
    static isKill(body) {
        const report = this.read(body);
        if (report === null || report.targetId === this.NO_TARGET) return false;
        const { end } = WorldWire.readStr(body, this.TOKEN_LENGTH + 9);
        return body[end] === this.KILL_FLAG;
    }
}
