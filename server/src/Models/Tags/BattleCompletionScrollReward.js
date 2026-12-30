import { Tag } from "./Tag.js";

/** @typedef {{ unknown7: number, itemClassKey: string, unknown9: number }} BattleCompletionScrollBonusItem */

// (the battle-completion scroll's reward push: its toast key, the reward rows the scroll pays, the bonus item rows; character-bound gold is not adopted, its row carries 0)
export class BattleCompletionScrollReward extends Tag {
    static GUID = "07BC03C71D303EB99E3DC9272A32858B";
    static PRESENT = 1;
    static UNKNOWN1 = 1;
    static COMPLETION_TOAST_KEY = "GameUI_Heroes_DoublingFail_Success";
    static JOURNEY_STAMP_ROW = "journey_stamp";
    static GOLD_ROW = "gold";
    static BIND_GOLD_ROW = "gold_bind";
    static BIND_GOLD = 0;
    static BONUS_ITEM_PRESENT = 1;
    static BONUS_ITEM_DETAIL_PRESENT = 1;
    static BONUS_ITEM_DETAIL_UNKNOWN = 0;
    static BONUS_ITEM_DETAIL_FLAG = 0;

    /**
     * @param {number} tag the packet's wire code @param {string} toastKey @param {number} journeyStamps @param {number} gold
     * @param {BattleCompletionScrollBonusItem[]} bonusItems @returns {Buffer} the frame bytes
     */
    static serial(tag, toastKey, journeyStamps, gold, bonusItems) {
        const rewardRows = [[this.JOURNEY_STAMP_ROW, journeyStamps], [this.GOLD_ROW, gold], [this.BIND_GOLD_ROW, this.BIND_GOLD]];
        const detailUnknown = this._u32(this.BONUS_ITEM_DETAIL_UNKNOWN);
        const detailFlag = this._u8(this.BONUS_ITEM_DETAIL_FLAG);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(this.UNKNOWN1),
            this._str(toastKey),
            this._cp(rewardRows.length + 1),
            ...rewardRows.flatMap(([key, amount]) => [this._str(key), this._u32(amount)]),
            this._cp(bonusItems.length + 1),
            ...bonusItems.flatMap(item => [
                this._u8(this.BONUS_ITEM_PRESENT),
                this._u32(item.unknown7),
                this._str(item.itemClassKey),
                this._u32(item.unknown9),
                this._u8(this.BONUS_ITEM_DETAIL_PRESENT),
                detailUnknown,
                detailUnknown,
                detailUnknown,
                detailFlag,
                detailFlag,
            ]),
        ]));
    }
}
