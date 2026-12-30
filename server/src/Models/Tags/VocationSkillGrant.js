import { Tag } from "./Tag.js";

// (a vocation skill granted with its rank, the vocation's auto-given skill when the vocation is picked)
export class VocationSkillGrant extends Tag {
    static GUID = "DA2996C993D5370386EF333A1550806E";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {string} skillKey @param {number} skillRank @returns {Buffer} the frame bytes */
    static serial(tag, skillKey, skillRank) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._str(skillKey), this._u32(skillRank)]));
    }
}
