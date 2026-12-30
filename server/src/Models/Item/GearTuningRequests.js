import { EnchantRequest } from "../Tags/Requests/EnchantRequest.js";
import { EnchantSlotUnlockRequest } from "../Tags/Requests/EnchantSlotUnlockRequest.js";
import { EnchantSlotSwitchRequest } from "../Tags/Requests/EnchantSlotSwitchRequest.js";
import { SpiritInjectionRequest } from "../Tags/Requests/SpiritInjectionRequest.js";
import { SpiritSlotUnlockRequest } from "../Tags/Requests/SpiritSlotUnlockRequest.js";
import { GemCombineRequest } from "../Tags/Requests/GemCombineRequest.js";
import { GemRollbackRequest } from "../Tags/Requests/GemRollbackRequest.js";
import { WeaponSynthesisRequest } from "../Tags/Requests/WeaponSynthesisRequest.js";
import { WorldWire } from "../Wires/WorldWire.js";

const NO_ITEM = 0xFFFFFFFFFFFFFFFFn;

/*
 * The enchant and spirit injection dialogs' asks: an enchant names the target, the scroll, the rune (none = all ones) and its action
 * (DoEnchant = the commit); a spirit injection names the stone, the target and the protection item (none = 0); a slot unlock names
 * the target and the slot it opens; a gem combine names the bracelet, the gem, the socket and whether it changes a seated gem; a
 * rollback names the bracelet.
 */
export class GearTuningRequests {
    static TOKEN = Object.freeze({
        ENCHANT: EnchantRequest.GUID,
        ENCHANT_SLOT_UNLOCK: EnchantSlotUnlockRequest.GUID,
        ENCHANT_SLOT_SWITCH: EnchantSlotSwitchRequest.GUID,
        SPIRIT_INJECTION: SpiritInjectionRequest.GUID,
        SPIRIT_SLOT_UNLOCK: SpiritSlotUnlockRequest.GUID,
        GEM_COMBINE: GemCombineRequest.GUID,
        GEM_ROLLBACK: GemRollbackRequest.GUID,
        WEAPON_SYNTHESIS: WeaponSynthesisRequest.GUID,
    });
    static DO_ENCHANT = "DoEnchant";
    static NO_RUNE = NO_ITEM;
    static NO_PROTECTION = 0n;
    static SLOT_UNLOCK_BYTES = 29;
    static ENCHANT_SLOT_UNLOCK_BYTES = 30;
    static SLOT_SELECTION_BYTES = 12;
    static SPIRIT_INJECTION_BYTES = 45;
    static GEM_COMBINE_BYTES = 38;
    static GEM_ROLLBACK_BYTES = 25;

    /**
     * [token][01][bool][u64 target][u64 scroll][u64 rune][str action][u32 slot index] @param {Buffer} body
     * @returns {{ targetUid: bigint, scrollUid: bigint, runeUid: bigint, action: string, slotIndex: number }}
     */
    static readEnchant(body) {
        GearTuningRequests._present(body, "enchant");
        const action = WorldWire.readStr(body, 42);
        if (body.length !== action.end + 4) throw new Error(`enchant: ${body.length} bytes`);
        return {
            targetUid: body.readBigUInt64BE(18), scrollUid: body.readBigUInt64BE(26), runeUid: body.readBigUInt64BE(34),
            action: action.text ?? "", slotIndex: body.readUInt32BE(action.end),
        };
    }

    /** [token][01][u64 target][u32 slot index][bool prefix] @param {Buffer} body @returns {{ targetUid: bigint, slotIndex: number, isPrefix: boolean }} */
    static readEnchantSlotUnlock(body) {
        GearTuningRequests._present(body, "enchant slot unlock");
        if (body.length !== GearTuningRequests.ENCHANT_SLOT_UNLOCK_BYTES) throw new Error(`enchant slot unlock: ${body.length} bytes`);
        return { targetUid: body.readBigUInt64BE(17), slotIndex: body.readUInt32BE(25), isPrefix: body[29] !== 0 };
    }

