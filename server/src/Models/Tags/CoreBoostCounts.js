import { Tag } from "./Tag.js";
/** @import { CoreBoostTable } from "../../Repos/Db3/Tables/CoreBoostTable.js" */

// (the daily count of every core boost)
export class CoreBoostCounts extends Tag {
    static GUID = "E31319D08EA9376AB903A2D5567745B7";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {CoreBoostTable[]} boosts @returns {Buffer} the frame bytes */
    static serial(tag, boosts) {
        const sorted = boosts.toSorted((a, b) => a.core_boost_id - b.core_boost_id);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(sorted.length + 1),
            ...sorted.flatMap(boost => [this._u32(boost.core_boost_id), this._u32(boost.daily_count)]),
        ]));
    }
}
