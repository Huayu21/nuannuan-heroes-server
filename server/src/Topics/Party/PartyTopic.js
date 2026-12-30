import { SubscriptionHandles } from "../SubscriptionHandles.js";
import { SubjectKeys } from "../SubjectKeys.js";

/*
 * Parties (runtime only, never written), kept in two maps:
 *   partyByLeader : leader charId -> PartyRecord      leaderByParty : partyId -> leader charId
 *   PartyRecord { partyId (server .NET ticks at creation), isSolo, title, capacity, flowState (FLOW_STATE), partyState, shipState,
 *     info { option00, words[8], flag2, flag3, iFlag1 }, ship (open-ship values) | null,
 *     members [{ charId, slot, ready, coreBoostUse, state (MEMBER_STATE), isLoaded (battle loaded sent), isAbandoned (gave the battle up) }]
 *       (members[0] = leader), shipRoster [charId], last ship record, hostId, keys charId -> key,
 *     hostLeave | null (the leader gave the battle up, the others are asked to leave with it) { waited Set<charId>, answered Map<charId, leaveWithHost> },
 *     userDs | null (from the start ask) { entityIdText (the userDS-start entity id), hostId (its board: its MicroPlay entity) | null, isGameStarted (game start sent) },
 *     win | null (a won battle's settlement) { reportedSlots Set<slot> (the battle results in), corePickedSlots Set<slot> (the core drops taken),
 *       isKillAnswered (the kill's answers sent), isRewardPhaseSet (its timer set), plans Map<slot, { charId, plan }> (the members' settlements) },
 *     blessPlacements Map<charId, token ids> (the bless stones each member placed on the ship, used from its own items at its battle ready),
 *     battleRevives (the battle's revives) { rules QuestReviveRuleTable | null (its quest difficulty's, read at the first need),
 *       members Map<charId, { downAt (unix ms) | null, revivesUsed }>, featherRevives Map<charId, { featherClass, casterCharId }> (the last guild
 *       feather each member was revived with) },
 *     flowRestart { charIds Set<charId> (the members who stayed), isPushed, wasUserDs (the ended flow ran on the userDS) } | null (a party of the members who stayed in the battle its
 *       leader gave up: they go on in its next flow once their flow end is pushed),
 *     stayersParty | null (on the leader's party after a split: the party of the members who stayed, until the leader goes back and their
 *       flow end is pushed),
 *     retry | null (the leader asked to play again) { readyStates Map<charId, vote>, isMoved (into the new ship), reloaded Set<charId>,
 *       isBoarded (the leader's lobby loaded) } }
 * charId = the topic form (14 hex digits after the leading 08 byte). Names / levels / families are never stored here.
 *
 * flowState, partyState, shipState and every member's state, isLoaded and isAbandoned change only through _transition, which reports
 * each change to the transition listeners as "party <id> state A -> B (why)". partyState, shipState and a member's state are the wire
 * values the Party and Ship records carry.
 *
 * FLOW_STATE, by the method that enters it:
 *   IN_TOWN       openParty, backToTown (the way back to the dock)
 *   SHIP_OPEN     openShip (a new ship, or the retry's new ship)
 *   ON_SHIP       boardHost
 *   STARTING      startShip, startHostedShip
 *   IN_BATTLE     enterBattle (the first member into the battle of the started ship)
 *   WON           winOf (the first battle result of the battle)
 *   ABANDONING    abandonBattle by the leader
 *   RETRY_VOTING  openRetry
 *   RETRY_MOVED   moveIntoRetryShip, then SHIP_OPEN again once every member reloaded
 */
