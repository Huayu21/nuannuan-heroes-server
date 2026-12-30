import { MateBodyRequest } from "../Tags/Requests/MateBodyRequest.js";
import { MateSelectRequest } from "../Tags/Requests/MateSelectRequest.js";
import { MateTraitUpRequest } from "../Tags/Requests/MateTraitUpRequest.js";
// c2s mate requests (payload after the 16-byte token, starting with [01]); tokens = register-banner row GUIDs.
// Every body names the mate by its instance uid and its db3 mate id together; the id is what the server resolves by.
export class MateRequests {
    static TOKEN = Object.freeze({
        SELECT: MateSelectRequest.GUID, // pick the active companion; the answer refreshes the roster
        TRAIT_UP: MateTraitUpRequest.GUID, // one mate trait rank up
        BODY: MateBodyRequest.GUID, // one body-appearance group of the mate
    });

    static DISMISS_UID = 0xffffffffffffffffn;
    static DISMISS_ID = 0xffffffff;

    /** the fire that deselects instead of picking (the same 29-B body, all ff) */
    static isDismiss(mateUid, mateId) {
        return mateUid === this.DISMISS_UID && mateId === this.DISMISS_ID;
    }

    /** [token][01][u64 mateUid][u32 mateId] @param {Buffer} body @returns {{ mateUid: bigint, mateId: number }} */
    static select2(body) {
        if (body.length !== 29) throw new Error(`mate select: ${body.length - 29} trailing bytes`);
        return { mateUid: body.readBigUInt64BE(17), mateId: body.readUInt32BE(25) };
    }

    /** [token][01][u64 mateUid][u32 mateId][u32 traitId] @param {Buffer} body @returns {{ mateUid: bigint, mateId: number, traitId: number }} */
    static traitUp2(body) {
        if (body.length !== 33) throw new Error(`mate trait up: ${body.length - 33} trailing bytes`);
        return { mateUid: body.readBigUInt64BE(17), mateId: body.readUInt32BE(25), traitId: body.readUInt32BE(29) };
    }

    /** [token][01][u64 mateUid][u32 mateId][u32 groupNo][u8 value] @param {Buffer} body @returns {{ mateUid: bigint, mateId: number, groupNo: number, value: number }} */
    static body2(body) {
        if (body.length !== 34) throw new Error(`mate body: ${body.length - 34} trailing bytes`);
        return { mateUid: body.readBigUInt64BE(17), mateId: body.readUInt32BE(25), groupNo: body.readUInt32BE(29), value: body.readUInt8(33) };
    }
}
