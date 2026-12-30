/*
 * Furniture use (runtime only, never written):
 *   pendingUseByChar : charId -> { objectId, cancel }   the use reward timer started by the character's sit (op 2)
 *   rewardDayByChar  : charId -> "yyyy-MM-dd"            the server-local day of the character's last use reward
 */
export class FurnitureUseTopic {
    constructor() {
        this.pendingUseByChar = new Map();
        this.rewardDayByChar = new Map();
    }

    startPending(charId, objectId, cancel) {
        this.pendingUseByChar.set(charId, { objectId, cancel });
    }

    // the timer ran out
    endPending(charId) {
        this.pendingUseByChar.delete(charId);
    }

    isRewardedOn(charId, day) {
        return this.rewardDayByChar.get(charId) === day;
    }

    markRewarded(charId, day) {
        this.rewardDayByChar.set(charId, day);
    }

    cancelPending(charId) {
        const pending = this.pendingUseByChar.get(charId);
        if (pending === undefined) return null;
        pending.cancel();
        this.pendingUseByChar.delete(charId);
        return pending;
    }
}