export class PartyTopic {
    static FLOW_STATE = Object.freeze({
        IN_TOWN: "IN_TOWN",
        SHIP_OPEN: "SHIP_OPEN",
        ON_SHIP: "ON_SHIP",
        STARTING: "STARTING",
        IN_BATTLE: "IN_BATTLE",
        WON: "WON",
        ABANDONING: "ABANDONING",
        RETRY_VOTING: "RETRY_VOTING",
        RETRY_MOVED: "RETRY_MOVED",
    });
    static PARTY_STATE = Object.freeze({ IN_TOWN: 0, IN_TOWN_WITH_SHIP: 1, IN_SHIP: 3, STARTING: 4, IN_GAME: 5 });
    static NO_SHIP_STATE = 0;
    static SHIP_STATE = Object.freeze({ OPENED: 1, HOST_ON_BOARD: 2, MEMBER_ON_BOARD: 3, STARTED: 4 });
    static MEMBER_STATE = Object.freeze({ TOWN: 0, SHIP: 1, BATTLE: 2, BACK_TO_DOCK: 4 });
    static LEADER_SLOT = 0;
    static LEADER_READY = 1;
    static NOT_READY = 0;
    static NO_CORE_BOOST_USE = 0;
    static PRACTICE_INFO_FLAG = 1;
    static NO_PRACTICE_INFO_FLAG = 0;
    static NO_FLOW_STATE = "-";

    constructor({ subjectMembers }) {
        this._subjectMembers = subjectMembers;
        this.partyByLeader = new Map();
        this.leaderByParty = new Map();
        this.pendingInvites = new Map();
        this._partyIdHandles = new Map();
        this._expeditionPartyIdByChar = new Map();
        this._partyIdByMember = new Map();
        this._transitionListeners = [];
    }

    /** @param {(line: string) => void} listener gets every state change line */
    onTransition(listener) {
        this._transitionListeners.push(listener);
    }

    /**
     * the one place a party's state or a member's state changes; each changed value is reported to the transition listeners
     * @param {object} party
     * @param {string} why
     * @param {{ flowState?: string, partyState?: number, shipState?: number }} partyChange the values that change, absent = kept
     * @param {[object, { state?: number, isLoaded?: boolean, isAbandoned?: boolean }][]} memberChanges
     */
    _transition(party, why, partyChange, memberChanges) {
        const lines = [];
        const wire = [];
        for (const key of ["partyState", "shipState"]) {
            if (!Object.hasOwn(partyChange, key) || party[key] === partyChange[key]) continue;
            wire.push(`${key} ${party[key]} -> ${partyChange[key]}`);
            party[key] = partyChange[key];
        }
        const isFlowChanged = Object.hasOwn(partyChange, "flowState") && party.flowState !== partyChange.flowState;
        if (isFlowChanged || wire.length > 0) {
            const from = party.flowState;
            if (isFlowChanged) party.flowState = partyChange.flowState;
            lines.push(`party ${party.partyId} state ${from} -> ${party.flowState}${wire.length > 0 ? ` [${wire.join(", ")}]` : ""} (${why})`);
        }
        for (const [member, change] of memberChanges) {
            const changed = [];
            for (const key of ["state", "isLoaded", "isAbandoned"]) {
                if (!Object.hasOwn(change, key) || member[key] === change[key]) continue;
                changed.push(key === "state" ? `state ${PartyTopic._memberStateName(member.state)} -> ${PartyTopic._memberStateName(change.state)}` : `${key} ${member[key]} -> ${change[key]}`);
                member[key] = change[key];
            }
            if (changed.length > 0) lines.push(`party ${party.partyId} member ${member.charId} ${changed.join(", ")} (${why})`);
        }
        for (const line of lines) for (const listener of this._transitionListeners) listener(line);
    }

    static _memberStateName(state) {
        return Object.keys(PartyTopic.MEMBER_STATE).find(name => PartyTopic.MEMBER_STATE[name] === state);
    }

    static _newMember(charId, slot, ready) {
        return { charId, slot, ready, coreBoostUse: PartyTopic.NO_CORE_BOOST_USE, state: PartyTopic.MEMBER_STATE.TOWN, isLoaded: false, isAbandoned: false };
    }

