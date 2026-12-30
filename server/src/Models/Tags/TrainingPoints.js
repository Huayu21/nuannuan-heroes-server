import { Tag } from "./Tag.js";
/** @import { VocationSkillRankTable } from "../../Repos/Db3/Tables/VocationSkillRankTable.js" */
/** @import { CharsHasSkillsTable } from "../../Repos/Char/Tables/CharsHasSkillsTable.js" */

// (the char's vocation TP: what it has and what it spent)
export class TrainingPoints extends Tag {
    static GUID = "CF8E343DD19833A39BB7FFEEFA51B7DF";
    static PRESENT = 1;

    /**
     * @param {number} tag the packet's wire code
     * @param {number} available
     * @param {CharsHasSkillsTable[]} skills
     * @param {VocationSkillRankTable[]} ranks
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, available, skills, ranks) {
        const rankOf = new Map(skills.map(skill => [skill.skill_key, skill.skill_rank]));
        const spent = ranks.filter(row => rankOf.has(row.skill_key) && row.skill_rank <= rankOf.get(row.skill_key)).reduce((sum, row) => sum + row.required_tp, 0);
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(available), this._u32(spent)]));
    }
}
