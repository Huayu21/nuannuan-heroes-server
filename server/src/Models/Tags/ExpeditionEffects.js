import { Tag } from "./Tag.js";
import { CharBuffs } from "./CharBuffs.js";

// (the status effects of a char on an expedition, with its member slot: the same three for everyone, without an end)
export class ExpeditionEffects extends Tag {
    static GUID = "8013F590E07433AEA067980C44438A9C";
    static PRESENT = 1;
    static NO_END = -1;
    static NO_USE_COUNT = -1;
    static MIRROR_UNKNOWN2 = 0;
    static NO_HOME_SERVICES = Object.freeze([]);

    /**
     * @param {number} tag the packet's wire code @param {string} charName @param {number} slot its member slot
     * @param {number | null} expeditionBuffLevel the expedition buff's level, null = left out
     * @param {{ key: string, level: number, remainingSeconds: number }[]} homeServices the running HOME VIP / VVIP (CharBuffs.homeServicesOf)
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, charName, slot, expeditionBuffLevel, homeServices) {
        return this._serialOf(tag, charName, slot, CharBuffs.EXPEDITION_STORMWIND, expeditionBuffLevel, homeServices);
    }

    /** the effects a guild join's connect sends: the expedition buff and the fatigue bonus, no stormwind @param {number} tag @param {string} charName @param {number} slot @param {number | null} expeditionBuffLevel @returns {Buffer} */
    static serialGuildJoin(tag, charName, slot, expeditionBuffLevel) {
        return this._serialOf(tag, charName, slot, CharBuffs.EXPEDITION_BUFF, expeditionBuffLevel, ExpeditionEffects.NO_HOME_SERVICES);
    }

    /**
     * a Hero's Path step's mirror of the char's status effects list: [p][str charName][u32 unknown2][the CharBuffs rows]
     * @param {number} tag the packet's wire code @param {string} charName @param {Buffer} buffRows CharBuffs.rows of the step's last list @returns {Buffer}
     */
    static serialBuffMirror(tag, charName, buffRows) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._str(charName), this._u32(this.MIRROR_UNKNOWN2), buffRows]));
    }

    static _serialOf(tag, charName, slot, permanent, expeditionBuffLevel, homeServices) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._str(charName),
            this._u32(slot),
            this._effectsOf(permanent, expeditionBuffLevel, homeServices),
        ]));
    }

    /** L([p][str effect][u32 level][i32 end][i32 use count]) @param {number | null} expeditionBuffLevel @param {{ key: string, level: number, remainingSeconds: number }[]} homeServices @returns {Buffer} */
    static effects(expeditionBuffLevel, homeServices) {
        return this._effectsOf(CharBuffs.EXPEDITION_STORMWIND, expeditionBuffLevel, homeServices);
    }

    static _effectsOf(permanent, expeditionBuffLevel, homeServices) {
        const shown = CharBuffs.withHomeServices(CharBuffs.permanentOf(permanent, expeditionBuffLevel).map(([key, level]) => [key, level, this.NO_END]),
            homeServices.map(home => [home.key, home.level, home.remainingSeconds]));
        return Buffer.concat([
            this._cp(shown.length + 1),
            ...shown.flatMap(([effect, level, end]) => [this._u8(this.PRESENT), this._str(effect), this._u32(level), this._i32(end), this._i32(this.NO_USE_COUNT)]),
        ]);
    }
}
