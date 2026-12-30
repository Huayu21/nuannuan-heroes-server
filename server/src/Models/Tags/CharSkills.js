import { CharSkillsModel } from "../Char/CharSkillsModel.js";
import { Tag } from "./Tag.js";
import { SkillEnhanceResult } from "./SkillEnhanceResult.js";

export class CharSkills extends Tag {
    static GUID = "87424FF3387739B5920A36FDBC947972";
    static PRESENT = 1;
    static EMPTY_LIST = 1;
    static NO_LEARNING = "";
    static NO_REFRESH = 0;
    static REFRESH = 1;
    static NOT_LOCKED = 0;
    static NO_TRAINING_AP = 0;

    /**
     * @param {number} tag the packet's wire code @param {number} ap the char's current AP (the head u32) @param {[string, object][]} skills [skill key, CharSkills.Model.skillOf] by skill key
     * @param {Map<string, { enhanceGroup: number, enhanceKey: number, isActivated: boolean }>} enhancesBySkill the awakened skills
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, ap, skills, enhancesBySkill) {
        return this._frame(tag, this._body(ap, skills, enhancesBySkill, this.NO_REFRESH));
    }

    /**
     * the list that closes a run of skill lists: the same list with the refresh flag set
     * @param {number} tag the packet's wire code @param {number} ap the char's current AP (the head u32) @param {[string, object][]} skills [skill key, CharSkills.Model.skillOf] by skill key
     * @param {Map<string, { enhanceGroup: number, enhanceKey: number, isActivated: boolean }>} enhancesBySkill the awakened skills
     * @returns {Buffer} the frame bytes
     */
    static serialRefresh(tag, ap, skills, enhancesBySkill) {
        return this._frame(tag, this._body(ap, skills, enhancesBySkill, this.REFRESH));
    }

    static _body(ap, skills, enhancesBySkill, refresh) {
        return Buffer.concat([
            this._u8(this.PRESENT),
            this._str(this.NO_LEARNING),
            this._u32(ap),
            this._u8(refresh),
            this._cp(skills.length + 1),
            ...skills.flatMap(([skillKey, skill]) => [
                this._u8(this.PRESENT),
                this._str(skillKey),
                this._i32(skill.rank),
                this._i32(skill.appliedRank),
                this._i32(skill.nextRankApCost),
                this._u8(this.NOT_LOCKED),
                this._u8(skill.canRankUp),
                this._u32(this.NO_TRAINING_AP),
                this._i32(skill.investedAp),
                this._i32(skill.currentRankApCost),
                this._i32(skill.untrainFloorRank),
                ...this._enhanceList(enhancesBySkill.get(skillKey) ?? null),
            ]),
            this._cp(this.EMPTY_LIST),
        ]);
    }

    static _enhanceList(enhance) {
        if (enhance === null) return [this._cp(this.EMPTY_LIST)];
        return [this._cp([enhance].length + 1), SkillEnhanceResult.enhanceEntry(enhance)];
    }

    // 1032 / 901 skills and 1076 / 901 vocation skills of a char from its chars_has_skills rows and the SkillRankInfo ranks
    static Model = CharSkillsModel;
}
