import { PvpValues } from "../../Models/Pvp/PvpValues.js";

const { ALL_PLAYER_READY, START_GAME } = PvpValues.COMMAND;

/*
 * The rule of a free duel room (p03_free, free duel; one srcds room, two teams): when the queue departs and when the door opens.
 *   queue      the registered players wait in registration order, without a place or a team;
 *   departure  rule.botFillDelayMs after the room was made (= the first registration), or as soon as rule.targetCount players
 *              wait: depart() gives the queue its places and teams and fills the places after them with idle bots. Once;
 *   door       after the departure, when settleRoom() says the room is full and srcds has every member: AllPlayerReady
 *              <rule.waitBeforeStart> to srcds, then StartGame <rule.gameLength> rule.waitBeforeStart seconds later. Once.
 *              Until then settleRoom() is asked again every READY_CHECK_MS (it also places the players who registered after
 *              the departure and hands the bots to srcds once it is known).
 * queuedCount() = the players waiting; sendCommand(commandInt, arg) = PvpCommand to srcds.
 * Not built: rounds, scores, the end of the game and its rewards (srcds reports are only logged).
 */
export class FreeDuelGame {
    static READY_CHECK_MS = 1000;

    constructor({ logger, label, rule, queuedCount, depart, settleRoom, sendCommand }) {
        this._logger = logger;
        this._label = label;
        this._rule = rule;
        this._queuedCount = queuedCount;
        this._departRoom = depart;
        this._settleRoom = settleRoom;
        this._sendCommandToDs = sendCommand;
        this._timers = new Set();
        this._closed = false;
        this._hasDeparted = false;
        this._isDoorOpen = false;
        this._isCheckDue = false;
        this._schedule(rule.botFillDelayMs, () => this._depart());
        this._logger.log(`pvp ${label} free duel room: departure in ${rule.botFillDelayMs} ms or at ${rule.targetCount} players, door at ${rule.targetCount} members`);
    }

    // a player joined the queue
    playerQueued() {
        if (this._hasDeparted) this._checkDoor();
        else if (this._queuedCount() >= this._rule.targetCount) this._depart();
    }

    // a member leaves the room (PvpService ends the room with its last player)
    removePlayer(member) {
        this._logger.log(`pvp ${this._label} free duel: ${member.name} left`);
    }

    // srcds PvpReport: not scored
    onReport(report) {
        this._logger.log(`pvp ${this._label} free duel report (not scored): ${JSON.stringify(report)}`);
    }

    // the room is gone: no scheduled step runs any more
    close() {
        this._closed = true;
        for (const timer of this._timers) clearTimeout(timer);
        this._timers.clear();
    }

    _depart() {
        if (this._hasDeparted) return;
        this._hasDeparted = true;
        this._logger.log(`pvp ${this._label} free duel departure: ${this._queuedCount()} player(s) in the queue`);
        this._departRoom();
        this._checkDoor();
    }

    _checkDoor() {
        if (this._closed || this._isDoorOpen) return;
        if (this._settleRoom()) {
            this._isDoorOpen = true;
            this._logger.log(`pvp ${this._label} free duel door opens: AllPlayerReady ${this._rule.waitBeforeStart}, StartGame ${this._rule.gameLength}`);
            this._sendCommandToDs(ALL_PLAYER_READY, String(this._rule.waitBeforeStart));
            this._schedule(this._rule.waitBeforeStart * 1000, () => this._sendCommandToDs(START_GAME, String(this._rule.gameLength)));
        } else if (!this._isCheckDue) {
            this._isCheckDue = true;
            this._schedule(FreeDuelGame.READY_CHECK_MS, () => {
                this._isCheckDue = false;
                this._checkDoor();
            });
        }
    }

    _schedule(ms, step) {
        const timer = setTimeout(() => {
            this._timers.delete(timer);
            if (!this._closed) step();
        }, ms);
        this._timers.add(timer);
    }
}
