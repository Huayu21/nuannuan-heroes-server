import { BattleCompletedEv } from "../Evs/BattleCompletedEv.js";
import { VendingBattleActivity } from "../../../Models/Activity/Battle/VendingBattleActivity.js";

/*
 * The vending machine event's part of the won battles of a tick: it is on for a battle while its activity runs at the battle's occurredAt
 * (VendingBattleActivity.isRunningAtAsync). No rule of it is wired yet, so a running one does nothing more (no transaction).
 */
export class VendingSystem {
    constructor({ logger, db3Repo, eventRepo }) {
        this._logger = logger;
        this._db3Repo = db3Repo;
        this._eventRepo = eventRepo;
    }

    /** @param {object[]} evs every event of the tick */
    async runAsync(evs) {
        const completed = evs.filter(ev => ev instanceof BattleCompletedEv);
        if (completed.length === 0) return;
        try {
            const deps = { db3Repo: this._db3Repo, eventRepo: this._eventRepo };
            const running = [];
            for (const ev of completed) if (await VendingBattleActivity.isRunningAtAsync(deps, ev.occurredAt)) running.push(ev);
            if (running.length === 0) return;
            this._logger.log(`guessed: activity ${VendingBattleActivity.KEY} runs at ${running.length} of ${completed.length} won battle(s); it has no rule wired, nothing done`);
        } catch (error) {
            this._logger.logError(`the vending machine event system: ${completed.length} battle completed event(s) dropped`, error);
        }
    }
}
