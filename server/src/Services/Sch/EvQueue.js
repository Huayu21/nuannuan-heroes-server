/*
 * The events the flows raised since the scheduler's last tick (SchService.runAsync). dequeueAll takes every event in one synchronous swap
 * (the current array out, a new empty one in), so an event raised while a tick runs, a system's own included, lands in the next tick and
 * never in the batch being consumed. No cap and no chunking: a tick takes what is there.
 */
export class EvQueue {
    constructor() {
        this._evs = [];
    }

    /** @param {object} ev an event of Sch/Evs */
    enqueue(ev) {
        this._evs.push(ev);
    }

    /** @returns {object[]} every event raised since the last call, in raise order */
    dequeueAll() {
        const evs = this._evs;
        this._evs = [];
        return evs;
    }
}
