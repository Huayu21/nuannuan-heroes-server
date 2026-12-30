import { ActivityPeriod } from "../ActivityPeriod.js";

/*
 * The contract of an activity (a running game event) in a battle, a static class like a Tag: its KEY, whether it runs at a time
 * (isRunningAtAsync: a running cfg_activity_periods period of its KEY, through the repos the caller passes in).
 */
export class BattleActivity {
    static KEY = null;
    static NO_REWARD_MODIFIER = null;

    /**
     * whether a period of the activity runs at now
     * @param {{ db3Repo: object, eventRepo: object }} deps the repos it reads @param {number} now unix ms @returns {Promise<boolean>}
     */
    static async isRunningAtAsync({ eventRepo }, now) {
        if (this.KEY === null) throw new Error(`${this.name} has no key`);
        return ActivityPeriod.runningOf(await eventRepo.selectActivityPeriodsAsync(), this.KEY, now).length > 0;
    }
}
