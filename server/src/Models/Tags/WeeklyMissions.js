import { Tag } from "./Tag.js";
/** @import { WeeklyAchievementTable } from "../../Repos/Db3/Tables/WeeklyAchievementTable.js" */

// (the weekly achievements, no progress and no rewards kept)
export class WeeklyMissions extends Tag {
    static GUID = "FE9624375E753E48992F40E455FD66F7";
    static PRESENT = 1;
    static EMPTY_LIST = 1;
    static NO_PROGRESS = 0;
    static NO_FLAG = 0;

    /** @param {number} tag the packet's wire code @param {WeeklyAchievementTable[]} achievements @returns {Buffer} the frame bytes */
    static serial(tag, achievements) {
        const sorted = achievements.toSorted((a, b) => a.sort_order - b.sort_order);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(sorted.length + 1),
            ...sorted.flatMap(achievement => [
                this._u8(this.PRESENT),
                this._u32(achievement.weekly_achievement_id),
                this._u32(this.NO_PROGRESS),
                this._u8(this.NO_FLAG),
            ]),
            this._cp(this.EMPTY_LIST),
        ]));
    }
}
