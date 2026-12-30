import { PvpValues } from "../../Models/Pvp/PvpValues.js";

const { BLUE, RED } = PvpValues.TEAM_ID;
const { START_GAME, START_ROUND, END_GAME, ALL_PLAYER_READY } = PvpValues.COMMAND;
// PvpReportType wire values the god match rule reads
const REPORT = Object.freeze({ HOSTED: 0, KILL: 4, GOD_KILL: 7 });

/*
 * The rule of a god match room (p04 statue defence: one srcds room, Blue 2 vs Red 3, each side guarding its statue behind a
 * gate). The queue and the room are the free duel's (registration order, bot fill,
 * place-parity teams); once the room is full and srcds has every member, ALL_READY_DELAY_MS later AllPlayerReady
 * <rule.waitBeforeStart>, then StartGame <rule.gameLength> (a later round would be StartRound, none is scheduled).
 * In game: a Kill (subject = killer slot, object = victim slot) takes the victim's live place; a GodKill (object = the team
 * whose statue fell) ends the round at once; a side with no one live ends it; the round timer ends it for both sides.
 * The round scores against RoundToWin; the MinClearTime hold sends Too_Fast_Finish and delays the end; EndGame carries
 * "<winSignet>,<loseSignet>" and every room name with bonus 0. A member leaving as the last of its side ends the game at
 * once (no round score); after END_CONFIRM_MS every member still in the room is kicked out of it. A Hosted report (the DS
 * re-hosted) is back to the waiting room.
 * Kept quirks: no next round is ever scheduled (RoundToWin 1 never needs one) and the too-early
 * timer of a finished round is ignored.
 * Not built: the reward item hand-out (error log), the per-player GameInfo stats, the Full matcher's party
 * pairing and confirm round.
 */
export class GodMatchGame {
    static READY_CHECK_MS = 1000;
    static ALL_READY_DELAY_MS = 10000;
    static ROUND_END_SLACK_MS = 200;
    static END_CONFIRM_MS = 32000;
    static TOO_FAST = "GameUI_Heroes_Too_Fast_Finish_Pvp";

    // rule = PvpModes[mode].rule; queuedCount() = the players waiting; depart() / settleRoom() = the free duel room steps;
    // sendCommand(commandInt, arg) = PvpCommand to srcds; playersInRoom() = the room members holding a slot;
    // sendSystemMessage(member, key, args) = 1051 to that member's client; kickMember(member) = out of the room
    constructor({ logger, label, rule, queuedCount, depart, settleRoom, sendCommand, playersInRoom, sendSystemMessage, kickMember }) {
        this._logger = logger;
        this._label = label;
        this._rule = rule;
        this._queuedCount = queuedCount;
        this._departRoom = depart;
        this._settleRoom = settleRoom;
        this._sendCommandToDs = sendCommand;
        this._playersInRoom = playersInRoom;
        this._sendSystemMessage = sendSystemMessage;
        this._kickMember = kickMember;
        this._timers = new Set();
        this._closed = false;
        this._hasDeparted = false;
        this._isDoorOpen = false;
        this._isCheckDue = false;
        this._gameState = GodMatchGame.WAITING_ROOM;
        this._scores = { [BLUE]: 0, [RED]: 0 };
        this._godAlive = { [BLUE]: true, [RED]: true };
        this._liveSlots = new Set();
        this._roundStartedAtMs = 0;
        this._schedule(rule.botFillDelayMs, () => this._depart());
        this._logger.log(`pvp ${label} god match room: departure in ${rule.botFillDelayMs} ms or at ${rule.targetCount} players, door at ${rule.targetCount} members`);
    }

    static WAITING_ROOM = "WaitingRoom";
    static IN_GAME = "InGame";
    static GAME_ENDED = "GameEnded";

    // a player joined the queue
    playerQueued() {
        if (this._hasDeparted) this._checkDoor();
        else if (this._queuedCount() >= this._rule.targetCount) this._depart();
    }

    // a member leaves the room: the last of its side ends the game at once, else it is a death in the round
    removePlayer(member) {
        this._logger.log(`pvp ${this._label} god match: ${member.name} left`);
        if (this._playersInRoom().filter(candidate => candidate.teamId === member.teamId).length === 1) {
            this._endGame();
            return;
        }
        if (this._gameState !== GodMatchGame.IN_GAME || !this._liveSlots.delete(member.slot)) return;
        if (this._liveCountOf(member.teamId) === 0) this._endRound();
    }

    // srcds PvpReport: subject / object = room slots, GodKill's object = the team whose statue fell
    onReport({ EventInt: event, Subject: subject, Object: object }) {
        if (event === REPORT.HOSTED) {
            if (this._gameState === GodMatchGame.IN_GAME) this._gameState = GodMatchGame.WAITING_ROOM;
            return;
        }
        if (this._gameState !== GodMatchGame.IN_GAME) return;
        if (event === REPORT.GOD_KILL) {
            if (!this._godAlive[object]) {
                this._logger.logError(`pvp ${this._label} god match: god kill of team ${object} whose statue is already down`);
                return;
            }
            this._godAlive[object] = false;
            this._endRound();
            return;
        }
        if (event !== REPORT.KILL) return;
        const victim = this._playerAt(object);
        if (victim !== null && this._liveSlots.delete(victim.slot) && this._liveCountOf(victim.teamId) === 0) this._endRound();
    }