    /** @param {string} charId @returns {string | null} the party id the char's expedition runs under */
    expeditionPartyIdOf(charId) {
        return this._expeditionPartyIdByChar.has(charId) ? this._expeditionPartyIdByChar.get(charId) : null;
    }

    /** @param {string} charId @param {string} partyId */
    boardExpeditionParty(charId, partyId) {
        this._expeditionPartyIdByChar.set(charId, partyId);
        this._subjectMembers.recordValue(SubjectKeys.charExpeditionParty(charId), String(partyId));
    }

    /** @param {string} charId */
    endExpeditionParty(charId) {
        if (!this._expeditionPartyIdByChar.delete(charId)) return;
        this._subjectMembers.recordDelete(SubjectKeys.charExpeditionParty(charId));
    }

    /** @param {object} party @param {() => void} cancel @returns {() => void} release */
    keepUntilPartyIdEnds(party, cancel) {
        if (!this._partyIdHandles.has(party)) this._partyIdHandles.set(party, new SubscriptionHandles());
        return this._partyIdHandles.get(party).keep(cancel);
    }

    _endPartyId(party) {
        for (const [charId, partyId] of this.pendingInvites) if (String(partyId) === String(party.partyId)) this.pendingInvites.delete(charId);
        const handles = this._partyIdHandles.get(party);
        this._partyIdHandles.delete(party);
        if (handles !== undefined) handles.close();
    }

    partyOf(charId) {
        const partyId = this._partyIdByMember.get(charId);
        const party = partyId === undefined ? null : this.partyById(partyId);
        return party !== null && party.members.some((member) => member.charId === charId) ? party : null;
    }

    _joinParty(partyId, charId) {
        this._subjectMembers.join(SubjectKeys.party(partyId), charId);
        this._partyIdByMember.set(charId, partyId);
        this._subjectMembers.recordValue(SubjectKeys.charParty(charId), String(partyId));
    }

    _leaveParty(partyId, charId) {
        this._subjectMembers.leave(SubjectKeys.party(partyId), charId);
        if (this._partyIdByMember.get(charId) !== partyId) return;
        this._partyIdByMember.delete(charId);
        this._subjectMembers.recordDelete(SubjectKeys.charParty(charId));
    }

    formedPartyOf(charId) {
        const party = this.partyOf(charId);
        return party !== null && party.isSolo ? null : party;
    }

    partyById(partyId) {
        const leader = this.leaderByParty.get(String(partyId));
        if (leader === undefined || !this.partyByLeader.has(leader)) return null;
        return this.partyByLeader.get(leader);
    }

    formedPartyById(partyId) {
        const party = this.partyById(partyId);
        return party !== null && party.isSolo ? null : party;
    }

    // board path ship id = partyId; invite path ship id = int64(int32(partyId low 32 bits))
    partyByShipId(shipId) {
        const ship = BigInt.asUintN(64, BigInt(shipId));
        for (const party of this.partyByLeader.values()) {
            const partyId = BigInt(party.partyId);
            if (ship === partyId || ship === BigInt.asUintN(64, BigInt.asIntN(32, partyId & 0xFFFFFFFFn))) return party;
        }
        return null;
    }

    isAlive(party) {
        return this.partyById(party.partyId) === party;
    }

    recruitingShipsOfQuest(questId) {
        return [...this.partyByLeader.values()].filter((party) => party.ship !== null && party.ship.questId === questId
            && party.shipState < PartyTopic.SHIP_STATE_STARTED);
    }

    recruitingShips() {
        return [...this.partyByLeader.values()].filter((party) => party.ship !== null && party.shipState < PartyTopic.SHIP_STATE_STARTED);
    }

    static SHIP_STATE_STARTED = 4;

    invite(charId, partyId) {
        this.pendingInvites.set(charId, partyId);
    }

    forgetInvite(charId) {
        this.pendingInvites.delete(charId);
    }

