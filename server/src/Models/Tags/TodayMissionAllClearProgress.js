import { Tag } from "./Tag.js";

// (the today missions' all clear reward progress: the reward, the missions completed today, rewarded or not)
export class TodayMissionAllClearProgress extends Tag {
    static GUID = "82CBB9BDA4E23748B183DC79B7F8EE55";
    static PRESENT = 1;
    static NOT_REWARDED = 0;

    /** @param {number} tag the packet's wire code @param {number} allClearRewardId @param {number} completedCount @returns {Buffer} the frame bytes */
    static serial(tag, allClearRewardId, completedCount) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(allClearRewardId), this._u32(completedCount), this._u8(this.NOT_REWARDED)]));
    }
}
