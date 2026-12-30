import { CharCreateCancelDeleteRequest } from "../Tags/Requests/CharCreateCancelDeleteRequest.js";
import { CharCreateCheckNameRequest } from "../Tags/Requests/CharCreateCheckNameRequest.js";
import { CharCreateCreateRequest } from "../Tags/Requests/CharCreateCreateRequest.js";
import { CharCreateDeleteCharRequest } from "../Tags/Requests/CharCreateDeleteCharRequest.js";
import { CharCreateOpenEditRequest } from "../Tags/Requests/CharCreateOpenEditRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

// World c2s requests of the character creation screen and the character select (payload after the 16-byte token, starting
// with [01])
export class CharCreateRequests {
    static TOKEN = Object.freeze({
        OPEN_EDIT: CharCreateOpenEditRequest.GUID,
        CHECK_NAME: CharCreateCheckNameRequest.GUID,
        CREATE: CharCreateCreateRequest.GUID,
        DELETE_CHAR: CharCreateDeleteCharRequest.GUID,
        CANCEL_DELETE: CharCreateCancelDeleteRequest.GUID,
    });
    static NAME_TAKEN = "GameUI_Heroes_Error_Create_Character_DuplicatedName";
    static NAME_FREE = "GameUI_Heroes_Create_Character_ValidName";
    static PART_TAIL_HEX = "ffffffffffffffff" + "00000000" + "ffffffff" + "01" + "ff".repeat(16);
    static FACE_PAINT_WORDS = 4;

    /** [token][01][str name][u32 0] @param {Buffer} body @returns {string} the name */
    static checkName2(body) {
        const { text, end } = WorldWire.readStr(body, 17);
        if (end + 4 !== body.length) throw new Error(`check name: ${body.length - end - 4} trailing bytes`);
        if (body.readUInt32BE(end) !== 0) throw new Error(`check name: word ${body.readUInt32BE(end)}`);
        return text;
    }

    /**
     * [token][01][str name][u8 01][u8 classId] L(PART) [u32 skin][u32 look24][u32 eye][u32 height][i32 bust]
     * [i32 x 4 facePaint] L([u32 morphId][f32 magnitude]) [u8][u8]
     * skin .. facePaint = the 9 words of the client's Look object; look24 = its second word,
     * written as held, meaning not known.
     * PART = [u8 01][str itemClass][str category][u32 colour x 3][u64 -1][u32 0][i32 -1][u8 01][16 x ff]
     * A colour is 0x00RRGGBB, -1 = none; bust is -1 for a class without one.
     * @param {Buffer} body
     */
    static create2(body) {
        const { text: name, end: afterName } = WorldWire.readStr(body, 17);
        if (body[afterName] !== 1) throw new Error(`create: byte ${body[afterName]} after the name`);
        const classId = body.readUInt8(afterName + 1);
        let { value: partCount, end: at } = WorldWire.readCp(body, afterName + 2);
        const parts = [];
        for (let k = 0; k < partCount - 1; k++) {
            if (body[at] !== 1) throw new Error(`create: part ${k} presence ${body[at]}`);
            const { text: itemClass, end: afterItemClass } = WorldWire.readStr(body, at + 1);
            const { text: category, end: afterCategory } = WorldWire.readStr(body, afterItemClass);
            const colours = [0, 1, 2].map(n => body.readInt32BE(afterCategory + 4 * n));
            const tail = body.toString("hex", afterCategory + 12, afterCategory + 12 + CharCreateRequests.PART_TAIL_HEX.length / 2);
            if (tail !== CharCreateRequests.PART_TAIL_HEX) throw new Error(`create: part ${k} tail ${tail}`);
            parts.push({ itemClass, category, colours });
            at = afterCategory + 12 + CharCreateRequests.PART_TAIL_HEX.length / 2;
        }
        const words = [0, 1, 2, 3, 4].map(n => body.readInt32BE(at + 4 * n));
        at += 20;
        const facePaint = Array.from({ length: CharCreateRequests.FACE_PAINT_WORDS }, (_, n) => body.readInt32BE(at + 4 * n));
        at += 4 * CharCreateRequests.FACE_PAINT_WORDS;
        const { value: morphCount, end: morphsAt } = WorldWire.readCp(body, at);
        const morphs = Array.from({ length: morphCount - 1 }, (_, n) => ({
            morphIdU32: body.readUInt32BE(morphsAt + 8 * n),
            magnitudeF32: body.readFloatBE(morphsAt + 8 * n + 4),
        }));
        at = morphsAt + 8 * (morphCount - 1);
        const flags = [...body.subarray(at, at + 2)];
        if (at + 2 !== body.length) throw new Error(`create: ${body.length - at - 2} trailing bytes`);
        const [skin, look24, eye, height, bust] = words;
        return { name, classId, parts, skin, look24, eye, height, bust, facePaint, morphs, flags };
    }

    /** [token][01][str name][u32 createdAt]: the char by its name and its roster creation second @param {Buffer} body */
    static deleteChar2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("character deletion: no request");
        const { text, end } = WorldWire.readStr(body, 17);
        if (end + 4 !== body.length) throw new Error(`delete char: ${body.length - end - 4} trailing bytes`);
        return { name: text, createdAt: body.readUInt32BE(end) };
    }
}
