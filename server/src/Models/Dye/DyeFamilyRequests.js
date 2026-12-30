import { DyeFamilyBoardSearchRequest } from "../Tags/Requests/DyeFamilyBoardSearchRequest.js";
import { DyeFamilyMakeColourDyeRequest } from "../Tags/Requests/DyeFamilyMakeColourDyeRequest.js";
import { DyeFamilyDyeExtractionUseRequest } from "../Tags/Requests/DyeFamilyDyeExtractionUseRequest.js";
import { DyeFamilyDyeRandomRollRequest } from "../Tags/Requests/DyeFamilyDyeRandomRollRequest.js";
import { DyeAmpleColourRequest } from "../Tags/Requests/DyeAmpleColourRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

export class DyeFamilyRequests {
    static TOKEN = Object.freeze({
        MAKE_COLOUR_DYE: DyeFamilyMakeColourDyeRequest.GUID,
        DYE_RANDOM_ROLL: DyeFamilyDyeRandomRollRequest.GUID,   // first roll / retry + the item
        DYE_EXTRACTION_USE: DyeFamilyDyeExtractionUseRequest.GUID, // use item + its target (-1 = none)
        BOARD_SEARCH: DyeFamilyBoardSearchRequest.GUID,      // categories + page + colour filters
        AMPLE_COLOUR: DyeAmpleColourRequest.GUID,            // an empty ample + the colours offered
    });
    static FIRST_ROLL = 1;
    static RETRY_ROLL = 0;

    /** [token][01][R][G][B][u64BE empty dye item id] @param {Buffer} body @returns {{ r: number, g: number, b: number, emptyDyeItemId: bigint }} */
    static readMakeColourDye(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("make colour dye: no request");
        if (body.length !== 28) throw new Error(`make colour dye: ${body.length} bytes`);
        return { r: body[17], g: body[18], b: body[19], emptyDyeItemId: body.readBigUInt64BE(20) };
    }

    /**
     * [token][01][u32 unknown1][u32 unknown2][u64BE empty ample uid][cp n + 1][u32 colour × n] — the two words are read and not used
     * @param {Buffer} body @returns {{ emptyAmpleUid: bigint, colours: number[] }}
     */
    static readAmpleColour(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("ample colour: no request");
        const emptyAmpleUid = body.readBigUInt64BE(25);
        const count = WorldWire.readCp(body, 33);
        const colours = Array.from({ length: count.value - 1 }, (_, index) => body.readUInt32BE(count.end + index * 4));
        if (count.end + colours.length * 4 !== body.length) throw new Error(`ample colour: ${body.length} bytes for ${colours.length} colours`);
        return { emptyAmpleUid, colours };
    }

    /** [token][01][01 first | 00 retry][u64BE item uid] @param {Buffer} body @returns {{ isFirstRoll: boolean, itemUid: bigint }} */
    static readRandomRoll(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("dye random roll: no request");
        if (body.length !== 26) throw new Error(`dye random roll: ${body.length} bytes`);
        if (body[17] !== this.FIRST_ROLL && body[17] !== this.RETRY_ROLL) throw new Error(`dye random roll: flag ${body[17]}`);
        return { isFirstRoll: body[17] === this.FIRST_ROLL, itemUid: body.readBigUInt64BE(18) };
    }

    /** [token][01][u64BE used item uid][u64BE target uid, all ones = none] @param {Buffer} body @returns {{ usedItemUid: bigint, targetUid: bigint }} */
    static readExtractionUse(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("dye extraction use: no request");
        if (body.length !== 33) throw new Error(`dye extraction use: ${body.length} bytes`);
        return { usedItemUid: body.readBigUInt64BE(17), targetUid: body.readBigUInt64BE(25) };
    }

    /** [token][01][cp n + 1][category keys][str word][u32 request id][u32 1][u32 mode][00][cp n + 1][filter entries]; the request
     * id is the client's counter of its exchange asks, echoed by the answer
     * @param {Buffer} body
     * @returns {{ categories: string[], word: string, requestId: number, mode: number, filters: { key: string, value: string }[] }}
     */
    static readBoardSearch(body) {
        let at = 16;
        if (!WorldWire.readPresence(body, at)) throw new Error("board search: no request");
        at += 1;
        const categories = [];
        const count = WorldWire.readCp(body, at);
        at = count.end;
        for (let n = 0; n < count.value - 1; n += 1) {
            const category = WorldWire.readStr(body, at);
            categories.push(category.text);
            at = category.end;
        }
        const word = WorldWire.readStr(body, at);
        at = word.end;
        const requestId = body.readUInt32BE(at);
        const word2 = body.readUInt32BE(at + 4);
        const mode = body.readUInt32BE(at + 8);
        if (word2 !== 1) throw new Error(`board search: word2 ${word2}`);
        if (body[at + 12] !== 0) throw new Error(`board search: filter marker ${body[at + 12]}`);
        at += 13;
        const filters = [];
        const filterCount = WorldWire.readCp(body, at);
        at = filterCount.end;
        for (let n = 0; n < filterCount.value - 1; n += 1) {
            if (!WorldWire.readPresence(body, at)) throw new Error(`board search: filter ${n} head`);
            at += 1;
            const key = WorldWire.readStr(body, at);
            const value = WorldWire.readStr(body, key.end);
            at = value.end + 1; // the trailing sequence byte
            filters.push({ key: key.text, value: value.text });
        }
        if (at !== body.length) throw new Error(`board search: ${body.length} bytes, walked to ${at}`);
        return { categories, word: word.text ?? "", requestId, mode, filters };
    }
}
