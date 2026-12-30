export class QuestPracticeMode {
    static DISABLE = "Disable";

    /**
     * the join ask's practice options as the quest's QuestInfo.EnablePracticeMode allows them: practice only where it is not
     * Disable; the asked hp and phase as asked
     * @param {string} enablePracticeMode
     * @param {{ isPracticeMode: boolean, practiceHpPercent: number, practicePhaseIndex: number }} ask
     * @returns {{ isPracticeMode: boolean, practiceHpPercent: number, practicePhaseIndex: number }}
     */
    static allowed(enablePracticeMode, { isPracticeMode, practiceHpPercent, practicePhaseIndex }) {
        return {
            isPracticeMode: isPracticeMode && enablePracticeMode !== QuestPracticeMode.DISABLE,
            practiceHpPercent,
            practicePhaseIndex,
        };
    }
}
