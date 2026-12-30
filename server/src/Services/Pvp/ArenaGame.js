import { PvpValues } from "../../Models/Pvp/PvpValues.js";

const { RED, BLUE, INVALID } = PvpValues.TEAM_ID;
const { STATE_CHANGED, START_GAME, ALL_PLAYER_READY, START_ROUND, END_ROUND, END_GAME,
    REGISTERED_PLAYER_QUEUE, REGISTERED_PLAYER_GAME, UNREGISTERED_PLAYER_QUEUE, UNREGISTERED_PLAYER_GAME,
    ARENA_STARTING_PLAYER_INFO, ARENA_END_GAME } = PvpValues.COMMAND;
// PvpReportType wire values (enum order = channel-B EventInt; the Arena rule reads these five)
const REPORT = Object.freeze({ HOSTED: 0, KILL: 4, REVIVE: 6, WIN: 8, DRAW: 9 });

/*
 * Arena game rule of one arena channel (one srcds room): matching, rounds and results of the arenas in the room.
 * The room holds up to MaxSize players; inside it PairOfPlayer arenas each run TeamSize v TeamSize (Red 3 / Blue 2). A player
 * joins an arena through the in-room ArenaDialog (world EB813C09 RegisterGameWaitingQueue): queue -> the arena's free team
 * places -> once some arena has two sides: StateChanged WaitingMatching, 5 s later AllPlayerReady 10 (+ the starting
 * players), 10 s later StartGame <GameLength> -> InGame. srcds reports Kill / Revive / Win / Draw (slots); a side with no
 * one alive loses the round, a timeout scores both; RoundToWin -> EndGame + ArenaEndGame (signets), the loser leaves the
 * arena (UnregisteredPlayerGame + 1051 dialog Game_Lose), the winner stays; all arenas ended -> GameEnded, 15 s later
 * the next matching.
 * Command argument shapes: ",0,<red>,3,0,0,<blue>,2,0" / "2,1,0,2"; timings 10 s / +4 s / +15 s.
 * Not served: rank / story / win-count database (CharacterRank, NotifyStory, PvpResultInfo, ArenaResultInfoMessage),
 * RewardBonus (PVP_Bonus events, 0 here), ArenaDoubleEvent; the reward items themselves are a stub (error log).
 */
export class ArenaGame {
    // PvpGameState values the Arena rule passes through (CountDown / GameStart / TimeOver are never entered by it)
    static GAME_STATE = Object.freeze({
        WAITING_ROOM: "WaitingRoom", WAITING_MATCHING: "WaitingMatching", WAITING_START: "WaitingStart", IN_GAME: "InGame", GAME_ENDED: "GameEnded",
    });
    static ARENA_STATE = Object.freeze({ STARTING: "Starting", ENDED: "Ended" });
    // timings (AllPlayerReady -> StartGame 10 s, EndGame -> Mathcing_Fail = 4 s + 15 s)
    static MATCHING_TO_START_MS = 5000;
    static ALL_PLAYER_READY_COUNTDOWN_SECONDS = 10;
    static FIRST_ROUND_END_SLACK_MS = 15000;   // AllStartRound: EndRound at GameLength + 15 s
    static NEXT_ROUND_END_SLACK_MS = 200;      // StartRound: EndRound at GameLength + 0.2 s
    static ALL_ARENAS_ENDED_TO_GAME_ENDED_MS = 20000; //original value:4000
    static GAME_ENDED_TO_MATCHING_MS = 15000;
    // StateChanged "<code>,<result>,<key>" (code = PvpGameState value; the key is spelled "Mathcing")
    static STATE_CHANGED = Object.freeze({
        WAITING_MATCHING: "1,1,GameUI_Heroes_Pvp_Arena_StateChanged_WaitingMathcing",
        WAITING_START: "2,1,GameUI_Heroes_Pvp_Arena_StateChanged_WaitingStart",
        IN_GAME: "3,1,GameUI_Heroes_Pvp_Arena_StateChanged_InGame",
        GAME_ENDED: "7,1,GameUI_Heroes_Pvp_Arena_StateChanged_GameEnded",
        MATCHING_FAIL: "0,0,GameUI_Heroes_Pvp_Arena_StateChanged_Mathcing_Fail",
    });
    static TEXT = Object.freeze({
        QUEUE_REGISTERED: "GameUI_Heroes_Pvp_Arena_Registerd_Waiting_Queue",
        QUEUE_UNREGISTERED: "GameUI_Heroes_Pvp_Arena_Unregisterd_Queue",
        GAME_REGISTERED: "GameUI_Heroes_Pvp_Arena_Registerd_Game",
        GAME_UNREGISTERED: "GameUI_Heroes_Pvp_Arena_Unregisterd_Game",
        GAME_LOSE: "GameUI_Heroes_Arena_Game_Lose",
        REGISTER_LEVEL_FAIL: "GameUI_Heroes_Arena_Register_Level_Fail",
        JOIN_FAIL_UNKNOWN: "GameUI_Heroes_PvpJoinFail_Unknown",
    });

