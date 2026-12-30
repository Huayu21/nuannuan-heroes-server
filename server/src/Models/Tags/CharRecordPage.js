import { Tag } from "./Tag.js";

// (a queried character's record rows of a suicide squad group: the name, the group, values of unknown meaning sent per group as they
// are, then the group's goals each with whether it carries record data)
export class CharRecordPage extends Tag {
    static GUID = "FD574E7197563FBDA2FB2D830B7C63E5";
    static PRESENT = 1;
    static UNKNOWN1 = 1;
    static NO_TAIL = 0;
    // the values of each group as sent: group -> { unknown3, unknown4, unknown5, unknown6, the goals that carry record data }
    static GROUP_VALUES = Object.freeze(new Map([
        [1, Object.freeze({ unknown3: 1, unknown4: 1, unknown5: 10, unknown6: 0x42480000, filledGoals: Object.freeze([1, 2, 3]) })],
        [2, Object.freeze({ unknown3: 0, unknown4: 1, unknown5: 10, unknown6: 0x42480000, filledGoals: Object.freeze([6, 7, 8]) })],
        [3, Object.freeze({ unknown3: 0, unknown4: 0, unknown5: 0, unknown6: 0, filledGoals: Object.freeze([]) })],
        [4, Object.freeze({ unknown3: 0, unknown4: 0, unknown5: 0, unknown6: 0, filledGoals: Object.freeze([]) })],
    ]));

    /** @param {number} tag the packet's wire code @param {string} charName @param {number} groupId @param {number[]} goalIds the group's goals in order @returns {Buffer} the frame bytes */
    static serial(tag, charName, groupId, goalIds) {
        const values = this.GROUP_VALUES.get(groupId);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._str(charName),
            this._u8(this.UNKNOWN1),
            this._u32(groupId),
            this._u8(values.unknown3),
            this._u32(values.unknown4),
            this._u32(values.unknown5),
            this._u32(values.unknown6),
            this._cp(goalIds.length + 1),
            ...goalIds.flatMap(goalId => [this._u32(goalId), this._u8(values.filledGoals.includes(goalId) ? 1 : 0)]),
            this._u8(this.NO_TAIL),
        ]));
    }
}
