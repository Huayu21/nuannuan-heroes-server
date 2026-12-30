// what the settlement of a win does with its rewards record (Runtime.questRewards)
export class WinRewards {
    static RESULT_LINE_KEYS = Object.freeze(["expQuestLines", "expCombatLines", "expLines", "goldMainLines", "goldLines", "apQuestLines", "apLines", "linesD"]);

    /**
     * a practice win gives nothing: every goal and result line keeps its row with a 0 amount, no drops, every basket step without items
     * @param {object} rewards @returns {object}
     */
    static practice(rewards) {
        const result = { ...rewards.result };
        for (const key of WinRewards.RESULT_LINE_KEYS) result[key] = rewards.result[key].map(line => ({ ...line, amount: 0 }));
        return {
            ...rewards,
            goals: rewards.goals.map(goal => ({ ...goal, exp: 0, gold: 0, ap: 0 })),
            result,
            drops: [],
            basketSteps: rewards.basketSteps.map(step => ({ ...step, items: [] })),
        };
    }

    /**
     * what the win gives in all: the goals and the result lines
     * @param {object} rewards
     * @returns {{ exp: number, gold: number, ap: number }}
     */
    static totals({ goals, result }) {
        const ofLines = lines => lines.reduce((total, line) => total + Number(line.amount), 0);
        const ofGoals = column => goals.reduce((total, goal) => total + Number(goal[column]), 0);
        return {
            exp: ofGoals("exp") + ofLines(result.expQuestLines) + ofLines(result.expCombatLines) + ofLines(result.expLines),
            gold: ofGoals("gold") + ofLines(result.goldMainLines) + ofLines(result.goldLines),
            ap: ofGoals("ap") + ofLines(result.apQuestLines) + ofLines(result.apLines),
        };
    }

    /** the drops by item class in first-drop order @param {{ itemClass: string, count: number }[]} drops @returns {[string, number][]} */
    static looted(drops) {
        const counts = new Map();
        for (const { itemClass, count } of drops) counts.set(itemClass, (counts.get(itemClass) ?? 0) + count);
        return [...counts];
    }
}
