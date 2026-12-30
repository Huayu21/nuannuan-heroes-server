import { EnhanceRequest } from "../Tags/Requests/EnhanceRequest.js";
import { EnhancePreviewRequest } from "../Tags/Requests/EnhancePreviewRequest.js";
import { AccessoryEnhanceRequest } from "../Tags/Requests/AccessoryEnhanceRequest.js";
import { AccessoryEnhancePreviewRequest } from "../Tags/Requests/AccessoryEnhancePreviewRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

/*
 * The enhance dialog's asks: a preview (equipment / accessory) carries the dialog's request counter, a commit does not; both
 * name the target item and the placed materials as (item uid, pieces).
 */
export class EnhanceRequests {
    static TOKEN = Object.freeze({
        PREVIEW: EnhancePreviewRequest.GUID,
        COMMIT: EnhanceRequest.GUID,
        ACCESSORY_PREVIEW: AccessoryEnhancePreviewRequest.GUID,
        ACCESSORY_COMMIT: AccessoryEnhanceRequest.GUID,
    });

    /** [token][01][u32 request seq][u64 target][lst(u64 uid, u32 pieces)][lst(u64, u32)][u64][u64][bool] @param {Buffer} body */
    static readPreview(body) {
        const head = EnhanceRequests._head(body, "enhance preview");
        const requestSeq = body.readUInt32BE(head);
        return { requestSeq, ...EnhanceRequests._targetAndBothMaterialLists(body, head + 4) };
    }

    /** [token][01][u64 target][lst(u64 uid, u32 pieces)][lst(u64, u32)][u64][u64][bool] @param {Buffer} body */
    static readCommit(body) {
        return { ...EnhanceRequests._targetAndBothMaterialLists(body, EnhanceRequests._head(body, "enhance")) };
    }

    /** [token][01][u32 request seq][u64 target][lst(u64 uid, u32 pieces)] @param {Buffer} body */
    static readAccessoryPreview(body) {
        const head = EnhanceRequests._head(body, "accessory enhance preview");
        const requestSeq = body.readUInt32BE(head);
        return { requestSeq, ...EnhanceRequests._targetAndMaterials(body, head + 4) };
    }

    /** [token][01][u64 target][lst(u64 uid, u32 pieces)] @param {Buffer} body */
    static readAccessoryCommit(body) {
        return { ...EnhanceRequests._targetAndMaterials(body, EnhanceRequests._head(body, "accessory enhance")) };
    }

    static _head(body, what) {
        if (!WorldWire.readPresence(body, 16)) throw new Error(`${what}: no request`);
        return 17;
    }

    /** the equipment dialog's two placed lists (the stones, then the elixirs) as one @returns {{ targetUid: bigint, materials: { uid: bigint, pieces: number }[] }} */
    static _targetAndBothMaterialLists(body, at) {
        const first = EnhanceRequests._materialList(body, at + 8);
        const second = EnhanceRequests._materialList(body, first.end);
        return { targetUid: body.readBigUInt64BE(at), materials: [...first.materials, ...second.materials] };
    }

    /** @returns {{ targetUid: bigint, materials: { uid: bigint, pieces: number }[] }} */
    static _targetAndMaterials(body, at) {
        return { targetUid: body.readBigUInt64BE(at), materials: EnhanceRequests._materialList(body, at + 8).materials };
    }

    /** lst(u64 uid, u32 pieces) at the offset @returns {{ materials: { uid: bigint, pieces: number }[], end: number }} */
    static _materialList(body, at) {
        const count = WorldWire.readCp(body, at);
        let cursor = count.end;
        const materials = [];
        for (let n = 0; n < count.value - 1; n += 1) {
            materials.push({ uid: body.readBigUInt64BE(cursor), pieces: body.readUInt32BE(cursor + 8) });
            cursor += 12;
        }
        return { materials, end: cursor };
    }
}
