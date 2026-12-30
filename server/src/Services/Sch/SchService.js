/*
 * The scheduler, two ticks.
 * The event tick (runAsync, every 5 seconds): every event the flows raised since the last tick (EvQueue.dequeueAll) goes to every system,
 * one system after another (the database pool may hold a single connection). Each system takes the events it handles, opens its own
 * transaction, reads and writes the whole batch at once, pushes to the chars online after its commit, and on an error rolls back, logs and
 * drops its events.
 * The minute tick (runMinuteAsync, every minute): no events; every minute system runs its periodic work, one after another, the same way
 * (its own transaction, push after the commit, on an error roll back, log, and wait for the next minute).
 */
export class SchService {
    // systems = the event systems in their run order, each with runAsync(evs); minuteSystems = the minute systems in their run order,
    // each with runAsync(now) (now = unix ms of the tick)
    constructor({ evQueue, systems, minuteSystems, runtime }) {
        this._evQueue = evQueue;
        this._systems = systems;
        this._minuteSystems = minuteSystems;
        this._runtime = runtime;
    }

    async runAsync() {
        const evs = this._evQueue.dequeueAll();
        if (evs.length === 0) return;
        for (const system of this._systems) await system.runAsync(evs);
    }

    async runMinuteAsync() {
        const now = this._runtime.nowUnixMs();
        for (const system of this._minuteSystems) await system.runAsync(now);
    }
}
