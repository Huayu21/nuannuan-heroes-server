import { Tag } from "./Tag.js";

// (the assignment slots the char is offered: per assignment group, the quest the slot offers)
export class AssignmentSlots extends Tag {
    static GUID = "D7A3945E449A34A9BAF9AC86477C2856";
    static PRESENT = 1;

    /**
     * [01][list {[str assignmentGroup][str questKey]}]
     * @param {number} tag the packet's wire code
     * @param {{ assignment_group: string, quest_key: string }[]} offeredQuests in send order
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, offeredQuests) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(offeredQuests.length + 1),
            ...offeredQuests.flatMap(row => [this._str(row.assignment_group), this._str(row.quest_key)]),
        ]));
    }
}
