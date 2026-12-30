import { Tag } from "./Tag.js";
/** @import { UsersHasExpeditionMissionsTable } from "../../Repos/User/Tables/UsersHasExpeditionMissionsTable.js" */

export class ExpeditionMissionCompleted extends Tag {
    static GUID = "BADA2F10656F3D7483E1D39891204888";
    static PRESENT = 1;
    static NO_SLOT = -1;
    static NO_END = -1;
    static NO_REFRESH = -1;
    static COMPLETED_UNCOLLECTED = 3;
    static ASSIGNED = 2;
    static MAX_POINT = 15;

    /**
     * row laws are the expedition mission list's (roster member / mission); only the completed mission rides this push
     * @param {number} tag the packet's wire code
     * @param {{ charId: bigint, charName: string, classId: number, level: number, slotNo: number | null }[]} members
     * @param {UsersHasExpeditionMissionsTable} mission
     * @param {bigint} assigneeId
     * @param {number} now unix ms
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, members, mission, assigneeId, now) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(members.length + 1),
            ...members.flatMap(member => [
                this._u8(this.PRESENT),
                this._u64(member.charId),
                this._str(member.charName),
                this._u8(member.classId),
                this._u32(member.level),
                this._i32(member.slotNo ?? this.NO_SLOT),
            ]),
            this._u8(this.PRESENT),
            this._u32(mission.slot_no),
            this._str(mission.mission_key),
            this._u8(this.COMPLETED_UNCOLLECTED),
            this._i32(Math.max(0, Math.floor((Number(mission.ends_at) - now) / 1000))),
            this._i32(this.NO_REFRESH),
            this._u32(mission.expedition_points),
            this._u32(this.MAX_POINT),
            this._cp(mission.condition_keys.length + 1),
            ...mission.condition_keys.map(key => this._str(key)),
            this._u8(this.PRESENT),
            this._u8(this.PRESENT),
            this._u8(this.PRESENT),
            this._u8(this.ASSIGNED),
            this._u64(assigneeId),
        ]));
    }
}
