import { Tag } from "./Tag.js";

// (a growth mission completed: its group and id)
export class GrowthMissionCompleted extends Tag {
    static GUID = "CE20F07F354A37D39E58940F6B0378DC";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {number} missionGroup @param {number} missionId @returns {Buffer} the frame bytes */
    static serial(tag, missionGroup, missionId) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(missionGroup), this._u32(missionId)]));
    }
}
