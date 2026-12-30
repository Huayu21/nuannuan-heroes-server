import { Tag } from "./Tag.js";

// (one periodic mission's progress after an action advanced it: the record of the PeriodicMissions list)
export class PeriodicMissionProgress extends Tag {
    static GUID = "CC48D38EC8263BC4AABC6BFDE9CEC637";
    static PRESENT = 1;

    /**
     * [01][01][u32 missionId][u32 missionCount][u8 isRewarded]
     * @param {number} tag the packet's wire code
     * @param {{ mission_id: number, mission_count: number, is_rewarded: boolean }} progress
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, progress) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(this.PRESENT),
            this._u32(progress.mission_id),
            this._u32(progress.mission_count),
            this._u8(progress.is_rewarded ? 1 : 0),
        ]));
    }
}
