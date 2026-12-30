import { SocialEmotionTextRequest } from "../Tags/Requests/SocialEmotionTextRequest.js";
import { SocialMegaphoneRequest } from "../Tags/Requests/SocialMegaphoneRequest.js";
import { SocialObjectActionRequest } from "../Tags/Requests/SocialObjectActionRequest.js";
import { SocialObjectRequestRequest } from "../Tags/Requests/SocialObjectRequestRequest.js";
import { SocialSayRequest } from "../Tags/Requests/SocialSayRequest.js";
import { SocialVoiceRequest } from "../Tags/Requests/SocialVoiceRequest.js";
import { SocialWhisperRequest } from "../Tags/Requests/SocialWhisperRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

// c2s social requests (payload after the 16-byte token, starting with [01]); tokens = register-banner row GUIDs.
export class SocialRequests {
    static TOKEN = Object.freeze({
        SAY: SocialSayRequest.GUID, // village
        EMOTION_TEXT: SocialEmotionTextRequest.GUID, // village
        OBJECT_ACTION: SocialObjectActionRequest.GUID, // village
        OBJECT_REQUEST: SocialObjectRequestRequest.GUID, // world
        VOICE: SocialVoiceRequest.GUID, // village
        WHISPER: SocialWhisperRequest.GUID, // world
        MEGAPHONE: SocialMegaphoneRequest.GUID, // world
    });

    /** [token][01][str receiverName][str message][u32 word] @param {Buffer} body @returns {{ receiverName: string | null, message: string | null, word: number }} */
    static whisper2(body) {
        WorldWire.readPresence(body, 16);
        const { text: receiverName, end: afterName } = WorldWire.readStr(body, 17);
        const { text: message, end } = WorldWire.readStr(body, afterName);
        if (end + 4 !== body.length) throw new Error(`whisper: ${body.length - end - 4} trailing bytes`);
        return { receiverName, message, word: body.readUInt32BE(end) };
    }

    // the megaphone itemId of a typed /m line: the server takes a held one of the asked class
    static NO_ITEM = 0xFFFFFFFFFFFFFFFFn;

    /**
     * [token][01][u64 itemId][u8 isBlessphone][u8 isChannel][str message][u32 word]
     * @param {Buffer} body
     * @returns {{ itemId: bigint, isBlessphone: number, isChannel: number, message: string | null, word: number }}
     */
    static megaphone2(body) {
        WorldWire.readPresence(body, 16);
        const itemId = body.readBigUInt64BE(17);
        const isBlessphone = body.readUInt8(25);
        const isChannel = body.readUInt8(26);
        const { text: message, end } = WorldWire.readStr(body, 27);
        if (end + 4 !== body.length) throw new Error(`megaphone: ${body.length - end - 4} trailing bytes`);
        return { itemId, isBlessphone, isChannel, message, word: body.readUInt32BE(end) };
    }

    /** [token][01][str message][u32 sayWord] @param {Buffer} body @returns {{ message: string, sayWord: number }} */
    static say2(body) {
        const { text, end } = WorldWire.readStr(body, 17);
        if (end + 4 !== body.length) throw new Error(`say: ${body.length - end - 4} trailing bytes`);
        return { message: text, sayWord: body.readUInt32BE(end) };
    }

    /** [token][01][str voice] @param {Buffer} body @returns {string} the voice */
    static voice2(body) {
        const { text, end } = WorldWire.readStr(body, 17);
        if (end !== body.length) throw new Error(`voice: ${body.length - end} trailing bytes`);
        return text;
    }

    /** [token][01][str text] @param {Buffer} body @returns {string} the text */
    static emotionText2(body) {
        const { text, end } = WorldWire.readStr(body, 17);
        if (end !== body.length) throw new Error(`emotion text: ${body.length - end} trailing bytes`);
        return text;
    }

    /** [token][01][u8 op] OBJECT_STATE [u64 objectId] @param {Buffer} body @returns {{ op: number, state: object, objectId: bigint }} */
    static objectRequest2(body) {
        const payload = body.subarray(16);
        const op = payload.readUInt8(1);
        const { state, end } = SocialRequests._objectState2(payload, 2);
        const objectId = payload.readBigUInt64BE(end);
        if (end + 8 !== payload.length) throw new Error(`object request: ${payload.length - end - 8} trailing bytes`);
        return { op, state, objectId };
    }

    /** [token][01][u64 objectId][u32 action][u8 actionActive] @param {Buffer} body @returns {{ objectId: bigint, action: number, actionActive: number }} */
    static objectAction2(body) {
        const payload = body.subarray(16);
        if (payload.length !== 14) throw new Error(`object action: ${payload.length} bytes`);
        return { objectId: payload.readBigUInt64BE(1), action: payload.readUInt32BE(9), actionActive: payload.readUInt8(13) };
    }

    // OBJECT_STATE; every value is the client's
    static _objectState2(payload, at) {
        const { text: itemClass, end: afterItemClass } = WorldWire.readStr(payload, at + 24);
        return {
            state: {
                x: SocialRequests._f322(payload, at),
                y: SocialRequests._f322(payload, at + 4),
                z: SocialRequests._f322(payload, at + 8),
                pitch: SocialRequests._f322(payload, at + 12),
                roll: SocialRequests._f322(payload, at + 16),
                yaw: SocialRequests._f322(payload, at + 20),
                itemClass,
                occupied: payload.readUInt8(afterItemClass),
                scale: SocialRequests._f322(payload, afterItemClass + 1),
                modelIndex: payload.readUInt8(afterItemClass + 5),
                action: payload.readUInt32BE(afterItemClass + 6),
                actionActive: payload.readUInt8(afterItemClass + 10),
            },
            end: afterItemClass + 11,
        };
    }

    // -0 and NaN keep their 4 bytes, as "0x..."
    static _f322(payload, at) {
        const value = payload.readFloatBE(at);
        return Number.isFinite(value) && !Object.is(value, -0) ? value : `0x${payload.toString("hex", at, at + 4).toUpperCase()}`;
    }
}
