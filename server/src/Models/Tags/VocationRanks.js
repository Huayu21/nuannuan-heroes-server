import { Tag } from "./Tag.js";

// (the ranks of the char's vocation skills)
export class VocationRanks extends Tag {
    static GUID = "887789C780FF3915A54E158877CF70C1";
    static PRESENT = 1;
    static UNKNOWN_24 = 0;

    /** @param {number} tag the packet's wire code @param {[string, number][]} skills [skill key, rank] by skill key @returns {Buffer} the frame bytes */
    static serial(tag, skills) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(skills.length + 1),
            ...skills.flatMap(([skillKey, rank]) => [this._u8(this.PRESENT), this._str(skillKey), this._u32(rank), this._u32(this.UNKNOWN_24)]),
        ]));
    }
}
