/** @import { CharsHasSkillsTable } from "../../Repos/Char/Tables/CharsHasSkillsTable.js" */
/** @import { SkillTables } from "./SkillTables.js" */

const NO_NEXT_RANK_AP = -1;
const UNTRAIN_FLOOR_RANK = 1;

export class CharSkillsModel {
    /**
     * one 1032 skill: nextRankApCost = RequiredAP of the next rank (-1 without a usable next rank), canRankUp = a usable next rank
     * whose min level the char has, investedAp = RequiredAP of ranks 0..rank, currentRankApCost = RequiredAP of the rank
     * @param {string} skillKey @param {number} skillRank @param {number} charLevel @param {SkillTables} tables
     */
    static skillOf(skillKey, skillRank, charLevel, tables) {
        const next = tables.skillRank(skillKey, skillRank + 1);
        const hasNext = next !== null && !next.is_disabled && next.required_ap !== NO_NEXT_RANK_AP;
        let investedAp = 0;
        for (let rank = 0; rank <= skillRank; rank += 1) investedAp += tables.skillRank(skillKey, rank)?.required_ap ?? 0;
        return {
            rank: skillRank,
            appliedRank: skillRank,
            nextRankApCost: hasNext ? next.required_ap : NO_NEXT_RANK_AP,
            canRankUp: hasNext && charLevel >= next.min_level ? 1 : 0,
            investedAp,
            currentRankApCost: tables.skillRank(skillKey, skillRank)?.required_ap ?? 0,
            untrainFloorRank: UNTRAIN_FLOOR_RANK,
        };
    }

    /**
     * { skills: skill key -> 1032 skill, vocationSkills: skill key -> rank }, each by skill key
     * @param {CharsHasSkillsTable[]} charSkills @param {number} charLevel @param {SkillTables} tables
     */
    static charSkillsOf(charSkills, charLevel, tables) {
        const rows = charSkills.toSorted((a, b) => (a.skill_key < b.skill_key ? -1 : a.skill_key > b.skill_key ? 1 : 0));
        return {
            skills: Object.fromEntries(rows.filter(row => !tables.isVocationSkill(row.skill_key))
                .map(row => [row.skill_key, CharSkillsModel.skillOf(row.skill_key, row.skill_rank, charLevel, tables)])),
            vocationSkills: Object.fromEntries(rows.filter(row => tables.isVocationSkill(row.skill_key)).map(row => [row.skill_key, row.skill_rank])),
        };
    }
}
