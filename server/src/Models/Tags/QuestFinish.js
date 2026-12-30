import { WinRewards } from "../Expedition/WinRewards.js";
import { Tag } from "./Tag.js";

// (the finish of a quest: a won one's goals, reward lines and their totals, the loot, the character-bound gold field (always 0: the server pays none); an abandoned one's result code 3, nothing earned)
export class QuestFinish extends Tag {
    static GUID = "1AFFA02495513F23B1152F2E6D786BDE";
    static PRESENT = 1;
    static EMPTY_LIST = 1;
    static EMPTY_LISTS_AFTER_LOOT = 6;
    static NO_SWEAR = -1;
    static FLAG_24 = 0;
    static RESULT_ABANDONED = 3;
    static PROGRESS = 120;
    static LISTS_BEFORE_TOTALS = 8;
    static LISTS_AFTER_TOTALS = 8;
    static VALUES_1A8_TO_1B4 = 4;
    static NO_EXP = 0n;
    static NO_GOLD = 0;
    static NO_AP = 0;
    static NO_VALUE = 0;
    static NO_CLEAR_TIME = 0n;
    static BIND_GOLD = 0;
    static LINE_COUNT = 1;
    static LEVEL_PENALTY = "LevelPenalty";
    static IS_HOST = 1;
    static IS_STORY = 0;
    static IS_RETRY = 1;
    static IS_LEAVE_PARTY = 0;
    static PRACTICE_PROGRESS = 0;
    static PRACTICE_MODE_LINE = Object.freeze({ key: "PracticeMode", arg0: 0, arg1: 0, amount: 0 });
    // the lists before the totals that carry the practice line in a practice fight's closed finish: the 4th, the 6th and the 8th
    static PRACTICE_LINE_LIST_INDEXES = Object.freeze([3, 5, 7]);
    static NO_LINES = Object.freeze([]);

    /**
     * a battle given up and closed: result code 3, nothing earned, no line after the values; a practice fight's has no progress and the
     * practice line in three of the lists before the totals
     * @param {number} tag the packet's wire code @param {string} questKey @param {boolean} isPractice @returns {Buffer} the frame bytes
     */
    static serialAbandonClose(tag, questKey, isPractice) {
        const progress = isPractice ? this.PRACTICE_PROGRESS : this.PROGRESS;
        const listsBeforeTotals = Array.from({ length: this.LISTS_BEFORE_TOTALS }, (unused, index) =>
            this._lines(isPractice && this.PRACTICE_LINE_LIST_INDEXES.includes(index) ? [this.PRACTICE_MODE_LINE] : this.NO_LINES));
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(this.PRESENT),
            this._str(questKey),
            this._i32(this.NO_SWEAR),
            this._u8(this.FLAG_24),
            this._u8(this.RESULT_ABANDONED),
            this._u32(progress),
            this._u32(progress),
            ...listsBeforeTotals,
            this._u64(this.NO_EXP),
            this._u32(this.NO_GOLD),
            this._u32(this.NO_AP),
            ...new Array(this.LISTS_AFTER_TOTALS).fill(this._cp(this.EMPTY_LIST)),
            ...new Array(this.VALUES_1A8_TO_1B4).fill(this._u32(this.NO_VALUE)),
            this._lines(this.NO_LINES),
            this._u32(this.BIND_GOLD),
            this._u64(this.NO_CLEAR_TIME),
            this._u8(this.IS_HOST),
            this._u8(this.IS_STORY),
            this._u8(this.IS_RETRY),
            this._u8(this.IS_LEAVE_PARTY),
        ]));
    }

    /** @param {number} tag the packet's wire code @param {string} questKey @returns {Buffer} the frame bytes of an abandoned quest */
    static serialAbandon(tag, questKey) {
        const empties = count => new Array(count).fill(this._cp(this.EMPTY_LIST));
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(this.PRESENT),
            this._str(questKey),
            this._i32(this.NO_SWEAR),
            this._u8(this.FLAG_24),
            this._u8(this.RESULT_ABANDONED),
            this._u32(this.PROGRESS),
            this._u32(this.PROGRESS),
            ...empties(this.LISTS_BEFORE_TOTALS),
            this._u64(this.NO_EXP),
            this._u32(this.NO_GOLD),
            this._u32(this.NO_AP),
            ...empties(this.LISTS_AFTER_TOTALS),
            ...new Array(this.VALUES_1A8_TO_1B4).fill(this._u32(this.NO_VALUE)),
            this._cp(this.LINE_COUNT + 1),
            this._u8(this.PRESENT),
            this._str(this.LEVEL_PENALTY),
            this._u32(this.NO_VALUE),
            this._u32(this.NO_VALUE),
            this._u64(this.NO_EXP),
            this._u32(this.BIND_GOLD),
            this._u64(this.NO_CLEAR_TIME),
            this._u8(this.IS_HOST),
            this._u8(this.IS_STORY),
            this._u8(this.IS_RETRY),
            this._u8(this.IS_LEAVE_PARTY),
        ]));
    }


    /**
     * @param {number} tag the packet's wire code
     * @param {string} questKey the played quest
     * @param {object} rewards the rewards record of the win
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, questKey, rewards) {
        const { result, goals, drops } = rewards;
        const totals = WinRewards.totals(rewards);
        const looted = WinRewards.looted(drops);
        const [word1, word2, word3, word4] = result.unknownWords;
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(this.PRESENT),
            this._str(questKey),
            this._i32(result.swearId),
            this._u8(result.flag),
            this._u8(result.resultCode),
            this._u32(result.progressA),
            this._u32(result.progressB),
            this._cp(goals.length + 1),
            ...goals.flatMap(goal => [
                this._u32(goal.goalId),
                this._u8(this.PRESENT),
                this._u32(goal.goalId),
                this._u64(BigInt(goal.exp)),
                this._u32(goal.gold),
                this._u32(goal.ap),
            ]),
            this._lines(result.expQuestLines),
            this._lines(result.expCombatLines),
            this._lines(result.expLines),
            this._lines(result.goldMainLines),
            this._lines(result.goldLines),
            this._lines(result.apQuestLines),
            this._lines(result.apLines),
            this._u64(BigInt(totals.exp)),
            this._u32(totals.gold),
            this._u32(totals.ap),
            this._cp(result.unknownItemCounts.length + 1),
            ...result.unknownItemCounts.flatMap(({ keyUtf8, valueU32 }) => [this._str(keyUtf8), this._u32(valueU32)]),
            this._cp(looted.length + 1),
            ...looted.flatMap(([itemClass, count]) => [this._str(itemClass), this._u32(count)]),
            ...new Array(this.EMPTY_LISTS_AFTER_LOOT).fill(this._cp(this.EMPTY_LIST)),
            this._u32(word1),
            this._u32(word2),
            this._u32(word3),
            this._u32(word4),
            this._lines(result.linesD),
            this._u32(this.BIND_GOLD),
            this._u64(BigInt(result.clearTimeSeconds)),
            this._u8(result.isHost),
            this._u8(result.isStory),
            this._u8(result.isRetry),
            this._u8(result.isLeaveParty),
        ]));
    }

    static _lines(lines) {
        return Buffer.concat([
            this._cp(lines.length + 1),
            ...lines.flatMap(({ key, arg0, arg1, amount }) => [this._u8(this.PRESENT), this._str(key), this._u32(arg0), this._u32(arg1), this._u64(BigInt(amount))]),
        ]);
    }
}
