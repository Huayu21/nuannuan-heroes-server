// a char's won battle settled (its settlement's write committed)
export class BattleCompletedEv {
    /**
     * @param {{ charId: string, occurredAt: number, questKey: string, difficulty: number, memberCharIds: string[] }} fields charId = the topic
     * char id; occurredAt = unix ms of the settlement (the systems judge day and activity windows by it); questKey and difficulty = the won
     * battle's; memberCharIds = the topic char ids of its party's members (a solo fight: the char alone)
     */
    constructor({ charId, occurredAt, questKey, difficulty, memberCharIds }) {
        if (charId === undefined || occurredAt === undefined || questKey === undefined || difficulty === undefined || memberCharIds === undefined) {
            throw new Error("BattleCompletedEv needs charId, occurredAt, questKey, difficulty and memberCharIds");
        }
        this.charId = charId;
        this.occurredAt = occurredAt;
        this.questKey = questKey;
        this.difficulty = difficulty;
        this.memberCharIds = Object.freeze([...memberCharIds]);
        Object.freeze(this);
    }
}
