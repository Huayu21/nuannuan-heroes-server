// a char took the reward of a today mission (its claim answered)
export class TodayMissionClaimedEv {
    /** @param {{ charId: string, occurredAt: number, todayMissionId: number }} fields charId = the topic char id; occurredAt = unix ms of the claim */
    constructor({ charId, occurredAt, todayMissionId }) {
        if (charId === undefined || occurredAt === undefined || todayMissionId === undefined) throw new Error("TodayMissionClaimedEv needs charId, occurredAt and todayMissionId");
        this.charId = charId;
        this.occurredAt = occurredAt;
        this.todayMissionId = todayMissionId;
        Object.freeze(this);
    }
}