    // rule = PvpModes[mode].rule; playersInRoom() = the room members holding a slot; sendCommand(commandInt, arg) = PvpCommand
    // to srcds; sendDialog(member, key, args) = 1051 Dialog to that member's client
    constructor({ logger, label, rule, playersInRoom, sendCommand, sendDialog }) {
        this._logger = logger;
        this._label = label;
        this._rule = rule;
        this._playersInRoom = playersInRoom;
        this._sendCommandToDs = sendCommand;
        this._sendDialog = sendDialog;
        this._timers = new Set();
        this._closed = false;
        this._arenas = Array.from({ length: rule.pairOfPlayer }, () => ({
            teamSlots: { [RED]: [], [BLUE]: [] },
            waitingQueue: [],
            score: { [RED]: 0, [BLUE]: 0 },
            aliveCount: { [RED]: 0, [BLUE]: 0 },
            roundStartedAt: 0,
            state: ArenaGame.ARENA_STATE.ENDED,
        }));
        this._successiveWins = new Map();   // slot -> wins in a row
        this._stats = new Map();            // member -> { kills, deaths, alive }
        this._lastRewardAt = new Map();     // winner sn -> Map(loser sn -> ms)
        this._gameState = null;
        this._changeState(ArenaGame.GAME_STATE.WAITING_ROOM);
    }

    // the room is gone (srcds ended or the channel emptied): no scheduled step runs any more
    close() {
        this._closed = true;
        for (const timer of this._timers) clearTimeout(timer);
        this._timers.clear();
    }

    // ---------------------------------------------------------------- world requests (PvpService)

    // RegisterGameWaitingQueue (PvpRegisterGameWaitingQueueProcessor): null = done, else the ForceDialog message
    registerWaitingQueue(arenaIndex, member, level) {
        if (this._rule.levelLimitMin > level) return { key: ArenaGame.TEXT.REGISTER_LEVEL_FAIL, args: [this._rule.levelLimitMin] };
        if (!this._addWaitingQueueGame(arenaIndex, member)) return { key: ArenaGame.TEXT.JOIN_FAIL_UNKNOWN, args: [] };
        return null;
    }

    // UnregisterGameWaitingQueue (PvpUnregisterGameWaitingQueueProcessor): out of its arena team, then out of any queue
    unregisterWaitingQueue(member) {
        const arenaIndex = this._arenaIndexOf(member.slot);
        if (arenaIndex !== -1) this._removeBattlePlayer(arenaIndex, member, this._teamOf(member.slot));
        this._removeWaitingQueueGame(member);
    }

    // a room member leaves (ArenaTeam.RemovePlayer): call while the member still holds its slot
    removePlayer(member) {
        this._onRemovePlayer(member);
        const arenaIndex = this._arenaIndexOf(member.slot);
        if (arenaIndex !== -1) this._removeBattlePlayer(arenaIndex, member, this._teamOf(member.slot));
    }

