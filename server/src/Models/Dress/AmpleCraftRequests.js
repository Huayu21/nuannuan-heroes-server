import { AmpleCraftRequest } from "../Tags/Requests/AmpleCraftRequest.js";
import { AmpleDialogSelectRequest } from "../Tags/Requests/AmpleDialogSelectRequest.js";
import { AmpleNewCandidateRequest } from "../Tags/Requests/AmpleNewCandidateRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

// the dress-room ample dialog asks: select a box, a new candidate (paid in gold), craft a colour ample
export class AmpleCraftRequests {
    static TOKEN = Object.freeze({
        SELECT_BOX: AmpleDialogSelectRequest.GUID,
        NEW_CANDIDATE: AmpleNewCandidateRequest.GUID,
        CRAFT: AmpleCraftRequest.GUID,
    });
    static BOX_ASK_LENGTH = 25;
    static CRAFT_ASK_LENGTH = 67;
    static CANDIDATE_COUNT = 6;

    /** [token][01][u64BE box uid] @param {Buffer} body @returns {bigint} */
    static readSelectBox(body) {
        return this._readBoxUid(body, "ample select");
    }

    /** [token][01][u64BE box uid] @param {Buffer} body @returns {bigint} */
    static readNewCandidate(body) {
        return this._readBoxUid(body, "ample new candidate");
    }

    /**
     * [token][01][u64BE box uid][u32LE unnamed][u32LE chosen candidate, 0-based][u32LE unnamed][u32LE unnamed][u8 unnamed][cp 6 + 1]
     * [6 x u32BE candidate 0x00RRGGBB]; the unnamed words are not read
     * @param {Buffer} body @returns {{ boxUid: bigint, chosenIndex: number, candidates: number[] }}
     */
    static readCraft(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("ample craft: no request");
        if (body.length !== this.CRAFT_ASK_LENGTH) throw new Error(`ample craft: ${body.length} bytes`);
        const boxUid = body.readBigUInt64BE(17);
        const chosenIndex = body.readUInt32LE(29);
        const count = WorldWire.readCp(body, 42);
        if (count.value - 1 !== this.CANDIDATE_COUNT) throw new Error(`ample craft: ${count.value - 1} candidates`);
        const candidates = Array.from({ length: this.CANDIDATE_COUNT }, (unused, index) => body.readUInt32BE(count.end + index * 4));
        return { boxUid, chosenIndex, candidates };
    }

    static _readBoxUid(body, label) {
        if (!WorldWire.readPresence(body, 16)) throw new Error(`${label}: no request`);
        if (body.length !== this.BOX_ASK_LENGTH) throw new Error(`${label}: ${body.length} bytes`);
        return body.readBigUInt64BE(17);
    }
}
