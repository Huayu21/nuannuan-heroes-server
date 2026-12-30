/*
 * The growth missions a Hero's Path step completes: "Level N" when the level step crosses N, "ClearStory A|B" when the step completes
 * one of the storylines, "LearnSkill skill rank|skill rank" (checked only on a skill rank-up) when the skill list holds one of the skills
 * at the rank or above;
 * a mission already completed is not completed again. A completed mission is rewarded at once, except the ones listed as left
 * unrewarded.
 */
export class GrowthMissionRules {
    static LEVEL = "Level";
    static CLEAR_STORY = "ClearStory";
    static LEARN_SKILL = "LearnSkill";
    static STORY_JOINER = "|";
    static UNREWARDED = Object.freeze([Object.freeze([2, 49]), Object.freeze([2, 50])]);

    /**
     * the class's missions in order (type, then Order), each (type, number) once
     * @param {{ mission_type: number, mission_no: number, class_mask: bigint | null, goal: string }[]} infos by type, then Order @param {number} classId
     */
    static missionsOf(infos, classId) {
        const listed = new Set();
        const missions = [];
        for (const info of infos) {
            if (info.class_mask === null || ((info.class_mask >> BigInt(classId)) & 1n) !== 1n) continue;
            const key = `${info.mission_type}|${info.mission_no}`;
            if (listed.has(key)) continue;
            listed.add(key);
            missions.push({ ...info, sort_order: missions.length });
        }
        return missions;
    }

    /** the goal's kind and its alternatives, each its words ("LearnSkill a 2|b 2" = LearnSkill, [[a, 2], [b, 2]]) @param {string} goal @returns {{ kind: string, alternatives: string[][] }} */
    static goalOf(goal) {
        const text = goal.trim();
        const space = text.search(/\s/);
        const kind = space === -1 ? text : text.slice(0, space);
        const rest = space === -1 ? "" : text.slice(space).trim();
        return { kind, alternatives: rest.split(GrowthMissionRules.STORY_JOINER).map(alternative => alternative.trim().split(/\s+/)) };
    }

    /**
     * the missions of a kind the step completes, not yet done
     * @param {object[]} missions missionsOf @param {{ mission_type: number, mission_no: number }[]} done
     * @param {{ oldLevel: number, newLevel: number, completedStorylines: Set<string>, skillRanks: Map<string, number> | null }} step skillRanks null = no rank-up
     */
    static completedBy(missions, done, { oldLevel, newLevel, completedStorylines, skillRanks }) {
        const isDone = mission => done.some(row => row.mission_type === mission.mission_type && row.mission_no === mission.mission_no);
        const advances = mission => {
            const { kind, alternatives } = GrowthMissionRules.goalOf(mission.goal);
            if (kind === GrowthMissionRules.LEVEL) return oldLevel < Number(alternatives[0][0]) && Number(alternatives[0][0]) <= newLevel;
            if (kind === GrowthMissionRules.CLEAR_STORY) return alternatives.some(([storylineKey]) => completedStorylines.has(storylineKey));
            if (kind === GrowthMissionRules.LEARN_SKILL) return skillRanks !== null && alternatives.some(([skillKey, rank]) => skillRanks.has(skillKey) && skillRanks.get(skillKey) >= Number(rank));
            return false;
        };
        return missions.filter(mission => !isDone(mission) && advances(mission));
    }

    /** @param {{ mission_type: number, mission_no: number }} mission @returns {boolean} */
    static isRewardedAtOnce(mission) {
        return !GrowthMissionRules.UNREWARDED.some(([type, no]) => type === mission.mission_type && no === mission.mission_no);
    }
}
