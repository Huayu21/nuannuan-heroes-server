export class SkillAwakening {
    static FULL_RATIO = 100;
    static NEW_POINTS = 0;
    static MAX_POINTS_FEATURE = "SkillEnhance_MaxPoint";

    /**
     * the shared awakening points after charging stones: points + Σ quantity × SkillEnhanceInfo.RepairValue, capped at maxPoints
     * @param {number} points @param {{ quantity: number, repairValue: number }[]} charges @param {number} maxPoints @returns {number}
     */
    static chargedPoints(points, charges, maxPoints) {
        return Math.min(maxPoints, charges.reduce((total, { quantity, repairValue }) => total + quantity * repairValue, points));
    }
}
