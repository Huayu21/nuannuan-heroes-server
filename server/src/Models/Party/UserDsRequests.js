import { BattleAnimationReportRequest } from "../Tags/Requests/BattleAnimationReportRequest.js";
import { Heartbeat } from "../Tags/Heartbeat.js";
import { RegisterServerMessage } from "../Tags/Requests/RegisterServerMessage.js";
import { UserDsBasketUpdateRequest } from "../Tags/Requests/UserDsBasketUpdateRequest.js";
import { UserDsBattleResultRequest } from "../Tags/Requests/UserDsBattleResultRequest.js";
import { UserDsDropPickedRequest } from "../Tags/Requests/UserDsDropPickedRequest.js";
import { UserDsFightLoad2Request } from "../Tags/Requests/UserDsFightLoad2Request.js";
import { UserDsLogin } from "../Tags/Requests/UserDsLogin.js";
import { UserDsOwnNameQueryRequest } from "../Tags/Requests/UserDsOwnNameQueryRequest.js";
import { UserDsPetListRequest } from "../Tags/Requests/UserDsPetListRequest.js";
import { UserDsPickUpRequest } from "../Tags/Requests/UserDsPickUpRequest.js";
import { UserDsQuickSlotUseRequest } from "../Tags/Requests/UserDsQuickSlotUseRequest.js";
import { UserDsReadyRequest } from "../Tags/Requests/UserDsReadyRequest.js";
import { UserDsReviveItemUseRequest } from "../Tags/Requests/UserDsReviveItemUseRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

// c2s of the leader's userDS on the :28018 relay (the world leg's keying and framing). Its first frame is the login in the world
// login's form [00][cp length][body]; every later frame is a world request frame.
export class UserDsRequests {
    static LOGIN_ENVELOPE_TAG = 0x00;
    static LOGIN_GUID = UserDsLogin.GUID;
    static LOGIN_BODY_BYTES = 25;

    static TOKEN = Object.freeze({
        READY: UserDsReadyRequest.GUID,
        REGISTER_SERVER: RegisterServerMessage.GUID,
        FIGHT_LOAD_2: UserDsFightLoad2Request.GUID,
        HEARTBEAT: Heartbeat.GUID,
        OWN_NAME_QUERY: UserDsOwnNameQueryRequest.GUID,
        PET_LIST: UserDsPetListRequest.GUID,
        BATTLE_RESULT: UserDsBattleResultRequest.GUID,
        BATTLE_ANIMATION_REPORT: BattleAnimationReportRequest.GUID,
        BASKET_UPDATE: UserDsBasketUpdateRequest.GUID,
        QUICK_SLOT_USE: UserDsQuickSlotUseRequest.GUID,
        REVIVE_ITEM_USE: UserDsReviveItemUseRequest.GUID,
        PICK_UP: UserDsPickUpRequest.GUID,
        DROP_PICKED: UserDsDropPickedRequest.GUID,
    });

    /**
     * the login after the keying
     * @param {Buffer} plain
     * @returns {{ entityId: bigint, frameLen: number } | null} null until the whole frame is there
     */
    static login2(plain) {
        if (plain.length < 2) return null;
        if (plain[0] !== UserDsRequests.LOGIN_ENVELOPE_TAG) throw new Error(`userDS login must start 0x00, got 0x${plain[0].toString(16)}`);
        const length = WorldWire.peekCp(plain, 1);
        if (length === null) return null;
        const bodyAt = 1 + length.size;
        if (plain.length < bodyAt + length.value) return null;
        const body = plain.subarray(bodyAt, bodyAt + length.value);
        if (body.length !== UserDsRequests.LOGIN_BODY_BYTES || WorldWire.requestToken(body) !== UserDsRequests.LOGIN_GUID) {
            throw new Error(`userDS login: ${body.length} bytes, guid ${WorldWire.requestToken(body)}`);
        }
        return { entityId: body.readBigUInt64BE(17), frameLen: bodyAt + length.value };
    }

    /** the member of the battle-result / basket frames: [01][u32 member index] ... @param {Buffer} body @returns {number} */
    static memberIndex2(body) {
        return body.readUInt32BE(17);
    }

    /** [01][u32 member index][u32 slot][u64 0] @param {Buffer} body @returns {{ memberIndex: number, slotNo: number }} */
    static quickSlotUse2(body) {
        if (body.length !== 33) throw new Error(`quick slot use: ${body.length} bytes`);
        return { memberIndex: body.readUInt32BE(17), slotNo: body.readUInt32BE(21) };
    }

    /** [01][u32 caster index][u32 target index][str item class] @param {Buffer} body @returns {{ casterIndex: number, targetIndex: number, itemClass: string }} */
    static reviveItemUse2(body) {
        const item = WorldWire.readStr(body, 25);
        if (item.end !== body.length) throw new Error(`revive item use: ${body.length - item.end} trailing bytes`);
        return { casterIndex: body.readUInt32BE(17), targetIndex: body.readUInt32BE(21), itemClass: item.text };
    }
}
