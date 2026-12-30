import { Tag } from "./Tag.js";
/** @import { GrowthMissionRewardTable } from "../../Repos/Db3/Tables/GrowthMissionRewardTable.js" */

// (the rewards of a claimed growth mission: each item class with its count; the "#exp" class is the exp)
export class GrowthMissionRewards extends Tag {
    static GUID = "0F8643904CB034FDB018CA8D79F8BA27";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {GrowthMissionRewardTable[]} rewards in db3 order @returns {Buffer} the frame bytes */
    static serial(tag, rewards) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(rewards.length + 1),
            ...rewards.flatMap(reward => [this._str(reward.item_class_key), this._u32(reward.count)]),
        ]));
    }
}
