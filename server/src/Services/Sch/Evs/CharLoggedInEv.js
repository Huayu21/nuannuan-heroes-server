// a char entered the world (its world load)
export class CharLoggedInEv {
    /**
     * @param {{ charId: string, occurredAt: number }} fields charId = the topic char id; occurredAt = unix ms of the world load (the systems
     * judge day and activity windows by it)
     */
    constructor({ charId, occurredAt }) {
        if (charId === undefined || occurredAt === undefined) throw new Error("CharLoggedInEv needs charId and occurredAt");
        this.charId = charId;
        this.occurredAt = occurredAt;
        Object.freeze(this);
    }
}