    /**
     * [token][01] SELECTIONS (spirit group) [u32 unknown1] SELECTIONS (prefix group) SELECTIONS (suffix group), SELECTIONS =
     * [cp n+1] n x [u64 worn item][u32 selected slot index] @param {Buffer} body
     * @returns {{ spiritSlotSelections: { itemUid: bigint, selectedSlot: number }[], unknown1: number,
     *   prefixSlotSelections: { itemUid: bigint, selectedSlot: number }[], suffixSlotSelections: { itemUid: bigint, selectedSlot: number }[] }}
     */
    static readEnchantSlotSwitch(body) {
        GearTuningRequests._present(body, "enchant slot switch");
        const spirit = GearTuningRequests._slotSelections(body, 17);
        const unknown1 = body.readUInt32BE(spirit.end);
        const prefix = GearTuningRequests._slotSelections(body, spirit.end + 4);
        const suffix = GearTuningRequests._slotSelections(body, prefix.end);
        if (suffix.end !== body.length) throw new Error(`enchant slot switch: ${body.length} bytes, walked to ${suffix.end}`);
        return { spiritSlotSelections: spirit.selections, unknown1, prefixSlotSelections: prefix.selections, suffixSlotSelections: suffix.selections };
    }

    static _slotSelections(body, at) {
        const count = WorldWire.readCp(body, at);
        let end = count.end;
        const selections = [];
        for (let n = 0; n < count.value - 1; n += 1) {
            selections.push({ itemUid: body.readBigUInt64BE(end), selectedSlot: body.readUInt32BE(end + 8) });
            end += GearTuningRequests.SLOT_SELECTION_BYTES;
        }
        return { selections, end };
    }

    /**
     * [token][01][u64 stone][u64 target][u64 protection][u32 slot index] @param {Buffer} body
     * @returns {{ stoneUid: bigint, targetUid: bigint, protectionUid: bigint, slotIndex: number }}
     */
    static readSpiritInjection(body) {
        GearTuningRequests._present(body, "spirit injection");
        if (body.length !== GearTuningRequests.SPIRIT_INJECTION_BYTES) throw new Error(`spirit injection: ${body.length} bytes`);
        return { stoneUid: body.readBigUInt64BE(17), targetUid: body.readBigUInt64BE(25), protectionUid: body.readBigUInt64BE(33), slotIndex: body.readUInt32BE(41) };
    }

    /** [token][01][u64 target][u32 slot index] @param {Buffer} body @returns {{ targetUid: bigint, slotIndex: number }} */
    static readSpiritSlotUnlock(body) {
        GearTuningRequests._present(body, "spirit slot unlock");
        if (body.length !== GearTuningRequests.SLOT_UNLOCK_BYTES) throw new Error(`spirit slot unlock: ${body.length} bytes`);
        return { targetUid: body.readBigUInt64BE(17), slotIndex: body.readUInt32BE(25) };
    }

    /**
     * [token][01][u64 bracelet][u64 gem][u32 socket][bool changing] @param {Buffer} body
     * @returns {{ braceletUid: bigint, gemUid: bigint, socketIndex: number, isChanging: boolean }}
     */
    static readGemCombine(body) {
        GearTuningRequests._present(body, "gem combine");
        if (body.length !== GearTuningRequests.GEM_COMBINE_BYTES) throw new Error(`gem combine: ${body.length} bytes`);
        return { braceletUid: body.readBigUInt64BE(17), gemUid: body.readBigUInt64BE(25), socketIndex: body.readUInt32BE(33), isChanging: body[37] !== 0 };
    }

    /** [token][01][u64 bracelet] @param {Buffer} body @returns {{ braceletUid: bigint }} */
    static readGemRollback(body) {
        GearTuningRequests._present(body, "gem rollback");
        if (body.length !== GearTuningRequests.GEM_ROLLBACK_BYTES) throw new Error(`gem rollback: ${body.length} bytes`);
        return { braceletUid: body.readBigUInt64BE(17) };
    }

    /**
     * [token][01][u64 avatar weapon][u64 look source weapon][str rune item class] @param {Buffer} body
     * @returns {{ avatarWeaponUid: bigint, lookSourceUid: bigint, runeItemClass: string }}
     */
    static readWeaponSynthesis(body) {
        GearTuningRequests._present(body, "weapon synthesis");
        const rune = WorldWire.readStr(body, 33);
        if (body.length !== rune.end) throw new Error(`weapon synthesis: ${body.length} bytes`);
        return { avatarWeaponUid: body.readBigUInt64BE(17), lookSourceUid: body.readBigUInt64BE(25), runeItemClass: rune.text ?? "" };
    }

    static _present(body, what) {
        if (!WorldWire.readPresence(body, 16)) throw new Error(`${what}: no request`);
    }
}
