import { Tag } from "./Tag.js";
/** @import { RelationshipAchievementTable } from "../../Repos/Char/Tables/RelationshipAchievementTable.js" */

// (the char's relationship achievements with their progress)
export class RelationshipAchievements extends Tag {
    static GUID = "3444284AD2923BE1AEB54EF95EE15AC2";
    static PRESENT = 1;
    static TEXT_10 = "";
    static VALUE_30 = 0;

    /** @param {number} tag the packet's wire code @param {RelationshipAchievementTable[]} achievements in send order @returns {Buffer} the frame bytes */
    static serial(tag, achievements) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(achievements.length + 1),
            ...achievements.flatMap(achievement => [
                this._u8(this.PRESENT),
                this._u32(achievement.relationship_achievement_id),
                this._u32(achievement.progress),
                this._u8(achievement.is_completed ? 1 : 0),
                this._u8(achievement.is_rewarded ? 1 : 0),
                this._str(this.TEXT_10),
                this._u8(this.VALUE_30),
            ]),
        ]));
    }
}
