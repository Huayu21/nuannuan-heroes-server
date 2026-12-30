import { Tag } from "./Tag.js";

export class SkillRankChanged extends Tag {
    static GUID = "B4CCFF50513336B9B652E0B3C2B800F7";
    static PRESENT = 1;

    static serial(tag, skillKey, rank) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._str(skillKey), this._u32(rank)]));
    }
}
