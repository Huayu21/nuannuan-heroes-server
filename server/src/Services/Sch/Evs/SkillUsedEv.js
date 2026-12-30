// a char used a skill in a battle (its use_skill console command report)
export class SkillUsedEv {
    /**
     * @param {{ charId: string, occurredAt: number }} fields charId = the topic char id; occurredAt = unix ms when the skill was used (the
     * systems judge day and activity windows by it)
     */
    constructor({ charId, occurredAt }) {
        if (charId === undefined || occurredAt === undefined) throw new Error("SkillUsedEv needs charId and occurredAt");
        this.charId = charId;
        this.occurredAt = occurredAt;
        Object.freeze(this);
    }
}
