import { PetBattleReportRequest } from "../Tags/Requests/PetBattleReportRequest.js";
import { PetSummonRequest } from "../Tags/Requests/PetSummonRequest.js";
import { PetCreateRequest } from "../Tags/Requests/PetCreateRequest.js";
import { PetPreschoolOpenRequest } from "../Tags/Requests/PetPreschoolOpenRequest.js";
import { PetPreschoolDepositRequest } from "../Tags/Requests/PetPreschoolDepositRequest.js";
import { PetPreschoolRecallRequest } from "../Tags/Requests/PetPreschoolRecallRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";
// c2s pet requests (payload after the 16-byte token, starting with [01]); tokens = register-banner row GUIDs.
export class PetRequests {
    static TOKEN = Object.freeze({
        SUMMON: PetSummonRequest.GUID, // summon a pet (uid 0 = summon none, the unsummon)
        BATTLE_REPORT: PetBattleReportRequest.GUID, // the battle-end pet report — accepted, never answered
        CREATE: PetCreateRequest.GUID, // a pet_create item used with the name typed for the pet
        PRESCHOOL_OPEN: PetPreschoolOpenRequest.GUID,
        PRESCHOOL_DEPOSIT: PetPreschoolDepositRequest.GUID,
        PRESCHOOL_RECALL: PetPreschoolRecallRequest.GUID,
    });

    /** [token][01][u64 petUid] @param {Buffer} body @returns {bigint} */
    static preschoolDeposit2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("pet preschool deposit: no request");
        if (body.length !== 25) throw new Error(`pet preschool deposit: ${body.length - 25} trailing bytes`);
        return body.readBigUInt64BE(17);
    }

    /** [token][01] @param {Buffer} body */
    static bare2(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("pet preschool: no request");
        if (body.length !== 17) throw new Error(`pet preschool: ${body.length - 17} trailing bytes`);
    }

    /** [token][01][u64 petUid, 0 = summon none] @param {Buffer} body @returns {bigint} */
    static summon2(body) {
        if (body.length !== 25) throw new Error(`pet summon: ${body.length - 25} trailing bytes`);
        return body.readBigUInt64BE(17);
    }

    /** [token][01][u64BE itemUid][str petName] @param {Buffer} body @returns {{ itemUid: bigint, petName: string }} */
    static readCreate(body) {
        if (!WorldWire.readPresence(body, 16)) throw new Error("pet create: no request");
        const { text: petName, end } = WorldWire.readStr(body, 25);
        if (petName === null) throw new Error("pet create: no name");
        if (end !== body.length) throw new Error(`pet create: ${body.length - end} trailing bytes`);
        return { itemUid: body.readBigUInt64BE(17), petName };
    }
}
