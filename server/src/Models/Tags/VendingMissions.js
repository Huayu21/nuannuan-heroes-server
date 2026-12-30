import { Tag } from "./Tag.js";
/** @import { VendingMissionTable } from "../../Repos/Db3/Tables/VendingMissionTable.js" */

export class VendingMissions extends Tag {
    static GUID = "232A932F79023511937F96318B5B91ED";
    static PRESENT = 1;
    static EMPTY_LIST = 1;

    /**
     * @param {number} tag the packet's wire code
     * @param {VendingMissionTable[]} missions every event's, by group
     * @param {number} eventId the vending period's db3_id
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, missions, eventId) {
        const groups = missions.filter(mission => mission.vending_event_id === eventId);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(this.EMPTY_LIST),
            this._cp(groups.length + 1),
            ...groups.flatMap(group => [this._u32(group.mission_group_id), this._u32(Number(group.ended_at / 1000n))]),
        ]));
    }
}
