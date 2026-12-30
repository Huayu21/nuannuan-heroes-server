// The db3 rows the skill lists read (SkillRankInfo ranks, the vocation skills), as Db3Repo hands them over, found by their keys.
export class SkillTables {
    /** @param {{ skillRanks: object[], vocationSkillRanks: object[] }} rows */
    constructor(rows) {
        this._skillRankByKey = new Map(rows.skillRanks.map(row => [`${row.skill_key}|${row.skill_rank}`, row]));
        this._vocationSkillKeys = new Set(rows.vocationSkillRanks.map(row => row.skill_key));
    }

    skillRank(skillKey, skillRank) {
        return this._skillRankByKey.get(`${skillKey}|${skillRank}`) ?? null;
    }

    isVocationSkill(skillKey) {
        return this._vocationSkillKeys.has(skillKey);
    }
}