    // srcds PvpReport (OnReport); subject / object = room slots
    onReport({ EventInt: event, Subject: subject, Object: object }) {
        const { IN_GAME, WAITING_ROOM } = ArenaGame.GAME_STATE;
        if (event === REPORT.HOSTED) {
            if (this._gameState === IN_GAME) this._changeState(WAITING_ROOM);
            return;
        }
        if (this._gameState !== IN_GAME) return;
        const subjectPlayer = this._playerAt(subject);
        const objectPlayer = this._playerAt(object);
        if (event === REPORT.KILL) this._onKill(subjectPlayer, objectPlayer, object);
        else if (event === REPORT.REVIVE) this._onRevive(objectPlayer, object);
        else if (event === REPORT.WIN && subjectPlayer && objectPlayer) {
            const arenaIndex = this._arenaIndexOf(objectPlayer.slot);
            if (arenaIndex === -1) return;
            this._arenas[arenaIndex].aliveCount[this._teamOf(objectPlayer.slot)] -= 1;
            this._endRound(arenaIndex);
        } else if (event === REPORT.DRAW && subjectPlayer && objectPlayer) {
            const arenaIndex = this._arenaIndexOf(objectPlayer.slot);
            if (this._isArenaIndex(arenaIndex)) this._endRound(arenaIndex);
            else this._logger.logError(`pvp ${this._label} arena Draw report: invalid arena index ${arenaIndex}`);
        }
    }

    _onKill(killer, victim, victimSlot) {
        const victimStat = this._statOf(victim);
        if (victimStat === null || !victimStat.alive) {
            this._logger.logError(`pvp ${this._label} arena Kill report: slot ${victimSlot} killed while dead or not in the room`);
            return;
        }
        const arenaIndex = this._arenaIndexOf(victim.slot);
        if (arenaIndex === -1) return;
        if (killer !== null && killer !== victim) this._statOf(killer).kills += 1;
        victimStat.deaths += 1;
        victimStat.alive = false;
        const team = this._teamOf(victim.slot);
        this._arenas[arenaIndex].aliveCount[team] -= 1;
        this._logger.log(`pvp ${this._label} arena ${arenaIndex} kill ${killer?.name ?? "-"} -> ${victim.name}`);
        if (this._arenas[arenaIndex].aliveCount[team] <= 0) this._endRound(arenaIndex);
    }

    _onRevive(player, playerSlot) {
        const stat = this._statOf(player);
        if (stat === null) return;
        if (stat.alive) {
            this._logger.logError(`pvp ${this._label} arena Revive report: slot ${playerSlot} revived while alive`);
            return;
        }
        stat.alive = true;
        const arenaIndex = this._arenaIndexOf(player.slot);
        if (arenaIndex !== -1) this._arenas[arenaIndex].aliveCount[this._teamOf(player.slot)] += 1;
    }

    // ---------------------------------------------------------------- state machine

    _changeState(state) {
        const { WAITING_ROOM, WAITING_MATCHING, WAITING_START, IN_GAME, GAME_ENDED } = ArenaGame.GAME_STATE;
        this._gameState = state;
        this._logger.log(`pvp ${this._label} arena game state ${state}`);
        if (state === WAITING_MATCHING) {
            if (this._canMatch()) {
                this._sendCommand(STATE_CHANGED, ArenaGame.STATE_CHANGED.WAITING_MATCHING);
                this._schedule(ArenaGame.MATCHING_TO_START_MS, () => this._changeState(WAITING_START));
            } else {
                this._sendCommand(STATE_CHANGED, ArenaGame.STATE_CHANGED.MATCHING_FAIL);
                this._changeState(WAITING_ROOM);
            }
        } else if (state === WAITING_START) {
            if (this._canMatch() && this._onAllPlayerReady(ArenaGame.ALL_PLAYER_READY_COUNTDOWN_SECONDS)) {
                this._sendCommand(STATE_CHANGED, ArenaGame.STATE_CHANGED.WAITING_START);
            } else {
                this._sendCommand(STATE_CHANGED, ArenaGame.STATE_CHANGED.MATCHING_FAIL);
                this._changeState(WAITING_ROOM);
            }
        } else if (state === IN_GAME) {
            this._sendCommand(STATE_CHANGED, ArenaGame.STATE_CHANGED.IN_GAME);
        } else if (state === GAME_ENDED) {
            this._setBattleGame();
            this._sendCommand(STATE_CHANGED, ArenaGame.STATE_CHANGED.GAME_ENDED);
            this._schedule(ArenaGame.GAME_ENDED_TO_MATCHING_MS, () => this._changeState(WAITING_MATCHING));
        }
    }

    // CheckNextState: some arena has TeamSize * 2 players between its team places and its queue
    _canMatch() {
        if (this._gameState === ArenaGame.GAME_STATE.GAME_ENDED) return false;
        return this._arenas.some((arena) => arena.teamSlots[RED].length + arena.teamSlots[BLUE].length + arena.waitingQueue.length >= this._rule.teamSize * 2);
    }

