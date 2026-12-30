import { LookHidePartRequest } from "../Tags/Requests/LookHidePartRequest.js";
import { LookHideWeaponRequest } from "../Tags/Requests/LookHideWeaponRequest.js";
import { LookWeaponEffectRequest } from "../Tags/Requests/LookWeaponEffectRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

export class LookRequests {
    static TOKEN = Object.freeze({
        WEAPON_EFFECT: LookWeaponEffectRequest.GUID,
        HIDE_WEAPON: LookHideWeaponRequest.GUID,
        HIDE_PART: LookHidePartRequest.GUID,
    });
    static WEAPON_EFFECT_BYTES = 21;
    static HIDE_WEAPON_BYTES = 18;
    static HIDE_PART_BYTES = 26;

    /**
     * [token][01][u32 level]
     * @param {Buffer} body
     * @returns {{ level: number }}
     */
    static weaponEffect2(body) {
        LookRequests._check(body, LookRequests.WEAPON_EFFECT_BYTES, "weapon effect");
        return { level: body.readUInt32BE(17) };
    }

    /**
     * [token][01][u8 hidden]
     * @param {Buffer} body
     * @returns {{ isHidden: boolean }}
     */
    static hideWeapon2(body) {
        LookRequests._check(body, LookRequests.HIDE_WEAPON_BYTES, "hide weapon");
        return { isHidden: body[17] !== 0 };
    }

    /**
     * [token][01][u8 helmet hidden][u32 part][u32 part hidden]; the helmet: part 0xFFFFFFFF, part hidden 0xFFFFFFFF; an avatar part: helmet
     * hidden 0
     * @param {Buffer} body
     * @returns {{ isHelmetHidden: boolean, part: number, isPartHidden: boolean, partHidden: number }}
     */
    static hidePart2(body) {
        LookRequests._check(body, LookRequests.HIDE_PART_BYTES, "hide part");
        const partHidden = body.readUInt32BE(22);
        return { isHelmetHidden: body[17] !== 0, part: body.readUInt32BE(18), isPartHidden: partHidden === 1, partHidden };
    }

    static _check(body, bytes, label) {
        if (body.length !== bytes) throw new Error(`${label}: ${body.length} bytes`);
        if (!WorldWire.readPresence(body, 16)) throw new Error(`${label}: no request`);
    }
}
