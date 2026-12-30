import { SkillLearnRequest } from "../Tags/Requests/SkillLearnRequest.js";
import { SkillTrainRequest } from "../Tags/Requests/SkillTrainRequest.js";
import { SkillEnhanceSelectRequest } from "../Tags/Requests/SkillEnhanceSelectRequest.js";
import { SkillEnhanceFeedRequest } from "../Tags/Requests/SkillEnhanceFeedRequest.js";
import { SkillEnhanceCommitRequest } from "../Tags/Requests/SkillEnhanceCommitRequest.js";
import { SkillEnhanceChargeRequest } from "../Tags/Requests/SkillEnhanceChargeRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

// c2s skill requests (payload after the 16-byte token, starting with [01]); tokens = register-banner row GUIDs.
export class SkillRequests {
    static TOKEN = Object.freeze({
        TRAIN: SkillTrainRequest.GUID,
        LEARN: SkillLearnRequest.GUID, // the skill window's learn/train click, the skill key alone, no AP
        ENHANCE_SELECT: SkillEnhanceSelectRequest.GUID,
        ENHANCE_FEED: SkillEnhanceFeedRequest.GUID,
        ENHANCE_COMMIT: SkillEnhanceCommitRequest.GUID,
        ENHANCE_CHARGE: SkillEnhanceChargeRequest.GUID,
    });

    /** [token][01][str skillKey][u32 requestAp] @param {Buffer} body */
    static train2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("skill train: no request");
        const { text, end } = WorldWire.readStr(body, 17);
        if (end + 4 !== body.length) throw new Error(`skill train: ${body.length - end - 4} trailing bytes`);
        return { skillKey: text ?? "", requestAp: body.readUInt32BE(end) };
    }

    /** [token][01][str skillKey] @param {Buffer} body @returns {{ skillKey: string }} */
    static learn2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("skill learn: no request");
        const { text, end } = WorldWire.readStr(body, 17);
        if (end !== body.length) throw new Error(`skill learn: ${body.length - end} trailing bytes`);
        return { skillKey: text ?? "" };
    }

    /** [token][01][str skillKey][u64 stoneUid] @param {Buffer} body @returns {{ skillKey: string, stoneUid: bigint }} */
    static readEnhanceSelect(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("skill enhance select: no request");
        const { text, end } = WorldWire.readStr(body, 17);
        if (end + 8 !== body.length) throw new Error(`skill enhance select: ${body.length} bytes`);
        return { skillKey: text ?? "", stoneUid: body.readBigUInt64BE(end) };
    }

    /** [token][01][u64 materialUid][u32 quantity] @param {Buffer} body @returns {{ materialUid: bigint, quantity: number }} */
    static readEnhanceFeed(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("skill enhance feed: no request");
        if (body.length !== 29) throw new Error(`skill enhance feed: ${body.length} bytes`);
        return { materialUid: body.readBigUInt64BE(17), quantity: body.readUInt32BE(25) };
    }

    /** [token][01][lst(u64 extra item uid)] @param {Buffer} body @returns {{ extraItemUids: bigint[] }} */
    static readEnhanceCommit(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("skill enhance commit: no request");
        const { value, end } = WorldWire.readCp(body, 17);
        const count = value - 1;
        if (count < 0 || end + count * 8 !== body.length) throw new Error(`skill enhance commit: ${body.length} bytes`);
        return { extraItemUids: Array.from({ length: count }, (_, index) => body.readBigUInt64BE(end + index * 8)) };
    }

    /** [token][01][lst(u64 stoneUid, u32 quantity)] @param {Buffer} body @returns {{ stones: { stoneUid: bigint, quantity: number }[] }} */
    static readEnhanceCharge(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("skill enhance charge: no request");
        const { value, end } = WorldWire.readCp(body, 17);
        const count = value - 1;
        if (count < 0 || end + count * 12 !== body.length) throw new Error(`skill enhance charge: ${body.length} bytes`);
        return { stones: Array.from({ length: count }, (_, index) => ({ stoneUid: body.readBigUInt64BE(end + index * 12), quantity: body.readUInt32BE(end + index * 12 + 8) })) };
    }
}