    _onAllPlayerReady(delaySeconds) {
        if (!this._setBattleGame()) return false;
        this._sendStartingPlayerInfo();
        this._sendCommand(ALL_PLAYER_READY, String(delaySeconds));
        this._schedule(delaySeconds * 1000, () => this._startGame());
        return true;
    }

    _startGame() {
        if (this._gameState !== ArenaGame.GAME_STATE.WAITING_START) {
            this._changeState(ArenaGame.GAME_STATE.WAITING_ROOM);
            this._sendCommand(STATE_CHANGED, ArenaGame.STATE_CHANGED.MATCHING_FAIL);
            return;
        }
        this._gameState = ArenaGame.GAME_STATE.IN_GAME;
        for (const arena of this._arenas) arena.score = { [RED]: 0, [BLUE]: 0 };
        this._allStartRound();
    }

    // the first round of every arena with two sides; StartGame (no StartRound) carries it
    _allStartRound() {
        const failMatching = () => {
            this._changeState(ArenaGame.GAME_STATE.WAITING_ROOM);
            this._sendCommand(STATE_CHANGED, ArenaGame.STATE_CHANGED.MATCHING_FAIL);
        };
        if (this._playersInRoom().length === 0) {
            failMatching();
            return;
        }
        let noArenaStarts = true;
        this._arenas.forEach((arena, arenaIndex) => {
            arena.aliveCount = { [RED]: arena.teamSlots[RED].length, [BLUE]: arena.teamSlots[BLUE].length };
            if (arena.aliveCount[RED] === 0 || arena.aliveCount[BLUE] === 0) return;
            noArenaStarts = false;
            arena.state = ArenaGame.ARENA_STATE.STARTING;
            arena.roundStartedAt = Date.now();
            this._logger.log(`pvp ${this._label} arena ${arenaIndex} round starts`);
            this._schedule(this._rule.gameLength * 1000 + ArenaGame.FIRST_ROUND_END_SLACK_MS, () => this._endRound(arenaIndex));
        });
        if (noArenaStarts) {
            failMatching();
            this._logger.log(`pvp ${this._label} arena game cannot start: no arena has two sides`);
            return;
        }
        for (const stat of this._stats.values()) stat.alive = true;
        this._sendCommand(START_GAME, String(this._rule.gameLength));
        this._changeState(ArenaGame.GAME_STATE.IN_GAME);
    }

    _startRound(arenaIndex) {
        const arena = this._arenas[arenaIndex];
        arena.aliveCount = { [RED]: arena.teamSlots[RED].length, [BLUE]: arena.teamSlots[BLUE].length };
        for (const slot of [...arena.teamSlots[RED], ...arena.teamSlots[BLUE]]) {
            const stat = this._statOf(this._playerAt(slot));
            if (stat !== null) stat.alive = true;
        }
        this._sendCommand(START_ROUND, `${this._rule.gameLength},${arenaIndex}`);
        arena.roundStartedAt = Date.now();
        arena.state = ArenaGame.ARENA_STATE.STARTING;
        this._logger.log(`pvp ${this._label} arena ${arenaIndex} round starts`);
        this._schedule(this._rule.gameLength * 1000 + ArenaGame.NEXT_ROUND_END_SLACK_MS, () => this._endRound(arenaIndex));
    }

    // a side with no one alive loses the round; both alive after GameLength = a point each (else the timer was stale)
    _endRound(arenaIndex) {
        const arena = this._arenas[arenaIndex];
        if (this._gameState !== ArenaGame.GAME_STATE.IN_GAME || arena.state === ArenaGame.ARENA_STATE.ENDED) return;
        if (arena.aliveCount[RED] === 0) arena.score[BLUE] += 1;
        else if (arena.aliveCount[BLUE] === 0) arena.score[RED] += 1;
        else {
            if ((Date.now() - arena.roundStartedAt) / 1000 <= this._rule.gameLength) return;
            arena.score[RED] += 1;
            arena.score[BLUE] += 1;
        }
        this._logger.log(`pvp ${this._label} arena ${arenaIndex} round ends: red ${arena.score[RED]} blue ${arena.score[BLUE]}`);
        if (arena.score[RED] >= this._rule.roundToWin || arena.score[BLUE] >= this._rule.roundToWin) {
            this._endGame(arenaIndex);
            return;
        }
        this._sendCommand(END_ROUND, `${this._rule.waitBetweenRound},${arenaIndex}`);
        this._schedule(this._rule.waitBetweenRound * 1000, () => this._startRound(arenaIndex));
    }

