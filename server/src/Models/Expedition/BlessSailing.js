/** @import { TimedEffectTable } from "../../Repos/Char/Tables/TimedEffectTable.js" */
/** @import { BlessStoneTable } from "../../Repos/Db3/Tables/BlessStoneTable.js" */

// the bless sailing statuses a bless stone grants: the battle-ready notice of a char's statuses and the bonus each member rolls
export class BlessSailing {
    static STATUS_KEY_PREFIX = "bless_sailing_";
    static NOTICE_KEY_PREFIX = "GameUI_Heroes_BlessStone_Buff_Enable_";
    static STATUS_NAME_ARG_PREFIX = "#Heroes_Status_Name_";
    static STATUS_NAME_LEVEL_JOIN = "_";
    static BONUS_KIND = Object.freeze({ EXP_PERCENT: 0, AP: 1, LUCK: 2 });
    static STONE_TYPE = Object.freeze({ ALL: 0, EXP: 1, AP: 2, LUCK: 3 });
    static BONUS_KINDS_OF_STONE_TYPE = Object.freeze({
        [BlessSailing.STONE_TYPE.ALL]: [BlessSailing.BONUS_KIND.EXP_PERCENT, BlessSailing.BONUS_KIND.AP, BlessSailing.BONUS_KIND.LUCK],
        [BlessSailing.STONE_TYPE.EXP]: [BlessSailing.BONUS_KIND.EXP_PERCENT],
        [BlessSailing.STONE_TYPE.AP]: [BlessSailing.BONUS_KIND.AP],
        [BlessSailing.STONE_TYPE.LUCK]: [BlessSailing.BONUS_KIND.LUCK],
    });
    static EXP_PERCENT_MIN = 50;
    static EXP_PERCENT_MAX = 100;
    static AP_MIN = 5;
    static AP_MAX = 10;
    static LUCK = 7;
    static WIN_BONUS_ROW_KEY = "BlessSailingBonus";
    static WIN_BONUS_ROW_TEXT_ARG = 0;
    static WIN_BONUS_ROW_PERCENT = 0;

    /** @param {TimedEffectTable[]} timedEffects the char's running timed effects, in its 1049 order @returns {TimedEffectTable[]} its bless sailing statuses, same order */
    static statusesOf(timedEffects) {
        return timedEffects.filter(effect => effect.status_effect_key.startsWith(BlessSailing.STATUS_KEY_PREFIX));
    }

    /** @param {TimedEffectTable[]} statuses @returns {string} the notice key of that many statuses */
    static noticeKey(statuses) {
        return BlessSailing.NOTICE_KEY_PREFIX + statuses.length;
    }

    /** @param {TimedEffectTable[]} statuses @returns {string[]} each status's name text key, marked as a text key */
    static noticeArgs(statuses) {
        return statuses.map(status => BlessSailing.STATUS_NAME_ARG_PREFIX + status.status_effect_key + BlessSailing.STATUS_NAME_LEVEL_JOIN + status.effect_level);
    }

    /** @param {TimedEffectTable[]} statuses @param {BlessStoneTable[]} stones @returns {number[]} the stone types of the statuses */
    static stoneTypesOf(statuses, stones) {
        const keys = new Set(statuses.map(status => status.status_effect_key));
        return [...new Set(stones.filter(stone => keys.has(stone.status_effect_key)).map(stone => stone.stone_type))];
    }

    /** @param {number[]} stoneTypes @returns {number[]} the bonus kinds they give, each once, ascending */
    static bonusKindsOf(stoneTypes) {
        return [...new Set(stoneTypes.flatMap(stoneType => BlessSailing.BONUS_KINDS_OF_STONE_TYPE[stoneType]))].toSorted((a, b) => a - b);
    }

    /**
     * @param {number[]} bonusKinds
     * @param {(min: number, maxExclusive: number) => number} randomInt
     * @returns {{ bonusKind: number, bonusValue: number }[]} one roll per kind
     */
    static roll(bonusKinds, randomInt) {
        return bonusKinds.map(bonusKind => ({ bonusKind, bonusValue: BlessSailing._rollValue(bonusKind, randomInt) }));
    }

    /**
     * @param {{ bonusKind: number, bonusValue: number }[]} bonuses the rolls of the battle's ready
     * @returns {{ key: string, arg0: number, arg1: number, amount: number }[]} the win's AP rows: the AP roll as a flat amount
     */
    static winApRows(bonuses) {
        return bonuses.filter(bonus => bonus.bonusKind === BlessSailing.BONUS_KIND.AP)
            .map(bonus => ({ key: BlessSailing.WIN_BONUS_ROW_KEY, arg0: BlessSailing.WIN_BONUS_ROW_TEXT_ARG, arg1: BlessSailing.WIN_BONUS_ROW_PERCENT, amount: bonus.bonusValue }));
    }

    static _rollValue(bonusKind, randomInt) {
        // EXP percent: uniform whole number in 50..100; AP: uniform whole number in 5..10; luck: always 7
        switch (bonusKind) {
            case BlessSailing.BONUS_KIND.EXP_PERCENT: return randomInt(BlessSailing.EXP_PERCENT_MIN, BlessSailing.EXP_PERCENT_MAX + 1);
            case BlessSailing.BONUS_KIND.AP: return randomInt(BlessSailing.AP_MIN, BlessSailing.AP_MAX + 1);
            case BlessSailing.BONUS_KIND.LUCK: return BlessSailing.LUCK;
            default: throw new RangeError(`BlessSailing: no bonus kind ${bonusKind}`);
        }
    }
}
