import { NpcExecuteNpcServerCommandRequest } from "../Tags/Requests/NpcExecuteNpcServerCommandRequest.js";
import { NpcQueryNpcTalkRequest } from "../Tags/Requests/NpcQueryNpcTalkRequest.js";
import { NpcSelectButtonRequest } from "../Tags/Requests/NpcSelectButtonRequest.js";
import { WorldWire } from "./WorldWire.js";

// World c2s NPC dialog requests (payload after the 16-byte token). Field names of the first four
// strings by position.
export class NpcWire {
    static TOKEN = Object.freeze({
        QUERY_NPC_TALK: NpcQueryNpcTalkRequest.GUID,
        EXECUTE_NPC_SERVER_COMMAND: NpcExecuteNpcServerCommandRequest.GUID,
        SELECT_BUTTON: NpcSelectButtonRequest.GUID,
    });

    /**
     * [token][01][str location][str npcId][str storyLine][str command][u32 keyword id][u8][u8][str]
     * @param {Buffer} body
     * @returns {{ placeId: string, npcId: string, storyLine: string, command: string, keywordId: number }}
     */
    static queryTalk2(body) {
        let at = 17;
        const nextText = () => {
            const { text, end } = WorldWire.readStr(body, at);
            at = end;
            return text;
        };
        const placeId = nextText();
        const npcId = nextText();
        const storyLine = nextText();
        const command = nextText();
        const keywordId = body.readUInt32BE(at);
        at += 6;
        nextText();
        if (at !== body.length) throw new Error(`npc talk: ${body.length - at} trailing bytes`);
        return { placeId, npcId, storyLine, command, keywordId };
    }

    /** [token][01][u64 dialogId][u32 step] @param {Buffer} body @returns {bigint} the dialog id */
    static serverCommand2(body) {
        if (body.length !== 29) throw new Error(`npc server command: ${body.length - 29} trailing bytes`);
        return body.readBigUInt64BE(17);
    }

    /** [token][01][i32 buttonIndex] @param {Buffer} body @returns {number} the button index */
    static selectButton2(body) {
        return body.readInt32BE(17);
    }
}
