import { Tag } from "./Tag.js";
/** @import { CharsHasMissionGuideGroupsTable } from "../../Repos/Char/Tables/CharsHasMissionGuideGroupsTable.js" */
/** @import { CharsHasMissionGuideMissionsTable } from "../../Repos/Char/Tables/CharsHasMissionGuideMissionsTable.js" */

// (the char's mission guide: its missions by group, then the flagged groups)
export class CharMissionGuide extends Tag {
    static GUID = "9A9322FD39603F0798E428E14328BC57";
    static PRESENT = 1;
    static OPEN_GROUP_ID = 10;
    static GROUP_FLAG = 1;

    /** @param {number} tag the packet's wire code @param {CharsHasMissionGuideMissionsTable[]} missions by group and mission @param {CharsHasMissionGuideGroupsTable[]} flaggedGroups by group @returns {Buffer} the frame bytes */
    static serial(tag, missions, flaggedGroups) {
        const groupIds = [...new Set(missions.map(mission => mission.group_id))];
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(this.OPEN_GROUP_ID),
            this._cp(groupIds.length + 1),
            ...groupIds.flatMap(groupId => this._group(groupId, missions.filter(mission => mission.group_id === groupId))),
            this._cp(flaggedGroups.length + 1),
            ...flaggedGroups.flatMap(group => [this._u32(group.group_id), this._u8(this.GROUP_FLAG)]),
        ]));
    }

    static _group(groupId, missions) {
        return [
            this._u32(groupId),
            this._cp(missions.length + 1),
            ...missions.flatMap(mission => [
                this._u32(mission.mission_id),
                this._u8(this.PRESENT),
                this._u32(groupId),
                this._u32(mission.mission_id),
                this._u32(mission.mission_count),
                this._u8(mission.is_done ? 1 : 0),
            ]),
        ];
    }
}
