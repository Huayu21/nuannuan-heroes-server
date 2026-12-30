// the pushes the GM can send to an online char to see which one opens its emotion window: a test trigger, no game flow sends them
export class GmEmotionTriggerCandidates {
    static CANDIDATE = Object.freeze({ BATTLE_PASS_RECORD: "battle_pass_record" });

    static BATTLE_PASS_RECORD = Object.freeze({
        passId: 46,
        level: 4,
        levelProgress: 0,
        passExp: 400,
        unknown10: 0,
        unknown14: 0,
        unknown18: 0,
        lines: [{ lineId: 1, value: 3 }],
        missions: [
            { missionId: 1, progress: 2, goal: 3, clearedCount: 2, periodCount: 3, flag: 0 },
            { missionId: 2, progress: 2, goal: 3, clearedCount: 0, periodCount: 1, flag: 0 },
            { missionId: 3, progress: 6, goal: 7, clearedCount: 6, periodCount: 7, flag: 0 },
            { missionId: 4, progress: 1, goal: 1, clearedCount: 1, periodCount: 1, flag: 0 },
            { missionId: 5, progress: 330, goal: 330, clearedCount: 11, periodCount: 11, flag: 0 },
            { missionId: 6, progress: 0, goal: 24, clearedCount: 0, periodCount: 4, flag: 0 },
            { missionId: 7, progress: 3, goal: 60, clearedCount: 0, periodCount: 4, flag: 0 },
            { missionId: 1000252, progress: 0, goal: 25, clearedCount: 0, periodCount: 1, flag: 0 },
            { missionId: 1000253, progress: 0, goal: 15, clearedCount: 0, periodCount: 1, flag: 0 },
            { missionId: 1000254, progress: 0, goal: 6, clearedCount: 0, periodCount: 1, flag: 0 },
            { missionId: 1000255, progress: 0, goal: 25, clearedCount: 0, periodCount: 1, flag: 0 },
            { missionId: 1000256, progress: 0, goal: 10, clearedCount: 0, periodCount: 1, flag: 0 },
            { missionId: 1000257, progress: 0, goal: 5, clearedCount: 0, periodCount: 1, flag: 0 },
        ],
    });

    /** @param {unknown} candidate @returns {boolean} */
    static isCandidate(candidate) {
        return Object.values(this.CANDIDATE).includes(candidate);
    }
}