    openParty(partyId, leaderCharId, { isSolo, title, capacity, info }) {
        const party = {
            partyId, isSolo, title, capacity, flowState: PartyTopic.NO_FLOW_STATE, partyState: PartyTopic.PARTY_STATE.IN_TOWN, shipState: PartyTopic.NO_SHIP_STATE, info, ship: null,
            members: [PartyTopic._newMember(leaderCharId, PartyTopic.LEADER_SLOT, PartyTopic.LEADER_READY)], shipRoster: [], last1062: null,
            hostId: null, keys: new Map(), hostLeave: null, userDs: null, win: null, retry: null,
            blessPlacements: new Map(), battleRevives: PartyTopic._newBattleRevives(), flowRestart: null, stayersParty: null,
        };
        this.removeSoloPartyOf(leaderCharId);
        this.partyByLeader.set(leaderCharId, party);
        this.leaderByParty.set(partyId, leaderCharId);
        this._joinParty(partyId, leaderCharId);
        this._transition(party, isSolo ? "solo party opened" : "party opened", { flowState: PartyTopic.FLOW_STATE.IN_TOWN }, []);
        return party;
    }

    // slot = lowest free slot number
    addMember(party, charId) {
        this.removeSoloPartyOf(charId);
        const used = new Set(party.members.map((member) => member.slot));
        let slot = 0;
        while (used.has(slot)) slot += 1;
        const joiner = PartyTopic._newMember(charId, slot, PartyTopic.NOT_READY);
        party.members.push(joiner);
        this._transition(party, `${charId} joined at slot ${slot}`, {}, party.members.map(member => [member, { isLoaded: false }]));
        this._joinParty(party.partyId, charId);
    }

    setReady(party, charId, ready) {
        party.members.find((member) => member.charId === charId).ready = ready;
    }

    setCoreBoostUse(party, charId, coreBoostUse) {
        party.members.find((member) => member.charId === charId).coreBoostUse = coreBoostUse;
    }

    setBoardingKey(party, charId, key) {
        party.keys.set(charId, key);
    }

    memberLoaded(party, charId) {
        this._transition(party, "battle loaded", {}, [[party.members.find(member => member.charId === charId), { isLoaded: true }]]);
    }

    openShip(party, { title, ship, shipFlag, infoWords }) {
        party.title = title;
        party.ship = ship;
        party.info.iFlag1 = shipFlag;
        party.info.words = infoWords;
        party.info.flag3 = ship.isPracticeMode === 1 ? PartyTopic.PRACTICE_INFO_FLAG : PartyTopic.NO_PRACTICE_INFO_FLAG;
        this._transition(party, `ship of ${ship.questId} opened`, {
            flowState: PartyTopic.FLOW_STATE.SHIP_OPEN, partyState: PartyTopic.PARTY_STATE.IN_TOWN_WITH_SHIP, shipState: PartyTopic.SHIP_STATE.OPENED,
        }, []);
        party.shipRoster = party.members.map((member) => member.charId);
    }

    boardHost(party, hostId) {
        party.hostId = hostId;
        this._transition(party, `the leader boarded, host ${hostId}`, {
            flowState: PartyTopic.FLOW_STATE.ON_SHIP, partyState: PartyTopic.PARTY_STATE.IN_SHIP, shipState: Math.max(party.shipState, PartyTopic.SHIP_STATE.HOST_ON_BOARD),
        }, [[party.members[0], { state: PartyTopic.MEMBER_STATE.SHIP }]]);
    }

    joinShip(party) {
        this._transition(party, "a member on board", { shipState: Math.max(party.shipState, PartyTopic.SHIP_STATE.MEMBER_ON_BOARD) }, []);
    }

    boardMember(party, member) {
        this._transition(party, "boarded", {}, [[member, { state: PartyTopic.MEMBER_STATE.SHIP }]]);
        if (!party.shipRoster.includes(member.charId)) party.shipRoster.push(member.charId);
        this.joinShip(party);
    }

