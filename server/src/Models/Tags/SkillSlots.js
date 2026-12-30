import { Tag } from "./Tag.js";

// (the skills in the char's SP skill slots, by slot)
export class SkillSlots extends Tag {
    static GUID = "D70E73E728313B088B1898255FBF1553";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {Record<string, string> | null} spSkillSlots chars.sp_skill_slots @returns {Buffer} the frame bytes */
    static serial(tag, spSkillSlots) {
        const slots = Object.entries(spSkillSlots ?? {}).toSorted(([a], [b]) => Number(a) - Number(b));
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(slots.length + 1),
            ...slots.flatMap(([slot, skillId]) => [this._u32(Number(slot)), this._str(skillId)]),
        ]));
    }
}
