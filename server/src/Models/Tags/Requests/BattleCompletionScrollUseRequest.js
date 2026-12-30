import { WorldWire } from "../../Wires/WorldWire.js";

/**
 * @typedef {{ scrollItemUid: bigint, unknown4: number }} BattleCompletionScrollUse
 * @typedef {{ unknown6: bigint, unknown7: number }} BattleCompletionScrollSecondRow
 * @typedef {{ unknown1: number, scrolls: BattleCompletionScrollUse[], secondRows: BattleCompletionScrollSecondRow[], unknown8: number }} BattleCompletionScrollUseAsk
 */

// a battle-completion scroll used: the scroll items taken from the bag, then a second list of the same row shape
export class BattleCompletionScrollUseRequest {
    static GUID = "EBE3F2B9AC5F31A2A989F12501EC933F";
    static PRESENT = 1;

    /**
     * [token][01][u32 unknown1]
     * [cp n+1] n x ([u64 scrollItemUid][u32 unknown4])
     * [cp n+1] n x ([u64 unknown6][u32 unknown7])
     * [u8 unknown8]
     * @param {Buffer} body @returns {BattleCompletionScrollUseAsk}
     */
    static deserialize(body) {
        let at = 16;
        if (!WorldWire.readPresence(body, at)) throw new Error(`battle completion scroll use: no presence at ${at}`);
        at += 1;
        const u32 = () => { const value = body.readUInt32BE(at); at += 4; return value; };
        const u64 = () => { const value = body.readBigUInt64BE(at); at += 8; return value; };
        const count = () => { const { value, end } = WorldWire.readCp(body, at); at = end; return value === 0 ? 0 : value - 1; };
        const unknown1 = u32();
        const scrolls = Array.from({ length: count() }, () => ({ scrollItemUid: u64(), unknown4: u32() }));
        const secondRows = Array.from({ length: count() }, () => ({ unknown6: u64(), unknown7: u32() }));
        const unknown8 = body.readUInt8(at);
        at += 1;
        if (at !== body.length) throw new Error(`battle completion scroll use: ${body.length - at} bytes past the ask`);
        return { unknown1, scrolls, secondRows, unknown8 };
    }
}