    _startStates(party, why) {
        this._transition(party, why, { flowState: PartyTopic.FLOW_STATE.STARTING, partyState: PartyTopic.PARTY_STATE.STARTING, shipState: PartyTopic.SHIP_STATE.STARTED },
            party.members.map(member => [member, { isLoaded: false, isAbandoned: false }]));
    }

    startShip(party, userDsEntityIdText) {
        this._startStates(party, "ship started with its userDS");
        this.endLeaveWithHostWait(party);
        party.battleRevives = PartyTopic._newBattleRevives();
        party.flowRestart = null;
        party.userDs = { entityIdText: userDsEntityIdText, hostId: null, isGameStarted: false };
        party.win = null;
        party.retry = null;
    }

    // a ship the leader's game hosts (no userDS): started, no relay to wait for
    startHostedShip(party) {
        this._startStates(party, "ship started, the leader's game hosts it");
        this.endLeaveWithHostWait(party);
        party.battleRevives = PartyTopic._newBattleRevives();
        party.flowRestart = null;
        party.userDs = null;
        party.win = null;
        party.retry = null;
    }

    isHostedShipStarted(party) {
        return party.shipState === PartyTopic.SHIP_STATE.STARTED && party.userDs === null;
    }

    enterBattle(party, member) {
        const flowChange = party.flowState === PartyTopic.FLOW_STATE.STARTING ? { flowState: PartyTopic.FLOW_STATE.IN_BATTLE } : {};
        this._transition(party, "entered the battle", { ...flowChange, partyState: PartyTopic.PARTY_STATE.IN_GAME }, [[member, { state: PartyTopic.MEMBER_STATE.BATTLE }]]);
    }

    keepShipRecord(party, record) {
        party.last1062 = record;
    }

    userDsRegistered(party, hostId) {
        party.userDs.hostId = hostId;
    }

    gameStarted(party) {
        party.userDs.isGameStarted = true;
    }

    // the won battle's settlement state, opened by its first battle result
    winOf(party) {
        if (party.win === null) {
            party.win = { reportedSlots: new Set(), corePickedSlots: new Set(), isKillAnswered: false, isRewardPhaseSet: false, plans: new Map() };
            party.battleRevives = PartyTopic._newBattleRevives();
            party.flowRestart = null;
            this._transition(party, "first battle result", { flowState: PartyTopic.FLOW_STATE.WON }, []);
        }
        return party.win;
    }

    battleResultReported(win, slot) {
        win.reportedSlots.add(slot);
    }

    // plan null: the member was offline
    settlementPlanned(win, slot, charId, plan) {
        win.plans.set(slot, { charId, plan });
    }

    rewardPhaseSet(win) {
        win.isRewardPhaseSet = true;
    }

    corePicked(party, slot) {
        this.winOf(party).corePickedSlots.add(slot);
    }

    killAnswered(win) {
        win.isKillAnswered = true;
    }

    // the leader is ready, every other member has not voted
    openRetry(party, readyState, notVoted) {
        party.retry = { readyStates: new Map(party.members.map(member => [member.charId, member === party.members[0] ? readyState : notVoted])), isMoved: false, reloaded: new Set(), isBoarded: false };
        this._transition(party, "the leader asked to retry", { flowState: PartyTopic.FLOW_STATE.RETRY_VOTING }, []);
    }

    voteRetry(party, charId, readyState) {
        party.retry.readyStates.set(charId, readyState);
    }

    // the ship of the same quest is not open yet
    moveIntoRetryShip(party) {
        this._transition(party, "moved into the retry's new ship", {
            flowState: PartyTopic.FLOW_STATE.RETRY_MOVED, partyState: PartyTopic.PARTY_STATE.IN_TOWN, shipState: PartyTopic.NO_SHIP_STATE,
        }, party.members.map(member => [member, { state: PartyTopic.MEMBER_STATE.TOWN, isLoaded: false, isAbandoned: false }]));
        party.shipRoster = [];
        party.last1062 = null;
        party.hostId = null;
        party.keys.clear();
        this.endLeaveWithHostWait(party);
        party.userDs = null;
        party.win = null;
        party.battleRevives = PartyTopic._newBattleRevives();
        party.flowRestart = null;
        party.retry.isMoved = true;
    }

