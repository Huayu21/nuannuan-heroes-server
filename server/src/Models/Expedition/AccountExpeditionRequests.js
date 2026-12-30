import { AccountExpeditionAssignMemberRequest } from "../Tags/Requests/AccountExpeditionAssignMemberRequest.js";
import { AccountExpeditionCollectRewardRequest } from "../Tags/Requests/AccountExpeditionCollectRewardRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

export class AccountExpeditionRequests {
    static TOKEN = Object.freeze({
        ASSIGN_MEMBER: AccountExpeditionAssignMemberRequest.GUID,
        COLLECT_REWARD: AccountExpeditionCollectRewardRequest.GUID,
    });
    static ASSIGN_SUB = 2;

    /**
     * [token][01][slot u8][02][memberUid u64be] — put the account char on the mission slot
     * @param {Buffer} body
     * @returns {{ slot: number, memberUid: bigint }}
     */
    static assignMember2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("expedition assign: no request");
        if (body[18] !== this.ASSIGN_SUB) throw new Error(`expedition assign: sub ${body[18]}`);
        if (body.length !== 27) throw new Error(`expedition assign: ${body.length} bytes`);
        return { slot: body[17], memberUid: body.readBigUInt64BE(19) };
    }

    /**
     * [token][01][slot u8] — collect the mission in the given slot
     * @param {Buffer} body
     * @returns {number}
     */
    static collectReward2(body) {
        if (body.length !== 18) throw new Error(`expedition collect: ${body.length} bytes`);
        if (!WorldWire.readPresence(body, 16)) throw new Error("expedition collect: no request");
        return body[17];
    }
}