    // EndGame "<name>,<RewardBonus>,..." for every room player, then the arena's result
    _endGame(arenaIndex) {
        this._sendCommand(END_GAME, this._playersInRoom().map((player) => `${player.name},0`).join(","));
        this._reward(arenaIndex);
        this._arenas[arenaIndex].state = ArenaGame.ARENA_STATE.ENDED;
        this._logger.log(`pvp ${this._label} arena ${arenaIndex} game ends`);
        if (this._arenas.every((arena) => arena.state === ArenaGame.ARENA_STATE.ENDED)) {
            this._schedule(ArenaGame.ALL_ARENAS_ENDED_TO_GAME_ENDED_MS, () => this._changeState(ArenaGame.GAME_STATE.GAME_ENDED));
        }
    }

    // signets by score (an empty side loses), same-pair cooldown, win streaks, the loser side (both on a draw) leaves the
    // arena with the Game_Lose dialog, then ArenaEndGame "<winner signets>,<loser signets>,<arena>,<winner team | -1>"
    _reward(arenaIndex) {
        if (this._gameState !== ArenaGame.GAME_STATE.IN_GAME) return;
        const arena = this._arenas[arenaIndex];
        const red = this._teamPlayers(arenaIndex, RED)[0] ?? null;
        const blue = this._teamPlayers(arenaIndex, BLUE)[0] ?? null;
        const { winSignet, loseSignet } = this._rule;
        let [redSignets, blueSignets, winner] = [0, 0, INVALID];
        if (red === null) [redSignets, blueSignets, winner] = [0, winSignet, BLUE];
        else if (blue === null) [redSignets, blueSignets, winner] = [winSignet, 0, RED];
        else if (arena.score[RED] > arena.score[BLUE]) [redSignets, blueSignets, winner] = [winSignet, loseSignet, RED];
        else if (arena.score[RED] < arena.score[BLUE]) [redSignets, blueSignets, winner] = [loseSignet, winSignet, BLUE];
        if (winner !== INVALID) {
            const [winnerPlayer, loserPlayer] = winner === RED ? [red, blue] : [blue, red];
            if (this._isRewardCoolDown(winnerPlayer, loserPlayer)) {
                this._logger.log(`pvp ${this._label} arena ${arenaIndex} same pair within ${this._rule.samePlayerRewardCoolDownMinutes} min: no signets`);
                [redSignets, blueSignets] = [0, 0];
            } else {
                this._updateRewardTime(winnerPlayer, loserPlayer);
            }
            for (const player of this._teamPlayers(arenaIndex, winner)) this._successiveWins.set(player.slot, (this._successiveWins.get(player.slot) ?? 0) + 1);
        }
        for (const player of this._teamPlayers(arenaIndex, RED)) this._giveRewardItem(player, redSignets);
        for (const player of this._teamPlayers(arenaIndex, BLUE)) this._giveRewardItem(player, blueSignets);
        const leavingTeams = winner === INVALID ? [RED, BLUE] : [winner === BLUE ? RED : BLUE];
        const leavingSlots = leavingTeams.flatMap((team) => this._teamPlayers(arenaIndex, team).map((player) => player.slot));
        for (const slot of leavingSlots) this._successiveWins.set(slot, 0);
        for (const slot of leavingSlots) {
            const player = this._playerAt(slot);
            if (!this._removeBattlePlayer(arenaIndex, player, this._teamOf(slot))) continue;
            this._successiveWins.set(slot, 0);
            this._sendDialog(player, ArenaGame.TEXT.GAME_LOSE, []);
        }
        const [winnerSignets, loserSignets] = winner === RED ? [redSignets, blueSignets] : [blueSignets, redSignets];
        this._sendCommand(ARENA_END_GAME, `${winnerSignets},${loserSignets},${arenaIndex},${winner}`);
        arena.score = { [RED]: 0, [BLUE]: 0 };
    }

