// a char bathed in a hot spring (its bath's write committed)
export class HotSpringBathedEv {
    /** @param {{ charId: string, occurredAt: number }} fields charId = the topic char id; occurredAt = unix ms of the bath */
    constructor({ charId, occurredAt }) {
        if (charId === undefined || occurredAt === undefined) throw new Error("HotSpringBathedEv needs charId and occurredAt");
        this.charId = charId;
        this.occurredAt = occurredAt;
        Object.freeze(this);
    }
}
