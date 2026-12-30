import { Tag } from "./Tag.js";

// (the progress of a today mission)
export class MissionProgress extends Tag {
    static GUID = "35FD4AA7C03131C485FAB23A45094459";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {{ todayMissionId: number, progress: number, rewarded: number }} mission @returns {Buffer} the frame bytes */
    static serial(tag, { todayMissionId, progress, rewarded }) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(todayMissionId), this._u32(progress), this._u8(rewarded)]));
    }
}