    // true once every member's reload is done
    retryReloaded(party, charId) {
        party.retry.reloaded.add(charId);
        return party.members.every(member => party.retry.reloaded.has(member.charId));
    }

    retryBoarded(party) {
        party.retry.isBoarded = true;
    }

    // an empty list takes them back
    placeBlessTokens(party, charId, tokens) {
        if (tokens.length === 0) party.blessPlacements.delete(charId);
        else party.blessPlacements.set(charId, tokens);
    }

    placedBlessTokensOf(party, charId) {
        return party.blessPlacements.has(charId) ? party.blessPlacements.get(charId) : [];
    }

    // the leader alone ready
    backToTown(party, leader) {
        this._transition(party, "back to the dock", {
            flowState: PartyTopic.FLOW_STATE.IN_TOWN, partyState: PartyTopic.PARTY_STATE.IN_TOWN, shipState: PartyTopic.NO_SHIP_STATE,
        }, party.members.map(member => [member, { state: PartyTopic.MEMBER_STATE.TOWN, isLoaded: false, isAbandoned: false }]));
        party.ship = null;
        if (!party.isSolo) party.info.flag3 = PartyTopic.NO_PRACTICE_INFO_FLAG;
        party.blessPlacements.clear();
        party.shipRoster = [];
        party.last1062 = null;
        party.hostId = null;
        party.keys.clear();
        this.endLeaveWithHostWait(party);
        party.userDs = null;
        party.win = null;
        party.battleRevives = PartyTopic._newBattleRevives();
        party.flowRestart = null;
        party.retry = null;
        for (const member of party.members) member.ready = member === leader ? PartyTopic.LEADER_READY : PartyTopic.NOT_READY;
    }

    abandonBattle(party, charId) {
        const member = party.members.find(candidate => candidate.charId === charId);
        const flowChange = member === party.members[0] ? { flowState: PartyTopic.FLOW_STATE.ABANDONING } : {};
        this._transition(party, "gave the battle up", flowChange, [[member, { isAbandoned: true }]]);
        this.clearDown(party, charId);
    }

    /**
     * the leader's abandon wait ended with members staying in the battle: the party splits in two by cloning its props. The stayers keep the
     * party and its id (their order, the first leading, slot = its place; no userDS: the next flow's host is their new leader); the leader and
     * the members who left with it go on in the clone under newPartyId, which holds the stayers' party until the leader goes back
     * (takeStayersParty)
     * @returns {object} the leader's party
     */
    splitAtLeaderAbandon(party, stayerCharIds, newPartyId, wasUserDs) {
        const isStayer = charId => stayerCharIds.includes(charId);
        const isLeaving = charId => !isStayer(charId);
        const only = (map, keep) => new Map([...map].filter(([charId]) => keep(charId)));
        const leaderCharId = party.members[0].charId;
        const leaderParty = {
            ...party, partyId: newPartyId, info: { ...party.info, words: [...party.info.words] }, ship: { ...party.ship },
            members: party.members.filter(member => isLeaving(member.charId)), shipRoster: party.shipRoster.filter(isLeaving),
            keys: only(party.keys, isLeaving), blessPlacements: only(party.blessPlacements, isLeaving),
            battleRevives: { rules: party.battleRevives.rules, members: only(party.battleRevives.members, isLeaving), featherRevives: only(party.battleRevives.featherRevives, isLeaving) },
            hostLeave: null, flowRestart: null, stayersParty: party,
        };
        party.members = party.members.filter(member => isStayer(member.charId));
        party.members.forEach((member, place) => { member.slot = place; });
        party.shipRoster = party.shipRoster.filter(isStayer);
        party.keys = only(party.keys, isStayer);
        party.blessPlacements = only(party.blessPlacements, isStayer);
        party.battleRevives = { rules: party.battleRevives.rules, members: only(party.battleRevives.members, isStayer), featherRevives: only(party.battleRevives.featherRevives, isStayer) };
        party.userDs = null;
        party.flowRestart = { charIds: new Set(stayerCharIds), isPushed: false, wasUserDs };
        party.stayersParty = null;
        this.partyByLeader.set(party.members[0].charId, party);
        this.leaderByParty.set(String(party.partyId), party.members[0].charId);
        this.partyByLeader.set(leaderCharId, leaderParty);
        this.leaderByParty.set(String(newPartyId), leaderCharId);
        for (const member of leaderParty.members) {
            this._leaveParty(party.partyId, member.charId);
            this._joinParty(newPartyId, member.charId);
        }
        this._transition(party, `its leader ${leaderCharId} gave the battle up, ${party.members[0].charId} leads the members who stayed`, { flowState: PartyTopic.FLOW_STATE.IN_BATTLE }, []);
        return leaderParty;
    }

