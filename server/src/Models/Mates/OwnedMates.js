/** @import { CharMateSkillTable } from "../../Repos/Char/Tables/CharMateSkillTable.js" */
/** @import { CharMateTable } from "../../Repos/Char/Tables/CharMateTable.js" */
/** @import { MateTable } from "../../Repos/Db3/Tables/MateTable.js" */
/** @import { MateSkillTable } from "../../Repos/Db3/Tables/MateSkillTable.js" */
/** @import { MateSkillRankTable } from "../../Repos/Db3/Tables/MateSkillRankTable.js" */

const SKILL_STAT_COLUMNS = Object.freeze(["atk", "balance", "critical", "crit_factor", "atk_absolute"]);
const MATE_STAT_COLUMNS = Object.freeze(["atk", "balance", "critical", "crit_factor", "atk_absolute", "motion_speed", "player_stat_percent"]);

// a char's mates: each with its skills and what the skill ranks add
export class OwnedMates {
    /**
     * a char's mates read from its own rows and the db3 rows: a mate db3 has no MateInfo of is left out; each mate has every
     * MateSkillInfo skill of its skill groups, rank 0 when not learned, with what the MateSkillRankInfo row of its rank adds (null = no row)
     * @param {CharMateTable[]} charMates @param {{ mate_skill_id: number, skill_rank: number }[]} charMateSkills
     * @param {MateTable[]} mateInfos @param {MateSkillTable[]} mateSkillInfos @param {MateSkillRankTable[]} mateSkillRankInfos
     * @returns {ReturnType<typeof OwnedMates.of>}
     */
    static ofRows(charMates, charMateSkills, mateInfos, mateSkillInfos, mateSkillRankInfos) {
        const mateById = new Map(mateInfos.map(mate => [mate.mate_id, mate]));
        const rankBySkill = new Map(charMateSkills.map(skill => [skill.mate_skill_id, skill.skill_rank]));
        const rankRowByKey = new Map(mateSkillRankInfos.map(rank => [`${rank.mate_skill_id}|${rank.skill_rank}`, rank]));

        /** @type {CharMateTable[]} */
        // the mate's instance uid for the roster tail and the mate requests: the records carry the OWNER
        // CHAR'S OWN id in every record's tail (every record = the char uid
        // the same burst carries in the keyed status push); the record is named by its mate id, not by the uid
        const uidOf = mate => mate.char_id;
        const mates = charMates.filter(mate => mateById.has(mate.mate_id)).map(mate => ({
            mate_id: mate.mate_id, uid: uidOf(mate), body_group1_idx: mate.body_group1_idx, body_group2_idx: mate.body_group2_idx, body_group3_idx: mate.body_group3_idx,
            body_group4_idx: mate.body_group4_idx, ...Object.fromEntries(MATE_STAT_COLUMNS.map(column => [column, mateById.get(mate.mate_id)[column]])), is_selected: mate.is_selected,
        }));
        /** @type {CharMateSkillTable[]} */
        const skills = mates.flatMap(mate => mateSkillInfos.filter(skill => mateById.get(mate.mate_id).skill_group_ids.includes(skill.skill_group_id)).map(skill => {
            const rank = rankBySkill.get(skill.mate_skill_id);
            const rankRow = rank === undefined ? null : rankRowByKey.get(`${skill.mate_skill_id}|${rank}`) ?? null;
            return { mate_id: mate.mate_id, mate_skill_id: skill.mate_skill_id, skill_rank: rank ?? 0, sort_order: skill.sort_order, ...Object.fromEntries(SKILL_STAT_COLUMNS.map(column => [column, rankRow?.[column] ?? null])) };
        })).toSorted((a, b) => a.sort_order - b.sort_order || a.mate_skill_id - b.mate_skill_id).map(({ sort_order: sortOrder, ...skill }) => skill);
        return OwnedMates.of(mates, skills);
    }

    /**
     * @param {CharMateTable[]} mates by mate id
     * @param {CharMateSkillTable[]} skills every skill of the mates in order, rank 0 when not learned
     * @returns {(CharMateTable & { skills: CharMateSkillTable[], bonus: Record<string, number> })[]}
     */
    static of(mates, skills) {
        return mates.map(mate => {
            const own = skills.filter(skill => skill.mate_id === mate.mate_id);
            const learned = own.filter(skill => skill.skill_rank > 0);
            const sum = column => learned.reduce((total, skill) => total + (skill[column] ?? 0), 0);
            return {
                ...mate,
                skills: own,
                bonus: { atk: sum("atk"), balance: sum("balance"), critical: sum("critical"), crit_factor: sum("crit_factor"), atk_absolute: sum("atk_absolute") },
            };
        });
    }
}
