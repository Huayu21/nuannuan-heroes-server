import { Tag } from "./Tag.js";
/** @import { GrowthMissionTable as GrowthMissionInfoTable } from "../../Repos/Db3/Tables/GrowthMissionTable.js" */
/** @import { GrowthMissionTable } from "../../Repos/Char/Tables/GrowthMissionTable.js" */

// (the growth missions: completed = the char has a row)
export class GrowthMissions extends Tag {
    static GUID = "C7662877863B33AFA9079FD440233419";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {GrowthMissionInfoTable[]} missions @param {GrowthMissionTable[]} done @returns {Buffer} the frame bytes */
    static serial(tag, missions, done) {
        const doneByKey = new Map(done.map(row => [`${row.mission_type}|${row.mission_no}`, row]));
        const ordered = missions.toSorted((a, b) => a.sort_order - b.sort_order);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(ordered.length + 1),
            ...ordered.flatMap(mission => {
                const row = doneByKey.get(`${mission.mission_type}|${mission.mission_no}`);
                return [
                    this._u8(this.PRESENT),
                    this._u32(mission.mission_type),
                    this._u32(mission.mission_no),
                    this._u8(row === undefined ? 0 : 1),
                    this._u8(row?.is_rewarded ? 1 : 0),
                ];
            }),
        ]));
    }
}
