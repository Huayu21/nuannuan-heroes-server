import { DyeSubmitRequest } from "../Tags/Requests/DyeSubmitRequest.js";
import { DyeFamilyBoardSearchRequest } from "../Tags/Requests/DyeFamilyBoardSearchRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";
import { DyePalette } from "./DyePalette.js";

export class DyeRequests {
    static TOKEN = Object.freeze({
        APPLY: DyeFamilyBoardSearchRequest.GUID,
        SUBMIT: DyeSubmitRequest.GUID,
    });
    static CLASS_DYE = 1; // 1 = a dye code, 2 = a consumable buff reusing the apply tag
    static APPLY_TAIL = Object.freeze([0x00, 0x01]);

    /**
     * [token][01][02][str effectCode][u32le count][u32le actionSeq][u32le targetIndex][u8 effectClass][00 01]
     * @param {Buffer} body
     * @returns {{ effectCode: string, count: number, actionSeq: number, targetIndex: number, effectClass: number }}
     */
    static apply2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("dye apply: no request");
        if (body[17] !== 0x02) throw new Error(`dye apply: sub ${body[17]}`);
        const effectCode = WorldWire.readStr(body, 18);
        const count = body.readUInt32LE(effectCode.end);
        const actionSeq = body.readUInt32LE(effectCode.end + 4);
        const targetIndex = body.readUInt32LE(effectCode.end + 8);
        const effectClass = body[effectCode.end + 12];
        const end = effectCode.end + 13;
        if (body.length !== end + this.APPLY_TAIL.length) throw new Error(`dye apply: ${body.length} bytes`);
        if (!Buffer.from(this.APPLY_TAIL).equals(body.subarray(end))) throw new Error("dye apply: tail");
        return { effectCode: effectCode.text, count, actionSeq, targetIndex, effectClass };
    }

    /**
     * the trade board batch query (the dye submit is its form with the three middle collections empty):
     * [token][01][list options][u32be actionSeq][list filtersA][list keywords][list filtersB][str chosenName][00][00][01],
     * a filter = [01][str attributeKey][str attributeValue][u8 op]
     * @param {Buffer} body
     * @returns {{ options: string[], actionSeq: number, filtersA: { key: string, value: string, op: number }[], keywords: string[],
     *   filtersB: { key: string, value: string, op: number }[], chosenName: string }}
     */
    static submit2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("dye submit: no request");
        const options = this._strings(body, 17);
        const actionSeq = body.readUInt32BE(options.end);
        const filtersA = this._filters(body, options.end + 4);
        const keywords = this._strings(body, filtersA.end);
        const filtersB = this._filters(body, keywords.end);
        const chosenName = WorldWire.readStr(body, filtersB.end);
        const at = chosenName.end + 3;
        if (body.length !== at) throw new Error(`dye submit: ${body.length} bytes`);
        if (body[at - 3] !== 0x00 || body[at - 2] !== 0x00 || body[at - 1] !== 0x01) throw new Error("dye submit: flags");
        return { options: options.values, actionSeq, filtersA: filtersA.values, keywords: keywords.values, filtersB: filtersB.values, chosenName: chosenName.text };
    }

    /**
     * whether a batch query is the dye submit form: dye codes asked (DyePalette), no filter and no keyword
     * @param {{ options: string[], filtersA: object[], keywords: string[], filtersB: object[] }} request @returns {boolean}
     */
    static isDyeSubmit(request) {
        return request.options.length > 0 && request.options.every(option => DyePalette.of(option) !== null)
            && request.filtersA.length === 0 && request.keywords.length === 0 && request.filtersB.length === 0;
    }

    /** [cp n+1] n x str @param {Buffer} body @param {number} at @returns {{ values: string[], end: number }} */
    static _strings(body, at) {
        const count = WorldWire.readCp(body, at);
        const values = [];
        let end = count.end;
        for (let n = 0; n < count.value - 1; n += 1) {
            const value = WorldWire.readStr(body, end);
            values.push(value.text);
            end = value.end;
        }
        return { values, end };
    }

    /** [cp n+1] n x [01][str key][str value][u8 op] @param {Buffer} body @param {number} at @returns {{ values: { key: string, value: string, op: number }[], end: number }} */
    static _filters(body, at) {
        const count = WorldWire.readCp(body, at);
        const values = [];
        let end = count.end;
        for (let n = 0; n < count.value - 1; n += 1) {
            if (body[end] !== 0x01) throw new Error("dye submit: filter presence");
            const key = WorldWire.readStr(body, end + 1);
            const value = WorldWire.readStr(body, key.end);
            values.push({ key: key.text, value: value.text, op: body[value.end] });
            end = value.end + 1;
        }
        return { values, end };
    }
}