    /**
     * a member other than the leader gave the battle up: it splits off alone into a clone of the party's props under newPartyId (leading it,
     * slot 0, no userDS); the others keep the party
     * @returns {object} the member's party
     */
    uncheckedSplitOffMember(party, charId, newPartyId) {
        const isMoving = candidate => candidate === charId;
        const isStaying = candidate => candidate !== charId;
        const only = (map, keep) => new Map([...map].filter(([candidate]) => keep(candidate)));
        const member = party.members.find(candidate => candidate.charId === charId);
        member.slot = PartyTopic.LEADER_SLOT;
        const memberParty = {
            ...party, partyId: newPartyId, info: { ...party.info, words: [...party.info.words] }, ship: { ...party.ship },
            members: [member], shipRoster: party.shipRoster.filter(isMoving), keys: only(party.keys, isMoving), blessPlacements: only(party.blessPlacements, isMoving),
            battleRevives: { rules: party.battleRevives.rules, members: only(party.battleRevives.members, isMoving), featherRevives: only(party.battleRevives.featherRevives, isMoving) },
            hostLeave: null, userDs: null, flowRestart: null, stayersParty: null,
        };
        party.members = party.members.filter(candidate => isStaying(candidate.charId));
        party.shipRoster = party.shipRoster.filter(isStaying);
        party.keys = only(party.keys, isStaying);
        party.blessPlacements = only(party.blessPlacements, isStaying);
        party.battleRevives = { rules: party.battleRevives.rules, members: only(party.battleRevives.members, isStaying), featherRevives: only(party.battleRevives.featherRevives, isStaying) };
        party.flowRestart?.charIds.delete(charId);
        this._leaveParty(party.partyId, charId);
        this.partyByLeader.set(charId, memberParty);
        this.leaderByParty.set(String(newPartyId), charId);
        this._joinParty(newPartyId, charId);
        return memberParty;
    }

    // the stayers' party of the leader's party once, null without one
    takeStayersParty(party) {
        const stayersParty = party.stayersParty;
        party.stayersParty = null;
        return stayersParty;
    }

    /** @returns {string[]} the members of a stayers' party waiting for their flow end, none once pushed */
    flowRestartMembersOf(party) {
        const restart = party.flowRestart;
        return restart === null || restart.isPushed ? [] : [...restart.charIds];
    }

    flowRestartPushed(party) {
        party.flowRestart.isPushed = true;
    }

    isInFlowRestart(party, charId) {
        return party !== null && party.flowRestart !== null && party.flowRestart.isPushed && party.flowRestart.charIds.has(charId);
    }

    static _newBattleRevives() {
        return { rules: null, members: new Map(), featherRevives: new Map() };
    }

    _reviveMember(party, charId) {
        if (!party.battleRevives.members.has(charId)) party.battleRevives.members.set(charId, { downAt: null, revivesUsed: 0 });
        return party.battleRevives.members.get(charId);
    }