    _isRewardCoolDown(winner, loser) {
        const rewardedAt = this._lastRewardAt.get(winner?.sn ?? null)?.get(loser?.sn ?? null);
        return rewardedAt !== undefined && Date.now() <= rewardedAt + this._rule.samePlayerRewardCoolDownMinutes * 60000;
    }

    _updateRewardTime(winner, loser) {
        const winnerKey = winner?.sn ?? null;
        if (!this._lastRewardAt.has(winnerKey)) this._lastRewardAt.set(winnerKey, new Map());
        this._lastRewardAt.get(winnerKey).set(loser?.sn ?? null, Date.now());
    }

    // GiveRewardItem(RewardItem, count): the item hand-out is not built
    _giveRewardItem(player, count) {
        if (count <= 0) return;
        this._logger.logError(`pvp ${this._label} reward hand-out not built: ${count} x ${this._rule.rewardItem} to ${player.name}`);
    }

    // ---------------------------------------------------------------- arena teams and queues

    // AddWaitingQueueGame: out of the old arena / queue, into this arena's queue, then fill its free team places
    _addWaitingQueueGame(arenaIndex, member) {
        if (this._playerAt(member.slot) !== member || !this._isArenaIndex(arenaIndex)) return false;
        this._successiveWins.set(member.slot, 0);
        const oldArenaIndex = this._arenaIndexOf(member.slot);
        if (oldArenaIndex !== -1) this._removeBattlePlayer(oldArenaIndex, member, this._teamOf(member.slot));
        this._removeWaitingQueueGame(member);
        this._arenas[arenaIndex].waitingQueue.push(member);
        if (this._gameState === ArenaGame.GAME_STATE.WAITING_ROOM && this._canMatch()) this._changeState(ArenaGame.GAME_STATE.WAITING_MATCHING);
        this._sendCommand(REGISTERED_PLAYER_QUEUE, `${arenaIndex},${ArenaGame.TEXT.QUEUE_REGISTERED},${member.name}`);
        if (this._gameState !== ArenaGame.GAME_STATE.WAITING_START) this._setBattleGameByArena(arenaIndex);
        return true;
    }

    _removeWaitingQueueGame(member) {
        const arenaIndex = this._arenas.findIndex((arena) => arena.waitingQueue.includes(member));
        if (arenaIndex === -1) return false;
        const queue = this._arenas[arenaIndex].waitingQueue;
        queue.splice(queue.indexOf(member), 1);
        this._sendCommand(UNREGISTERED_PLAYER_QUEUE, `${arenaIndex},${ArenaGame.TEXT.QUEUE_UNREGISTERED},${member.name}`);
        return true;
    }

    // OnRemovePlayer: a leaver in a running arena ends that arena's game (last of its side) or counts as dead
    _onRemovePlayer(member) {
        if (this._playerAt(member.slot) !== member) return;
        this._removeWaitingQueueGame(member);
        this._successiveWins.set(member.slot, 0);
        const arenaIndex = this._arenaIndexOf(member.slot);
        if (!this._isArenaIndex(arenaIndex)) return;
        const { IN_GAME, WAITING_START } = ArenaGame.GAME_STATE;
        if (this._gameState === IN_GAME) {
            const team = this._teamOf(member.slot);
            if (this._arenas[arenaIndex].teamSlots[team].length === 1) {
                this._schedule(0, () => this._endGame(arenaIndex));
                return;
            }
            const stat = this._statOf(member);
            if (stat !== null && stat.alive) {
                stat.deaths += 1;
                stat.alive = false;
                this._arenas[arenaIndex].aliveCount[team] -= 1;
                if (this._arenas[arenaIndex].aliveCount[team] <= 0) this._schedule(0, () => this._endRound(arenaIndex));
            }
        } else if (this._gameState !== WAITING_START) {
            this._setBattleGameByArena(arenaIndex);
        }
    }

    _setBattleGame() {
        let anyArenaFull = false;
        for (let arenaIndex = 0; arenaIndex < this._arenas.length; arenaIndex += 1) {
            if (this._setBattleGameByArena(arenaIndex)) anyArenaFull = true;
        }
        return anyArenaFull;
    }