    // the room is gone: no scheduled step runs any more
    close() {
        this._closed = true;
        for (const timer of this._timers) clearTimeout(timer);
        this._timers.clear();
    }

    _playerAt(slot) {
        return this._playersInRoom().find(member => member.slot === slot) ?? null;
    }

    _liveCountOf(teamId) {
        return this._playersInRoom().filter(member => member.teamId === teamId && this._liveSlots.has(member.slot)).length;
    }

    _depart() {
        if (this._hasDeparted) return;
        this._hasDeparted = true;
        this._logger.log(`pvp ${this._label} god match departure: ${this._queuedCount()} player(s) in the queue`);
        this._departRoom();
        this._checkDoor();
    }

    _checkDoor() {
        if (this._closed || this._isDoorOpen) return;
        if (this._settleRoom()) {
            this._isDoorOpen = true;
            this._logger.log(`pvp ${this._label} god match door opens: AllPlayerReady ${this._rule.waitBeforeStart} in ${GodMatchGame.ALL_READY_DELAY_MS} ms, then StartGame ${this._rule.gameLength}`);
            this._schedule(GodMatchGame.ALL_READY_DELAY_MS, () => this._allPlayerReady());
        } else if (!this._isCheckDue) {
            this._isCheckDue = true;
            this._schedule(GodMatchGame.READY_CHECK_MS, () => {
                this._isCheckDue = false;
                this._checkDoor();
            });
        }
    }

    _allPlayerReady() {
        this._sendCommandToDs(ALL_PLAYER_READY, String(this._rule.waitBeforeStart));
        this._schedule(this._rule.waitBeforeStart * 1000, () => this._startGame());
    }

    _startGame() {
        if (this._closed || this._gameState !== GodMatchGame.WAITING_ROOM) return;
        this._scores[BLUE] = 0;
        this._scores[RED] = 0;
        this._startRound(true);
    }

    _startRound(isFirstRound) {
        this._godAlive[BLUE] = true;
        this._godAlive[RED] = true;
        this._liveSlots = new Set(this._playersInRoom().map(member => member.slot));
        if (this._liveCountOf(BLUE) === 0 || this._liveCountOf(RED) === 0) {
            this._logger.log(`pvp ${this._label} god match round without a side: blue ${this._liveCountOf(BLUE)}, red ${this._liveCountOf(RED)} -> end`);
            this._endGame();
            return;
        }
        this._gameState = GodMatchGame.IN_GAME;
        this._roundStartedAtMs = Date.now();
        this._sendCommandToDs(isFirstRound ? START_GAME : START_ROUND, String(this._rule.gameLength));
        this._schedule(this._rule.gameLength * 1000 + GodMatchGame.ROUND_END_SLACK_MS, () => this._endRound());
    }

    _endRound() {
        if (this._closed || this._gameState !== GodMatchGame.IN_GAME) return;
        const elapsedMs = Date.now() - this._roundStartedAtMs;
        const redOut = !this._godAlive[RED] || this._liveCountOf(RED) === 0;
        const blueOut = !this._godAlive[BLUE] || this._liveCountOf(BLUE) === 0;
        if (redOut) this._scores[BLUE] += 1;
        else if (blueOut) this._scores[RED] += 1;
        else if (elapsedMs <= this._rule.gameLength * 1000) return;
        else {
            this._scores[BLUE] += 1;
            this._scores[RED] += 1;
        }
        this._godAlive[BLUE] = true;
        this._godAlive[RED] = true;
        this._logger.log(`pvp ${this._label} god match round: blue ${this._scores[BLUE]} - red ${this._scores[RED]}`);
        if (this._scores[BLUE] < this._rule.roundToWin && this._scores[RED] < this._rule.roundToWin) return;
        const remainingSeconds = Math.max(this._rule.minClearTime - Math.round(elapsedMs / 1000), 0);
        if (remainingSeconds > 0) {
            this._logger.log(`pvp ${this._label} god match: end held off ${remainingSeconds} s (too fast)`);
            for (const member of this._playersInRoom()) this._sendSystemMessage(member, GodMatchGame.TOO_FAST, [remainingSeconds]);
            this._schedule(remainingSeconds * 1000, () => this._endGame());
        } else this._endGame();
    }

    _endGame() {
        if (this._closed || this._gameState === GodMatchGame.GAME_ENDED) return;
        this._gameState = GodMatchGame.GAME_ENDED;
        const arg = `${this._rule.winSignet},${this._rule.loseSignet}${this._playersInRoom().map(member => `,${member.name},0`).join("")}`;
        this._logger.log(`pvp ${this._label} god match end: blue ${this._scores[BLUE]} - red ${this._scores[RED]} -> EndGame ${arg}`);
        this._sendCommandToDs(END_GAME, arg);
        this._logger.logError(`pvp ${this._label} god match: reward hand-out not built (${this._rule.rewardItem})`);
        this._schedule(GodMatchGame.END_CONFIRM_MS, () => {
            const staying = this._playersInRoom();
            if (staying.length === 0) return;
            this._logger.log(`pvp ${this._label} god match: ${staying.length} member(s) unconfirmed after the window -> out of the room`);
            for (const member of staying) this._kickMember(member);
        });
    }

    _schedule(ms, step) {
        const timer = setTimeout(() => {
            this._timers.delete(timer);
            if (!this._closed) step();
        }, ms);
        this._timers.add(timer);
    }
}
