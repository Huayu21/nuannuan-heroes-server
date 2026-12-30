import { Tag } from "./Tag.js";
/** @import { TimedEffectTable } from "../../Repos/Char/Tables/TimedEffectTable.js" */

// (the status effects of a char by name: the permanent ones, then the timed ones)
export class CharBuffs extends Tag {
    static GUID = "726598737CEE39AE8316A7274E72067E";
    static PRESENT = 1;
    static LEVEL = 1;
    static NO_END = 0xFFFFFFFFFFFFFFFFn;
    static UNKNOWN_LOW_WORD = 0xFFFFFFFF;
    static UNKNOWN_LOW_WORD_OF_EFFECT = Object.freeze({ guilddungeon_cooking_supper: 1 });
    static BLESS_SAILING_KEY_PREFIX = "bless_sailing_";
    static BLESS_SAILING_USE_COUNT = 1;
    static EXPEDITION_STORMWIND = ["expedition_one_buff_for_4", "stormwind_stamina_support", "fatigue_bonus"];
    static FATIGUE_BONUS = ["fatigue_bonus"];
    static EXPEDITION_BUFF = ["expedition_one_buff_for_4", "fatigue_bonus"];
    static EXPEDITION_BUFF_KEY = "expedition_one_buff_for_4";
    static EXPEDITION_BLESS_BUFF = ["expedition_one_buff_for_4", "buff_player_support_bless", "fatigue_bonus"];
    // HOME VIP / VVIP: listed right after the expedition buff, with their remaining time
    static HOME_SERVICE_KEYS = Object.freeze(["homecafe_bonus_v2", "account_homecafe_bonus_v2"]);

    /**
     * @param {string[]} permanent the effect keys
     * @param {number | null} expeditionBuffLevel
     * @returns {[string, number][]} each key with its level: the expedition buff at its level (left out at null), the others at LEVEL
     */
    static permanentOf(permanent, expeditionBuffLevel) {
        return permanent
            .filter(key => key !== this.EXPEDITION_BUFF_KEY || expeditionBuffLevel !== null)
            .map(key => [key, key === this.EXPEDITION_BUFF_KEY ? expeditionBuffLevel : this.LEVEL]);
    }

    /**
     * the running HOME VIP / VVIP of the timed effects, with their remaining whole seconds
     * @param {TimedEffectTable[]} timed @param {number} now unix ms @returns {{ key: string, level: number, remainingSeconds: number }[]}
     */
    static homeServicesOf(timed, now) {
        return timed.filter(effect => this.HOME_SERVICE_KEYS.includes(effect.status_effect_key))
            .map(effect => ({ key: effect.status_effect_key, level: effect.effect_level, remainingSeconds: Math.floor((Number(effect.expires_at) - now) / 1000) }));
    }

    /**
     * the permanent effects with the HOME services right after the expedition buff (the first one without it)
     * @param {[string, number][]} shown @param {T} homeRows @returns {(T | [string, number])[]} @template T
     */
    static withHomeServices(shown, homeRows) {
        const at = shown.length > 0 && shown[0][0] === this.EXPEDITION_BUFF_KEY ? 1 : 0;
        return [...shown.slice(0, at), ...homeRows, ...shown.slice(at)];
    }

    /** @param {string} statusEffectKey @returns {number} the last word of a timed effect's record: a bless sailing status's use count */
    static _lowWordOf(statusEffectKey) {
        if (statusEffectKey.startsWith(this.BLESS_SAILING_KEY_PREFIX)) return this.BLESS_SAILING_USE_COUNT;
        return Object.hasOwn(this.UNKNOWN_LOW_WORD_OF_EFFECT, statusEffectKey) ? this.UNKNOWN_LOW_WORD_OF_EFFECT[statusEffectKey] : this.UNKNOWN_LOW_WORD;
    }

    /**
     * @param {number} tag the packet's wire code
     * @param {string} charName
     * @param {string[]} permanent the effect keys
     * @param {TimedEffectTable[]} timed
     * @param {number} now unix ms
     * @param {number | null} expeditionBuffLevel the expedition buff's level, null = the account has no expedition bonus (the buff left out)
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, charName, permanent, timed, now, expeditionBuffLevel) {
        return this.serialLeveled(tag, charName, permanent, [], timed, now, expeditionBuffLevel);
    }

    /**
     * the list with effects of their own level after the permanent ones (a Hero's Path step's status effects)
     * @param {number} tag the packet's wire code @param {string} charName @param {string[]} permanent the effect keys
     * @param {{ type: string, level: number }[]} leveled @param {TimedEffectTable[]} timed @param {number} now unix ms
     * @param {number | null} expeditionBuffLevel @returns {Buffer} the frame bytes
     */
    static serialLeveled(tag, charName, permanent, leveled, timed, now, expeditionBuffLevel) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._str(charName),
            this.rows(permanent, leveled, timed, now, expeditionBuffLevel),
        ]));
    }

    /**
     * L([p][str effect][u32 level][u32 remaining seconds][u32 low word]); a permanent one has no end (both words all ones)
     * @param {string[]} permanent @param {{ type: string, level: number }[]} leveled @param {TimedEffectTable[]} timed @param {number} now unix ms
     * @param {number | null} expeditionBuffLevel @returns {Buffer}
     */
    static rows(permanent, leveled, timed, now, expeditionBuffLevel) {
        const homeRows = this.homeServicesOf(timed, now).map(home => [home.key, home.level, home.remainingSeconds]);
        const otherTimed = timed.filter(effect => !this.HOME_SERVICE_KEYS.includes(effect.status_effect_key));
        const shown = this.withHomeServices([...this.permanentOf(permanent, expeditionBuffLevel), ...leveled.map(effect => [effect.type, effect.level])], homeRows);
        return Buffer.concat([
            this._cp(shown.length + otherTimed.length + 1),
            ...shown.flatMap(([key, level, remainingSeconds]) => remainingSeconds === undefined
                ? [this._u8(this.PRESENT), this._str(key), this._u32(level), this._u64(this.NO_END)]
                : [this._u8(this.PRESENT), this._str(key), this._u32(level), this._u32(remainingSeconds), this._u32(this._lowWordOf(key))]),
            ...otherTimed.flatMap(effect => [
                this._u8(this.PRESENT),
                this._str(effect.status_effect_key),
                this._u32(effect.effect_level),
                this._u32(Math.floor((Number(effect.expires_at) - now) / 1000)),
                this._u32(this._lowWordOf(effect.status_effect_key)),
            ]),
        ]);
    }
}