    // SetBattleGameByTeamIndex: move queued players into the free Red, then Blue places; true = both sides full
    _setBattleGameByArena(arenaIndex) {
        const arena = this._arenas[arenaIndex];
        const takeFromQueue = (team) => {
            const needed = Math.max(this._rule.teamSize - arena.teamSlots[team].length, 0);
            return arena.waitingQueue.length >= needed ? arena.waitingQueue.splice(0, needed) : null;
        };
        const redPlayers = takeFromQueue(RED);
        const bluePlayers = takeFromQueue(BLUE);
        if (redPlayers === null || !this._addBattlePlayer(arenaIndex, redPlayers, RED)) return false;
        for (const player of redPlayers) this._removeWaitingQueueGame(player);
        if (bluePlayers === null || !this._addBattlePlayer(arenaIndex, bluePlayers, BLUE)) return false;
        for (const player of bluePlayers) this._removeWaitingQueueGame(player);
        return arena.teamSlots[RED].length + arena.teamSlots[BLUE].length === this._rule.teamSize * 2;
    }

    // AddBattlePlayer: RegisteredPlayerGame "<arena>,<team>,<key>,<name>..." (team as its number)
    _addBattlePlayer(arenaIndex, players, team) {
        const slots = this._arenas[arenaIndex].teamSlots[team];
        if (slots.length + players.length !== this._rule.teamSize) return false;
        for (const player of players) slots.push(player.slot);
        if (players.length > 0) this._sendCommand(REGISTERED_PLAYER_GAME, `${arenaIndex},${team},${ArenaGame.TEXT.GAME_REGISTERED}${players.map((player) => `,${player.name}`).join("")}`);
        return true;
    }

    _removeBattlePlayer(arenaIndex, player, team) {
        if (team === INVALID) return false;
        const slots = this._arenas[arenaIndex].teamSlots[team];
        const index = slots.indexOf(player.slot);
        if (index === -1) return false;
        slots.splice(index, 1);
        this._sendCommand(UNREGISTERED_PLAYER_GAME, `${arenaIndex},${team},${ArenaGame.TEXT.GAME_UNREGISTERED},${player.name}`);
        return true;
    }

    // ArenaStartingPlayerInfo ",<arena>,<name>,<team>,<wins in a row>" per arena player, Red before Blue (e.g.
    // ",0,<red>,3,0,0,<blue>,2,0")
    _sendStartingPlayerInfo() {
        const entries = this._arenas.flatMap((_, arenaIndex) => [RED, BLUE].flatMap((team) => this._teamPlayers(arenaIndex, team)
            .map((player) => `,${arenaIndex},${player.name},${team},${this._successiveWins.get(player.slot) ?? 0}`)));
        this._sendCommand(ARENA_STARTING_PLAYER_INFO, entries.join(""));
    }

    // ---------------------------------------------------------------- lookups

    _isArenaIndex(arenaIndex) {
        return Number.isInteger(arenaIndex) && arenaIndex >= 0 && arenaIndex < this._arenas.length;
    }

    _playerAt(slot) {
        return this._playersInRoom().find((player) => player.slot === slot) ?? null;
    }

    _teamPlayers(arenaIndex, team) {
        return this._arenas[arenaIndex].teamSlots[team].map((slot) => this._playerAt(slot)).filter((player) => player !== null);
    }

    _arenaIndexOf(slot) {
        return this._arenas.findIndex((arena) => arena.teamSlots[RED].includes(slot) || arena.teamSlots[BLUE].includes(slot));
    }

    _teamOf(slot) {
        for (const arena of this._arenas) {
            if (arena.teamSlots[RED].includes(slot)) return RED;
            if (arena.teamSlots[BLUE].includes(slot)) return BLUE;
        }
        return INVALID;
    }

    _statOf(player) {
        if (player === null) return null;
        if (!this._stats.has(player)) this._stats.set(player, { kills: 0, deaths: 0, alive: true });
        return this._stats.get(player);
    }

    // PvpPlay.SendCommand drops one leading and one trailing comma
    _sendCommand(commandInt, arg) {
        this._sendCommandToDs(commandInt, arg.replace(/^,/, "").replace(/,$/, ""));
    }

    _schedule(ms, step) {
        const timer = setTimeout(() => {
            this._timers.delete(timer);
            if (!this._closed) step();
        }, ms);
        this._timers.add(timer);
    }
}