    /** @param {object} party @param {object} rules QuestReviveRuleTable of the battle's quest difficulty */
    setReviveRules(party, rules) {
        party.battleRevives.rules = rules;
    }

    // null until read
    reviveRulesOf(party) {
        return party.battleRevives.rules;
    }

    // a member went down in the battle at nowMs; one down already keeps its time
    markDown(party, charId, nowMs) {
        const member = this._reviveMember(party, charId);
        if (member.downAt === null) member.downAt = nowMs;
    }

    // a member is up again without a revive of the server's (its own client saw it revived), or out of the battle
    clearDown(party, charId) {
        if (party.battleRevives.members.has(charId)) party.battleRevives.members.get(charId).downAt = null;
    }

    // the server revived a member: up again; a counted revive is one revive more
    revived(party, charId, isCounted) {
        const member = this._reviveMember(party, charId);
        member.downAt = null;
        if (isCounted) member.revivesUsed += 1;
    }

    /** @returns {{ downAt: number | null, revivesUsed: number }} the member's revive state in the battle */
    reviveStateOf(party, charId) {
        return { ...this._reviveMember(party, charId) };
    }

    // a guild feather of casterCharId revived the member
    featherRevived(party, charId, featherClass, casterCharId) {
        this.revived(party, charId, false);
        party.battleRevives.featherRevives.set(charId, { featherClass, casterCharId });
    }

    // the last guild feather that revived the member in this battle, null without one
    featherReviveOf(party, charId) {
        return party.battleRevives.featherRevives.has(charId) ? party.battleRevives.featherRevives.get(charId) : null;
    }

    // the members in waitedCharIds are asked to leave with the leader; the leader waits until every one of them answered
    waitForLeaveWithHost(party, waitedCharIds) {
        this.endLeaveWithHostWait(party);
        party.hostLeave = { waited: new Set(waitedCharIds), answered: new Map() };
    }

    // true once every waited member answered
    answerLeaveWithHost(party, charId, leaveWithHost) {
        party.hostLeave.answered.set(charId, leaveWithHost);
        return [...party.hostLeave.waited].every(waitedCharId => party.hostLeave.answered.has(waitedCharId));
    }

    // true once every member still waited answered
    stopWaitingFor(party, charId) {
        party.hostLeave.waited.delete(charId);
        party.hostLeave.answered.delete(charId);
        return [...party.hostLeave.waited].every(waitedCharId => party.hostLeave.answered.has(waitedCharId));
    }

    // returns the ended wait, null without one
    endLeaveWithHostWait(party) {
        const hostLeave = party.hostLeave;
        if (hostLeave === null) return null;
        party.hostLeave = null;
        return hostLeave;
    }

    // a member other than the leader
    removeMember(party, charId) {
        party.battleRevives.members.delete(charId);
        party.flowRestart?.charIds.delete(charId);
        party.members = party.members.filter((member) => member.charId !== charId);
        party.shipRoster = party.shipRoster.filter((id) => id !== charId);
        this._leaveParty(party.partyId, charId);
    }

    renumber(party, newPartyId) {
        this._endPartyId(party);
        this.leaderByParty.delete(party.partyId);
        this._leavePartySubject(party);
        party.partyId = newPartyId;
        this.leaderByParty.set(newPartyId, party.members[0].charId);
        for (const member of party.members) this._joinParty(newPartyId, member.charId);
    }

    remove(party) {
        this.endLeaveWithHostWait(party);
        this.partyByLeader.delete(party.members[0].charId);
        this.leaderByParty.delete(party.partyId);
        this._leavePartySubject(party);
        this._endPartyId(party);
    }

    _leavePartySubject(party) {
        for (const member of party.members) this._leaveParty(party.partyId, member.charId);
    }

    removeSoloPartyOf(charId) {
        const party = this.partyOf(charId);
        if (party !== null && party.isSolo) this.remove(party);
    }
}
