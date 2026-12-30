import { CharHandler } from "../../Handlers/CharHandler.js";
import { PartyHandler } from "../../Handlers/PartyHandler.js";
import { RewardHandler } from "../../Handlers/RewardHandler.js";
import { ActivityPeriodHandler } from "../../Handlers/ActivityPeriodHandler.js";
import { VendingBattleActivity } from "../../Models/Activity/Battle/VendingBattleActivity.js";
import { EventNotifyBoard } from "../../Models/Activity/EventNotifyBoard.js";
/** @import { CharRepo } from "../../Repos/Char/CharRepo.js" */
/** @import { Db3Repo } from "../../Repos/Db3/Db3Repo.js" */
import { ItemGrants } from "../../Models/Item/ItemGrants.js";
import { ItemHandler } from "../../Handlers/ItemHandler.js";
import { MailHandler } from "../../Handlers/MailHandler.js";
import { DialogHandler } from "../../Handlers/DialogHandler.js";
import { UserHandler } from "../../Handlers/UserHandler.js";
/** @import { Trans } from "../../Repos/Db/Db.js" */
/** @import { ItemRepo } from "../../Repos/Item/ItemRepo.js" */
/** @import { InventoryRowTable } from "../../Repos/Item/Tables/InventoryRowTable.js" */
import { CharacterRows } from "../../Models/Char/CharacterRows.js";
import { OwnedPets } from "../../Models/Pets/OwnedPets.js";
import { ItemRows } from "../../Models/Item/ItemRows.js";
import { ReviveEffectsModel } from "../../Models/Item/ReviveEffectsModel.js";
import { TagManager } from "../../Models/TagManager.js";
import { PartyRequests } from "../../Models/Party/PartyRequests.js";
import { EXPEDITION_STAGE } from "../../Models/Expedition/ExpeditionStage.js";
import { WinRewards } from "../../Models/Expedition/WinRewards.js";
import { MicroPlayTopic } from "../../Topics/Coord/MicroPlayTopic.js";
import { PartyTopic } from "../../Topics/Party/PartyTopic.js";
import { WorldTopic } from "../../Topics/World/WorldTopic.js";
import { MicroPlayWire } from "../../Models/Wires/MicroPlayWire.js";
import { WorldWire } from "../../Models/Wires/WorldWire.js";
import { characterIdHex, tableCharId } from "../../Models/Char/Ids.js";
import { QuickSlots } from "../../Models/Char/QuickSlots.js";
import { CoreQuests } from "../../Models/Quest/CoreQuests.js";
import { CareMark } from "../../Models/User/CareMark.js";
import { ReviveEffects } from "../../Models/Tags/ReviveEffects.js";
import { BattleRevives } from "../../Models/Party/BattleRevives.js";
import { ItemUse } from "../../Models/Item/ItemUse.js";
import { QuestPracticeMode } from "../../Models/Expedition/QuestPracticeMode.js";
import { BlessSailing } from "../../Models/Expedition/BlessSailing.js";
import { CoreBoost } from "../../Models/Expedition/CoreBoost.js";
import { SkillUsedEv } from "../Sch/Evs/SkillUsedEv.js";
import { BattleCompletedEv } from "../Sch/Evs/BattleCompletedEv.js";

const { PARTY_STATE, MEMBER_STATE } = PartyTopic;
const REJECT_REASON = 5;
const FATIGUE_ENOUGH_KEY = "GameUI_Heroes_Fatigue_Enough";

/*
 * Party flows between real logged-in sessions. Every answer goes to the asking session
 * and to the other members (pushed on their world legs). 3+
 * members and the leader leaving a 3+ party follow the 2-member rules.
 * The members ride the quest flow (session.expedition,
 * PartyTopic.expeditionPartyIdOf = the party id); entering the battle (battle loaded + userDS joined) puts a member in the fighting stage.
 * Not done: guild feather; devotion stamps of a feather; drops (the drop table is not in db3);
 * recruiting / invite failures.
 */
// World leg (:27015) during an expedition (from the join until the world connection ends or the next join): the quest flow
// answers first; a question it does not take (null) goes on to the other services. Every quest with a battle (BattleRepo) runs
// the same flow; a quest without one has no flow.
export class BattleService {
    static QUEST_KEY_FORM = /^[A-Za-z0-9_]{1,80}$/;
    static SOLO_SLOT = 0;
    static SOLO_PLAYER_COUNT = 1;
    static START_AFTER_USER_DS_BOARD_MS = 500;
    static USE_SKILL_COMMAND = "use_skill";
    static GOAL_REPORT_COMMANDS = Object.freeze(["status_effect_count", "hit_count"]);
    static OWN_ANIMATION_REPORT = 0;
    static KILL_EVENT = "kill";
    static ARMOR_BROKEN_EVENT = "armorbroken";
    static VILLAGE_SUPPORT_WIN_COMMAND = "assignment_win";
    static VILLAGE_SUPPORT_LOSE_GOAL = "assignment_lose";
    static PLAYER_DEAD_GOAL = "player_dead";
    static VILLAGE_SUPPORT_COMPLETION_AFTER_WIN_MS = 15020;
    static GOAL_ACHIEVED = 1;
    static GOAL_FLAG = 0;
    static PARTY_GOAL_ACTOR = "";
    static REJOIN_CURRENT_QUEST = "";
    static REWARD_PHASE_AFTER_BATTLE_RESULT_MS = 15040;
    static ABANDON_EFFECTS_ROUTE = Object.freeze({ OWN: "OWN", RELAY: "RELAY", LEADER: "LEADER", NONE: "NONE" });
    // how a battle was given up: ALONE (with the result notice) and MEMBER (a member giving up while the battle goes on, or leaving with its
    // leader) answer everything at the abandon; PRACTICE (a solo practice fight), AFTER_LEAVE_WAIT (the leader once its leave wait ended) and
    // FLOW_RESTART_CLOSE (a member alone in the next flow of a battle its leader gave up) answer the rest on the close asks that follow
    static ABANDON_FORM = Object.freeze({ ALONE: "ALONE", MEMBER: "MEMBER", PRACTICE: "PRACTICE", AFTER_LEAVE_WAIT: "AFTER_LEAVE_WAIT", FLOW_RESTART_CLOSE: "FLOW_RESTART_CLOSE" });
    static ABANDON_CLOSE_FORMS = Object.freeze([BattleService.ABANDON_FORM.PRACTICE, BattleService.ABANDON_FORM.AFTER_LEAVE_WAIT, BattleService.ABANDON_FORM.FLOW_RESTART_CLOSE]);
    static RETRY_MOVE_AFTER_REJOIN_MS = 1030;
    static NO_PARTY_TEXT = "-";
    static UNKNOWN_QUEST_TEXT = "unknown";
    static NO_TITLE = "";
    static NO_HOST_ID = 0;
    static NO_TITLE_EVENT = Object.freeze({ counts: [], questKey: null });
    // the settlement takes no activity part: the activities follow a won battle through the scheduler (BattleCompletedEv)
    static NO_ACTIVITY_REWARD_MODIFIERS = Object.freeze([]);

    // userDsRelayPort = the port the leader's tunnel dials (Program.PORT.USER_DS)
    // evQueue = the scheduler's event queue (EvQueue) the flows raise their events into
    constructor({ logger, runtime, worldTopic, partyTopic, microPlayTopic, userDsTopic, itemIdTopic, userDsRelayPort, db, battleRepo, userRepo, charRepo, itemRepo, shareRepo, eventRepo, db3Repo, activityRepo, evQueue }) {
        this._logger = logger;
        this._runtime = runtime;
        this._worldTopic = worldTopic;
        this._partyTopic = partyTopic;
        this._microPlayTopic = microPlayTopic;
        this._userDsTopic = userDsTopic;
        this._itemIdTopic = itemIdTopic;
        this._userDsRelayPort = userDsRelayPort;
        this._db = db;
        this._battleRepo = battleRepo;
        this._userRepo = userRepo;
        this._charRepo = charRepo;
        this._itemRepo = itemRepo;
        this._shareRepo = shareRepo;
        this._eventRepo = eventRepo;
        this._db3Repo = db3Repo;
        this._activityRepo = activityRepo;
        this._evQueue = evQueue;
        this._villageSupportWinAtOfSn = new Map();
        worldTopic.onCharOffline((charId, sn) => microPlayTopic.forgetSoloTickets(sn));
        worldTopic.onCharOffline((charId) => partyTopic.forgetInvite(charId));
        worldTopic.onCharOffline((charId, sn) => this.leavePartyOfOfflineChar(charId, sn));
    }

    /** what the char's weapon's highest pickable effect comes from (its looks carry it) @param {bigint} charId */
    async _weaponEffectBasisAsync(charId) {
        return CharHandler.weaponEffectBasisAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, charId);
    }

    async _crystalStateAsync(charId) {
        return CharHandler.crystalStateAsync(this._itemRepo, this._db3Repo, charId);
    }

    /**
     * @param {string} sn
     * @param {number[]} questIndexes
     */
    async pushQuestBoardAsync(sn, questIndexes) {
        const Tag = TagManager.QuestBoard;
        const code = TagManager.tagOf(Tag);
        try {
            const shipQuestKeys = this._partyTopic.recruitingShips().map(party => party.ship.questId);

            this._worldTopic.pushWorld(sn, [Tag.serialize(questIndexes, await this._db3Repo.selectQuestsAsync(), shipQuestKeys)], String(code));
        } catch (error) {
            this._logger.logError(`quest board of sn=${sn} failed`, error);
        }
    }

    /** @param {object | null | undefined} party @param {Buffer} body */
    logRelayQuestion(party, body) {
        const text = body.subarray(16).toString("latin1").replace(/[^ -~]+/g, ".");
        const partyText = party === null || party === undefined ? BattleService.NO_PARTY_TEXT : party.partyId;
        this._logger.log(`userDS relay <- ${WorldWire.requestToken(body)}:${body.length}B party ${partyText} "${text.slice(0, 160)}" -> no answer`);
    }

    // the arguments of LaunchShip.dossier after the boarding, for LaunchShip and MemberDossier
    async _dossierTablesAsync(charId, now) {
        return CharHandler.battleDossierTablesAsync({ charRepo: this._charRepo, itemRepo: this._itemRepo, shareRepo: this._shareRepo, db3Repo: this._db3Repo }, charId, now);
    }

    // boarding = { slot, key }
    async _launchShipAsync(charId, questKey, practiceEcho, isPracticeDossier, boarding, now) {
        return TagManager.LaunchShip.serialize(questKey, practiceEcho, isPracticeDossier, boarding, ...await this._dossierTablesAsync(charId, now));
    }

    async _memberDossierAsync(party, member, now) {
        const LaunchShip = TagManager.LaunchShip;
        const MemberDossier = TagManager.MemberDossier;
        const boarding = { slot: member.slot, key: this._boardingKey(party, member.charId) };
        return MemberDossier.serialize(member.slot, LaunchShip.shipDossier(BattleService._isPracticeShipDossier(party.ship), boarding, ...await this._dossierTablesAsync(tableCharId(member.charId), now)));
    }

    takes(sn, token, isPartyExpeditionChoice, isRetryChoice) {
        if (!PartyRequests.isPartyToken(token)) return false;
        const session = this._worldTopic.session(sn);
        const { charId } = session;
        if (charId === null) return false;
        if (PartyRequests.isReloadToken(token)) return session.isReloadingAfterPartyMove || (token === PartyRequests.TOKEN.RELOAD_RECORD && this._partyTopic.isInFlowRestart(this._partyTopic.partyOf(charId), charId));
        const party = this._partyTopic.formedPartyOf(charId);
        const T = PartyRequests.TOKEN;
        if (token === T.BATTLE_SET_QUICK_SLOT) return party !== null && this._userDsTopic.hasRelay(party.partyId) && PartyHandler.isMemberInBattle(party, charId);
        if (token === T.REGISTER_SERVER || token === T.LEAVE) return party !== null;
        if (token === T.USE_REVIVE_ITEM) return party !== null && party.members.length > 1;
        if (token === T.EXPEDITION_CHOICE) {
            if (isRetryChoice === true) return PartyHandler.retriesAsParty(party, charId);
            return isPartyExpeditionChoice && PartyHandler.choosesExpeditionForParty(party, charId) && !(PartyHandler.hasGivenBattleUp(party, charId) && party.members.length === 1);
        }
        return true;
    }

    /** @param {string} charId @param {string} sn */
    leavePartyOfOfflineChar(charId, sn) {
        const party = this._partyTopic.formedPartyOf(charId);
        this._partyTopic.removeSoloPartyOf(charId);
        this._worldTopic.session(sn).endExpedition();
        this._partyTopic.endExpeditionParty(charId);
        if (party === null) return;
        this._logger.log(`state: ${charId} offline -> leaves party ${party.partyId}`);
        this._leaveOfOfflineCharAsync(charId);
    }

    async _leaveOfOfflineCharAsync(charId) {
        try {
            await this._pushStayersFlowEndOfLeaderAsync(charId);
            await PartyHandler.leaveAsync(this._handlerDeps(), charId);
        } catch (error) {
            this._logger.logError(`leave of offline ${charId} failed`, error);
        }
    }

    _session(charId) {
        const sn = this._worldTopic.snOfChar(charId);
        if (sn === null) throw new Error(`party member ${charId} has no session`);
        return this._worldTopic.session(sn);
    }

    _handlerDeps() {
        return {
            logger: this._logger, runtime: this._runtime, worldTopic: this._worldTopic, partyTopic: this._partyTopic, charRepo: this._charRepo, db3Repo: this._db3Repo,
            heroPathStatusEffectsAsync: charId => this._heroPathStatusEffectsAsync(charId),
        };
    }

    _randomWord() {
        return this._runtime.randomBytes(4).readUInt32BE(0);
    }

    _playerOwner(charId) {
        return MicroPlayTopic.playerOwner(charId, this._worldTopic.snOfChar(charId));
    }

    // its BoardingHost and its LaunchShip carry the same key
    _newBoardingKey(party, charId) {
        this._partyTopic.setBoardingKey(party, charId, this._runtime.randomInt(0, TagManager.LaunchShip.BOARDING_KEY_LIMIT));
        return party.keys.get(charId);
    }

    _boardingKey(party, charId) {
        return party.keys.has(charId) ? party.keys.get(charId) : this._newBoardingKey(party, charId);
    }

    _rideQuest(charId, party, stage) {
        const practice = BattleService.newPractice(party.ship.practiceHp, party.ship.practicePhase);
        const blessTokensToUse = PartyHandler.rideShipQuest(this._worldTopic, this._partyTopic, party, charId, stage, practice);
        if (stage === EXPEDITION_STAGE.JOINED) this._logger.log(`party stone placement ask: the bless stones of ${charId} on the ship of party ${party.partyId} = its placed ones (${blessTokensToUse.length}), none is placed on a party ship`);
    }

    /**
     * a practice fight (isPracticeMode): its HP percent and phase
     * @param {number} practiceHpPercent @param {number} practicePhaseIndex
     */
    static newPractice(practiceHpPercent, practicePhaseIndex) {
        return { practiceHpPercent, practicePhaseIndex };
    }

    /**
     * the solo departure's options the Party and Ship records echo
     * @param {string} sn
     * @param {{ difficulty?: number, isPracticeMode: boolean, practice: { practiceHpPercent: number, practicePhaseIndex: number } | null }} expedition
     */
    _soloDeparture(sn, { difficulty, isPracticeMode, practice }) {
        const Ship = TagManager.Ship;
        if (difficulty === undefined || difficulty === null) this._logger.log(`state: expedition of sn=${sn} has no difficulty -> the solo ship's ${Ship.SOLO_SHIP.difficulty}`);
        return {
            difficulty: difficulty === undefined || difficulty === null ? Ship.SOLO_SHIP.difficulty : difficulty,
            isPracticeMode: isPracticeMode === true,
            practiceHpPercent: practice === null || practice === undefined ? Ship.SOLO_SHIP.practiceHp : practice.practiceHpPercent,
            practicePhaseIndex: practice === null || practice === undefined ? Ship.SOLO_SHIP.practicePhase : practice.practicePhaseIndex,
        };
    }

    /** @param {string} sn @param {{ title?: string }} expedition */
    _soloTitle(sn, { title }) {
        if (title !== undefined && title !== null) return title;
        this._logger.log(`state: expedition of sn=${sn} has no title -> the empty title`);
        return BattleService.NO_TITLE;
    }

    _mint(leaderCharId, { title, capacity, info }) {
        return this._partyTopic.openParty(this._runtime.nowDotNetTicksText(), leaderCharId, { isSolo: false, title, capacity, info });
    }

    _registerSoloParty(session) {
        const Party = TagManager.Party;
        const { charId } = session;
        const partyId = this._partyTopic.expeditionPartyIdOf(charId);
        if (this._partyTopic.formedPartyOf(charId) !== null) {
            this._logger.log(`state: ${charId} solo run ${partyId} while in a formed party -> no solo party`);
            return;
        }
        const { isPracticeMode } = session.expedition;
        this._partyTopic.openParty(partyId, charId, { isSolo: true, title: this._soloTitle(session.sn, session.expedition), capacity: Party.SOLO_CAPACITY, info: Party.soloInfo(isPracticeMode) });
        this._logger.log(`state: ${charId} solo run -> solo party ${partyId}`);
    }

    // the leader's tunnel on the relay: the started ship of the leader on that address, else the only started ship whose relay
    // is still free (the relay request carries nothing that names the ship)
    _userDsPartyFor(remoteAddress) {
        const waiting = this._userDsTopic.waitingPartyIds().map((partyId) => ({ partyId, party: this._partyTopic.partyById(partyId) }))
            .filter(({ partyId, party }) => party !== null && String(party.partyId) === partyId).map(({ party }) => party);
        const byAddress = waiting.filter((party) => {
            const leaderSn = this._worldTopic.snOfChar(party.members[0].charId);
            return leaderSn !== null && this._worldTopic.session(leaderSn).worldSocket?.remoteAddress === remoteAddress;
        });
        if (byAddress.length > 0) return byAddress[0];
        return waiting.length === 1 ? waiting[0] : null;
    }

    _endRelayOfEndedPartyId(partyId, relay) {
        if (!this._userDsTopic.endRelay(partyId, relay)) return;
        relay.end();
        this._logger.log(`state: userDS relay of party ${partyId} ended with the party id (no frames)`);
    }

    _pushUserDsClose(party) {
        const relay = this._userDsTopic.relayOf(party.partyId);
        this._pushRelay(party, [TagManager.UserDsClose.serialize()]);
        if (relay !== null) this._userDsTopic.endRelay(party.partyId, relay);
    }

    handleUserDsRelayClosed(party, relay) {
        this._userDsTopic.relayClosed(party.partyId, relay);
    }

    // a packet to a member; an offline member gets nothing
    _pushChar2(charId, frame, code) {
        this._worldTopic.pushChar(charId, [frame], String(code));
    }

    // frames to the party's userDS; none on the relay = dropped
    _pushRelay(party, frames) {
        const relay = this._userDsTopic.relayOf(party.partyId);
        if (relay === null) {
            this._logger.log(`userDS relay -> ${WorldTopic.frameCodes(frames)} of party ${party.partyId} dropped (no relay)`);
            return;
        }
        relay.write(frames);
        this._logger.log(`userDS relay -> ${WorldTopic.frameCodes(frames)} (party ${party.partyId})`);
    }

    _memberOfSlot(party, slot) {
        return party.members.find(member => member.slot === slot) ?? null;
    }

    /**
     * @param {string} sn
     * @param {string} invitedName
     */
    async pushInviteAsync(sn, invitedName) {
        const Tag = TagManager.PartyInvite;
        const code = TagManager.tagOf(Tag);
        try {
            const party = this._partyTopic.formedPartyOf(this._worldTopic.session(sn).charId);
            const invited = await this._charRepo.selectCharOfNameAsync(invitedName);
            const invitedCharId = invited === null ? null : characterIdHex(invited.id);
            const invitedSn = invitedCharId === null ? null : this._worldTopic.snOfChar(invitedCharId);
            if (party === null || invitedSn === null) {
                this._logger.log(`world <- invite of "${invitedName}" without a party or not online -> no answer (sn=${sn})`);
                return;
            }
            const { char_name: leaderName } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, tableCharId(party.members[0].charId)));
            this._partyTopic.invite(invitedCharId, party.partyId);
            this._logger.log(`world <- invite of "${invitedName}" to party ${party.partyId} (sn=${sn})`);

            this._worldTopic.pushWorld(invitedSn, [Tag.serialize(leaderName, BigInt(party.partyId))], String(code));
        } catch (error) {
            this._logger.logError(`invite of sn=${sn} failed`, error);
        }
    }

    /**
     * @param {string} sn
     * @param {bigint} partyId
     */
    async pushRejectAsync(sn, partyId) {
        const Tag = TagManager.InviteRejected;
        const code = TagManager.tagOf(Tag);
        try {
            const { charId } = this._worldTopic.session(sn);
            const party = this._partyTopic.formedPartyById(partyId);
            this._partyTopic.forgetInvite(charId);
            if (party === null) {
                this._logger.log(`world <- reject of an unknown party -> no answer (sn=${sn})`);
                return;
            }
            const { char_name: charName } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, tableCharId(charId)));

            this._pushChar2(party.members[0].charId, Tag.serialize(charName), code);
        } catch (error) {
            this._logger.logError(`reject of sn=${sn} failed`, error);
        }
    }

    /**
     * @param {string} sn
     * @param {{ senderName: string, text: string, tailFlag: number, tailValue: number }} line
     */
    async pushPartyChatAsync(sn, line) {
        const Tag = TagManager.PartyChat;
        const code = TagManager.tagOf(Tag);
        try {
            const { charId } = this._worldTopic.session(sn);
            const party = this._partyTopic.partyOf(charId);
            if (party === null) {
                this._logger.log(`world <- party chat outside a party -> no answer (sn=${sn})`);
                return;
            }
            const family = await this._userRepo.selectUserFamilyAsync(tableCharId(charId));
            const packet = Tag.serialize(line, family);

            this._worldTopic.pushPartyMembers(party.partyId, () => [{ frames: [packet], label: String(code) }]);
        } catch (error) {
            this._logger.logError(`party chat of sn=${sn} failed`, error);
        }
    }

    /**
     * @param {string} sn
     * @param {string} itemClass
     */
    async pushUseReviveItemAsync(sn, itemClass) {
        const Effects = TagManager.ReviveEffects;
        try {
            const { charId } = this._worldTopic.session(sn);
            const party = this._partyTopic.partyOf(charId);
            const now = this._runtime.nowUnixMs();
            const use = await ItemHandler.planItemUseAsync(this._charRepo, this._itemRepo, this._db3Repo, tableCharId(charId), { kind: ItemUse.KIND.GODDESS, itemClasses: [itemClass], now: BigInt(now), isPracticeMode: this._worldTopic.session(sn).expedition?.isPracticeMode === true });
            if (use.refusal !== undefined) {
                this._logger.logError(`world <- revive item ${itemClass} refused (${use.refusal}) -> no answer (sn=${sn})`);
                return;
            }
            const written = await this._writeItemUseAsync(use, now);
            const titleAnswers = await CharHandler.titleAnswersAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, tableCharId(charId), written.moved, now);
            const { slot } = party.members.find(member => member.charId === charId);
            this._countRevives(party, [charId], BattleRevives.kindOfItem(itemClass), itemClass);

            if (this._userDsTopic.hasRelay(party.partyId)) this._pushRelay(party, [Effects.serialize(slot, itemClass, ReviveEffectsModel.rowsOf(itemClass, [slot]))]);
            this._worldTopic.pushWorld(sn, [await ItemHandler.itemUseRowsAnswerAsync(this._db3Repo, written, this._runtime.nowDotNetTicksText())], String(TagManager.tagOf(TagManager.UpsertItems)));
            if (titleAnswers.length > 0) this._worldTopic.pushWorld(sn, titleAnswers);
        } catch (error) {
            this._logger.logError(`revive item of sn=${sn} failed`, error);
        }
    }

    /**
     * a feather used on a party member named targetName. A guild feather takes the result _guildFeatherDecisionAsync gives: SUCCESS uses one
     * feather, the caster gets ItemUseAnnounce its class, UpsertItems the stack after the use and the success SystemMessage naming the target;
     * each member it revives gets the feather's ReviveEffects on its world lane. Any other result uses nothing: ItemUseAnnounce, UpsertItems one
     * piece fewer, the result's SystemMessage naming the target, UpsertItems the stack as it is (another item: the advanced feather's not-dead
     * message). Outside a party or a feather not held = no answer
     * @param {string} sn @param {{ featherItemUid: bigint, targetName: string }} use
     */
    async pushPartyFeatherUseAsync(sn, { featherItemUid, targetName }) {
        const SystemMessage = TagManager.SystemMessage;
        const { FEATHER_RESULT } = BattleRevives;
        const label = `feather ${featherItemUid} on ${targetName}`;
        try {
            const { charId } = this._worldTopic.session(sn);
            if (charId === null) {
                this._logger.debug?.(`world <- ${label} before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const party = this._partyTopic.partyOf(charId);
            if (party === null) {
                this._logger.log(`world <- ${label} outside a party -> no answer (sn=${sn})`);
                return;
            }
            const held = ItemRows.fromRows(await this._itemRepo.selectHeldItemsAsync(tableCharId(charId)));
            const feather = held.find(item => item.id === featherItemUid) ?? null;
            if (feather === null || feather.val.quantity < 1) {
                this._logger.log(`world <- ${label}: the feather is not held -> no answer (sn=${sn})`);
                return;
            }
            const featherClass = feather.val.item_class_key;
            if (!ReviveEffectsModel.isGuildFeather(featherClass)) {
                this._logger.logError(`world <- ${label}: ${featherClass} is no guild feather -> the not-dead answers, nothing used (sn=${sn})`);
                await this._pushFeatherFailAsync(sn, party, feather, targetName, SystemMessage.ADVANCED_FEATHER_NOT_DEAD);
                return;
            }
            const decision = await this._guildFeatherDecisionAsync(party, featherClass, targetName, this._runtime.nowUnixMs());
            this._logger.log(`guessed: the guild feather's checks in order: no party member of that name = NoSuchCharacter, offline = Offline, not in the battle = NotInMicroPlay, a hardcore quest = HardcoreEnable (advanced) / ThisQuestEnable (highest), alive = NotDead, in the cooltime or past the revive limit = ThisQuestEnable, else Success; the highest feather also revives every other member of the battle down and revivable -> ${decision.result} (sn=${sn})`);
            if (decision.result === FEATHER_RESULT.SUCCESS) await this._pushGuildFeatherReviveAsync(sn, party, charId, feather, decision);
            else await this._pushFeatherFailAsync(sn, party, feather, targetName, BattleRevives.featherKeyOf(featherClass, decision.result));
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * the GM revives the char targetCharId with a guild feather in the name of casterCharId: no feather used, no battle check; a member of a
     * party is marked revived by the feather
     * @param {string} targetCharId @param {string} casterCharId @param {string} featherClass a guild feather
     */
    reviveByGuildFeather(targetCharId, casterCharId, featherClass) {
        const { ReviveEffects } = TagManager;
        const party = this._partyTopic.partyOf(targetCharId);
        if (party !== null) this._partyTopic.featherRevived(party, targetCharId, featherClass, casterCharId);
        this._worldTopic.pushChar(targetCharId, [ReviveEffects.serialGuildFeather(TagManager.tagOf(ReviveEffects), featherClass)]);
        this._logger.log(`gm: ${BattleRevives.GUILD_FEATHER_KIND[featherClass]} revives char ${targetCharId} in the name of char ${casterCharId}, no feather used, no battle check`);
    }

    /**
     * the shared revive of a guild feather's SUCCESS: each member it revives is marked revived by the feather in the caster's name (its revive
     * notice names the caster) and gets the feather's ReviveEffects on its world lane
     * @returns {string[]} the names of the members revived
     */
    _guildFeatherReviveMembers(party, featherClass, casterCharId, { chars, revived }) {
        const { ReviveEffects } = TagManager;
        for (const member of revived) this._partyTopic.featherRevived(party, member.charId, featherClass, casterCharId);
        for (const member of revived) this._worldTopic.pushChar(member.charId, [ReviveEffects.serialGuildFeather(TagManager.tagOf(ReviveEffects), featherClass)]);
        return revived.map(member => chars.get(member.charId).char_name);
    }

    /**
     * the result of a guild feather on the party member named targetName, with the members a SUCCESS revives (the target; the highest feather
     * also every other member in the battle whose down state is DOWN_REVIVABLE)
     * @returns {Promise<{ result: string, chars: Map<string, object>, revived: object[] }>} result = a FEATHER_RESULT
     */
    async _guildFeatherDecisionAsync(party, featherClass, targetName, nowMs) {
        const { FEATHER_RESULT, DOWN_STATE } = BattleRevives;
        const chars = await this._memberChars2Async(party, []);
        const isInBattle = member => PartyHandler.isInShipBattle(party, member.charId) && !member.isAbandoned;
        const target = party.members.find(member => chars.get(member.charId).char_name === targetName) ?? null;
        const failed = result => ({ result, chars, revived: [] });
        if (target === null) return failed(FEATHER_RESULT.NO_SUCH_CHARACTER);
        if (this._worldTopic.snOfChar(target.charId) === null) return failed(FEATHER_RESULT.OFFLINE);
        if (!isInBattle(target)) return failed(FEATHER_RESULT.NOT_IN_MICRO_PLAY);
        const rules = await this._reviveRulesAsync(party);
        if (rules === null) return failed(FEATHER_RESULT.UNKNOWN);
        const downState = this._downStateOf(party, target.charId, rules, nowMs);
        if (downState === null) return failed(FEATHER_RESULT.UNKNOWN);
        const result = BattleRevives.featherResultOf(featherClass, rules.is_hardcore, downState);
        if (result !== FEATHER_RESULT.SUCCESS) return failed(result);
        const others = featherClass !== ReviveEffectsModel.GUILD_HIGHEST_FEATHER ? []
            : party.members.filter(member => member !== target && isInBattle(member) && this._downStateOf(party, member.charId, rules, nowMs) === DOWN_STATE.DOWN_REVIVABLE);
        return { result, chars, revived: [target, ...others] };
    }

    /**
     * the member's down state in its battle (BattleRevives.downStateOf on the battle's data); null = outside the rule, logged
     * @param {object} party @param {string} charId @param {object} rules QuestReviveRuleTable @param {number} nowMs
     */
    _downStateOf(party, charId, rules, nowMs) {
        const member = this._partyTopic.reviveStateOf(party, charId);
        const downState = BattleRevives.downStateOf(rules, member, nowMs);
        this._logger.log(`rule: a down member's revive cooltime (${rules.revive_cooltime_seconds} s) runs from the moment it went down; the goddess revives of the member in this battle count toward the quest's revive count (${rules.revive_count}, -1 = no limit, 0 = none); ${charId}: ${member.revivesUsed} used -> ${downState}`);
        if (downState === null) this._logger.logError(`revive rules of ${rules.quest_key} difficulty ${rules.difficulty}: revive count ${rules.revive_count} is outside -1, 0, N`);
        return downState;
    }

    /** the battle's revive rules, read once per battle; null = its quest difficulty has none, logged @param {object} party */
    async _reviveRulesAsync(party) {
        const known = this._partyTopic.reviveRulesOf(party);
        if (known !== null) return known;
        const leaderSession = this._session(party.members[0].charId);
        if (party.ship === null && leaderSession.expedition === null) {
            this._logger.logError(`party ${party.partyId}: neither a ship nor an expedition -> no revive rules`);
            return null;
        }
        const { questKey, difficulty } = party.ship !== null ? { questKey: party.ship.questId, difficulty: party.ship.difficulty }
            : { questKey: leaderSession.expedition.questKey, difficulty: this._soloDeparture(leaderSession.sn, leaderSession.expedition).difficulty };
        const rules = (await this._db3Repo.selectQuestReviveRulesAsync()).find(row => row.quest_key === questKey && row.difficulty === difficulty) ?? null;
        if (rules === null) {
            this._logger.logError(`party ${party.partyId}: no revive rules of ${questKey} difficulty ${difficulty}`);
            return null;
        }
        this._partyTopic.setReviveRules(party, rules);
        return rules;
    }

    // a guild feather fails: the feather is taken and given back, nothing written
    async _pushFeatherFailAsync(sn, party, feather, targetName, key) {
        const { ItemUseAnnounce, SystemMessage, UpsertItems } = TagManager;
        const rows = await ItemHandler.withEnchantLinesAsync(this._db3Repo, ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync([feather.id])));
        // pieces while the use runs = pieces held - 1
        const taken = rows.map(row => ({ ...row, val: { ...row.val, quantity: feather.val.quantity - 1 } }));
        if (this._isGone2(party, `sn=${sn}`)) return;
        const nowTicks = this._runtime.nowDotNetTicksText();

        this._worldTopic.pushWorld(sn, [
            ItemUseAnnounce.serialize(feather.val.item_class_key),
            UpsertItems.serialize(taken, nowTicks, []),
            SystemMessage.serialize(key, [targetName], SystemMessage.CHAT_KIND),
            UpsertItems.serialize(rows, nowTicks, []),
        ]);
    }

    // a guild feather revives (the client entry): one feather used, the caster's answers, then the shared revive of each member
    async _pushGuildFeatherReviveAsync(sn, party, charId, feather, decision) {
        const { chars, revived } = decision;
        const { ItemUseAnnounce, SystemMessage } = TagManager;
        const featherClass = feather.val.item_class_key;
        const [target] = revived;
        const targetName = chars.get(target.charId).char_name;
        const now = this._runtime.nowUnixMs();
        const isPracticeMode = this._worldTopic.session(sn).expedition?.isPracticeMode === true;
        const planned = await ItemHandler.planItemUseAsync(this._charRepo, this._itemRepo, this._db3Repo, tableCharId(charId), { kind: ItemUse.KIND.GUILD_FEATHER, itemId: feather.id, now: BigInt(now), isPracticeMode });
        if (planned.refusal !== undefined) {
            this._logger.logError(`world <- guild feather ${featherClass} on ${targetName} refused (${planned.refusal}) -> no answer (sn=${sn})`);
            return;
        }
        if (this._isGone2(party, `sn=${sn}`)) return;
        const written = await this._writeItemUseAsync({ ...planned, titleEvent: BattleService.NO_TITLE_EVENT }, now);
        const rowsAnswer = await ItemHandler.itemUseRowsAnswerAsync(this._db3Repo, written, this._runtime.nowDotNetTicksText());
        this._logger.log(`world <- ${BattleRevives.GUILD_FEATHER_KIND[featherClass]} on ${targetName} of party ${party.partyId} -> ${revived.length} member(s) revived, one feather used (sn=${sn})`);

        this._worldTopic.pushWorld(sn, [
            ItemUseAnnounce.serialize(featherClass),
            rowsAnswer,
            SystemMessage.serialize(BattleRevives.featherKeyOf(featherClass, BattleRevives.FEATHER_RESULT.SUCCESS), [targetName], SystemMessage.CHAT_KIND),
        ]);
        this._guildFeatherReviveMembers(party, featherClass, charId, decision);
    }

    /**
     * the revived char's notice of the guild feather that landed on it: the received SystemMessage naming the caster's guild, the caster and
     * the char. No guild feather revived it in this battle, or a caster without a guild = no answer
     * @param {string} sn @param {{ featherKey: string | null }} notice WorldReviveRequest.read
     */
    async pushFeatherReceivedAsync(sn, { featherKey }) {
        const SystemMessage = TagManager.SystemMessage;
        try {
            const { charId } = this._worldTopic.session(sn);
            const party = charId === null ? null : this._partyTopic.partyOf(charId);
            const revive = party === null ? null : this._partyTopic.featherReviveOf(party, charId);
            if (revive === null) {
                this._logger.log(`world <- revive notice of ${featherKey}, no guild feather revived the char in its battle -> no answer (sn=${sn})`);
                return;
            }
            if (revive.featherClass !== featherKey) this._logger.log(`world <- revive notice of ${featherKey}, the char was revived with ${revive.featherClass} -> answered for ${revive.featherClass} (sn=${sn})`);
            const chars = await this._partyChars2Async([revive.casterCharId, charId]);
            const caster = chars.get(revive.casterCharId);
            if (caster.guild_name === null) {
                this._logger.log(`world <- revive notice of ${revive.featherClass}: its caster has no guild -> no answer (sn=${sn})`);
                return;
            }
            this._logger.log(`guessed: the received notice of ${revive.featherClass} names the caster's guild, the caster and the revived char (sn=${sn})`);

            this._worldTopic.pushWorld(sn, [SystemMessage.serialize(BattleRevives.featherKeyOf(revive.featherClass, BattleRevives.FEATHER_RECEIVED), [caster.guild_name, caster.char_name, chars.get(charId).char_name], SystemMessage.ANNOUNCE_KIND)], String(TagManager.tagOf(SystemMessage)));
        } catch (error) {
            this._logger.logError(`revive notice of sn=${sn} failed`, error);
        }
    }

    /**
     * a death-dialog ask: the char is down in its battle from now on (until revived, the battle ends or it leaves it)
     * @param {string} sn @param {string} ask what the client asked
     */
    markDownOnDeathAsk(sn, ask) {
        try {
            const { charId } = this._worldTopic.session(sn);
            const party = charId === null ? null : this._partyTopic.partyOf(charId);
            if (party === null) return;
            this._logger.log(`guessed: ${ask} comes only from a char down in its battle -> down (sn=${sn})`);
            this._partyTopic.markDown(party, charId, this._runtime.nowUnixMs());
        } catch (error) {
            this._logger.logError(`${ask} of sn=${sn}: down state failed`, error);
        }
    }

    /**
     * the char's motion report: a listed death motion puts it down in its battle, the revival motion up again (both = up); a dead_ motion not
     * listed is logged as an error and changes nothing; no answer
     * @param {string} sn @param {{ entries: { stateName: string | null }[] }} report CharMotionStateReport.read
     */
    handleMotionStateReport(sn, report) {
        try {
            const { charId } = this._worldTopic.session(sn);
            const party = charId === null ? null : this._partyTopic.partyOf(charId);
            if (party === null) return;
            const { hasDeath, hasRevival, unlistedDeaths } = BattleRevives.motionsOf(report.entries.map(entry => entry.stateName));
            if (unlistedDeaths.length > 0) this._logger.logError(`world <- motion report with death motion(s) not listed: ${unlistedDeaths.join(", ")} -> ignored (sn=${sn})`);
            if (!hasDeath && !hasRevival) return;
            this._logger.log(`guessed: a motion report with a listed death motion = down, with ${BattleRevives.REVIVAL_MOTION} = up again, both = up (${hasDeath ? "death" : ""}${hasDeath && hasRevival ? " and " : ""}${hasRevival ? "revival" : ""}) (sn=${sn})`);
            if (hasRevival) this._partyTopic.clearDown(party, charId);
            else this._partyTopic.markDown(party, charId, this._runtime.nowUnixMs());
        } catch (error) {
            this._logger.logError(`motion report of sn=${sn}: down state failed`, error);
        }
    }

    /**
     * a revive item casterCharId used on targetCharIds: a party feather revives, of the targets, those down and DOWN_REVIVABLE, its caster must
     * be standing (down = logged as an error, none revived) and is never its own target; any other item counts its targets as _countRevives
     * does. The answers are not changed here
     * @param {object} party @param {string} casterCharId @param {string[]} targetCharIds @param {string} itemClass
     */
    async _countReviveItemAsync(party, casterCharId, targetCharIds, itemClass) {
        const kind = BattleRevives.kindOfItem(itemClass);
        if (kind !== BattleRevives.REVIVE_KIND.PARTY_FEATHER) {
            this._countRevives(party, targetCharIds, kind, itemClass);
            return;
        }
        if (this._partyTopic.reviveStateOf(party, casterCharId).downAt !== null) {
            this._logger.logError(`revive ${kind} (${itemClass}) cast by ${casterCharId} while down -> none revived`);
            return;
        }
        if (targetCharIds.includes(casterCharId)) this._logger.logError(`revive ${kind} (${itemClass}) cast by ${casterCharId} on itself -> not revived`);
        const rules = await this._reviveRulesAsync(party);
        if (rules === null) return;
        const nowMs = this._runtime.nowUnixMs();
        const revived = targetCharIds.filter(charId => charId !== casterCharId && this._downStateOf(party, charId, rules, nowMs) === BattleRevives.DOWN_STATE.DOWN_REVIVABLE);
        this._logger.log(`rule: a party feather is cast by a standing member on its down teammates, each revived only when revivable -> ${revived.length} of ${targetCharIds.length}`);
        this._countRevives(party, revived, kind, itemClass);
    }

    /**
     * the server revived charIds with a revive of kind: each one up again, one revive more when it is a goddess service (cash_revive); kind
     * null = a revive the kinds do not name, logged as an error
     * @param {object | null} party @param {string[]} charIds @param {string | null} kind BattleRevives.REVIVE_KIND @param {string} what the revive
     */
    _countRevives(party, charIds, kind, what) {
        if (kind === null) {
            this._logger.logError(`revive ${what} has no revive kind -> not counted`);
            return;
        }
        if (party === null) return;
        const isPractice = kind === BattleRevives.REVIVE_KIND.PRACTICE_REVIVE;
        const isCounted = !isPractice && BattleRevives.countsTowardReviveCount(what);
        this._logger.log(`rule: revive ${kind} (${what}) of ${charIds.join(", ")} in party ${party.partyId} ${isCounted ? "counts toward" : isPractice ? "does not count toward (the practice revive is unlimited)" : "does not count toward (no goddess service)"} the quest's revive count`);
        for (const charId of charIds) this._partyTopic.revived(party, charId, isCounted);
    }

    async _writeItemUseAsync(use, now) {
        const trans = await this._db.beginAsync();
        try {
            const written = await ItemHandler.writeItemUseAsync(trans, this._charRepo, this._itemRepo, use, BigInt(now));
            await trans.commitAsync();
            return written;
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
    }

    // the party's chars by topic char id
    // requests of different players run side by side: the party may have ended while this one read the tables
    _isGone2(party, asker) {
        if (this._partyTopic.isAlive(party)) return false;
        this._logger.log(`party ${party.partyId} ended meanwhile -> no answer (${asker})`);
        return true;
    }

    _hasCharLeft(charId, sn, request) {
        if (this._worldTopic.snOfChar(charId) === sn) return false;
        this._logger.log(`world <- ${request}: ${charId} left sn=${sn} meanwhile -> dropped`);
        return true;
    }

    async _partyChars2Async(charIds) {
        return PartyHandler.partyCharsAsync(this._charRepo, this._db3Repo, charIds, this._runtime.nowUnixMs());
    }

    // the one member of a solo boarding, with its care mark byte
    async _soloMembers2Async(charId) {
        return [CareMark.ofChar(await this._db3Repo.selectFeaturesAsync(), await this._charRepo.selectPartyMemberAsync(charId), this._runtime.nowUnixMs())];
    }

    // the chars of the members and those joining, read again when a member joined during the read
    async _memberChars2Async(party, joining) {
        return PartyHandler.readMembersAsync(party, ids => this._partyChars2Async(ids), joining);
    }

    /**
     * @param {string} sn
     * @param {{ title: string, capacity: number, info: object }} request
     */
    async pushCreatePartyAsync(sn, { title, capacity, info }) {
        const Tag = TagManager.Party;
        const code = TagManager.tagOf(Tag);
        try {
            const { charId } = this._worldTopic.session(sn);
            if (this._partyTopic.formedPartyOf(charId) !== null) {
                this._logger.log(`world <- create while in a party -> no answer (sn=${sn})`);
                return;
            }
            const chars = await this._partyChars2Async([charId]);
            if (this._hasCharLeft(charId, sn, "create party")) return;
            const party = this._mint(charId, { title, capacity, info });
            this._logger.log(`world <- create party "${title}" capacity ${capacity} -> party ${party.partyId} (sn=${sn})`);

            this._worldTopic.pushWorld(sn, [Tag.serialize(party, party.members, chars, party.partyState)], String(code));
        } catch (error) {
            this._logger.logError(`create party of sn=${sn} failed`, error);
        }
    }

    // the last Ship record is kept: a member leaving gets it again
    _ship2(party, chars) {
        this._partyTopic.keepShipRecord(party, TagManager.Ship.serialize(party, chars));
        return party.last1062;
    }

    _pushRoster2(party, chars) {
        const info = TagManager.Party.serialize(party, party.members, chars, party.partyState);
        const ship = party.ship === null ? null : this._ship2(party, chars);
        this._worldTopic.pushPartyMembers(party.partyId, () => [
            { frames: [info], label: String(TagManager.tagOf(TagManager.Party)) },
            ...(ship === null ? [] : [{ frames: [ship], label: String(TagManager.tagOf(TagManager.Ship)) }]),
        ]);
    }

    /**
     * @param {string} sn
     * @param {number} ready
     */
    async pushReadyAsync(sn, ready) {
        try {
            const { charId } = this._worldTopic.session(sn);
            const party = this._partyTopic.partyOf(charId);
            if (party === null || party.members[0].charId === charId) {
                this._logger.log(`world <- ready outside a party or by the leader -> no answer (sn=${sn})`);
                return;
            }
            if (party.members.find(member => member.charId === charId).ready === ready) {
                this._logger.log(`world <- ready ${ready} unchanged -> no answer (sn=${sn})`);
                return;
            }
            const chars = await this._memberChars2Async(party, []);
            if (this._isGone2(party, `sn=${sn}`)) return;
            this._partyTopic.setReady(party, charId, ready);
            this._logger.log(`world <- ready ${ready} of slot ${party.members.find(member => member.charId === charId).slot} (sn=${sn})`);

            this._pushRoster2(party, chars);
        } catch (error) {
            this._logger.logError(`ready of sn=${sn} failed`, error);
        }
    }

    /**
     * a ship member places a bless stone: kept as its placement (used from its own items at its battle ready), and every member gets the
     * ship's board with each placed token's placer; outside a party nothing
     * @param {string} sn @param {{ unknownBlessToken: number, unknownIsPlaced: number, unknown3: number }} place
     */
    handleBlessStonePlace(sn, { unknownBlessToken, unknownIsPlaced, unknown3 }) {
        const BlessTokens = TagManager.BlessTokens;
        const { charId } = this._worldTopic.session(sn);
        const party = this._partyTopic.formedPartyOf(charId);
        if (party === null) {
            this._logger.log(`world <- bless stone place ${unknownBlessToken} ${unknownIsPlaced} ${unknown3} outside a party -> no answer (sn=${sn})`);
            return;
        }
        const placed = this._partyTopic.placedBlessTokensOf(party, charId).filter(token => token !== unknownBlessToken);
        const tokens = unknownIsPlaced === PartyRequests.BLESS_STONE_PLACED ? [...placed, unknownBlessToken] : placed;
        this._partyTopic.placeBlessTokens(party, charId, tokens);
        const placerOf = new Map();
        for (const member of party.members) {
            for (const token of this._partyTopic.placedBlessTokensOf(party, member.charId)) placerOf.set(token, tableCharId(member.charId));
        }
        const board = BlessTokens.serialPlaced(TagManager.tagOf(BlessTokens), tableCharId(party.members[0].charId), placerOf);
        this._worldTopic.pushPartyMembers(party.partyId, () => [{ frames: [board], label: String(TagManager.tagOf(BlessTokens)) }]);
        this._logger.log(`guessed: bless stone place token ${unknownBlessToken} flag ${unknownIsPlaced} (unknown3 ${unknown3}) of ${charId} -> its placed tokens [${tokens.join(", ")}]; every member of party ${party.partyId} gets the ship's board with each token's placer (flag 1 taken as placed, any other as taken back) (sn=${sn})`);
    }

    /**
     * a party member's core boost choice: kept for its battle entry, never answered; outside a party nothing
     * @param {string} sn
     * @param {number} coreBoostUse
     */
    handleCoreBoostUse(sn, coreBoostUse) {
        const { charId } = this._worldTopic.session(sn);
        const party = this._partyTopic.formedPartyOf(charId);
        if (party === null) {
            this._logger.log(`world <- core boost use ${coreBoostUse} outside a party -> no answer (sn=${sn})`);
            return;
        }
        this._partyTopic.setCoreBoostUse(party, charId, coreBoostUse);
        this._logger.log(`world <- core boost use ${coreBoostUse} of slot ${party.members.find(member => member.charId === charId).slot} -> no answer (sn=${sn})`);
    }

    /**
     * @param {string} sn
     * @param {bigint} partyId
     */
    async pushAcceptAsync(sn, partyId) {
        try {
            const { charId } = this._worldTopic.session(sn);
            const party = this._partyTopic.formedPartyById(partyId);
            this._partyTopic.forgetInvite(charId);
            if (party === null || this._partyTopic.formedPartyOf(charId) !== null) {
                this._logger.log(`world <- accept without a party to join -> no answer (sn=${sn})`);
                return;
            }
            const chars = await this._memberChars2Async(party, [charId]);
            if (this._isGone2(party, `sn=${sn}`) || this._hasCharLeft(charId, sn, "accept")) return;
            this._partyTopic.addMember(party, charId);
            this._logger.log(`world <- accept of party ${partyId} -> slot ${party.members[party.members.length - 1].slot} joins (sn=${sn})`);

            this._pushChar2(party.members[0].charId, TagManager.InviteRejected.serialAccepted(TagManager.tagOf(TagManager.InviteRejected), chars.get(charId).char_name), TagManager.tagOf(TagManager.InviteRejected));
            this._pushRoster2(party, chars);
        } catch (error) {
            this._logger.logError(`accept of sn=${sn} failed`, error);
        }
    }

    /**
     * @param {string} sn
     * @param {number | null} hostId
     */
    async pushRegisterServerAsync(sn, hostId) {
        try {
            const { charId } = this._worldTopic.session(sn);
            const party = this._partyTopic.partyOf(charId);
            if (this._partyTopic.isInFlowRestart(party, charId)) {
                await this._pushFlowRestartRegisterAsync(sn, party, charId);
                return;
            }
            if (party.members[0].charId !== charId || party.ship === null) {
                this._logger.log(`world <- register server outside a ship host -> no answer (sn=${sn})`);
                return;
            }
            if (PartyHandler.isMovedIntoRetryShip(party)) {
                await this._pushRetryBoardingAsync(sn, party, hostId);
                return;
            }
            const chars = await this._memberChars2Async(party, []);
            if (this._isGone2(party, `sn=${sn}`)) return;
            this._partyTopic.boardHost(party, hostId);
            this._logger.log(`world <- register server hostId ${hostId} of party ${party.partyId} -> the party and ship records to the leader only (sn=${sn})`);

            this._worldTopic.pushWorld(sn, [TagManager.Party.serialize(party, party.members, chars, party.partyState)], String(TagManager.tagOf(TagManager.Party)));
            this._worldTopic.pushWorld(sn, [this._ship2(party, chars)], String(TagManager.tagOf(TagManager.Ship)));
        } catch (error) {
            this._logger.logError(`register server of sn=${sn} failed`, error);
        }
    }

    /**
     * @param {string} sn
     * @param {number} questIndex db3 QuestCommonInfo.QuestIndex
     */
    async pushShipListAsync(sn, questIndex) {
        const Tag = TagManager.ShipList;
        const code = TagManager.tagOf(Tag);
        try {
            const questKey = (await this._db3Repo.selectQuestsAsync()).find(row => row.quest_no === questIndex)?.quest_key ?? null;
            const ships = questKey === null ? [] : this._partyTopic.recruitingShipsOfQuest(questKey);
            const chars = await this._partyChars2Async(ships.flatMap(party => party.members.map(member => member.charId)));
            this._logger.log(`world <- ship list quest ${questIndex} (${questKey === null ? BattleService.UNKNOWN_QUEST_TEXT : questKey}) -> ${ships.length} ship(s) (sn=${sn})`);

            this._worldTopic.pushWorld(sn, [Tag.serialize(ships, chars)], String(code));
        } catch (error) {
            this._logger.logError(`ship list of sn=${sn} failed`, error);
        }
    }

    /**
     * a member promotes its party on the board: no answer; every player online gets the promotion line (the leader and its family, the
     * ship's title, size and quest). Outside a party nothing
     * @param {string} sn
     */
    async pushPartyPromotionAsync(sn) {
        const PartyPromotion = TagManager.PartyPromotion;
        try {
            const { charId } = this._worldTopic.session(sn);
            const party = this._partyTopic.partyOf(charId);
            if (party === null) {
                this._logger.log(`world <- promote outside a party -> no answer (sn=${sn})`);
                return;
            }
            const leaderCharId = party.members[0].charId;
            const chars = await this._partyChars2Async([leaderCharId]);
            if (this._isGone2(party, `sn=${sn}`)) return;
            const promotion = PartyPromotion.serialize(party, chars.get(leaderCharId));
            const receiverCount = this._worldTopic.pushWorldAll([promotion], String(TagManager.tagOf(PartyPromotion)));
            this._logger.log(`world <- promote party ${party.partyId} -> no answer; its promotion to ${receiverCount} player(s) online (sn=${sn})`);
            this._logger.log(`guessed the promotion of party ${party.partyId} goes to every player online (who gets it besides the promoter is not proven) (sn=${sn})`);
        } catch (error) {
            this._logger.logError(`promote of sn=${sn} failed`, error);
        }
    }

    /**
     * the board asks the detail of one ship: its party's info with every member; a party that no longer exists gets the invalid party
     * notice instead
     * @param {string} sn
     * @param {bigint} partyId
     */
    async pushPartyInfoAsync(sn, partyId) {
        const PartyInfo = TagManager.PartyInfo;
        const SystemMessage = TagManager.SystemMessage;
        try {
            const party = this._partyTopic.partyById(partyId);
            const chars = party === null ? null : await this._memberChars2Async(party, []);
            if (party === null || !this._partyTopic.isAlive(party)) {
                this._logger.log(`world <- party info of ${partyId}, no such party -> ${PartyInfo.INVALID_PARTY_ID} (sn=${sn})`);
                this._worldTopic.pushWorld(sn, [SystemMessage.serialize(PartyInfo.QUERY_FAILED_KEY, [PartyInfo.INVALID_PARTY_ID], PartyInfo.QUERY_FAILED_DISPLAY_KIND)], String(TagManager.tagOf(SystemMessage)));
                return;
            }
            this._logger.log(`world <- party info of ${partyId} -> ${party.members.length} member(s) (sn=${sn})`);
            this._logger.log(`guessed the ship of party ${partyId} has no join gate (the server keeps none for a ship) (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [PartyInfo.serialize(party, chars)], String(TagManager.tagOf(PartyInfo)));
        } catch (error) {
            this._logger.logError(`party info of ${partyId} for sn=${sn} failed`, error);
        }
    }

    // the battle order of a leg that joins the ship's MicroPlay service as owner
    _battleOrder2(party, owner) {
        const { ticket, ticketSecret } = PartyHandler.mintPartyTicket(this._partyTopic, this._microPlayTopic, party, owner, this._randomWord());
        return TagManager.BattleServerOrder.serialize(this._runtime.bootHost(), ticket, ticketSecret);
    }

    /**
     * the leader opens a ship, a char outside a party gets a new party with it: every member gets the party state and the ship record,
     * the leader also the battle order and the launch dossier, and rides the quest. No ship options, or a member, gets nothing
     * @param {string} sn
     * @param {{ questKey: string, title: string, capacity: number, shipFlag: number, ship: object | null }} request
     */
    async pushOpenShipAsync(sn, { questKey, title, capacity, shipFlag, ship }) {
        const LaunchShip = TagManager.LaunchShip;
        const Party = TagManager.Party;
        try {
            const { charId } = this._worldTopic.session(sn);
            const held = this._partyTopic.formedPartyOf(charId);
            if (ship === null || (held !== null && held.members[0].charId !== charId)) {
                this._logger.log(`world <- open ship without options or by a member -> no answer (sn=${sn})`);
                return;
            }
            const key = this._runtime.randomInt(0, LaunchShip.BOARDING_KEY_LIMIT);
            const boarding = { slot: held === null ? PartyTopic.LEADER_SLOT : held.members[0].slot, key };
            const launch = await this._launchShipAsync(tableCharId(charId), questKey, BattleService._shipPracticeEcho(ship), BattleService._isPracticeShipDossier(ship), boarding, this._runtime.nowUnixMs());
            const chars = held === null ? await this._partyChars2Async([charId]) : await this._memberChars2Async(held, []);
            const restriction = (await this._db3Repo.selectQuestRestrictionsAsync()).find(row => row.quest_key === questKey && row.difficulty === ship.difficulty);
            if ((held !== null && this._isGone2(held, `sn=${sn}`)) || this._hasCharLeft(charId, sn, "open ship")) return;
            const party = held !== null ? held : this._mint(charId, { title, capacity, info: { option00: 1, flag2: 0, flag3: 0, iFlag1: shipFlag, words: [0, 0, 0, 0, 0, 0, 0, 0] } });
            const minted = held === null ? Party.serialize(party, party.members, chars, party.partyState) : null;
            this._logger.log(`world <- open ship quest ${questKey} difficulty ${ship.difficulty} practice ${ship.isPracticeMode} "${title}" -> party ${party.partyId}${held === null ? " minted" : ""} (sn=${sn})`);
            if (ship.isPracticeMode === 1) this._logger.log(`guessed: a practice ship's party info flag3 is 1 and its launch dossier echoes the ship's practice values (hp ${ship.practiceHp}, phase ${ship.practicePhase}), as a solo practice departure does (sn=${sn})`);
            this._partyTopic.openShip(party, { title, ship: { questId: questKey, ...ship }, shipFlag, infoWords: Party.questRequirementWords(restriction, party.info.words) });
            const info = Party.serialize(party, party.members, chars, party.partyState);
            const record = this._ship2(party, chars);
            this._partyTopic.setBoardingKey(party, charId, key);
            const order = this._battleOrder2(party, this._playerOwner(charId));

            if (minted !== null) this._worldTopic.pushWorld(sn, [minted], String(TagManager.tagOf(Party)));
            this._pushShipOpened(party, sn, info, record, order, launch);
            this._rideQuest(charId, party, EXPEDITION_STAGE.JOINED);
        } catch (error) {
            this._logger.logError(`open ship of sn=${sn} failed`, error);
        }
    }

    /**
     * a char boards a ship, from outside the party it joins first (every member gets the party and ship records): the boarder gets its ship list,
     * records, battle order and boarding info and rides
     * the quest, the leader its own ship list, the boarder's dossier, and the records; the others the records. An unknown ship, or none open, gets nothing
     * @param {string} sn
     * @param {bigint} shipId
     */
    async pushJoinShipAsync(sn, shipId) {
        const BattleServerOrder = TagManager.BattleServerOrder;
        const BlessTokens = TagManager.BlessTokens;
        const BoardingHost = TagManager.BoardingHost;
        const Party = TagManager.Party;
        const Ship = TagManager.Ship;
        try {
            const { charId } = this._worldTopic.session(sn);
            const held = this._partyTopic.formedPartyOf(charId);
            const party = held !== null ? held : this._partyTopic.partyByShipId(shipId);
            if (party === null || party.ship === null) {
                this._logger.log(`world <- board of an unknown ship, or before it is open -> no answer (sn=${sn})`);
                return;
            }
            const chars = await this._memberChars2Async(party, held === null ? [charId] : []);
            if (this._isGone2(party, `sn=${sn}`) || this._hasCharLeft(charId, sn, "join ship")) return;
            if (held === null) {
                this._partyTopic.addMember(party, charId);
                this._partyTopic.joinShip(party);
                const joinedInfo = TagManager.Party.serialize(party, party.members, chars, party.partyState);
                const joinedRecord = this._ship2(party, chars);
                this._logger.log(`guessed: the boarder from outside party ${party.partyId} gets no leading party and ship records, only its boarding answers (sn=${sn})`);
                this._worldTopic.pushPartyMembersExcept(party.partyId, charId, () => [
                    { frames: [joinedInfo], label: String(TagManager.tagOf(Party)) },
                    { frames: [joinedRecord], label: String(TagManager.tagOf(Ship)) },
                ]);
            } else if (!this._isUserDsShip(party)) {
                const leadingInfo = TagManager.Party.serialize(party, party.members, chars, party.partyState);
                const leadingRecord = this._ship2(party, chars);
                this._worldTopic.pushPartyMembersExcept(party.partyId, charId, () => [
                    { frames: [leadingInfo], label: String(TagManager.tagOf(Party)) },
                    { frames: [leadingRecord], label: String(TagManager.tagOf(Ship)) },
                ]);
            }
            const member = party.members.find(candidate => candidate.charId === charId);
            this._partyTopic.boardMember(party, member);
            this._logger.log(`world <- board ship ${shipId} of party ${party.partyId} -> slot ${member.slot} 894 hostId ${party.hostId === null ? BattleService.NO_HOST_ID : party.hostId}${held === null ? " (joins the party first)" : ""} (sn=${sn})`);
            const key = this._newBoardingKey(party, charId);
            const leaderCharId = party.members[0].charId;
            const dossier = leaderCharId === charId ? null : await this._memberDossierAsync(party, member, this._runtime.nowUnixMs());
            if (this._isGone2(party, `sn=${sn}`) || this._hasCharLeft(charId, sn, "join ship")) return;
            const info = Party.serialize(party, party.members, chars, party.partyState);
            const record = this._ship2(party, chars);
            const order = this._battleOrder2(party, this._playerOwner(charId));

            this._worldTopic.pushWorld(sn, [BlessTokens.serialize(tableCharId(charId))], String(TagManager.tagOf(BlessTokens)));
            this._worldTopic.pushWorld(sn, [info], String(TagManager.tagOf(Party)));
            this._worldTopic.pushWorld(sn, [record], String(TagManager.tagOf(Ship)));
            this._worldTopic.pushWorld(sn, [order], String(TagManager.tagOf(BattleServerOrder)));
            this._worldTopic.pushWorld(sn, [BoardingHost.serialize(this._boardingHostId(party, sn), member.slot, key)], String(TagManager.tagOf(BoardingHost)));
            if (dossier !== null) this._worldTopic.pushChar(leaderCharId, [BlessTokens.serialize(tableCharId(leaderCharId)), dossier]);
            this._worldTopic.pushPartyMembersExcept(party.partyId, charId, () => [
                { frames: [info], label: String(TagManager.tagOf(Party)) },
                { frames: [record], label: String(TagManager.tagOf(Ship)) },
            ]);
            this._rideQuest(charId, party, EXPEDITION_STAGE.JOINED);
        } catch (error) {
            this._logger.logError(`join ship of sn=${sn} failed`, error);
        }
    }

    /**
     * a party member leaves (PartyHandler.leaveAsync). In the battle of its started ship it gives the battle up instead: the leader gets the wait
     * for the others and each other member in the battle is asked to leave with it (pushLeaveWithHostAsync), with none to ask (alone on the ship)
     * the abandon at once (pushAbandonAsync); a member gives up alone
     * @param {string} sn
     */
    _boardingHostId(party, sn) {
        if (party.hostId !== null) return party.hostId;
        this._logger.log(`state: party ${party.partyId} has no host on board yet -> the boarding host ${BattleService.NO_HOST_ID} (sn=${sn})`);
        return BattleService.NO_HOST_ID;
    }

    async pushLeaveAsync(sn) {
        try {
            const { charId } = this._worldTopic.session(sn);
            const party = this._partyTopic.formedPartyOf(charId);
            if (this._partyTopic.isInFlowRestart(party, charId) && !this._hasOtherMemberInBattle(party, charId)) {
                await this._closeFlowRestartAsync(sn, party, charId);
                return;
            }
            if (party !== null && PartyHandler.isInShipBattle(party, charId)) {
                if (party.members[0].charId === charId) await this._askLeaveWithHostAsync(sn, party);
                else await this._uncheckedMemberAbandonsBattleAsync(sn, party, charId);
                return;
            }
            await PartyHandler.leaveAsync(this._handlerDeps(), charId);
        } catch (error) {
            this._logger.logError(`leave of sn=${sn} failed`, error);
        }
    }

    async _askLeaveWithHostAsync(sn, party) {
        const PartyWaitNotice = TagManager.PartyWaitNotice;
        const leaderCharId = party.members[0].charId;
        this._partyTopic.abandonBattle(party, leaderCharId);
        const waited = PartyHandler.membersToAskLeaveWithHost(party);
        if (waited.length === 0) {
            this._logger.log(`world <- leave in the battle of party ${party.partyId} by its leader, no other member in the battle (${party.members.length} member(s)) -> abandon (sn=${sn})`);
            await this.pushAbandonAsync(sn);
            return;
        }
        this._partyTopic.waitForLeaveWithHost(party, waited);
        this._logger.log(`rule: the leader of party ${party.partyId} waits until every asked member answered (a client answers when its wait runs out)`);
        this._logger.log(`world <- leave in the battle of party ${party.partyId} by its leader -> wait for ${waited.length} member(s) to leave with it (sn=${sn})`);
        if (this._partyTopic.isHostedShipStarted(party)) this._logger.log(`guessed the members of hosted party ${party.partyId} get the peer wait notice as with the userDS`);

        this._worldTopic.pushWorld(sn, [PartyWaitNotice.serialize(PartyWaitNotice.IS_HOST)], String(TagManager.tagOf(PartyWaitNotice)));
        for (const memberCharId of waited) this._pushChar2(memberCharId, PartyWaitNotice.serialize(PartyWaitNotice.IS_PEER), TagManager.tagOf(PartyWaitNotice));
    }

    /**
     * a member answers the leader's abandon: 1 leaves the battle with the leader. Once every asked member answered the leader gives the battle up,
     * then each member who leaves with it; the others stay. A member not asked gets nothing
     * @param {string} sn
     * @param {number} leaveWithHost
     */
    async pushLeaveWithHostAsync(sn, leaveWithHost) {
        try {
            const { charId } = this._worldTopic.session(sn);
            const party = this._partyTopic.formedPartyOf(charId);
            if (!PartyHandler.isAskedToLeaveWithHost(party, charId)) {
                this._logger.log(`world <- leave with the leader ${leaveWithHost} without being asked -> no answer (sn=${sn})`);
                return;
            }
            this._logger.log(`world <- leave with the leader ${leaveWithHost} in party ${party.partyId} (sn=${sn})`);
            if (leaveWithHost !== PartyRequests.LEAVE_WITH_HOST.YES) this._logger.log(`guessed ${leaveWithHost} = the member stays in the battle (sn=${sn})`);
            if (leaveWithHost === PartyRequests.LEAVE_WITH_HOST.YES) this._partyTopic.abandonBattle(party, charId);
            if (!this._partyTopic.answerLeaveWithHost(party, charId, leaveWithHost)) return;
            await this._finishHostLeaveAsync(party);
        } catch (error) {
            this._logger.logError(`leave with the leader of sn=${sn} failed`, error);
        }
    }

    async _finishHostLeaveAsync(party) {
        const wait = this._partyTopic.endLeaveWithHostWait(party);
        if (wait === null) return;
        const leaving = [...wait.waited].filter(charId => wait.answered.get(charId) === PartyRequests.LEAVE_WITH_HOST.YES);
        const staying = [...wait.waited].filter(charId => wait.answered.get(charId) !== PartyRequests.LEAVE_WITH_HOST.YES);
        const leaderSn = this._worldTopic.snOfChar(party.members[0].charId);
        const isHosted = this._partyTopic.isHostedShipStarted(party);
        const relayFrames = this._userDsTopic.hasRelay(party.partyId) ? await this._changedMemberRelayFramesAsync(party, leaving) : [];
        if (this._isGone2(party, "leave with the leader")) return;
        this._logger.log(`state: party ${party.partyId} leader gives the battle up, ${leaving.length} member(s) leave with it, ${staying.length} stay`);

        if (leaderSn !== null) {
            if (leaving.length > 0) this._logger.log(`guessed: the leader of party ${party.partyId} whose ${leaving.length} member(s) leave with it gets the answers of a declined leave wait (sn=${leaderSn})`);
            await this._pushAbandonFinishAsync(leaderSn, BattleService.ABANDON_FORM.AFTER_LEAVE_WAIT);
        }
        if (relayFrames.length > 0) this._pushRelay(party, relayFrames);
        for (const charId of leaving) {
            const memberSn = this._worldTopic.snOfChar(charId);
            if (memberSn === null) continue;
            this._logger.log(`guessed the member's abandon right after the leader's (+0.11..1.50 s after its answer) (sn=${memberSn})`);
            if (isHosted) this._logger.log(`guessed a member of hosted party ${party.partyId} leaving with the leader gets 892 and the abandon answers as with the userDS (sn=${memberSn})`);
            await this._pushAbandonFinishAsync(memberSn, BattleService.ABANDON_FORM.MEMBER);
        }
        if (staying.length === 0) return;
        const leaderParty = this._partyTopic.splitAtLeaderAbandon(party, staying, this._runtime.nowDotNetTicksText(), this._isUserDsShip(party));
        this._userDsTopic.moveRelay(party.partyId, leaderParty.partyId);
        this._logger.log(`rule: the ${staying.length} member(s) who stay keep party ${party.partyId} (the first leading), the leader's side goes on as party ${leaderParty.partyId}`);
        this._logger.log(`guessed: the ${staying.length} member(s) of party ${party.partyId} who stay get their flow end when the leader goes back to the village`);
    }

    /**
     * the leader who gave the battle up goes back to the village: it and the members who left with it leave the party, the members who stayed keep it (the first leading)
     * and each gets its flow end, the battle going on in its next flow: QuestRestarting (whether the ended flow ran on the userDS), its
     * dossier in its slot, the next flow's game start, its own name record, the party of the stayers
     * @param {object} party @param {object} wait the leader's abandon wait
     */
    async _pushFlowEndToStayersAsync(party) {
        const { GameStart, MemberDossier, OwnNameRecord, Party, QuestRestarting } = TagManager;
        try {
            if (!this._partyTopic.isAlive(party) || party.ship === null) return;
            const charIds = this._partyTopic.flowRestartMembersOf(party);
            if (charIds.length === 0) return;
            const questKey = party.ship.questId;
            const battle = (await this._battleRepo.selectBattlesAsync()).find(row => row.quest_key === questKey);
            const questInfo = (await this._db3Repo.selectQuestInfosAsync()).find(row => row.quest_key === questKey) ?? null;
            const chars = await this._memberChars2Async(party, []);
            const now = this._runtime.nowUnixMs();
            if (this._isGone2(party, "flow end of the members who stayed") || party.ship === null) return;
            if (battle === undefined || questInfo === null) {
                this._logger.logError(`party ${party.partyId} cannot restart the flow of ship quest "${questKey}": battle or QuestInfo missing`);
                return;
            }
            const { wasUserDs } = party.flowRestart;
            this._partyTopic.flowRestartPushed(party);
            const { difficulty, isPracticeMode, practiceHp, practicePhase } = party.ship;
            const mode = { difficulty, isPracticeMode: isPracticeMode === 1, practiceHpPercent: practiceHp, practicePhaseIndex: practicePhase };
            this._logger.log(`guessed: the next flow's game start of party ${party.partyId} starts in the quest's entry sector with the quest's full time limit`);
            for (const member of party.members) {
                const { charId } = member;
                const sn = this._worldTopic.snOfChar(charId);
                if (sn === null) continue;
                const char = chars.get(charId);
                const dossier = await this._memberDossierAsync(party, member, now);
                const gameStart = GameStart.serialFlowRestart(TagManager.tagOf(GameStart), battle, questInfo, char.char_level, mode, { slot: member.slot, key: this._boardingKey(party, charId) });
                if (this._isGone2(party, `sn=${sn}`)) return;
                this._logger.log(`state: ${charId} stayed in the battle of party ${party.partyId} -> its flow end, the battle goes on in its next flow (sn=${sn})`);

                this._worldTopic.pushWorld(sn, [QuestRestarting.serialize(wasUserDs)], String(TagManager.tagOf(QuestRestarting)));
                this._worldTopic.pushWorld(sn, [dossier], String(TagManager.tagOf(MemberDossier)));
                this._worldTopic.pushWorld(sn, [gameStart], String(TagManager.tagOf(GameStart)));
                this._worldTopic.pushWorld(sn, [OwnNameRecord.serialFlowRestart(TagManager.tagOf(OwnNameRecord), char.char_name)], String(TagManager.tagOf(OwnNameRecord)));
                this._worldTopic.pushWorld(sn, [Party.serialStayers(TagManager.tagOf(Party), party, chars, Party.FLOW_RESTART_PARTY_STATE)], String(TagManager.tagOf(Party)));
            }
        } catch (error) {
            this._logger.logError(`flow end of the members who stayed in party ${party.partyId} failed`, error);
        }
    }

    // the leader who gave the battle up leaves it (goes back, or goes offline): the host is gone for the members who stayed, they get their
    // flow end
    async _pushStayersFlowEndOfLeaderAsync(charId) {
        const party = this._partyTopic.partyOf(charId);
        if (party === null || party.members[0].charId !== charId) return;
        const stayersParty = this._partyTopic.takeStayersParty(party);
        if (stayersParty !== null) await this._pushFlowEndToStayersAsync(stayersParty);
    }

    /** @param {string} sn @returns {boolean} the char goes on alone in the next flow of a battle its leader gave up */
    isInFlowRestart(sn) {
        const { charId } = this._worldTopic.session(sn);
        return charId !== null && this._partyTopic.isInFlowRestart(this._partyTopic.partyOf(charId), charId);
    }

    /** the next flow's result upload of a member who stayed: the ship record as it was @param {string} sn */
    async pushFlowRestartUploadAsync(sn) {
        const Ship = TagManager.Ship;
        try {
            const { charId } = this._worldTopic.session(sn);
            const party = this._partyTopic.partyOf(charId);
            const chars = await this._memberChars2Async(party, []);
            if (this._isGone2(party, `sn=${sn}`) || party.ship === null) return;
            this._logger.log(`world <- result upload in the next flow of party ${party.partyId} -> the ship record (sn=${sn})`);

            this._worldTopic.pushWorld(sn, [Ship.serialize(party, chars)], String(TagManager.tagOf(Ship)));
        } catch (error) {
            this._logger.logError(`next flow result upload of sn=${sn} failed`, error);
        }
    }

    // the next flow's server registration of a member who stayed: the party of the stayers, the ship record, its dossier in its slot and its
    // own name record
    async _pushFlowRestartRegisterAsync(sn, party, charId) {
        const { MemberDossier, OwnNameRecord, Party, Ship } = TagManager;
        const member = party.members.find(candidate => candidate.charId === charId);
        const chars = await this._memberChars2Async(party, []);
        const dossier = await this._memberDossierAsync(party, member, this._runtime.nowUnixMs());
        if (this._isGone2(party, `sn=${sn}`) || party.ship === null) return;
        this._logger.log(`world <- register server in the next flow of party ${party.partyId} -> the party, ship, dossier and name records of the member who stayed (sn=${sn})`);
        this._logger.log(`guessed: the next flow of party ${party.partyId} is hosted by its new leader (the ship record as it was)`);
        const record = Ship.serialize(party, chars);

        this._worldTopic.pushWorld(sn, [Party.serialStayers(TagManager.tagOf(Party), party, chars, party.partyState)], String(TagManager.tagOf(Party)));
        this._worldTopic.pushWorld(sn, [record], String(TagManager.tagOf(Ship)));
        this._worldTopic.pushWorld(sn, [dossier], String(TagManager.tagOf(MemberDossier)));
        this._worldTopic.pushWorld(sn, [OwnNameRecord.serialFlowRestart(TagManager.tagOf(OwnNameRecord), chars.get(charId).char_name)], String(TagManager.tagOf(OwnNameRecord)));
    }

    // the relay frames of the members leaving with the leader whose state changed in the battle (a bless sailing status held): each one's
    // dossier and effects, after the result notice
    async _changedMemberRelayFramesAsync(party, leaving) {
        const now = this._runtime.nowUnixMs();
        const frames = [];
        for (const charId of leaving) {
            const member = party.members.find(candidate => candidate.charId === charId);
            const statuses = BlessSailing.statusesOf(await this._charRepo.selectTimedEffectsAsync(tableCharId(charId), BigInt(now)));
            if (member === undefined || statuses.length === 0) continue;
            this._logger.log(`guessed the relay gets the dossier and effects of slot ${member.slot} of party ${party.partyId} after the result notice, its bless sailing status changed in the battle`);
            frames.push(await this._memberDossierAsync(party, member, now), await this._expeditionEffectsFrameAsync(charId, member.slot));
        }
        return frames;
    }

    async _pushChangedMemberToLeaderAsync(party, charId) {
        const member = party.members.find(candidate => candidate.charId === charId);
        const now = this._runtime.nowUnixMs();
        const statuses = BlessSailing.statusesOf(await this._charRepo.selectTimedEffectsAsync(tableCharId(charId), BigInt(now)));
        if (member === undefined || statuses.length === 0) return;
        const frames = [await this._memberDossierAsync(party, member, now), await this._expeditionEffectsFrameAsync(charId, member.slot)];
        if (this._isGone2(party, "member battle loaded")) return;
        this._logger.log(`guessed: the leader of party ${party.partyId} gets the dossier and effects of slot ${member.slot} at its battle loaded, the member holds a bless sailing status (+24 s after the start)`);

        this._worldTopic.pushChar(party.members[0].charId, frames);
    }

    // a member other than the leader gives the battle up alone: its abandon without the result notice, it leaves the party, the others get
    // the party and ship records without it
    // unchecked: a member other than the leader gives the battle up as a leader alone in its party does: it splits off into a party of its own
    // and closes its battle at once (no wait notice); the others get the party and ship records without it
    async _uncheckedMemberAbandonsBattleAsync(sn, party, charId) {
        this._logger.log(`unchecked: ${charId} gives the battle of party ${party.partyId} up as a leader alone in its party: it splits off and closes the battle at once (sn=${sn})`);
        const isWaited = PartyHandler.isWaitedToLeaveWithHost(party, charId);
        const memberParty = this._partyTopic.uncheckedSplitOffMember(party, charId, this._runtime.nowDotNetTicksText());
        this._logger.log(`unchecked: ${charId} split off into party ${memberParty.partyId}; party ${party.partyId} goes on with ${party.members.length} member(s) led by ${party.members[0].charId}${isWaited ? ", it was waited for by the leader's abandon" : ""} (sn=${sn})`);
        await this._pushAbandonFinishAsync(sn, BattleService.ABANDON_FORM.FLOW_RESTART_CLOSE);
        this._logger.log(`unchecked: ${charId} got the closed finish of a leader alone (263 on its own lane, 892); its close asks answer the rest (sn=${sn})`);
        await this._uncheckedPushPartyWithoutMemberAsync(sn, party, charId, isWaited);
    }

    // rule: a member alone in the next flow of a battle its leader gave up closes that battle at once (no wait notice); with others in it the
    // leader's abandon asks them as any leader's does
    async _closeFlowRestartAsync(sn, party, charId) {
        this._logger.log(`rule: ${charId} alone in the next flow of party ${party.partyId} closes the battle at once, no wait notice (sn=${sn})`);
        await this._pushAbandonFinishAsync(sn, BattleService.ABANDON_FORM.FLOW_RESTART_CLOSE);
    }

    /** @param {object} party @param {string} charId @returns {boolean} another member of the party is in its battle and has not given it up */
    _hasOtherMemberInBattle(party, charId) {
        return party.members.some(member => member.charId !== charId && PartyHandler.hasEnteredBattle(member) && !member.isAbandoned);
    }

    // unchecked: the others of a party a member split off from get the party and ship records without it; a member the leader's abandon
    // waited for counts as answered
    async _uncheckedPushPartyWithoutMemberAsync(sn, party, charId, isWaited) {
        const Party = TagManager.Party;
        const Ship = TagManager.Ship;
        const isEveryAnswered = isWaited && party.hostLeave !== null && this._partyTopic.stopWaitingFor(party, charId);
        const chars = await this._memberChars2Async(party, []);
        if (this._isGone2(party, `sn=${sn}`)) return;
        const info = Party.serialize(party, party.members, chars, party.partyState);
        const record = this._ship2(party, chars);

        this._logger.log(`unchecked: the ${party.members.length} member(s) of party ${party.partyId} get its party and ship records without ${charId} (sn=${sn})`);

        this._worldTopic.pushPartyMembers(party.partyId, () => [
            { frames: [info], label: String(TagManager.tagOf(Party)) },
            { frames: [record], label: String(TagManager.tagOf(Ship)) },
        ]);
        if (!isEveryAnswered) return;
        this._logger.log(`unchecked: ${charId} was the last member the leader's abandon of party ${party.partyId} waited for -> the wait ends (sn=${sn})`);
        await this._finishHostLeaveAsync(party);
    }

    /**
     * the leader starts the ship: every member gets the empty basket and the party and ship records, the leader also the start ack and the userDS start; outside a ship host nothing
     * @param {string} sn
     */
    async pushStartGameAsync(sn) {
        const Ship = TagManager.Ship;
        try {
            const { charId } = this._worldTopic.session(sn);
            const party = this._partyTopic.partyOf(charId);
            if (party === null || party.members[0].charId !== charId || party.ship === null) {
                this._logger.log(`world <- start outside a ship host -> no answer (sn=${sn})`);
                return;
            }
            if (party.ship.userDsMode === Ship.USER_DS_OFF) {
                await this._startHostedShipAsync(sn, party, true);
                return;
            }
            const chars = await this._memberChars2Async(party, []);
            if (this._isGone2(party, `sn=${sn}`)) return;
            this._pushUserDsShipStart(sn, party, chars);
        } catch (error) {
            this._logger.logError(`start of sn=${sn} failed`, error);
        }
    }

    // the ship with its userDS starts: every member gets the empty basket and the party and ship records, the leader of sn the start ack and the
    // userDS start
    _pushUserDsShipStart(sn, party, chars) {
        const ItemBasket = TagManager.ItemBasket;
        const Party = TagManager.Party;
        const Ship = TagManager.Ship;
        const StartAck = TagManager.StartAck;
        const UserDsStart = TagManager.UserDsStart;
        PartyHandler.startUserDsShip(this._partyTopic, this._userDsTopic, party, this._runtime.nowDotNetTicksText());
        this._logger.log(`world <- start the ship of party ${party.partyId} with ${party.members.length} member(s) (sn=${sn})`);
        const info = Party.serialize(party, party.members, chars, party.partyState);
        const record = this._ship2(party, chars);

        this._worldTopic.pushPartyMembers(party.partyId, () => [
            { frames: [ItemBasket.serialize([], ItemBasket.BASKET_STATE)], label: String(TagManager.tagOf(ItemBasket)) },
            { frames: [info], label: String(TagManager.tagOf(Party)) },
            { frames: [record], label: String(TagManager.tagOf(Ship)) },
        ]);
        this._worldTopic.pushWorld(sn, [StartAck.serialize()], String(TagManager.tagOf(StartAck)));
        this._worldTopic.pushWorld(sn, [UserDsStart.serialize(this._runtime.bootHost(), this._userDsRelayPort, BigInt(party.userDs.entityIdText))], String(TagManager.tagOf(UserDsStart)));
    }

    async _startHostedShipAsync(sn, party, withRecordsAfterGameStart) {
        const GameStart = TagManager.GameStart;
        const ItemBasket = TagManager.ItemBasket;
        const Party = TagManager.Party;
        const Ship = TagManager.Ship;
        const questKey = party.ship.questId;
        const battle = (await this._battleRepo.selectBattlesAsync()).find(row => row.quest_key === questKey);
        const questInfo = (await this._db3Repo.selectQuestInfosAsync()).find(row => row.quest_key === questKey) ?? null;
        const chars = await this._memberChars2Async(party, []);
        if (this._isGone2(party, `sn=${sn}`)) return;
        if (battle === undefined || questInfo === null) {
            this._logger.logError(`party ${party.partyId} cannot start ship quest "${questKey}": battle or QuestInfo missing`);
            return;
        }
        this._partyTopic.startHostedShip(party);
        this._logger.log(`world <- start the ship of party ${party.partyId} with ${party.members.length} member(s) without the userDS, the leader's game hosts it (sn=${sn})`);
        const info = Party.serialize(party, party.members, chars, party.partyState);
        const record = this._ship2(party, chars);
        const { difficulty, isPracticeMode, practiceHp, practicePhase } = party.ship;
        const practice = { practiceHpPercent: practiceHp, practicePhaseIndex: practicePhase };
        const levels = party.members.map(member => chars.get(member.charId).char_level);
        this._logger.log(`guessed the 894 guild quest mod ${GameStart.SHIP_GUILD_QUEST_MOD} of the ${party.members.length}-member ship of party ${party.partyId} (its rule is not found, it is no function of the member count or the highest level)`);
        const gameStart = GameStart.serialShip(TagManager.tagOf(GameStart), battle, questInfo, party.members.length, Math.max(...levels), false, { difficulty, isPracticeMode: isPracticeMode === 1, ...practice });

        this._worldTopic.pushWorld(sn, [ItemBasket.serialize([], ItemBasket.BASKET_STATE)], String(TagManager.tagOf(ItemBasket)));
        this._worldTopic.pushWorld(sn, [info], String(TagManager.tagOf(Party)));
        this._worldTopic.pushWorld(sn, [record], String(TagManager.tagOf(Ship)));
        this._worldTopic.pushWorld(sn, [gameStart], String(TagManager.tagOf(GameStart)));
        if (withRecordsAfterGameStart) {
            this._worldTopic.pushWorld(sn, [info], String(TagManager.tagOf(Party)));
            this._worldTopic.pushWorld(sn, [record], String(TagManager.tagOf(Ship)));
        }
        if (party.members.length > 2) this._logger.log(`guessed a ${party.members.length}-member ship without the userDS = the 2-member hosted start (894 on the leader's world lane) (sn=${sn})`);
        if (party.members.length > 1) this._logger.log(`guessed the members of hosted party ${party.partyId} get the empty basket, the party and ship records as on the userDS start (sn=${sn})`);
        this._worldTopic.pushPartyMembersExcept(party.partyId, party.members[0].charId, () => [
            { frames: [ItemBasket.serialize([], ItemBasket.BASKET_STATE)], label: String(TagManager.tagOf(ItemBasket)) },
            { frames: [info], label: String(TagManager.tagOf(Party)) },
            { frames: [record], label: String(TagManager.tagOf(Ship)) },
        ]);
    }

    // the leader's battle on a ship its game hosts is loaded: it enters and rides the quest fighting, gets the party and ship records, the core
    // boost mark and notice when used, and the fatigue message; each other member then gets its start burst with the leader's game as host
    async _enterHostedBattleAsync(sn, party, charId) {
        const CoreBoostUseMark = TagManager.CoreBoostUseMark;
        const Party = TagManager.Party;
        const Ship = TagManager.Ship;
        const SystemMessage = TagManager.SystemMessage;
        const chars = await this._memberChars2Async(party, []);
        if (this._isGone2(party, `sn=${sn}`)) return;
        const member = party.members.find(candidate => candidate.charId === charId);
        this._partyTopic.enterBattle(party, member);
        this._rideQuest(charId, party, EXPEDITION_STAGE.FIGHTING);
        this._logger.log(`world <- battle loaded on the ship of party ${party.partyId} the leader's game hosts -> battle entry (sn=${sn})`);
        const info = Party.serialize(party, party.members, chars, party.partyState);
        const record = this._ship2(party, chars);

        this._worldTopic.pushWorld(sn, [info], String(TagManager.tagOf(Party)));
        this._worldTopic.pushWorld(sn, [record], String(TagManager.tagOf(Ship)));
        if (BattleService._isCoreBoostOn(party, member)) {
            this._worldTopic.pushWorld(sn, [CoreBoostUseMark.serialize()], String(TagManager.tagOf(CoreBoostUseMark)));
            this._worldTopic.pushWorld(sn, [SystemMessage.serialize(SystemMessage.CORE_BOOST_USE_NOTICE, SystemMessage.CORE_BOOST_USE_NOTICE_ARGS, SystemMessage.CHAT_KIND)], String(TagManager.tagOf(SystemMessage)));
        }
        this._worldTopic.pushWorld(sn, [SystemMessage.serialize(SystemMessage.FATIGUE_ENOUGH, [], SystemMessage.CHAT_KIND)], String(TagManager.tagOf(SystemMessage)));
        if (party.members[0].charId !== charId) return;
        const others = PartyHandler.othersNotInBattle(party, charId);
        if (others.length === 0) return;
        if (party.hostId === null) {
            this._logger.logError(`party ${party.partyId}: the leader's game host id is missing, its members get no start burst`);
            return;
        }
        this._logger.log(`guessed the members of hosted party ${party.partyId} get their start burst at the leader's battle loaded, the leader's game as host`);
        for (const other of others) this._pushMemberBattleStart(party, other, chars, party.hostId);
    }

    _pushMemberBattleStart(party, member, chars, hostId) {
        const BattleStart = TagManager.BattleStart;
        const BoardingHost = TagManager.BoardingHost;
        const CoreBoostUseMark = TagManager.CoreBoostUseMark;
        const Party = TagManager.Party;
        const Ship = TagManager.Ship;
        const SystemMessage = TagManager.SystemMessage;
        const allIn = state => party.members.map(candidate => ({ ...candidate, state }));
        const { charId } = member;
        const starting = Party.serialize(party, allIn(MEMBER_STATE.SHIP), chars, PARTY_STATE.STARTING);
        const startingRecord = this._ship2(party, chars);
        const host = BoardingHost.serialize(hostId, member.slot, this._boardingKey(party, charId));
        this._partyTopic.enterBattle(party, member);
        this._rideQuest(charId, party, EXPEDITION_STAGE.FIGHTING);
        const info = Party.serialize(party, allIn(MEMBER_STATE.BATTLE), chars, party.partyState);
        const record = this._ship2(party, chars);

        this._pushChar2(charId, starting, TagManager.tagOf(Party));
        this._pushChar2(charId, startingRecord, TagManager.tagOf(Ship));
        this._pushChar2(charId, host, TagManager.tagOf(BoardingHost));
        this._pushChar2(charId, BattleStart.serialize(), TagManager.tagOf(BattleStart));
        this._pushChar2(charId, info, TagManager.tagOf(Party));
        this._pushChar2(charId, record, TagManager.tagOf(Ship));
        if (BattleService._isCoreBoostOn(party, member)) {
            this._pushChar2(charId, CoreBoostUseMark.serialize(), TagManager.tagOf(CoreBoostUseMark));
            this._pushChar2(charId, SystemMessage.serialize(SystemMessage.CORE_BOOST_USE_NOTICE, SystemMessage.CORE_BOOST_USE_NOTICE_ARGS, SystemMessage.CHAT_KIND), TagManager.tagOf(SystemMessage));
        }
        this._pushChar2(charId, SystemMessage.serialize(SystemMessage.FATIGUE_ENOUGH, [], SystemMessage.CHAT_KIND), TagManager.tagOf(SystemMessage));
    }

    // each member not in battle yet gets its start burst with the userDS as host (_pushMemberBattleStart)
    async _enterBattle2Async(party, charIds) {
        const chars = await this._memberChars2Async(party, []);
        if (this._isGone2(party, "battle entry")) return;
        for (const charId of charIds) {
            const member = party.members.find(candidate => candidate.charId === charId);
            if (member === undefined || PartyHandler.hasEnteredBattle(member)) continue;
            this._pushMemberBattleStart(party, member, chars, party.userDs.hostId);
        }
    }

    async _startGameOnRelayAsync(party) {
        const GameStart = TagManager.GameStart;
        if (party.userDs.isGameStarted || party.userDs.hostId === null || !PartyHandler.isLeaderLoaded(party)) return;
        const questKey = party.ship.questId;
        const battle = (await this._battleRepo.selectBattlesAsync()).find(row => row.quest_key === questKey);
        const questInfo = (await this._db3Repo.selectQuestInfosAsync()).find(row => row.quest_key === questKey) ?? null;
        const chars = await this._memberChars2Async(party, []);
        const leaderDossier = party.members.length === 1 ? await this._memberDossierAsync(party, party.members[0], this._runtime.nowUnixMs()) : null;
        if (this._isGone2(party, "userDS game start") || party.userDs.isGameStarted) return;
        if (battle === undefined) {
            this._logger.logError(`party ${party.partyId} cannot start ship quest "${questKey}": battle missing`);
            return;
        }
        this._partyTopic.gameStarted(party);
        const levels = party.members.map(member => chars.get(member.charId).char_level);

        const { difficulty, isPracticeMode, practiceHp, practicePhase } = party.ship;
        const practice = { practiceHpPercent: practiceHp, practicePhaseIndex: practicePhase };

        this._logger.log(`guessed the 894 guild quest mod ${GameStart.SHIP_GUILD_QUEST_MOD} of the ${party.members.length}-member ship of party ${party.partyId} (its rule is not found, it is no function of the member count or the highest level)`);
        const gameStart = GameStart.serialShip(TagManager.tagOf(GameStart), battle, questInfo, party.members.length, Math.max(...levels), true, { difficulty, isPracticeMode: isPracticeMode === 1, ...practice });

        this._pushRelay(party, leaderDossier === null ? [gameStart] : [gameStart, leaderDossier]);
    }

    /**
     * a member has loaded the battle: once the userDS's board is in it enters (the leader's load first gives the relay its game start), else it waits
     * for that board
     * @param {string} sn
     */
    async pushQuestLoadedAsync(sn) {
        try {
            const { charId } = this._worldTopic.session(sn);
            const party = this._partyTopic.partyOf(charId);
            if (party === null || !PartyHandler.isUserDsShipStarted(party)) {
                this._logger.log(`world <- battle loaded outside a started ship -> no answer (sn=${sn})`);
                return;
            }
            this._partyTopic.memberLoaded(party, charId);
            if (party.members[0].charId !== charId) {
                this._logger.log(`world <- battle loaded ${PartyHandler.loadedCount(party)}/${party.members.length} of a member -> no answer of its own, its battle entry rides the leader's battle loaded and the userDS board (sn=${sn})`);
                await this._pushChangedMemberToLeaderAsync(party, charId);
                return;
            }
            if (party.userDs.hostId === null) {
                this._logger.log(`world <- battle loaded ${PartyHandler.loadedCount(party)}/${party.members.length}, waiting for the userDS (sn=${sn})`);
                return;
            }
            this._logger.log(`world <- battle loaded ${PartyHandler.loadedCount(party)}/${party.members.length}, the userDS host ${party.userDs.hostId} -> every member's battle entry (sn=${sn})`);
            this._logger.log(`guessed the start of party ${party.partyId} goes at once when the leader's battle loaded comes after the userDS board (+53..95 ms)`);
            await this._startBattleOfShipAsync(party);
        } catch (error) {
            this._logger.logError(`battle loaded of sn=${sn} failed`, error);
        }
    }

    /**
     * the leader takes the party back to the dock in game: it stays together under a new id, every member back in town and only the leader ready.
     * The leader gets the empty ship list, the relay its close (pushUserDsClose), the last ship record, and fresh party records around the dock return.
     * The others get the same records. Every expedition goes to returning and the reload after the leave to the party flow.
     * @param {string} sn
     */
    async pushBackToDockAsync(sn) {
        const BlessTokens = TagManager.BlessTokens;
        const CharBuffs = TagManager.CharBuffs;
        const Party = TagManager.Party;
        const PetManager = TagManager.PetManager;
        const Ship = TagManager.Ship;
        const WorldMove = TagManager.WorldMove;
        try {
            const { charId } = this._worldTopic.session(sn);
            await this._pushStayersFlowEndOfLeaderAsync(charId);
            const party = this._partyTopic.partyOf(charId);
            const leader = party.members[0];
            const { chars, buffsOf } = await PartyHandler.memberBuffsAsync(this._charRepo, this._db3Repo, this._runtime, party, memberCharId => this._heroPathStatusEffectsAsync(memberCharId));
            const petManagers = new Map();
            const enhanceNoticesOf = new Map();
            for (const member of party.members) {
                petManagers.set(member.charId, await CharHandler.petManagerFrameAsync(this._charRepo, tableCharId(member.charId), this._runtime.nowUnixMs()));
                enhanceNoticesOf.set(member.charId, (await this._enhancePointFramesAsync(member.charId, false)).notice);
            }
            if (this._isGone2(party, `sn=${sn}`)) return;
            const boards = charIdOf => BlessTokens.serialize(tableCharId(charIdOf));
            const oldRecord = party.last1062;
            if (party.members.length > 1) this._logger.log(`guessed the way back of party ${party.partyId} goes at once, without waiting for the members' settlement uploads (sn=${sn})`);

            this._pushChar2(charId, BlessTokens.serialEmpty(TagManager.tagOf(BlessTokens), ), TagManager.tagOf(BlessTokens));
            if (this._userDsTopic.hasRelay(party.partyId)) this._pushUserDsClose(party);
            if (oldRecord !== null) this._pushChar2(charId, oldRecord, TagManager.tagOf(Ship));
            this._pushChar2(charId, boards(charId), TagManager.tagOf(BlessTokens));
            this._pushChar2(charId, boards(charId), TagManager.tagOf(BlessTokens));
            this._pushChar2(charId, buffsOf.get(charId), TagManager.tagOf(CharBuffs));
            this._pushChar2(charId, petManagers.get(charId), TagManager.tagOf(PetManager));
            if (enhanceNoticesOf.get(charId).length > 0) this._worldTopic.pushChar(charId, enhanceNoticesOf.get(charId));
            this._pushChar2(charId, buffsOf.get(charId), TagManager.tagOf(CharBuffs));
            this._worldTopic.pushPartyMembersExcept(party.partyId, leader.charId, memberCharId => [
                { frames: [BlessTokens.serialEmpty(TagManager.tagOf(BlessTokens), )], label: String(TagManager.tagOf(BlessTokens)) },
                { frames: [boards(memberCharId)], label: String(TagManager.tagOf(BlessTokens)) },
                { frames: [buffsOf.get(memberCharId)], label: String(TagManager.tagOf(CharBuffs)) },
                { frames: [petManagers.get(memberCharId), ...enhanceNoticesOf.get(memberCharId)], label: String(TagManager.tagOf(PetManager)) },
                { frames: [boards(memberCharId)], label: String(TagManager.tagOf(BlessTokens)) },
                { frames: [buffsOf.get(memberCharId)], label: String(TagManager.tagOf(CharBuffs)) },
            ]);

            PartyHandler.renumberParty(this._partyTopic, this._microPlayTopic, party, this._runtime.nowDotNetTicksText());
            this._partyTopic.backToTown(party, leader);
            const leaderInfo = Party.serialize(party, [leader], chars, party.partyState);
            const info = Party.serialize(party, party.members, chars, party.partyState);

            this._pushChar2(charId, leaderInfo, TagManager.tagOf(Party));
            this._pushChar2(charId, info, TagManager.tagOf(Party));
            this._pushChar2(charId, WorldMove.serialize(WorldMove.VILLAGE), TagManager.tagOf(WorldMove));
            this._worldTopic.pushPartyMembersExcept(party.partyId, leader.charId, () => [
                { frames: [WorldMove.serialize(WorldMove.VILLAGE)], label: String(TagManager.tagOf(WorldMove)) },
                { frames: [info], label: String(TagManager.tagOf(Party)) },
            ]);
            for (const member of party.members) {
                const memberSn = this._worldTopic.snOfChar(member.charId);
                if (memberSn === null) continue;
                const session = this._worldTopic.session(memberSn);
                PartyHandler.returnFromBattle(session);
                this._partyTopic.boardExpeditionParty(member.charId, party.partyId);
                session.movedByParty();
            }
        } catch (error) {
            this._logger.logError(`back to the dock of sn=${sn} failed`, error);
        }
    }

    /**
     * @param {string} remoteAddress
     * @param {{ write: (frames: Buffer[]) => void, end: () => void }} relay
     * @returns {{ party: object, releasePartyIdCancel: () => void } | null} the party of the relay
     */
    pushUserDsConnect(remoteAddress, relay) {
        const MessageRegistry = TagManager.MessageRegistry;
        const UserDsIdentify = TagManager.UserDsIdentify;
        const party = this._userDsPartyFor(remoteAddress);
        if (party === null) {
            this._logger.log(`userDS relay <- connect from ${remoteAddress}: no started ship waits for its relay -> no answer`);
            return null;
        }
        const partyId = party.partyId;
        this._userDsTopic.attachRelay(partyId, relay);
        const releasePartyIdCancel = this._partyTopic.keepUntilPartyIdEnds(party, () => this._endRelayOfEndedPartyId(partyId, relay));

        this._pushRelay(party, [MessageRegistry.serialWorld(TagManager.tagOf(MessageRegistry), TagManager.registryMessages()), UserDsIdentify.serialize()]);
        return { party, releasePartyIdCancel };
    }

    /**
     * the userDS logs in with its entity id: the tag table, the login ack, the feature list, the battle order with the userDS's MicroPlay ticket
     * @param {object} party
     * @param {bigint} entityId
     */
    pushUserDsLogin(party, entityId) {
        const FeatureSwitches = TagManager.FeatureSwitches;
        const MessageRegistry = TagManager.MessageRegistry;
        const UserDsEstablished = TagManager.UserDsEstablished;
        if (entityId !== BigInt(party.userDs.entityIdText)) this._logger.log(`userDS relay <- login of entity ${entityId}, the 1183 gave ${party.userDs.entityIdText}`);
        const order = this._battleOrder2(party, { kind: "userDs", ownerId: BigInt(party.userDs.entityIdText), ownerSn: MicroPlayWire.USER_DS_OWNER_SN });

        this._pushRelay(party, [MessageRegistry.serialize(TagManager.registryMessages()), UserDsEstablished.serialize(), FeatureSwitches.serialize(), order]);
    }

    /** the userDS is ready: the launch head without a member @param {object} party */
    pushUserDsReady(party) {
        if (party.ship.isPracticeMode === 1) this._logger.log(`guessed: the userDS's launch head of practice ship ${party.partyId} carries the ship's practice values (hp ${party.ship.practiceHp}, phase ${party.ship.practicePhase}) and the dossiers it relays the practice mark -1 (904 unknown7, -1 on every solo practice departure)`);
        this._pushRelay(party, [TagManager.LaunchShip.serialWithoutMember(TagManager.tagOf(TagManager.LaunchShip), party.ship.questId, BattleService._shipPracticeEcho(party.ship))]);
    }

    /**
     * @param {object} party
     * @param {number | null} hostId
     */
    async pushUserDsRegisterServerAsync(party, hostId) {
        try {
            this._partyTopic.userDsRegistered(party, hostId);
            if (!PartyHandler.isLeaderLoaded(party)) {
                this._logger.log(`userDS relay <- board of party ${party.partyId} before the leader's battle loaded -> the start waits for it`);
                return;
            }
            this._logger.log(`guessed the start of party ${party.partyId} goes ${BattleService.START_AFTER_USER_DS_BOARD_MS} ms after the userDS board that came after the leader's battle loaded (+0.44..0.62 s)`);
            this._runtime.after(BattleService.START_AFTER_USER_DS_BOARD_MS, () => this._startBattleOfShipAsync(party));
        } catch (error) {
            this._logger.logError(`userDS register of party ${party.partyId} failed`, error);
        }
    }

    // the leader's battle loaded and the userDS board are both in: the relay's game start, then every member's battle entry
    async _startBattleOfShipAsync(party) {
        try {
            if (this._isGone2(party, "ship start") || party.userDs === null) return;
            await this._startGameOnRelayAsync(party);
            await this._enterBattle2Async(party, party.members.map(member => member.charId));
        } catch (error) {
            this._logger.logError(`start of the ship of party ${party.partyId} failed`, error);
        }
    }

    /**
     * the leader alone on the ship gets no MemberDossier here: its MemberDossier came with the game start
     * @param {object} party
     */
    async pushUserDsFightLoad2Async(party) {
        const OwnNameRecord = TagManager.OwnNameRecord;
        try {
            const members = party.members.slice().sort((a, b) => a.slot - b.slot);
            const chars = await this._memberChars2Async(party, []);
            const now = this._runtime.nowUnixMs();
            const isLeaderAlone = members.length === 1;
            const frames = [];
            for (const member of members) {
                if (!isLeaderAlone) frames.push(await this._memberDossierAsync(party, member, now));
                frames.push(OwnNameRecord.serialize(chars.get(member.charId).char_name));
            }
            if (this._isGone2(party, "userDS fight load 2")) return;

            this._pushRelay(party, frames);
        } catch (error) {
            this._logger.logError(`userDS fight load 2 of party ${party.partyId} failed`, error);
        }
    }

    /** the userDS heartbeat: its echo @param {object} party */
    pushUserDsHeartbeat(party) {
        this._pushRelay(party, [TagManager.Heartbeat.serialize()]);
    }

    /** @param {object} party @param {string} name */
    async pushUserDsOwnNameRecordAsync(party, name) {
        const OwnNameRecord = TagManager.OwnNameRecord;
        try {
            const chars = await this._memberChars2Async(party, []);
            const char = [...chars.values()].find(row => row.char_name.toLowerCase() === name.toLowerCase()) ?? null;
            if (char === null) {
                this._logger.log(`userDS relay <- name query of "${name}", no member -> no answer`);
                return;
            }

            this._pushRelay(party, [OwnNameRecord.serialize(char.char_name)]);
        } catch (error) {
            this._logger.logError(`userDS name query of party ${party.partyId} failed`, error);
        }
    }

    /**
     * @param {object} party
     */
    async pushUserDsPetListAsync(party) {
        const UserDsLaunchDone = TagManager.UserDsLaunchDone;
        try {
            const leaderCharId = party.members[0].charId;
            const members = party.members.toSorted((a, b) => a.slot - b.slot);
            const grantedOf = await this._useEveryPlacedStoneAsync(members);
            const rollsOf = await this._blessRollsAsync(members.map(member => member.charId), party.ship.isPracticeMode === 1);
            const petsOf = new Map();
            for (const member of members) petsOf.set(member.charId, await this._battleReadyPetsAsync(member.charId));
            if (this._isGone2(party, "userDS battle ready")) return;
            const rolls = members.map(member => rollsOf.get(member.charId).roll);
            const otherRolls = members.filter(member => member.charId !== leaderCharId).map(member => rollsOf.get(member.charId).roll);
            const pets = petsOf.get(leaderCharId);
            const leaderNotice = this._blessNotices(rollsOf.get(leaderCharId).statuses);
            const leaderFrames = leaderNotice.length === 0
                ? [UserDsLaunchDone.serialize(), rollsOf.get(leaderCharId).roll, pets, ...otherRolls]
                : [UserDsLaunchDone.serialize(), ...leaderNotice, pets, ...rolls];

            this._worldTopic.pushChar(leaderCharId, [...this._placedStoneAnswers(grantedOf, leaderCharId, party), ...leaderFrames]);
            for (const member of members) {
                if (member.charId === leaderCharId) continue;
                const notice = this._blessNotices(rollsOf.get(member.charId).statuses);
                if (notice.length > 0) this._logger.log(`guessed the bless notice of a member holding a bless sailing status first on its lane, before the rolls (party ${party.partyId}, slot ${member.slot})`);
                this._worldTopic.pushChar(member.charId, [...this._placedStoneAnswers(grantedOf, member.charId, party), ...notice, ...rolls, petsOf.get(member.charId)]);
            }
        } catch (error) {
            this._logger.logError(`userDS battle ready of party ${party.partyId} failed`, error);
        }
    }

    /** @param {string} memberCharId topic char id @returns {Promise<Buffer>} */
    async _battleReadyPetsAsync(memberCharId) {
        const CharPets = TagManager.CharPets;
        const charId = tableCharId(memberCharId);
        const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
        const summonCount = char.summoned_pet_id === null ? CharPets.NO_SUMMON_COUNT : CharPets.BATTLE_SUMMON_COUNT;
        const sn = this._worldTopic.snOfChar(memberCharId);
        const session = sn === null ? null : this._worldTopic.session(sn);
        if (session === null || session.isBattleReadyPetListSent) return CharPets.serialEmpty(TagManager.tagOf(CharPets), summonCount);
        const pets = OwnedPets.ofAll(await this._charRepo.selectOwnerPetsAsync(charId), await this._db3Repo.selectPetsAsync(), await this._db3Repo.selectPetLevelsAsync());
        const preschoolPetId = await CharHandler.preschoolPetIdAsync(this._charRepo, charId);
        session.battleReadyPetListSent();
        this._logger.log(`guessed: the first battle ready of this char entry carries the full pet list (${pets.length} pet(s)), its tail flag 0 and summon count ${summonCount}; later battle readies the empty form (sn=${sn})`);
        return CharPets.serialize(pets, char.summoned_pet_id, this._runtime.nowDotNetTicksText(), CharPets.TAIL_AFTER_REQUEST, summonCount, preschoolPetId);
    }

    /** @param {string} memberCharId topic char id @param {boolean} isBattleEnd false on a way back @returns {Promise<{ points: Buffer[], notice: Buffer[] }>} */
    async _enhancePointFramesAsync(memberCharId, isBattleEnd) {
        const SystemMessage = TagManager.SystemMessage;
        const charId = tableCharId(memberCharId);
        const isAwakened = (await CharHandler.skillEnhancesBySkillAsync(this._charRepo, this._db3Repo, charId)).size > 0;
        if (!isAwakened) return { points: [], notice: [] };
        const { skill_enhance_points: pool } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
        const sn = this._worldTopic.snOfChar(memberCharId);
        const session = sn === null ? null : this._worldTopic.session(sn);
        const isPointsDue = isBattleEnd && session !== null && !session.isEnhancePointsSentAtBattleEnd;
        if (isPointsDue) session.enhancePointsSentAtBattleEnd();
        const notice = pool === 0 ? [SystemMessage.serialize(SystemMessage.SKILL_ENHANCE, SystemMessage.SKILL_ENHANCE_NEED_CHARGE_ARGS, SystemMessage.CHAT_KIND)] : [];
        this._logger.log(`guessed: char of sn=${sn} holds an awakened skill, pool ${pool} -> ${isPointsDue ? "its pool (the first battle end of its char entry)" : "no pool"}, ${notice.length > 0 ? "the charge notice (pool 0)" : "no charge notice"}`);
        return { points: isPointsDue ? [TagManager.EnhancePoints.serialize(pool)] : [], notice };
    }

    // the battle ready of a ship's members (a solo run: its one member): the ship's stones are shared, every member's placed stones
    // (PartyHandler.placedStonesOf) are used from that member's own items and each status goes to every member on the ship
    // (_useBlessStonesAsync); per placer (topic char id) its grant, none without a placed stone. A practice fight places none
    async _useEveryPlacedStoneAsync(members) {
        const grantedOf = new Map();
        const receiverCharIds = members.map(member => tableCharId(member.charId));
        for (const member of members) {
            const placed = PartyHandler.placedStonesOf(this._worldTopic, member.charId);
            if (placed === null) continue;
            if (members.length > 1) this._logger.log(`ship bless stones shared: the stones [${placed.tokens.join(", ")}] placed by ${member.charId} are used from its items, their statuses to all ${members.length} members`);
            grantedOf.set(member.charId, await this._useBlessStonesAsync(placed.sn, tableCharId(member.charId), placed.tokens, receiverCharIds));
            PartyHandler.blessStonesUsed(this._partyTopic, placed.session, member.charId);
        }
        return grantedOf;
    }

    // a party member's answers to the stones it placed (the item rows, the titles they moved), first on its own lane at the battle ready
    _placedStoneAnswers(grantedOf, charId, party) {
        const granted = grantedOf.has(charId) ? grantedOf.get(charId) : null;
        if (granted === null) return [];
        this._logger.log(`guessed the placer's stone answers (item rows, titles) first on its own lane at the battle ready of party ${party.partyId} (${charId})`);
        return [granted.rowsAnswer, ...granted.titleAnswers];
    }

    _blessNotices(statuses) {
        const SystemMessage = TagManager.SystemMessage;
        if (statuses.length === 0) return [];
        return [SystemMessage.serialize(BlessSailing.noticeKey(statuses), BlessSailing.noticeArgs(statuses), SystemMessage.CHAT_KIND)];
    }

    /**
     * every member's bless rolls from the bless sailing statuses it holds; a practice fight counts none of them (no notice, empty rolls,
     * the statuses kept for a later fight)
     * @param {string[]} charIds @param {boolean} isPracticeFight
     */
    async _blessRollsAsync(charIds, isPracticeFight) {
        const NoOwnerMap = TagManager.NoOwnerMap;
        const stones = await this._db3Repo.selectBlessStonesAsync();
        const now = this._runtime.nowUnixMs();
        const rollsOf = new Map();
        for (const charId of charIds) {
            const timed = await this._charRepo.selectTimedEffectsAsync(tableCharId(charId), BigInt(now));
            const statuses = isPracticeFight ? [] : BlessSailing.statusesOf(timed);
            if (isPracticeFight && BlessSailing.statusesOf(timed).length > 0) this._logger.log(`practice fight: the bless sailing statuses ${charId} holds are not counted (no notice, no rolls) and kept`);
            const stoneTypes = BlessSailing.stoneTypesOf(statuses, stones);
            const bonuses = BlessSailing.roll(BlessSailing.bonusKindsOf(stoneTypes), (min, maxExclusive) => this._runtime.randomInt(min, maxExclusive));
            if (stoneTypes.includes(BlessSailing.STONE_TYPE.EXP)) this._logger.log(`guessed the EXP bless stone's status gives the EXP percent roll (${charId})`);
            if (bonuses.length > 0) this._logger.log(`guessed the bless rolls ${bonuses.map(bonus => `${bonus.bonusKind}:${bonus.bonusValue}`).join(", ")} of ${charId} (uniform whole numbers in the item text's ranges: AP 5~10, EXP 50~100 %, luck 7)`);
            const sn = this._worldTopic.onlineSnOfChar(charId);
            const session = sn === null ? null : this._worldTopic.session(sn);
            if (session !== null && session.expedition !== null) session.blessBonusesRolled(bonuses);
            rollsOf.set(charId, { timed, statuses, roll: NoOwnerMap.serialOwnerRouted(NoOwnerMap.ROUTE_TAG, tableCharId(charId), bonuses) });
        }
        return rollsOf;
    }

    async _expeditionEffectsFrameAsync(charId, slot) {
        const { char_name: charName } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, tableCharId(charId)));
        return TagManager.ExpeditionEffects.serialize(charName, slot, await CharHandler.expeditionBuffLevelAsync(this._charRepo, this._db3Repo, tableCharId(charId)), await this._homeServicesAsync(tableCharId(charId)));
    }

    /** the char's running HOME VIP / VVIP for its effects lists (CharBuffs.homeServicesOf) @param {bigint} charId */
    async _homeServicesAsync(charId) {
        const now = this._runtime.nowUnixMs();
        return TagManager.CharBuffs.homeServicesOf(await this._charRepo.selectTimedEffectsAsync(charId, BigInt(now)), now);
    }

    /**
     * the derived status effects the char carries now: the Hero's Path's (DialogHandler.heroPathStatusEffectsAsync), then the growth
     * blessing (CharHandler.growthBlessStatusEffectsAsync) @param {bigint} charId
     */
    async _heroPathStatusEffectsAsync(charId) {
        const issues = [];
        const effects = await DialogHandler.heroPathStatusEffectsAsync(this._charRepo, this._db3Repo, charId, issues);
        for (const issue of issues) this._logger.log(`open: ${issue} (char ${charId})`);
        return [...effects, ...await CharHandler.growthBlessStatusEffectsAsync(this._charRepo, charId)];
    }

    /** the status effects the char's stats count: the running ones, then the Hero's Path's @param {bigint} charId @param {bigint} now unix ms */
    async _countedStatusEffectsAsync(charId, now) {
        return [...await this._charRepo.selectActiveEffectsAsync(charId, now), ...await this._heroPathStatusEffectsAsync(charId)];
    }

    /**
     * the char's buffs list: the permanent effects named, then the Hero's Path's status effects, then the timed effects
     * @param {bigint} charId @param {string} charName @param {string[]} permanent @param {object[]} timedEffects @param {number} now unix ms
     * @param {number | null} expeditionBuffLevel @returns {Promise<Buffer>}
     */
    async _charBuffsAsync(charId, charName, permanent, timedEffects, now, expeditionBuffLevel) {
        const CharBuffs = TagManager.CharBuffs;
        return CharBuffs.serialLeveled(TagManager.tagOf(CharBuffs), charName, permanent, await this._heroPathStatusEffectsAsync(charId), timedEffects, now, expeditionBuffLevel);
    }

    /**
     * the userDS's battle result of one member: that member's settlement (_pushPartyBattleResultAsync)
     * @param {object} party
     * @param {number} memberIndex the member's slot
     */
    async pushUserDsBattleResultAsync(party, memberIndex) {
        try {
            const member = this._memberOfSlot(party, memberIndex);
            if (member === null) {
                this._logger.log(`userDS relay <- battle result of slot ${memberIndex}, no member -> no answer`);
                return;
            }
            await this._pushPartyBattleResultAsync(party, member);
        } catch (error) {
            this._logger.logError(`userDS battle result of party ${party.partyId} failed`, error);
        }
    }

    /**
     * the userDS's battle animation report: the killing blow after every member's battle result gets the kill's answers on the relay (the kill
     * time, the core drop); any other report gets nothing
     * @param {object} party
     * @param {Buffer} body
     */
    pushUserDsBattleAnimationReport(party, body) {
        const win = party.win;
        if (win === null || win.isKillAnswered || !PartyHandler.isEveryBattleResultIn(party, win)) {
            this.logRelayQuestion(party, body);
            return;
        }
        this._logger.log(`userDS relay <- the killing blow's report of party ${party.partyId} after every battle result -> kill time, core drop`);
        this._answerKill(party, win);
    }

    /** the userDS's basket update of one member (_pushPartyBasketUpdate) @param {object} party @param {number} memberIndex */
    pushUserDsBasketUpdate(party, memberIndex) {
        this._pushPartyBasketUpdate(party, memberIndex);
    }

    _pushPartyBasketUpdate(party, memberIndex) {
        const ItemBasket = TagManager.ItemBasket;
        const member = this._memberOfSlot(party, memberIndex);
        if (member === null) {
            this._logger.log(`basket update of slot ${memberIndex} of party ${party.partyId}, no member -> no answer`);
            return;
        }
        this._partyTopic.corePicked(party, memberIndex);
        this._logger.log(`guessed the core drop of slot ${memberIndex} of party ${party.partyId} = the fixed basket item ${ItemBasket.UPDATE_ITEMS.map(([itemClass, count]) => `${itemClass} x${count}`).join(", ")} (the world's roll from the boss's reward table is not proven)`);
        this._pushChar2(member.charId, ItemBasket.serialize(ItemBasket.UPDATE_ITEMS, ItemBasket.BASKET_STATE), TagManager.tagOf(ItemBasket));
    }

    // frames for the battle's host: the relay of a ship with its userDS, else the leader's game
    _pushHostFrames(party, frames) {
        if (this._isUserDsShip(party)) {
            this._pushRelay(party, frames);
            return;
        }
        this._worldTopic.pushChar(party.members[0].charId, frames);
    }

    _isUserDsShip(party) {
        return party.ship.userDsMode !== TagManager.Ship.USER_DS_OFF;
    }

    // the kill's answers to the host: the kill time, the core drop
    _answerKill(party, win) {
        this._partyTopic.killAnswered(win);
        this._pushHostFrames(party, [TagManager.BossKillTime.serialize(), TagManager.BossCoreDrop.serialize()]);
    }

    async _pushPartyBattleResultAsync(party, member) {
        const GoalResult = TagManager.GoalResult;
        const GuildConnectComplete = TagManager.GuildConnectComplete;
        const win = this._partyTopic.winOf(party);
        if (win.reportedSlots.has(member.slot)) {
            this._logger.log(`battle result of slot ${member.slot} of party ${party.partyId} again -> no answer`);
            return;
        }
        this._partyTopic.battleResultReported(win, member.slot);
        if (PartyHandler.isEveryBattleResultIn(party, win) && !win.isRewardPhaseSet) {
            this._partyTopic.rewardPhaseSet(win);
            this._logger.log(`state: every battle result of party ${party.partyId} in -> the reward phase in ${BattleService.REWARD_PHASE_AFTER_BATTLE_RESULT_MS} ms`);
            this._runtime.after(BattleService.REWARD_PHASE_AFTER_BATTLE_RESULT_MS, () => this._pushRewardPhaseAsync(party, win));
        }
        const sn = this._worldTopic.snOfChar(member.charId);
        const session = sn === null ? null : this._worldTopic.session(sn);
        const plan = session === null || session.expedition === null ? null : await this._planWinAsync(sn, session);
        this._partyTopic.settlementPlanned(win, member.slot, member.charId, plan);
        const isLeaderOfHostedShip = !this._isUserDsShip(party) && party.members[0].charId === member.charId;
        if (plan === null) {
            this._logger.log(`battle result of slot ${member.slot} of party ${party.partyId}: its char is offline -> no settlement`);
            if (!this._isUserDsShip(party)) await this._pushHostedLeaderResultAsync(party, win);
            return;
        }
        const isMemberOfUserDsShip = this._isUserDsShip(party) && party.members[0].charId !== member.charId;
        const trainingPoints = isMemberOfUserDsShip ? [await this._trainingPointsFrameAsync(plan.charId)] : [];
        if (this._isGone2(party, "battle result") || party.win !== win) return;
        session.enterStage(EXPEDITION_STAGE.PARTY_WON);
        if (isLeaderOfHostedShip) {
            await this._pushHostedLeaderResultAsync(party, win);
            return;
        }
        const frames = [...trainingPoints, ...plan.goals.map(goal => GoalResult.serialize(goal, plan.charName)), ...plan.titleFrames.slice(0, 1), plan.recordBefore];
        if (plan.guild !== null) {
            this._logger.log(`guessed the 1117 after the win's record for a char in a guild, the coffin values (unknown2 44, unknown4 0) (sn=${sn})`);
            frames.push(GuildConnectComplete.serialBattleCompletion(TagManager.tagOf(GuildConnectComplete)));
        }
        if (isMemberOfUserDsShip) this._logger.log(`guessed: the member's training points (its current available and spent) before its goals at every win of a userDS ship, on every lane but the leader's (the server does not track a change of training points in a battle) (slot ${member.slot}, sn=${sn})`);
        else this._logger.log(`guessed no 500 training points at the kill (its cause is not proven) (sn=${sn})`);

        this._worldTopic.pushWorld(sn, frames);
        if (!this._isUserDsShip(party)) await this._pushHostedLeaderResultAsync(party, win);
    }

    /** @param {object} party @param {object} win */
    async _pushHostedLeaderResultAsync(party, win) {
        const BossCoreDrop = TagManager.BossCoreDrop;
        const BossKillTime = TagManager.BossKillTime;
        const GoalResult = TagManager.GoalResult;
        const GuildConnectComplete = TagManager.GuildConnectComplete;
        const leader = party.members[0];
        const entry = win.plans.get(leader.slot);
        if (win.isKillAnswered || entry === undefined || !PartyHandler.isEveryBattleResultIn(party, win)) return;
        this._partyTopic.killAnswered(win);
        if (entry.plan === null) {
            this._logger.log(`state: the leader of party ${party.partyId} is offline -> no kill answers to its game`);
            return;
        }
        const { plan } = entry;
        const skillEnhances = await CharHandler.heldSkillEnhancesFrameAsync(this._charRepo, this._db3Repo, plan.charId);
        if (this._isGone2(party, "hosted kill") || party.win !== win) return;
        this._logger.log(`guessed: the kill's answers of party ${party.partyId} without the userDS ride the leader's own frames after its goals, once every battle result is in`);
        if (plan.guild !== null) this._logger.log(`guessed the 1117 after the win's record for a char in a guild, the coffin values (unknown2 44, unknown4 0) (party ${party.partyId})`);

        this._worldTopic.pushChar(leader.charId, [
            ...(skillEnhances === null ? [] : [skillEnhances]),
            ...plan.goals.map(goal => GoalResult.serialize(goal, plan.charName)),
            BossKillTime.serialize(),
            BossCoreDrop.serialize(),
            ...plan.titleFrames.slice(0, 1),
            plan.recordBefore,
            ...(plan.guild === null ? [] : [GuildConnectComplete.serialBattleCompletion(TagManager.tagOf(GuildConnectComplete))]),
        ]);
    }

    // the reward phase of a party's won battle closes: every member's baskets (its first mission after the first), the host's result notice after
    // the first lane's baskets, every lane's bonus roll clear; then per member by slot its drops (the acquire notice to every member, the item
    // rows to the owner, its second mission after the first drop), its record, gauges and finish (as solo), and the settlement push
    async _pushRewardPhaseAsync(party, win) {
        const ActionPoints = TagManager.ActionPoints;
        const ItemAcquired = TagManager.ItemAcquired;
        const ItemBasket = TagManager.ItemBasket;
        const NoOwnerMap = TagManager.NoOwnerMap;
        const QuestFinish = TagManager.QuestFinish;
        const ResultNotice = TagManager.ResultNotice;
        const TransformGauge = TagManager.TransformGauge;
        try {
            if (!this._partyTopic.isAlive(party) || party.win !== win) {
                this._logger.log(`state: reward phase of party ${party.partyId} -> its battle ended meanwhile, nothing`);
                return;
            }
            const settled = [...win.plans].filter(([, entry]) => entry.plan !== null).toSorted(([a], [b]) => a - b);
            for (const slot of win.reportedSlots) if (!win.plans.has(slot)) this._logger.log(`state: reward phase of party ${party.partyId} -> the settlement of slot ${slot} is not planned yet, none`);
            const lanes = settled.map(([, entry]) => entry.charId);
            const missionsSentOf = new Map(settled.map(([slot]) => [slot, 0]));
            this._logger.log(`state: reward phase of party ${party.partyId} -> ${settled.length} settlement(s)`);
            this._logger.log(`guessed the basket state of party ${party.partyId}: a member whose basket a core drop opened gets the solo states (open, then closed on the last), the others closed on every basket`);
            this._logger.log(`guessed the action points and transform gauge before the finish on every lane of party ${party.partyId}`);
            this._logger.log(`guessed no pause before a member's drops in party ${party.partyId} (one lane paused 2.6 s)`);
            for (const [index, [slot, { charId, plan }]] of settled.entries()) {
                const state = step => win.corePickedSlots.has(slot) ? step.state : ItemBasket.CLOSED_STATE;
                const baskets = plan.basketSteps.map(step => ItemBasket.serialize(step.items.map(item => [item.itemClass, item.count]), state(step)));
                const firstMission = plan.missions.length > 0 ? [plan.missions[0]] : [];
                missionsSentOf.set(slot, firstMission.length);

                this._worldTopic.pushChar(charId, [...baskets.slice(0, 1), ...firstMission, ...baskets.slice(1)]);
                if (index === 0) this._pushHostFrames(party, [ResultNotice.serialize()]);
            }
            for (const charId of lanes) this._pushChar2(charId, NoOwnerMap.serialize(), TagManager.tagOf(NoOwnerMap));
            for (const [slot, { charId, plan }] of settled) {
                let missionsSent = missionsSentOf.get(slot);
                for (const [index, drop] of plan.drops.entries()) {
                    const acquired = ItemAcquired.serialize(drop, plan.charName);
                    const rows = plan.rowsOfDrop(drop.itemClass);
                    if (rows.length > 0) this._worldTopic.pushChar(charId, rows);
                    for (const lane of lanes) this._pushChar2(lane, acquired, TagManager.tagOf(ItemAcquired));
                    if (index === 0 && missionsSent < plan.missions.length) this._pushChar2(charId, plan.missions[missionsSent++], TagManager.tagOf(TagManager.MissionProgress));
                }

                const storyFrames = await this._questClearedStoryFramesAsync(plan.charId, plan.questKey);
                this._worldTopic.pushChar(charId, [
                    plan.recordAfter,
                    ActionPoints.serialize(plan.gauges.ap + plan.totals.ap, TagManager.ActionPoints.FIXED_MEDITATION_TIME),
                    ...storyFrames,
                    TransformGauge.serialize(),
                    QuestFinish.serialize(plan.questKey, plan.rewards),
                ]);
                if (plan.coreBoostId !== null) this._worldTopic.pushChar(charId, [await this._coreBoostCountsFrameAsync(charId)]);
                await this._pushPartySettlementPushAsync(party, slot, charId, plan, missionsSent);
            }
        } catch (error) {
            this._logger.logError(`reward phase of party ${party.partyId} failed`, error);
        }
    }

    /**
     * the char's storyline rows waiting on the cleared quest (a QuestClear phase) take their Result (DialogHandler quest entry), in
     * their own transaction: the storyline list and the town signboards for the win's volley; [] when no row waits on the quest
     * @param {bigint} charId @param {string} questKey @returns {Promise<Buffer[]>}
     */
    async _questClearedStoryFramesAsync(charId, questKey) {
        const repos = { db3Repo: this._db3Repo, charRepo: this._charRepo, itemRepo: this._itemRepo, userRepo: this._userRepo };
        const quest = { trigger: DialogHandler.QUEST_TRIGGER.QUEST_CLEARED, now: this._runtime.nowUnixMs(), todayMissionId: null, questKey };
        const plan = await DialogHandler.planQuestAsync(charId, quest, repos);
        for (const issue of plan.issues) this._logger.log(`guessed: ${issue} (char ${charId})`);
        if (plan.hold !== null) return [];
        const now = this._runtime.nowUnixMs();
        const rewardMail = await DialogHandler.heroPathRewardMailAsync(this._db3Repo, questKey, await this._charRepo.selectCharStorylinesAsync(charId), now);
        const trans = await this._db.beginAsync();
        try {
            await plan.writeAsync(trans);
            if (rewardMail !== null) await UserHandler.sendMailAsync(trans, this._charRepo, this._itemRepo, charId, rewardMail.mail, rewardMail.items);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        const sn = this._worldTopic.onlineSnOfChar(characterIdHex(charId));
        if (sn === null) {
            this._logger.log(`state: quest ${questKey} cleared for char ${charId} offline -> its storyline written, nothing pushed`);
            return [];
        }
        const session = this._worldTopic.session(sn);
        const frames = await DialogHandler.storylineFramesAsync(repos, charId, session.npcTalk.signedOrderByBuilding);
        session.npcTalk.signedOrderByBuilding = frames.signedOrderByBuilding;
        for (const issue of frames.issues) this._logger.log(`guessed: ${issue} (char ${charId})`);
        if (rewardMail === null) return [frames.storylines, frames.signboards];
        const { CharMails } = TagManager;
        const { char_name: charName } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
        return [frames.storylines, frames.signboards, CharMails.serialize(await MailHandler.charMailsAsync(this._charRepo, this._itemRepo, charId), charName, now)];
    }

    async _pushPartySettlementPushAsync(party, slot, charId, plan, missionsSent) {
        const ExpeditionEffects = TagManager.ExpeditionEffects;
        const MallStorageItems = TagManager.MallStorageItems;
        const parts = await this._settlementUploadPartsAsync(plan.charId);
        const vending = await this._vendingSettlementFramesAsync(plan.charId, parts, this._runtime.nowUnixMs());
        const petManager = await CharHandler.petManagerFrameAsync(this._charRepo, plan.charId, this._runtime.nowUnixMs());
        const enhance = await this._enhancePointFramesAsync(charId, true);
        const blessEnded = await this._blessEndedBuffsAsync(this._worldTopic.onlineSnOfChar(charId), plan, parts, this._runtime.nowUnixMs());
        if (this._isGone2(party, "settlement push")) return;

        this._worldTopic.pushChar(charId, [
            MallStorageItems.serialize([]),
            petManager,
            ...enhance.points,
            ...enhance.notice,
            ...plan.titleFrames.slice(1),
            plan.recordAfter,
            ...plan.missions.slice(missionsSent),
            ...vending,
            ...blessEnded,
            parts.fatigueSpent,
            parts.fatigueRows,
            parts.questRecords,
            parts.wornRows,
            parts.wornItems,
            parts.quickSlotRefresh,
            parts.charLook,
            parts.charStats,
            parts.avatarSynthesis,
        ]);
        this._pushHostFrames(party, [ExpeditionEffects.serialize(parts.charName, slot, parts.expeditionBuffLevel, parts.homeServices)]);
    }

    /**
     * @param {object} party
     * @param {{ memberIndex: number, slotNo: number }} use
     */
    async pushUserDsQuickSlotUseAsync(party, { memberIndex, slotNo }) {
        const Effects = TagManager.ReviveEffects;
        try {
            const member = this._memberOfSlot(party, memberIndex);
            if (member === null) {
                this._logger.log(`userDS relay <- quick slot use of slot ${memberIndex}, no member -> no answer`);
                return;
            }
            const charId = tableCharId(member.charId);
            const now = this._runtime.nowUnixMs();
            const plan = await CharHandler.planQuickSlotUseAsync(this._charRepo, this._itemRepo, this._db3Repo, charId, slotNo, { isInParty: true, now: BigInt(now), isPracticeMode: this._session(member.charId).expedition?.isPracticeMode === true });
            const { refusal } = plan.use;
            if (refusal !== undefined) {
                const text = `userDS relay <- quick slot ${slotNo} (${plan.bar[slotNo] || "empty"}) of slot ${memberIndex} refused (${refusal}) -> no answer`;
                if (ItemUse.isNoUse(refusal)) this._logger.log(text);
                else this._logger.logError(text);
                return;
            }
            const written = await this._writeItemUseAsync(plan.use, now);
            const nowTicks = this._runtime.nowDotNetTicksText();
            if (plan.use.kind === ItemUse.KIND.QUICK_SLOT) {
                const answers = await CharHandler.potionAnswersAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, plan, written, now,
                    await ItemHandler.itemUseRowsAnswerAsync(this._db3Repo, written, nowTicks));

                this._worldTopic.pushChar(member.charId, answers);
                return;
            }
            const itemClass = plan.itemClasses.at(-1);
            const targets = party.members.filter(other => other !== member).map(other => other.slot);
            await this._countReviveItemAsync(party, member.charId, party.members.filter(other => other !== member).map(other => other.charId), itemClass);
            const answers = await CharHandler.reviveItemAnswersAsync(this._db3Repo, plan.bar, written, nowTicks);
            const titleAnswers = await CharHandler.titleAnswersAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, written.moved, now);

            this._pushRelay(party, [Effects.serialize(memberIndex, itemClass, ReviveEffectsModel.rowsOf(itemClass, targets))]);
            this._worldTopic.pushChar(member.charId, answers);
            if (titleAnswers.length > 0) this._worldTopic.pushChar(member.charId, titleAnswers);
        } catch (error) {
            this._logger.logError(`userDS quick slot use of party ${party.partyId} failed`, error);
        }
    }

    /**
     * @param {object} party
     * @param {{ casterIndex: number, targetIndex: number, itemClass: string }} use
     */
    async pushUserDsReviveItemUseAsync(party, { casterIndex, targetIndex, itemClass }) {
        const Effects = TagManager.ReviveEffects;
        try {
            const caster = this._memberOfSlot(party, casterIndex);
            if (caster === null) {
                this._logger.log(`userDS relay <- revive item ${itemClass} of slot ${casterIndex}, no member -> no answer`);
                return;
            }
            const casterId = tableCharId(caster.charId);
            const now = this._runtime.nowUnixMs();
            const use = await ItemHandler.planItemUseAsync(this._charRepo, this._itemRepo, this._db3Repo, casterId, { kind: ItemUse.KIND.REVIVE, itemClasses: [itemClass], now: BigInt(now), isPracticeMode: this._session(caster.charId).expedition?.isPracticeMode === true });
            if (use.refusal !== undefined) {
                this._logger.logError(`userDS relay <- revive item ${itemClass} of slot ${casterIndex} refused (${use.refusal}) -> no answer`);
                return;
            }
            const bar = await CharHandler.barAsync(this._charRepo, casterId);
            const written = await this._writeItemUseAsync(use, now);
            const answers = await CharHandler.reviveItemAnswersAsync(this._db3Repo, bar, written, this._runtime.nowDotNetTicksText());
            const titleAnswers = await CharHandler.titleAnswersAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, casterId, written.moved, now);

            const target = this._memberOfSlot(party, targetIndex);
            if (target !== null) await this._countReviveItemAsync(party, caster.charId, [target.charId], itemClass);
            this._pushRelay(party, [Effects.serialize(casterIndex, itemClass, ReviveEffectsModel.rowsOf(itemClass, [targetIndex]))]);
            this._worldTopic.pushChar(caster.charId, answers);
            if (titleAnswers.length > 0) this._worldTopic.pushChar(caster.charId, titleAnswers);
        } catch (error) {
            this._logger.logError(`userDS revive item use of party ${party.partyId} failed`, error);
        }
    }

    /**
     * @param {string} sn
     * @param {number} slotIndex
     * @param {string} shortcut
     */
    async pushSetBattleQuickSlotAsync(sn, slotIndex, shortcut) {
        try {
            const { charId } = this._worldTopic.session(sn);
            const party = this._partyTopic.partyOf(charId);
            const { slot: memberIndex } = party.members.find(member => member.charId === charId);
            const slot = await CharHandler.planSetSlotAsync(this._charRepo, tableCharId(charId), slotIndex, shortcut);
            const trans = await this._db.beginAsync();
            try {
                await CharHandler.writeSetSlotAsync(trans, this._charRepo, slot);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const inventory = await CharHandler.battleInventoryAsync(this._charRepo, this._itemRepo, this._db3Repo, tableCharId(charId), slot.bar, memberIndex, Number(sn));

            this._pushRelay(party, [inventory]);
            this._worldTopic.pushWorld(sn, CharHandler.setSlotAnswers(slot));
        } catch (error) {
            this._logger.logError(`battle quick slot ${slotIndex} of sn=${sn} failed`, error);
        }
    }

    /** @param {string} sn */
    async pushTransformAsync(sn) {
        const CharRecord = TagManager.CharRecord;
        const TransformGauge = TagManager.TransformGauge;
        const ExpeditionEffects = TagManager.ExpeditionEffects;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- transform before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const now = this._runtime.nowUnixMs();
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const member = this._partyTopic.partyOf(session.charId)?.members.find(candidate => candidate.charId === session.charId) ?? null;
            this._worldTopic.pushWorld(sn, [
                await CharHandler.charRecordAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, CharRecord.NO_REQUEST, now, 0),
                TransformGauge.serialize(),
                ExpeditionEffects.serialize(char.char_name, member === null ? BattleService.SOLO_SLOT : member.slot, await CharHandler.expeditionBuffLevelAsync(this._charRepo, this._db3Repo, charId), await this._homeServicesAsync(charId)),
            ], "1057 499 1050");
        } catch (error) {
            this._logger.logError(`transform of sn=${sn} failed`, error);
        }
    }

    /** the char's training points frame: its available points and what its skill ranks spent @param {bigint} charId @returns {Promise<Buffer>} */
    async _trainingPointsFrameAsync(charId) {
        const TrainingPoints = TagManager.TrainingPoints;
        const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
        const skills = await this._charRepo.selectCharSkillsAsync(charId);
        return TrainingPoints.serialize(char.vocation_tp, skills, await this._db3Repo.selectVocationSkillRanksAsync());
    }

    /** @param {string} sn */
    async pushTransformEndAsync(sn) {
        const TrainingPoints = TagManager.TrainingPoints;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- transform end before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const skills = await this._charRepo.selectCharSkillsAsync(charId);
            this._worldTopic.pushWorld(sn, [TrainingPoints.serialize(char.vocation_tp, skills, await this._db3Repo.selectVocationSkillRanksAsync())], String(TagManager.tagOf(TrainingPoints)));
        } catch (error) {
            this._logger.logError(`transform end of sn=${sn} failed`, error);
        }
    }

    /** @param {string} sn */
    async pushReloadInventoryAsync(sn) {
        const Inventory = TagManager.Inventory;
        const Party = TagManager.Party;
        try {
            const { charId } = this._worldTopic.session(sn);
            const packet = await this._inventory2Async(tableCharId(charId));
            const party = this._partyTopic.formedPartyOf(charId);
            const isFormedAloneInRetry = PartyHandler.awaitsRetryReload(party, charId) && PartyHandler.isFormedAloneOnHostedShip(party, this._isUserDsShip(party));
            const chars = isFormedAloneInRetry ? await this._memberChars2Async(party, []) : null;
            if (isFormedAloneInRetry) {
                this._logger.log(`guessed: 1-member party retry: the party record before its inventory (sn=${sn})`);
                this._worldTopic.pushWorld(sn, [Party.serialize(party, party.members, chars, party.partyState)], String(TagManager.tagOf(Party)));
            }

            this._worldTopic.pushWorld(sn, [packet], String(TagManager.tagOf(Inventory)));
        } catch (error) {
            this._logger.logError(`reload inventory of sn=${sn} failed`, error);
        }
    }

    /** @param {string} sn @param {bigint} ticks */
    async pushReloadRecordAsync(sn, ticks) {
        const CharRecord = TagManager.CharRecord;
        try {
            const charId = tableCharId(this._worldTopic.session(sn).charId);
            const record = await CharHandler.charRecordAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, ticks, this._runtime.nowUnixMs(), 0);

            this._worldTopic.pushWorld(sn, [record], String(TagManager.tagOf(CharRecord)));
        } catch (error) {
            this._logger.logError(`reload record of sn=${sn} failed`, error);
        }
    }

    /** @param {string} sn */
    async pushReloadQuestRecordsAsync(sn) {
        const QuestRecords = TagManager.QuestRecords;
        try {
            const session = this._worldTopic.session(sn);
            const packet = await this._questRecords2Async(tableCharId(session.charId), this._runtime.nowUnixMs());

            this._worldTopic.pushWorld(sn, [packet], String(TagManager.tagOf(QuestRecords)));
            const party = this._partyTopic.formedPartyOf(session.charId);
            if (PartyHandler.awaitsRetryReload(party, session.charId)) await this._pushRetryReloadedAsync(sn, session, party);
        } catch (error) {
            this._logger.logError(`reload quest records of sn=${sn} failed`, error);
        }
    }

    /** @param {string} sn */
    async pushReloadArrivalAsync(sn) {
        const BurnGauge = TagManager.BurnGauge;
        try {
            this._worldTopic.session(sn).arrivedAfterPartyMove();

            this._worldTopic.pushWorld(sn, [BurnGauge.serialize()], String(TagManager.tagOf(BurnGauge)));
        } catch (error) {
            this._logger.logError(`reload arrival of sn=${sn} failed`, error);
        }
    }

    /**
     * @param {string} sn
     */
    async pushRepairItemsAsync(sn) {
        const AvatarSynthesis = TagManager.AvatarSynthesis;
        const CharLook = TagManager.CharLook;
        const CharStats = TagManager.CharStats;
        const QuickSlotBar = TagManager.QuickSlotBar;
        const QuickSlotRefresh = TagManager.QuickSlotRefresh;
        const UpsertItems = TagManager.UpsertItems;
        const WornItems = TagManager.WornItems;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- repair before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const repairTime = BigInt(this._runtime.nowUnixMs());
            const repair = await CharHandler.planRepairWornAsync(this._charRepo, this._itemRepo, this._db3Repo, charId);
            if (repair.isRefused) {
                this._logger.log(`world <- repair price ${repair.price} more than the gold held -> no answer (sn=${sn})`);
                return;
            }
            const stats = (await CharHandler.charStatsAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, charId))
                .compute(await this._countedStatusEffectsAsync(charId, repairTime));
            const trans = await this._db.beginAsync();
            try {
                await CharHandler.writeRepairWornAsync(trans, this._itemRepo, repair);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const { rows, worn, char, items, quickSlots } = repair;

            if (rows.length > 0) this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, rows), this._runtime.nowDotNetTicksText(), [])], String(TagManager.tagOf(UpsertItems)));
            this._worldTopic.pushWorld(sn, [WornItems.serialize(worn, worn.filter(row => row.equipped_tab !== null))], String(TagManager.tagOf(WornItems)));
            this._worldTopic.pushWorld(sn, [QuickSlotRefresh.serialize(QuickSlots.bar(quickSlots))], String(TagManager.tagOf(QuickSlotRefresh)));
            this._worldTopic.pushWorld(sn, [CharLook.serialize(char, items, await this._weaponEffectBasisAsync(charId), await this._crystalStateAsync(charId))], String(TagManager.tagOf(CharLook)));
            this._worldTopic.pushWorld(sn, [QuickSlotBar.serialize(QuickSlots.bar(quickSlots))], String(TagManager.tagOf(QuickSlotBar)));
            this._worldTopic.pushWorld(sn, [CharStats.serialize(stats)], String(TagManager.tagOf(CharStats)));
            this._worldTopic.pushWorld(sn, [AvatarSynthesis.serialize()], String(TagManager.tagOf(AvatarSynthesis)));
        } catch (error) {
            this._logger.logError(`repair of sn=${sn} failed`, error);
        }
    }

    /** the char's party when its battle runs on the userDS, else null @param {string} charId topic char id */
    _userDsBattlePartyOf(charId) {
        const party = this._partyTopic.formedPartyOf(charId);
        return party !== null && PartyHandler.isUserDsShipStarted(party) ? party : null;
    }

    // a goddess revive in a userDS battle takes effect on the userDS relay, as a party revive item does: the char's slot as caster and target
    _pushUserDsGoddessRevive(sn, party, charId, itemClass, rest) {
        const ReviveEffects = TagManager.ReviveEffects;
        const { slot } = party.members.find(member => member.charId === charId);
        this._logger.log(`guessed: goddess ${itemClass} in a userDS battle -> revived on the userDS relay as a party revive item is (caster and target slot ${slot}, the asked service and its effects), ${rest} (sn=${sn})`);
        this._pushRelay(party, [ReviveEffects.serialize(slot, itemClass, ReviveEffectsModel.rowsOf(itemClass, [slot]))]);
    }

    /**
     * @param {string} sn
     * @param {string} itemClass
     */
    async pushGoddessAsync(sn, itemClass) {
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- goddess before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const userDsParty = this._userDsBattlePartyOf(session.charId);
            if (session.expedition?.isPracticeMode === true) {
                this._countRevives(this._partyTopic.partyOf(session.charId), [session.charId], BattleRevives.REVIVE_KIND.PRACTICE_REVIVE, itemClass);
                if (userDsParty !== null) {
                    this._pushUserDsGoddessRevive(sn, userDsParty, session.charId, itemClass, "nothing used");
                    return;
                }
                this._logger.log(`world <- goddess ${itemClass} in practice -> revived, nothing used (sn=${sn})`);
                this._worldTopic.pushWorld(sn, [TagManager.ReviveEffects.serialGoddess(TagManager.tagOf(TagManager.ReviveEffects), itemClass)]);
                return;
            }
            const charId = tableCharId(session.charId);
            const now = this._runtime.nowUnixMs();
            const use = await ItemHandler.planItemUseAsync(this._charRepo, this._itemRepo, this._db3Repo, charId, { kind: ItemUse.KIND.GODDESS, itemClasses: [itemClass], now: BigInt(now), isPracticeMode: false });
            if (use.refusal !== undefined) {
                this._logger.logError(`world <- goddess ${itemClass} refused (${use.refusal}) -> no answer (sn=${sn})`);
                return;
            }
            const written = await this._writeItemUseAsync(use, now);
            const titleAnswers = await CharHandler.titleAnswersAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, written.moved, now);
            const rowsAnswer = await ItemHandler.itemUseRowsAnswerAsync(this._db3Repo, written, this._runtime.nowDotNetTicksText());
            if (BattleRevives.kindOfItem(itemClass) === BattleRevives.REVIVE_KIND.VVIP_REVIVE) this._logger.log(`unchecked: VVIP ${itemClass} revives as a solo goddess service does (sn=${sn})`);
            this._countRevives(this._partyTopic.partyOf(session.charId), [session.charId], BattleRevives.kindOfItem(itemClass), itemClass);
            if (userDsParty !== null) {
                this._pushUserDsGoddessRevive(sn, userDsParty, session.charId, itemClass, "its item rows and titles on the world lane");
                this._worldTopic.pushWorld(sn, [rowsAnswer, ...titleAnswers]);
                return;
            }

            this._worldTopic.pushWorld(sn, [
                TagManager.ReviveEffects.serialGoddess(TagManager.tagOf(TagManager.ReviveEffects), itemClass),
                rowsAnswer,
                ...titleAnswers,
            ]);
        } catch (error) {
            this._logger.logError(`goddess of sn=${sn} failed`, error);
        }
    }

    /**
     * @param {string} sn
     * @param {number} slot
     */
    async pushBasketUpdateAsync(sn, slot) {
        const Tag = TagManager.ItemBasket;
        const code = TagManager.tagOf(Tag);
        try {
            const charId = this._worldTopic.session(sn).charId;
            const party = charId === null ? null : this._partyTopic.formedPartyOf(charId);
            if (party !== null && party.members.length > 1 && this._partyTopic.isHostedShipStarted(party)) {
                this._logger.log(`guessed the basket update of slot ${slot} of party ${party.partyId} without the userDS = the userDS one (sn=${sn})`);
                this._pushPartyBasketUpdate(party, slot);
                return;
            }
            this._worldTopic.pushWorld(sn, [Tag.serialize(Tag.UPDATE_ITEMS, Tag.BASKET_STATE)], String(code));
        } catch (error) {
            this._logger.logError(`basket update of sn=${sn} failed`, error);
        }
    }

    /** a battle given up ends the bless sailing statuses its char holds, as a win does @param {string} sn @param {bigint} charId */
    async _endHeldBlessStatusesAsync(sn, charId) {
        const statuses = BlessSailing.statusesOf(await this._charRepo.selectTimedEffectsAsync(charId, BigInt(this._runtime.nowUnixMs())));
        if (statuses.length === 0) return;
        const trans = await this._db.beginAsync();
        try {
            await PartyHandler.endBlessStatusesAsync(trans, this._charRepo, charId, statuses);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        this._logger.log(`guessed: the battle given up ends the bless sailing statuses ${statuses.map(status => status.status_effect_key).join(", ")} of ${charId} in the database, no buffs frame added to the abandon answers (sn=${sn})`);
    }

    /**
     * the abandon of a char alone in its battle: a solo practice fight's in its PRACTICE form, any other's ALONE
     * @param {string} sn
     */
    async pushAbandonAsync(sn) {
        const { ABANDON_FORM } = BattleService;
        try {
            const session = this._worldTopic.session(sn);
            const isSoloPractice = session.expedition.isPracticeMode === true && this._partyTopic.formedPartyOf(session.charId) === null;
            await this._pushAbandonFinishAsync(sn, isSoloPractice ? ABANDON_FORM.PRACTICE : ABANDON_FORM.ALONE);
        } catch (error) {
            this._logger.logError(`abandon of sn=${sn} failed`, error);
        }
    }

    // form (ABANDON_FORM): ALONE sends the result notice first, MEMBER none; both then send the finish, the pet manager outside a special-mode
    // quest, the enhance answers and the mall storage, the effects when they go to the char's own lane, and the pet list when a pet is
    // summoned. A close form sends the result notice (PRACTICE none; AFTER_LEAVE_WAIT as ALONE does; FLOW_RESTART_CLOSE on the char's own
    // lane, its next flow runs without the userDS), the closed finish and the pet list; its close asks answer the rest (pushAbandonAckAsync,
    // pushAbandonUploadAsync)
    async _pushAbandonFinishAsync(sn, form) {
        const { ABANDON_FORM } = BattleService;
        const CharPets = TagManager.CharPets;
        const QuestFinish = TagManager.QuestFinish;
        const ResultNotice = TagManager.ResultNotice;
        const MallStorageItems = TagManager.MallStorageItems;
        try {
            const session = this._worldTopic.session(sn);
            PartyHandler.abandonBattle({ worldTopic: this._worldTopic, partyTopic: this._partyTopic, microPlayTopic: this._microPlayTopic }, sn);
            session.abandonedAs(form);
            const charId = tableCharId(session.charId);
            const { questKey } = session.expedition;
            await this._endHeldBlessStatusesAsync(sn, charId);
            const party = this._partyTopic.formedPartyOf(session.charId);
            const isRelayed = party !== null && this._userDsTopic.hasRelay(party.partyId);
            const { summoned_pet_id: summonedPetId } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const pets = summonedPetId === null ? [] : [CharPets.serialize(
                OwnedPets.ofAll(await this._charRepo.selectOwnerPetsAsync(charId), await this._db3Repo.selectPetsAsync(), await this._db3Repo.selectPetLevelsAsync()),
                summonedPetId, this._runtime.nowDotNetTicksText(), CharPets.TAIL_AFTER_REQUEST, CharPets.BATTLE_SUMMON_COUNT, await CharHandler.preschoolPetIdAsync(this._charRepo, charId))];
            if (BattleService.ABANDON_CLOSE_FORMS.includes(form)) {
                this._logger.log(`guessed: the closed finish of ${questKey} carries 0 in its first value after the lists (a battle state value with no known source) (sn=${sn})`);
                if (form === ABANDON_FORM.AFTER_LEAVE_WAIT && isRelayed) this._pushRelay(party, [ResultNotice.serialize()]);
                else if (form !== ABANDON_FORM.PRACTICE) this._worldTopic.pushWorld(sn, [ResultNotice.serialize()], String(TagManager.tagOf(ResultNotice)));
                this._worldTopic.pushWorld(sn, [QuestFinish.serialAbandonClose(TagManager.tagOf(QuestFinish), questKey, form === ABANDON_FORM.PRACTICE)], String(TagManager.tagOf(QuestFinish)));
                if (pets.length > 0) this._worldTopic.pushWorld(sn, pets, String(TagManager.tagOf(CharPets)));
                return;
            }
            const isBattleEnd = form === ABANDON_FORM.ALONE;
            const skillEnhances = await CharHandler.heldSkillEnhancesFrameAsync(this._charRepo, this._db3Repo, charId);
            const isSpecialMode = await PartyHandler.isSpecialModeQuestAsync(this._db3Repo, questKey);
            const petManager = isSpecialMode ? [] : [await CharHandler.petManagerFrameAsync(this._charRepo, charId, this._runtime.nowUnixMs())];
            const enhance = await this._enhancePointFramesAsync(session.charId, true);
            const isLeaderOrSolo = party === null || party.members[0].charId === session.charId;
            const isMallFirst = party !== null && (!isLeaderOrSolo || (party.members.length === 1 ? !this._userDsTopic.hasRelay(party.partyId) : this._userDsTopic.hasRelay(party.partyId)));
            const petAnswers = [...petManager, ...(skillEnhances === null ? [] : [skillEnhances]), ...enhance.points, ...enhance.notice];
            const mall = MallStorageItems.serialize([]);
            const effectsRoute = await this._abandonEffectsRouteAsync(session);
            if (!isSpecialMode) this._logger.log(`open: the pet manager goes with the finish of every quest that is not special-mode (a few normal quests leave it out, by a rule not known) (sn=${sn})`);

            if (isBattleEnd && isRelayed) this._pushRelay(party, [ResultNotice.serialize()]);
            else if (isBattleEnd) this._worldTopic.pushWorld(sn, [ResultNotice.serialize()], String(TagManager.tagOf(ResultNotice)));
            this._worldTopic.pushWorld(sn, [QuestFinish.serialAbandon(TagManager.tagOf(QuestFinish), questKey)], String(TagManager.tagOf(QuestFinish)));
            this._worldTopic.pushWorld(sn, isMallFirst ? [mall, ...petAnswers] : [...petAnswers, mall]);
            if (effectsRoute.route === BattleService.ABANDON_EFFECTS_ROUTE.OWN) this._worldTopic.pushWorld(sn, [effectsRoute.effects], String(TagManager.tagOf(TagManager.ExpeditionEffects)));
            if (pets.length > 0) this._worldTopic.pushWorld(sn, pets, String(TagManager.tagOf(CharPets)));
        } catch (error) {
            this._logger.logError(`abandon of sn=${sn} failed`, error);
        }
    }

    /**
     * the abandon's quest records reload: a close form's answers before them, then the char's quest records; on a userDS ship the leader's
     * effects also to the relay, a member of a hosted ship its effects also to the leader's game
     * @param {string} sn
     */
    async pushAbandonAckAsync(sn) {
        const { ExpeditionEffects, QuestRecords } = TagManager;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- abandon ack before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const { route, effects, party, member } = await this._abandonEffectsRouteAsync(session);
            const closeAnswers = await this._abandonCloseAckAnswersAsync(sn, session);
            const questRecords = await this._questRecords2Async(tableCharId(session.charId), this._runtime.nowUnixMs());
            if (route === BattleService.ABANDON_EFFECTS_ROUTE.RELAY) this._pushRelay(party, [effects]);
            if (route === BattleService.ABANDON_EFFECTS_ROUTE.LEADER) {
                this._logger.log(`guessed the effects of slot ${member.slot} of hosted party ${party.partyId} go to the leader's game on the member's abandon ack (sn=${sn})`);
                this._pushChar2(party.members[0].charId, effects, TagManager.tagOf(ExpeditionEffects));
            }

            if (closeAnswers.length > 0) this._worldTopic.pushWorld(sn, closeAnswers);
            this._worldTopic.pushWorld(sn, [questRecords], String(TagManager.tagOf(QuestRecords)));
        } catch (error) {
            this._logger.logError(`abandon ack of sn=${sn} failed`, error);
        }
    }

    // the close form's answers before the quest records: PRACTICE the enhance answers and the mall storage; AFTER_LEAVE_WAIT the pet manager
    // outside a special-mode quest, the enhance answers and the mall storage; FLOW_RESTART_CLOSE the mall storage, the pet manager, the held
    // skill enhances and the enhance answers; any other form none
    async _abandonCloseAckAnswersAsync(sn, session) {
        const { ABANDON_FORM } = BattleService;
        const MallStorageItems = TagManager.MallStorageItems;
        const { abandonForm: form, questKey } = session.expedition;
        if (!BattleService.ABANDON_CLOSE_FORMS.includes(form)) return [];
        const charId = tableCharId(session.charId);
        const mall = MallStorageItems.serialize([]);
        const enhance = await this._enhancePointFramesAsync(session.charId, true);
        const enhanceAnswers = [...enhance.points, ...enhance.notice];
        if (form === ABANDON_FORM.PRACTICE) {
            this._logger.log(`guessed: the close of a solo practice fight carries no pet manager and no held skill enhances (sn=${sn})`);
            return [...enhanceAnswers, mall];
        }
        const isSpecialMode = await PartyHandler.isSpecialModeQuestAsync(this._db3Repo, questKey);
        const petManager = isSpecialMode ? [] : [await CharHandler.petManagerFrameAsync(this._charRepo, charId, this._runtime.nowUnixMs())];
        if (enhanceAnswers.length > 0) this._logger.log(`guessed: the close's enhance answers go after the pet manager${form === ABANDON_FORM.FLOW_RESTART_CLOSE ? " and the held skill enhances" : ""} (sn=${sn})`);
        if (form === ABANDON_FORM.AFTER_LEAVE_WAIT) return [...petManager, ...enhanceAnswers, mall];
        const skillEnhances = await CharHandler.heldSkillEnhancesFrameAsync(this._charRepo, this._db3Repo, charId);
        return [mall, ...petManager, ...(skillEnhances === null ? [] : [skillEnhances]), ...enhanceAnswers];
    }

    /**
     * the result upload after a battle closed by its abandon: the leader after its leave wait gets its held skill enhances, then (both it and a
     * member alone in the next flow) its effects when these go to its own lane; a practice fight's close and the other abandons get nothing
     * @param {string} sn
     */
    async pushAbandonUploadAsync(sn) {
        const { ABANDON_FORM } = BattleService;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- abandon result upload before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const form = session.expedition.abandonForm;
            if (form !== ABANDON_FORM.AFTER_LEAVE_WAIT && form !== ABANDON_FORM.FLOW_RESTART_CLOSE) {
                this._logger.debug?.(`world <- result upload after an abandon of form ${form} -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const skillEnhances = form === ABANDON_FORM.AFTER_LEAVE_WAIT ? await CharHandler.heldSkillEnhancesFrameAsync(this._charRepo, this._db3Repo, charId) : null;
            const { route, effects } = await this._abandonEffectsRouteAsync(session);
            const isOwnEffects = route === BattleService.ABANDON_EFFECTS_ROUTE.OWN;
            if (isOwnEffects && form === ABANDON_FORM.AFTER_LEAVE_WAIT) this._logger.log(`guessed: the effects of a leader whose leave wait ended go to its own lane on its result upload, as a member's alone in the next flow do (sn=${sn})`);
            const answers = [...(skillEnhances === null ? [] : [skillEnhances]), ...(isOwnEffects ? [effects] : [])];
            if (answers.length === 0) return;

            this._worldTopic.pushWorld(sn, answers);
        } catch (error) {
            this._logger.logError(`abandon result upload of sn=${sn} failed`, error);
        }
    }

    // where the abandon's effects go: NONE for a member of a userDS ship, RELAY for its leader, LEADER for a member of a hosted ship, else
    // OWN (the char's own lane, with its abandon)
    async _abandonEffectsRouteAsync(session) {
        const ExpeditionEffects = TagManager.ExpeditionEffects;
        const ROUTE = BattleService.ABANDON_EFFECTS_ROUTE;
        const party = this._partyTopic.partyOf(session.charId);
        const member = party?.members.find(candidate => candidate.charId === session.charId) ?? null;
        const isOtherMember = member !== null && party.members[0].charId !== session.charId;
        if (isOtherMember && this._userDsTopic.hasRelay(party.partyId)) return { route: ROUTE.NONE, effects: null, party, member };
        const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, tableCharId(session.charId)));
        const expeditionBuffLevel = await CharHandler.expeditionBuffLevelAsync(this._charRepo, this._db3Repo, tableCharId(session.charId));
        const effects = ExpeditionEffects.serialize(char.char_name, member === null ? BattleService.SOLO_SLOT : member.slot, expeditionBuffLevel, await this._homeServicesAsync(tableCharId(session.charId)));
        if (party !== null && this._userDsTopic.hasRelay(party.partyId)) return { route: ROUTE.RELAY, effects, party, member };
        if (isOtherMember && this._partyTopic.isHostedShipStarted(party)) return { route: ROUTE.LEADER, effects, party, member };
        return { route: ROUTE.OWN, effects, party, member };
    }

    /** @param {string} sn @param {string} commandText */
    _doNothingGoalReport(sn, commandText) {
        this._logger.debug?.(`world <- goal report "${commandText}" -> nothing to do (sn=${sn})`);
    }

    // the village support's win: the support quest's goal of the win command with its reward (a goal of the party), then the kill time
    async _pushVillageSupportWinAsync(sn, session) {
        const { BossKillTime, GoalResult } = TagManager;
        const { questKey } = session.expedition;
        const goal = (await this._db3Repo.selectQuestGoalsAsync()).find(row => row.quest_key === questKey && row.target === BattleService.VILLAGE_SUPPORT_WIN_COMMAND);
        if (goal === undefined) {
            this._logger.log(`world <- village support win of ${questKey}: the quest has no goal of ${BattleService.VILLAGE_SUPPORT_WIN_COMMAND} -> no answer (sn=${sn})`);
            return;
        }
        this._logger.log(`guessed: every ${BattleService.VILLAGE_SUPPORT_WIN_COMMAND} of village support ${questKey} answers its goal and the kill time; which win completes the support is not known (sn=${sn})`);
        const result = { actorName: BattleService.PARTY_GOAL_ACTOR, goalId: goal.goal_id, achieved: BattleService.GOAL_ACHIEVED, flag: BattleService.GOAL_FLAG, exp: goal.xp, gold: goal.gold, ap: goal.max_ap };
        this._worldTopic.pushWorld(sn, [GoalResult.serialize(result, BattleService.PARTY_GOAL_ACTOR)], String(TagManager.tagOf(GoalResult)));
        this._worldTopic.pushWorld(sn, [BossKillTime.serialize()], String(TagManager.tagOf(BossKillTime)));
        const expedition = session.expedition;
        const wonBoarding = session.expeditionBoardingCount;
        const winAt = this._runtime.nowUnixMs();
        this._villageSupportWinAtOfSn.set(sn, winAt);
        this._runtime.after(BattleService.VILLAGE_SUPPORT_COMPLETION_AFTER_WIN_MS, () => this._pushVillageSupportCompletionAsync(sn, expedition, wonBoarding, winAt));
    }

    /**
     * a village support completed, its last win's answers a while ago: the goal results of its lose and player death goals, the closed
     * basket, the result notice, the record after the quest's win settlement, the action points, the transform gauge, the finish, the
     * held skill enhances, the missions, the completion record, the mall storage, the quest records and the effects
     */
    async _pushVillageSupportCompletionAsync(sn, expedition, wonBoarding, winAt) {
        const { ActionPoints, ExpeditionEffects, GoalResult, ItemBasket, MallStorageItems, QuestFinish, ResultNotice, TransformGauge, VillageSupportCompletion } = TagManager;
        try {
            const session = this._worldTopic.session(sn);
            if (session === null || !BattleService._isSameBattleAtStage(session, wonBoarding, expedition.stage) || this._villageSupportWinAtOfSn.get(sn) !== winAt) return;
            this._villageSupportWinAtOfSn.delete(sn);
            const { questKey } = expedition;
            const goals = (await this._db3Repo.selectQuestGoalsAsync()).filter(row => row.quest_key === questKey);
            const plan = await this._planWinAsync(sn, session);
            const { charId, charName, rewards, missions, recordAfter, gauges, totals } = plan;
            const goalFrame = (target, actorName) => goals.filter(goal => goal.target === target)
                .map(goal => GoalResult.serialize({ actorName, goalId: goal.goal_id, achieved: BattleService.GOAL_ACHIEVED, flag: BattleService.GOAL_FLAG, exp: goal.xp, gold: goal.gold, ap: goal.max_ap }, charName));
            const skillEnhances = await CharHandler.heldSkillEnhancesFrameAsync(this._charRepo, this._db3Repo, charId);
            const questRecords = await this._questRecords2Async(charId, this._runtime.nowUnixMs());
            const effects = ExpeditionEffects.serialize(charName, BattleService.SOLO_SLOT, await CharHandler.expeditionBuffLevelAsync(this._charRepo, this._db3Repo, charId), await this._homeServicesAsync(charId));
            this._logger.log(`guessed: the village support ${questKey} completes ${BattleService.VILLAGE_SUPPORT_COMPLETION_AFTER_WIN_MS} ms after its last answered win, paid as the quest's win settlement (which win completes it is not known) (sn=${sn})`);
            if (this._worldTopic.session(sn) !== session) return;

            this._worldTopic.pushWorld(sn, [
                ...goalFrame(BattleService.VILLAGE_SUPPORT_LOSE_GOAL, BattleService.PARTY_GOAL_ACTOR),
                ...goalFrame(BattleService.PLAYER_DEAD_GOAL, charName),
                ItemBasket.serialize([], ItemBasket.CLOSED_STATE),
                ResultNotice.serialize(),
                recordAfter,
                ActionPoints.serialize(gauges.ap + totals.ap, TagManager.ActionPoints.FIXED_MEDITATION_TIME),
                TransformGauge.serialize(),
                QuestFinish.serialize(questKey, rewards),
                ...(skillEnhances === null ? [] : [skillEnhances]),
                ...missions,
                VillageSupportCompletion.serialize(),
                MallStorageItems.serialize([]),
                questRecords,
                effects,
            ]);
        } catch (error) {
            this._logger.logError(`village support completion of sn=${sn} failed`, error);
        }
    }

    /** @param {string} sn @param {string} commandText */
    async pushConsoleCommandReportAsync(sn, commandText) {
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- console command report before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const commandName = commandText.split(" ")[0];
            if (commandName === BattleService.USE_SKILL_COMMAND) this._evQueue.enqueue(new SkillUsedEv({ charId: session.charId, occurredAt: this._runtime.nowUnixMs() }));
            if (BattleService.GOAL_REPORT_COMMANDS.includes(commandName)) this._doNothingGoalReport(sn, commandText);
            if (commandText === BattleService.VILLAGE_SUPPORT_WIN_COMMAND && session.expedition?.isVillageSupport === true) await this._pushVillageSupportWinAsync(sn, session);
        } catch (error) {
            this._logger.logError(`console command report of sn=${sn} failed`, error);
        }
        await this.pushTitleEventAsync(sn, commandText);
    }

    /** the client's armor broken report: the titles whose goal names the armor broken event, answered with the moved titles and the record @param {string} sn */
    async pushArmorBrokenAsync(sn) {
        await this._pushTitleEventsAsync(sn, [BattleService.ARMOR_BROKEN_EVENT]);
    }

    /**
     * @param {string} sn @param {string} event
     */
    async pushTitleEventAsync(sn, event) {
        await this._pushTitleEventsAsync(sn, [event]);
    }

    /**
     * a battle animation report: the char's own report counts the titles whose goal matches the swing as a kill of it, answered with the
     * moved titles and the record; another's report answers nothing
     * @param {string} sn @param {{ unknown1: number, targetId: number, animationName: string }} report
     */
    async pushAnimationReportAsync(sn, report) {
        if (report.unknown1 !== BattleService.OWN_ANIMATION_REPORT) {
            this._logger.debug?.(`world <- animation report ${report.animationName} of another (${report.unknown1}) -> no answer (sn=${sn})`);
            return;
        }
        await this._pushTitleEventsAsync(sn, [`${BattleService.KILL_EVENT} ${report.animationName}`]);
    }

    // the titles of the events counted once each (a title matched by several events counts once), then the moved titles and the record
    async _pushTitleEventsAsync(sn, events) {
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- title event before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const now = this._runtime.nowUnixMs();
            // a practice fight counts no titles
            const titleEvent = { counts: [], questKey: null };
            if (!session.expedition?.isPracticeMode) {
                for (const event of events) {
                    const { counts } = await CharHandler.titleEventAsync(this._charRepo, this._db3Repo, charId, event, null, 1);
                    for (const count of counts) if (!titleEvent.counts.some(counted => counted.title_id === count.title_id)) titleEvent.counts.push(count);
                }
            }
            let moved = [];
            if (titleEvent.counts.length > 0) {
                const trans = await this._db.beginAsync();
                try {
                    moved = await CharHandler.writeTitlesAsync(trans, this._charRepo, charId, titleEvent, BigInt(now));
                    await trans.commitAsync();
                } catch (error) {
                    await trans.rollbackAsync();
                    throw error;
                }
            }
            const answers = await CharHandler.titleAnswersAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, moved, now);
            if (answers.length > 0) this._worldTopic.pushWorld(sn, answers);
        } catch (error) {
            this._logger.logError(`title event of sn=${sn} failed`, error);
        }
    }

    async _questRecords2Async(charId, now) {
        const Tag = TagManager.QuestRecords;
        const quests = await PartyHandler.questRecordsAsync(this._charRepo, this._activityRepo, this._db3Repo, charId, now);
        const difficulties = await this._charRepo.selectQuestDifficultiesAsync(charId);
        const counters = await this._charRepo.selectQuestCountersAsync(charId);
        const todayKeys = CoreQuests.todayQuestKeys(await this._db3Repo.selectQuestsAsync(), now);
        return Tag.serialize(quests, difficulties, counters, todayKeys, now, Tag.COUNT_CLEARS, []);
    }

    /**
     * the leader of a formed party's ship, at any member count, asks to play the quest again (its result screen's retry): the leader's board is
     * cleared; every other member gets the cleared board, the retry offer of the quest and the routed cleared board; the leader the retry relay
     * (itself ready, the others not voted) and the routed cleared board. A member's client answers the offer with its votes (pushRetryVoteAsync);
     * a leader alone is every member ready already
     * @param {string} sn
     */
    async pushPartyRetryAsync(sn) {
        const BlessTokens = TagManager.BlessTokens;
        const RetryOffer = TagManager.RetryOffer;
        const RetryRelay = TagManager.RetryRelay;
        try {
            const { charId } = this._worldTopic.session(sn);
            const party = this._partyTopic.formedPartyOf(charId);
            const chars = await this._memberChars2Async(party, []);
            if (this._isGone2(party, `sn=${sn}`)) return;
            this._partyTopic.openRetry(party, RetryRelay.READY_STATE.READY, RetryRelay.READY_STATE.NONE);
            const questKey = party.ship.questId;
            this._logger.log(`world <- retry of party ${party.partyId} quest ${questKey} -> the retry offer to ${party.members.length - 1} member(s) (sn=${sn})`);
            if (party.members.length === 1) this._logger.log(`guessed a leader alone on a formed-party ship retries through the party retry flow (party ${party.partyId}, sn=${sn})`);

            this._pushChar2(charId, BlessTokens.serialEmpty(TagManager.tagOf(BlessTokens), ), TagManager.tagOf(BlessTokens));
            this._worldTopic.pushPartyMembersExcept(party.partyId, charId, () => [{
                frames: [BlessTokens.serialEmpty(TagManager.tagOf(BlessTokens), ), RetryOffer.serialize(questKey), BlessTokens.serialEmptyRouted(BlessTokens.ROUTE_TAG)],
            }]);
            this._worldTopic.pushWorld(sn, [this._retryRelay(party, chars, charId), BlessTokens.serialEmptyRouted(BlessTokens.ROUTE_TAG)]);
        } catch (error) {
            this._logger.logError(`party retry of sn=${sn} failed`, error);
        }
    }

    // the retry relay as the member of receiverCharId sees it: the quest and every member's vote by slot, the leader's copy marked
    _retryRelay(party, chars, receiverCharId) {
        const RetryRelay = TagManager.RetryRelay;
        const isHost = party.members[0].charId === receiverCharId ? RetryRelay.IS_HOST : RetryRelay.IS_NOT_HOST;
        const entries = party.members.toSorted((a, b) => a.slot - b.slot).map(member => ({ slot: member.slot, charName: chars.get(member.charId).char_name, readyState: party.retry.readyStates.get(member.charId) }));
        return RetryRelay.serialize(party.ship.questId, isHost, entries);
    }

    /**
     * a ship member's vote in the leader's retry dialog: the dialog opened (joined) or accepted (ready); every member gets the retry relay again. Once
     * the leader's new lobby is loaded and every member is ready, the ship starts (_pushRetryShipStartAsync)
     * @param {string} sn
     * @param {{ mode: number, questId: string }} vote
     */
    async pushRetryVoteAsync(sn, { mode, questId }) {
        const RetryRelay = TagManager.RetryRelay;
        try {
            const { charId } = this._worldTopic.session(sn);
            const party = this._partyTopic.formedPartyOf(charId);
            if (party === null || party.retry === null) {
                this._logger.log(`world <- retry vote mode ${mode} outside a retry -> no answer (sn=${sn})`);
                return;
            }
            const chars = await this._memberChars2Async(party, []);
            if (this._isGone2(party, `sn=${sn}`) || party.retry === null) return;
            const readyState = mode === PartyRequests.RETRY_VOTE_MODE.ACCEPTED ? RetryRelay.READY_STATE.READY : RetryRelay.READY_STATE.JOINED;
            this._partyTopic.voteRetry(party, charId, readyState);
            this._logger.log(`world <- retry vote mode ${mode} "${questId}" of party ${party.partyId} -> ready state ${readyState} to every member (sn=${sn})`);

            this._worldTopic.pushPartyMembers(party.partyId, memberCharId => [{ frames: [this._retryRelay(party, chars, memberCharId)] }]);
            if (PartyHandler.startsRetryShip(party)) {
                this._logger.log(`guessed the ship of party ${party.partyId} starts at the last member's ready vote after the leader's lobby loaded (sn=${sn})`);
                const leaderSn = this._worldTopic.snOfChar(party.members[0].charId);
                if (leaderSn !== null) await this._pushRetryShipStartAsync(leaderSn, party, chars);
            }
        } catch (error) {
            this._logger.logError(`retry vote of sn=${sn} failed`, error);
        }
    }

    /**
     * the leader of a formed party's ship in its retry rejoins the quest: the old userDS leg closes; the leader gets the old ship record, its board twice,
     * its buffs, its pets, (the skill enhance notice), its buffs; every other member its board, buffs, board, pets, buffs. Then the party moves
     * into a new ship of the same quest on a new party id: every member moves into the quest (the leader first gets the party with itself alone)
     * and rides it; each member's reload ends in the party record (pushReloadQuestRecordsAsync)
     * @param {string} sn
     * @param {object} party
     */
    async _pushPartyRejoinAsync(sn, party) {
        const Party = TagManager.Party;
        const BlessTokens = TagManager.BlessTokens;
        const Ship = TagManager.Ship;
        const SystemMessage = TagManager.SystemMessage;
        const WorldMove = TagManager.WorldMove;
        const leader = party.members[0];
        const { chars, buffsOf } = await PartyHandler.memberBuffsAsync(this._charRepo, this._db3Repo, this._runtime, party, memberCharId => this._heroPathStatusEffectsAsync(memberCharId));
        const petManagers = new Map();
        for (const member of party.members) petManagers.set(member.charId, await CharHandler.petManagerFrameAsync(this._charRepo, tableCharId(member.charId), this._runtime.nowUnixMs()));
        if (this._isGone2(party, `sn=${sn}`)) return;
        const boards = charIdOf => BlessTokens.serialize(tableCharId(charIdOf));
        const oldRecord = party.last1062;
        this._logger.log(`world <- rejoin of party ${party.partyId} in its retry -> the old ship closes, a new ship of ${party.ship.questId} (sn=${sn})`);
        const isFormedAlone = PartyHandler.isFormedAloneOnHostedShip(party, this._isUserDsShip(party));
        if (isFormedAlone) {
            this._logger.log(`guessed a leader alone on a formed-party ship rejoins through the party retry flow (party ${party.partyId}, sn=${sn})`);
            this._logger.log(`guessed: 1-member party retry: its board, buffs, pets, buffs, then the move into the quest; the party record rides its inventory reload (sn=${sn})`);
        }
        if (this._isUserDsShip(party)) this._pushUserDsClose(party);
        else if (!isFormedAlone) this._logger.log(`guessed the rejoin of party ${party.partyId} without the userDS = the userDS one without its leg's close (sn=${sn})`);
        if (!isFormedAlone) this._logger.log(`guessed the leader of party ${party.partyId} gets the skill enhance notice (NeedToChargePoint) after its pets at the rejoin (leader lane only; its condition is not proven) (sn=${sn})`);

        if (oldRecord !== null && !isFormedAlone) this._pushChar2(leader.charId, oldRecord, TagManager.tagOf(Ship));
        this._worldTopic.pushPartyMembersExcept(party.partyId, leader.charId, memberCharId => [
            { frames: [boards(memberCharId), buffsOf.get(memberCharId), boards(memberCharId), petManagers.get(memberCharId), buffsOf.get(memberCharId)] },
        ]);
        this._worldTopic.pushChar(leader.charId, isFormedAlone
            ? [boards(leader.charId), buffsOf.get(leader.charId), petManagers.get(leader.charId), buffsOf.get(leader.charId)]
            : [
                boards(leader.charId),
                boards(leader.charId),
                buffsOf.get(leader.charId),
                petManagers.get(leader.charId),
                SystemMessage.serialize(SystemMessage.SKILL_ENHANCE, SystemMessage.SKILL_ENHANCE_NEED_CHARGE_ARGS, SystemMessage.CHAT_KIND),
                buffsOf.get(leader.charId),
            ]);

        this._logger.log(`guessed the move of party ${party.partyId} into its new ship ${BattleService.RETRY_MOVE_AFTER_REJOIN_MS} ms after the rejoin (+1.03 s) (sn=${sn})`);
        this._runtime.after(BattleService.RETRY_MOVE_AFTER_REJOIN_MS, () => this._moveIntoRetryShip(party, leader, chars, isFormedAlone));
    }

    _moveIntoRetryShip(party, leader, chars, isFormedAlone) {
        const Party = TagManager.Party;
        const WorldMove = TagManager.WorldMove;
        PartyHandler.renumberParty(this._partyTopic, this._microPlayTopic, party, this._runtime.nowDotNetTicksText());
        this._partyTopic.moveIntoRetryShip(party);
        const leaderInfo = Party.serialize(party, [leader], chars, party.partyState);

        this._worldTopic.pushPartyMembers(party.partyId, () => [{ frames: [WorldMove.serialize(WorldMove.QUEST)], label: String(TagManager.tagOf(WorldMove)) }]);
        if (!isFormedAlone) this._pushChar2(leader.charId, leaderInfo, TagManager.tagOf(Party));
        for (const member of party.members) {
            const memberSn = this._worldTopic.snOfChar(member.charId);
            if (memberSn === null) continue;
            this._rideQuest(member.charId, party, EXPEDITION_STAGE.JOINED);
            this._worldTopic.session(memberSn).movedByParty();
        }
    }

    // a member's reload in the new ship of a retry ends: its lane gets the party record; once every member's has, the ship opens again
    async _pushRetryReloadedAsync(sn, session, party) {
        const Party = TagManager.Party;
        const chars = await this._memberChars2Async(party, []);
        if (this._isGone2(party, `sn=${sn}`) || party.retry === null) return;
        session.arrivedAfterPartyMove();
        const isEveryReloaded = this._partyTopic.retryReloaded(party, session.charId);
        const isFormedAlone = PartyHandler.isFormedAloneOnHostedShip(party, this._isUserDsShip(party));
        if (isFormedAlone) this._logger.log(`guessed: 1-member party retry: no party record after its quest records (sn=${sn})`);

        if (!isFormedAlone) this._pushChar2(session.charId, Party.serialize(party, party.members, chars, party.partyState), TagManager.tagOf(Party));
        if (!isEveryReloaded) return;
        this._logger.log(`state: every member of party ${party.partyId} reloaded in its retry ship -> the ship opens`);
        await this._pushShipReopenedAsync(party, chars);
    }

    // the retry's ship opens like a new one (pushOpenShipAsync): the cleared board, the party and ship records, the own board to every member, the
    // battle order and the launch dossier to the leader
    async _pushShipReopenedAsync(party, chars) {
        const LaunchShip = TagManager.LaunchShip;
        const Party = TagManager.Party;
        const leader = party.members[0];
        const leaderSn = this._worldTopic.snOfChar(leader.charId);
        if (leaderSn === null) {
            this._logger.log(`state: the leader of party ${party.partyId} is offline -> its retry ship does not open`);
            return;
        }
        const key = this._runtime.randomInt(0, LaunchShip.BOARDING_KEY_LIMIT);
        const launch = await this._launchShipAsync(tableCharId(leader.charId), party.ship.questId, BattleService._shipPracticeEcho(party.ship), BattleService._isPracticeShipDossier(party.ship), { slot: leader.slot, key }, this._runtime.nowUnixMs());
        if (this._isGone2(party, "retry ship")) return;
        this._partyTopic.openShip(party, { title: party.title, ship: party.ship, shipFlag: party.info.iFlag1, infoWords: party.info.words });
        const info = Party.serialize(party, party.members, chars, party.partyState);
        const record = this._ship2(party, chars);
        this._partyTopic.setBoardingKey(party, leader.charId, key);
        const order = this._battleOrder2(party, this._playerOwner(leader.charId));

        this._pushShipOpened(party, leaderSn, info, record, order, launch);
    }

    // a ship opened: every member the cleared board, the party and ship records, its own board; the leader of sn the battle order and the launch
    _pushShipOpened(party, sn, info, record, order, launch) {
        const BattleServerOrder = TagManager.BattleServerOrder;
        const BlessTokens = TagManager.BlessTokens;
        const LaunchShip = TagManager.LaunchShip;
        const Party = TagManager.Party;
        const Ship = TagManager.Ship;
        this._worldTopic.pushPartyMembers(party.partyId, memberCharId => [
            { frames: [BlessTokens.serialEmpty(TagManager.tagOf(BlessTokens), )], label: String(TagManager.tagOf(BlessTokens)) },
            { frames: [info], label: String(TagManager.tagOf(Party)) },
            { frames: [record], label: String(TagManager.tagOf(Ship)) },
            { frames: [BlessTokens.serialize(tableCharId(memberCharId))], label: String(TagManager.tagOf(BlessTokens)) },
        ]);
        this._worldTopic.pushWorld(sn, [order], String(TagManager.tagOf(BattleServerOrder)));
        this._worldTopic.pushWorld(sn, [launch], String(TagManager.tagOf(LaunchShip)));
    }

    /**
     * the leader's lobby of the retry ship is loaded: the leader boards as host, every other member boards with the ship's join (the leader gets
     * the party and ship records, its board, each member's dossier, the records again; each member the records, its board, the records again, its
     * battle order). With every member ready the ship starts at once (_pushRetryShipStartAsync), each member then gets its boarding host
     * @param {string} sn the leader's
     * @param {object} party
     * @param {number | null} hostId
     */
    async _pushRetryBoardingAsync(sn, party, hostId) {
        const BlessTokens = TagManager.BlessTokens;
        const BoardingHost = TagManager.BoardingHost;
        const Party = TagManager.Party;
        const leader = party.members[0];
        const chars = await this._memberChars2Async(party, []);
        if (this._isGone2(party, `sn=${sn}`)) return;
        const others = party.members.filter(member => member !== leader);
        const now = this._runtime.nowUnixMs();
        const keyOf = new Map(others.map(member => [member.charId, this._newBoardingKey(party, member.charId)]));
        const dossiers = [];
        for (const member of others) dossiers.push(await this._memberDossierAsync(party, member, now));
        if (this._isGone2(party, `sn=${sn}`) || party.retry === null) return;
        this._partyTopic.boardHost(party, hostId);
        for (const member of others) this._partyTopic.boardMember(party, member);
        this._partyTopic.retryBoarded(party);
        const info = Party.serialize(party, party.members, chars, party.partyState);
        const record = this._ship2(party, chars);
        this._logger.log(`world <- register server hostId ${hostId} of party ${party.partyId} in its retry -> every member boards (sn=${sn})`);
        const isFormedAlone = PartyHandler.isFormedAloneOnHostedShip(party, this._isUserDsShip(party));
        if (isFormedAlone) this._logger.log(`guessed: 1-member party retry: the party and ship records, then the start with the records after its game start (sn=${sn})`);

        this._worldTopic.pushWorld(sn, isFormedAlone ? [info, record] : [info, record, BlessTokens.serialize(tableCharId(leader.charId)), ...dossiers, info, record]);
        for (const member of others) {
            this._worldTopic.pushChar(member.charId, [info, record, BlessTokens.serialize(tableCharId(member.charId)), info, record, this._battleOrder2(party, this._playerOwner(member.charId))]);
        }
        const isEveryReady = PartyHandler.isEveryMemberReadyToRetry(party);
        if (isEveryReady) await this._pushRetryShipStartAsync(sn, party, chars);
        else this._logger.log(`guessed the retry ship of party ${party.partyId} waits for the last ready vote with its members boarded (sn=${sn})`);
        for (const member of others) this._pushChar2(member.charId, BoardingHost.serialize(party.hostId, member.slot, keyOf.get(member.charId)), TagManager.tagOf(BoardingHost));
    }

    // the retry ship starts without a start ask: with the userDS as a normal start (_pushUserDsShipStart), else the leader's game hosts it
    async _pushRetryShipStartAsync(sn, party, chars) {
        this._logger.log(`state: every member of party ${party.partyId} ready to retry -> the ship starts`);
        if (this._isUserDsShip(party)) {
            this._pushUserDsShipStart(sn, party, chars);
            return;
        }
        const isFormedAlone = PartyHandler.isFormedAloneOnHostedShip(party, false);
        if (!isFormedAlone) this._logger.log(`guessed the retry ship of party ${party.partyId} without the userDS starts as the solo retry's (the leader's game start, no records after it) (sn=${sn})`);
        await this._startHostedShipAsync(sn, party, isFormedAlone);
    }

    /** a retry after a win: the empty token board, the relay of the played quest with the char ready, no tokens @param {string} sn */
    async pushRetryAsync(sn) {
        const BlessTokens = TagManager.BlessTokens;
        const RetryRelay = TagManager.RetryRelay;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- retry before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const { char_name: charName } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, tableCharId(session.charId)));

            this._worldTopic.pushWorld(sn, [BlessTokens.serialEmpty(TagManager.tagOf(BlessTokens), )], String(TagManager.tagOf(BlessTokens)));
            this._worldTopic.pushWorld(sn, [RetryRelay.serialize(session.expedition.questKey, RetryRelay.IS_HOST, [{ slot: BattleService.SOLO_SLOT, charName, readyState: RetryRelay.READY_STATE.READY }])], String(TagManager.tagOf(RetryRelay)));
            this._worldTopic.pushWorld(sn, [BlessTokens.serialEmptyRouted(BlessTokens.ROUTE_TAG)], String(BlessTokens.ROUTE_TAG));
        } catch (error) {
            this._logger.logError(`retry of sn=${sn} failed`, error);
        }
    }

    /**
     * @param {string} sn
     */
    async pushBackToVillageAsync(sn) {
        const BlessTokens = TagManager.BlessTokens;
        const CharBuffs = TagManager.CharBuffs;
        const PartyCleared = TagManager.PartyCleared;
        const PetManager = TagManager.PetManager;
        const WorldMove = TagManager.WorldMove;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- back to the village before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const now = this._runtime.nowUnixMs();
            const { char_name: charName } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const effects = await this._charRepo.selectTimedEffectsAsync(charId, BigInt(now));
            const buffs = await this._charBuffsAsync(charId, charName, CharBuffs.EXPEDITION_STORMWIND, effects, now, await CharHandler.expeditionBuffLevelAsync(this._charRepo, this._db3Repo, charId));
            const isSpecialMode = session.expedition !== null && await PartyHandler.isSpecialModeQuestAsync(this._db3Repo, session.expedition.questKey);
            const reapplied = isSpecialMode ? await this._buffReapplyFramesAsync(sn, charId, charName, buffs, now) : null;
            const isAfterAbandon = session.expedition !== null && session.expedition.stage === EXPEDITION_STAGE.ABANDONED;
            await this._pushStayersFlowEndOfLeaderAsync(session.charId);
            PartyHandler.returnFromBattle(session);
            const skillEnhances = await CharHandler.heldSkillEnhancesFrameAsync(this._charRepo, this._db3Repo, charId);
            const enhance = await this._enhancePointFramesAsync(session.charId, false);
            const party = this._partyTopic.partyOf(session.charId);
            const isPartyEnded = PartyHandler.endsWithWayBack(party);
            if (party !== null && !isPartyEnded && PartyHandler.hasGivenBattleUp(party, session.charId)) this._logger.log(`guessed: ${session.charId} gave the battle of party ${party.partyId} up and goes back to the village alone, the party staying as it is (sn=${sn})`);
            if (isAfterAbandon) this._logger.log(`guessed: the way back after a battle given up sends the filled board right after the empty one, before the move (the board pushes race the move on the wire) (sn=${sn})`);
            const filledBoard = [BlessTokens.serialize(charId)];

            this._worldTopic.pushWorld(sn, [BlessTokens.serialEmpty(TagManager.tagOf(BlessTokens), )], String(TagManager.tagOf(BlessTokens)));
            if (isAfterAbandon) this._worldTopic.pushWorld(sn, filledBoard, String(TagManager.tagOf(BlessTokens)));
            if (isPartyEnded) {
                if (this._userDsTopic.hasRelay(party.partyId)) this._pushUserDsClose(party);
                this._partyTopic.remove(party);
            }
            this._worldTopic.pushWorld(sn, [WorldMove.serialize(WorldMove.VILLAGE)], String(TagManager.tagOf(WorldMove)));
            this._worldTopic.pushWorld(sn, [PartyCleared.serialize()], String(TagManager.tagOf(PartyCleared)));
            if (!isAfterAbandon) this._worldTopic.pushWorld(sn, filledBoard, String(TagManager.tagOf(BlessTokens)));
            if (reapplied !== null) {
                this._worldTopic.pushWorld(sn, reapplied);
                return;
            }
            this._worldTopic.pushWorld(sn, [buffs], String(TagManager.tagOf(CharBuffs)));
            this._worldTopic.pushWorld(sn, [await CharHandler.petManagerFrameAsync(this._charRepo, charId, this._runtime.nowUnixMs())], String(TagManager.tagOf(PetManager)));
            if (skillEnhances !== null) this._worldTopic.pushWorld(sn, [skillEnhances], String(TagManager.tagOf(TagManager.SkillEnhances)));
            if (enhance.notice.length > 0) this._worldTopic.pushWorld(sn, enhance.notice);
            this._worldTopic.pushWorld(sn, [buffs], String(TagManager.tagOf(CharBuffs)));
        } catch (error) {
            this._logger.logError(`back to the village of sn=${sn} failed`, error);
        }
    }

    // the way back from a special-mode quest re-applies the buffs: the buffs before it, the buffs, the stat bonuses, the buffs, the stats
    // and the synthesis
    async _buffReapplyFramesAsync(sn, charId, charName, buffs, now) {
        const { AvatarSynthesis, CharBuffs, CharStats, StatBonuses } = TagManager;
        const stats = (await CharHandler.charStatsAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, charId))
            .compute(await this._countedStatusEffectsAsync(charId, BigInt(now)));
        this._logger.log(`open: the buffs before the re-apply are sent empty; which buffs they list is not known (one way back listed the expedition buff alone, another none) (sn=${sn})`);
        return [CharBuffs.serialize(charName, [], [], now, null), buffs, StatBonuses.serialize(stats.bonus), buffs, CharStats.serialize(stats), AvatarSynthesis.serialize()];
    }

    /**
     * the fight load of a solo battle: the zone load values first in a free battle or village support, then the party and the ship at
     * the fight load (a village support with its companion's relationship between them), the core boost mark when chosen and the
     * fatigue notice outside a practice (the free fatigue notice in a village support); a Hero's Path season battle gets the party
     * alone, the rest answers the zone change notification that follows
     * @param {string} sn
     */
    async pushFightLoad2Async(sn) {
        const { CompanionBondProgress, Party, Ship, SystemMessage, ZoneLoadValues } = TagManager;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- fight load 2 before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const party = this._partyTopic.partyOf(session.charId);
            if (party !== null && this._partyTopic.isHostedShipStarted(party)) {
                await this._enterHostedBattleAsync(sn, party, session.charId);
                return;
            }
            if (BattleService._isHeroPathSeasonBattle(session)) {
                if (session.expedition.isHeroPathFirstZoneLoaded === true) {
                    session.fightLoad2Answered();
                    this._logger.debug?.(`world <- fight load 2 at a Hero's Path sector change -> no answer, its zone change awaited (sn=${sn})`);
                    return;
                }
                await this._pushHeroPathFightLoad2Async(sn, session);
                return;
            }
            const { questKey } = session.expedition;
            const isVillageSupport = session.expedition.isVillageSupport === true;
            const isFreeBattle = !isVillageSupport && (await this._isFreeBattleAsync(questKey));
            const members = await this._soloMembers2Async(tableCharId(session.charId));
            const partyId = BigInt(this._partyTopic.expeditionPartyIdOf(session.charId));
            const title = this._soloTitle(sn, session.expedition);
            const departure = this._soloDeparture(sn, session.expedition);

            if (isVillageSupport || isFreeBattle) {
                const { unknown3, isFallback } = ZoneLoadValues.unknown3Of(isVillageSupport ? ZoneLoadValues.VILLAGE_SUPPORT_CONTEXT : questKey);
                if (isFallback) this._logger.log(`guessed: free battle ${questKey} has no known zone load value: the fallback ${unknown3} is sent (sn=${sn})`);
                this._worldTopic.pushWorld(sn, [ZoneLoadValues.serialize(unknown3)], String(TagManager.tagOf(ZoneLoadValues)));
            }
            this._worldTopic.pushWorld(sn, [Party.serialSolo(TagManager.tagOf(Party), Party.FIGHT_LOAD_2, partyId, "", members, departure)], String(TagManager.tagOf(Party)));
            if (isVillageSupport) {
                this._worldTopic.pushWorld(sn, [CompanionBondProgress.serialInSupport(TagManager.tagOf(CompanionBondProgress), session.expedition.supportCompanionClass)], String(TagManager.tagOf(CompanionBondProgress)));
            }
            this._worldTopic.pushWorld(sn, [Ship.serialSolo(TagManager.tagOf(Ship), Ship.FIGHT_LOAD_DONE, partyId, title, questKey, members, departure)], String(TagManager.tagOf(Ship)));
            if (session.expedition.isCoreBoostChosen === true) {
                this._logger.log(`guessed: the solo departure's core boost choice (its join's loot bonus byte, kept on its retry) is 1 -> the core boost mark and notice (sn=${sn})`);
                this._worldTopic.pushWorld(sn, [TagManager.CoreBoostUseMark.serialize()], String(TagManager.tagOf(TagManager.CoreBoostUseMark)));
                this._worldTopic.pushWorld(sn, [SystemMessage.serialize(SystemMessage.CORE_BOOST_USE_NOTICE, SystemMessage.CORE_BOOST_USE_NOTICE_ARGS, SystemMessage.CHAT_KIND)], String(TagManager.tagOf(SystemMessage)));
            }
            if (isVillageSupport) {
                this._worldTopic.pushWorld(sn, [SystemMessage.serialize(SystemMessage.FATIGUE_FREE, [], SystemMessage.CHAT_KIND)], String(TagManager.tagOf(SystemMessage)));
            } else if (!departure.isPracticeMode) {
                this._worldTopic.pushWorld(sn, [SystemMessage.serialize(SystemMessage.FATIGUE_ENOUGH, [], SystemMessage.CHAT_KIND)], String(TagManager.tagOf(SystemMessage)));
            }
        } catch (error) {
            this._logger.logError(`fight load 2 of sn=${sn} failed`, error);
        }
    }

    // a battle the char departed to as a Hero's Path season quest (its ship boarded by pushHeroPathDepartAsync)
    static _isHeroPathSeasonBattle(session) {
        return session.expedition !== null && session.expedition.heroPathBoarding !== undefined;
    }

    /** the first fight load 2 of a Hero's Path season battle: the party at the fight load 2 @param {string} sn @param {object} session the world session */
    async _pushHeroPathFightLoad2Async(sn, session) {
        const Party = TagManager.Party;
        const members = await this._soloMembers2Async(tableCharId(session.charId));
        const partyId = BigInt(this._partyTopic.expeditionPartyIdOf(session.charId));
        const departure = this._soloDeparture(sn, session.expedition);
        this._worldTopic.pushWorld(sn, [Party.serialSolo(TagManager.tagOf(Party), Party.FIGHT_LOAD_2, partyId, "", members, departure)], String(TagManager.tagOf(Party)));
        session.fightLoad2Answered();
    }

    /**
     * the zone change notification after the fight load 2 of a Hero's Path season battle: on the battle's first zone the ship at the
     * fight load, then the free fatigue notice; at a later sector change no answer
     * @param {string} sn @returns {Promise<boolean>} false = no Hero's Path fight load 2 waits for it
     */
    async pushFightLoad2ZoneChangeAsync(sn) {
        const { Ship, SystemMessage } = TagManager;
        const session = this._worldTopic.session(sn);
        if (!BattleService._isHeroPathSeasonBattle(session) || session.expedition.isFightLoad2ZoneChangeAwaited !== true) return false;
        session.fightLoad2ZoneChangeAnswered();
        if (session.expedition.isHeroPathFirstZoneLoaded === true) {
            this._logger.debug?.(`world <- zone change at a Hero's Path sector change -> no answer (sn=${sn})`);
            return true;
        }
        session.heroPathFirstZoneLoaded();
        try {
            const { questKey } = session.expedition;
            const members = await this._soloMembers2Async(tableCharId(session.charId));
            const partyId = BigInt(this._partyTopic.expeditionPartyIdOf(session.charId));
            const title = this._soloTitle(sn, session.expedition);
            const departure = this._soloDeparture(sn, session.expedition);
            this._worldTopic.pushWorld(sn, [Ship.serialSolo(TagManager.tagOf(Ship), Ship.FIGHT_LOAD_DONE, partyId, title, questKey, members, departure)], String(TagManager.tagOf(Ship)));
            this._worldTopic.pushWorld(sn, [SystemMessage.serialize(SystemMessage.FATIGUE_FREE, [], SystemMessage.CHAT_KIND)], String(TagManager.tagOf(SystemMessage)));
        } catch (error) {
            this._logger.logError(`zone change after the Hero's Path fight load 2 of sn=${sn} failed`, error);
        }
        return true;
    }

    // a free battle: a quest of EqualQuestInfo
    async _isFreeBattleAsync(questKey) {
        return (await this._db3Repo.selectEqualQuestsAsync()).some(equalQuest => equalQuest.quest_key === questKey);
    }

    /** @param {string} sn */
    async pushFightLoadAsync(sn) {
        const GameStart = TagManager.GameStart;
        const ItemBasket = TagManager.ItemBasket;
        const Party = TagManager.Party;
        const Ship = TagManager.Ship;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- fight load before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const members = await this._soloMembers2Async(tableCharId(session.charId));
            const partyId = BigInt(this._partyTopic.expeditionPartyIdOf(session.charId));
            const { questKey } = session.expedition;
            const title = this._soloTitle(sn, session.expedition);
            const departure = this._soloDeparture(sn, session.expedition);
            const started949 = Party.serialSolo(TagManager.tagOf(Party), Party.FIGHT_LOAD_STARTED, partyId, "", members, departure);
            const started1062 = Ship.serialSolo(TagManager.tagOf(Ship), Ship.FIGHT_LOAD_STARTED, partyId, title, questKey, members, departure);
            const done949 = Party.serialSolo(TagManager.tagOf(Party), Party.FIGHT_LOAD_DONE, partyId, "", members, departure);
            const done1062 = Ship.serialSolo(TagManager.tagOf(Ship), Ship.FIGHT_LOAD_DONE, partyId, title, questKey, members, departure);
            const questInfo = (await this._db3Repo.selectQuestInfosAsync()).find(row => row.quest_key === questKey) ?? null;
            const battle = (await this._battleRepo.selectBattlesAsync()).find(row => row.quest_key === questKey);
            const gameStart = BattleService._isHeroPathSeasonBattle(session)
                ? GameStart.serialHeroPath(TagManager.tagOf(GameStart), battle, questInfo, BattleService.SOLO_PLAYER_COUNT, false, departure.difficulty)
                : GameStart.serialize(battle, questInfo, BattleService.SOLO_PLAYER_COUNT, members[0].char_level, false, departure);

            this._worldTopic.pushWorld(sn, [started949], String(TagManager.tagOf(Party)));
            this._worldTopic.pushWorld(sn, [started1062], String(TagManager.tagOf(Ship)));
            this._worldTopic.pushWorld(sn, [ItemBasket.serialize([], ItemBasket.BASKET_STATE)], String(TagManager.tagOf(ItemBasket)));
            this._worldTopic.pushWorld(sn, [done949], String(TagManager.tagOf(Party)));
            this._worldTopic.pushWorld(sn, [done1062], String(TagManager.tagOf(Ship)));
            this._worldTopic.pushWorld(sn, [gameStart], String(TagManager.tagOf(GameStart)));
            this._worldTopic.pushWorld(sn, [done949], String(TagManager.tagOf(Party)));
            this._worldTopic.pushWorld(sn, [done1062], String(TagManager.tagOf(Ship)));
        } catch (error) {
            this._logger.logError(`fight load of sn=${sn} failed`, error);
        }
    }

    /** @param {string} sn */
    async pushExpeditionEffectsAsync(sn) {
        const Tag = TagManager.ExpeditionEffects;
        const code = TagManager.tagOf(Tag);
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- status effects before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const { char_name: charName } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, tableCharId(session.charId)));
            const party = this._partyTopic.formedPartyOf(session.charId);
            const isLeaderRetryingOnRelay = party !== null && party.retry !== null && party.members[0].charId === session.charId && this._userDsTopic.hasRelay(party.partyId);

            const effects = Tag.serialize(charName, BattleService.SOLO_SLOT, await CharHandler.expeditionBuffLevelAsync(this._charRepo, this._db3Repo, tableCharId(session.charId)), await this._homeServicesAsync(tableCharId(session.charId)));
            this._worldTopic.pushWorld(sn, [effects], String(code));
            if (isLeaderRetryingOnRelay) {
                this._logger.log(`guessed: the leader's status effects ask in the retry of party ${party.partyId} also sends its effects slot 0 on the relay (optional; its trigger is not proven) (sn=${sn})`);
                this._pushRelay(party, [effects]);
            }
        } catch (error) {
            this._logger.logError(`status effects of sn=${sn} failed`, error);
        }
    }

    /** the exchange of unproven meaning inside a battle: always the same answer @param {string} sn */
    pushInBattleUnnamedExchange(sn) {
        const InBattleUnnamedExchange = TagManager.InBattleUnnamedExchange;
        this._logger.log(`guessed every in-battle unnamed ask gets the one answer word ${InBattleUnnamedExchange.UNKNOWN_ANSWER_WORD} (only one ask form is known) (sn=${sn})`);
        this._worldTopic.pushWorld(sn, [InBattleUnnamedExchange.serialize()], String(TagManager.tagOf(InBattleUnnamedExchange)));
    }

    /** @param {string} sn @param {string} name */
    async pushOwnNameRecordAsync(sn, name) {
        const Tag = TagManager.OwnNameRecord;
        const code = TagManager.tagOf(Tag);
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- own name query before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const party = this._partyTopic.formedPartyOf(session.charId);
            if (party !== null && !this._partyTopic.isHostedShipStarted(party)) {
                this._logger.log(`world <- own name query on a party ship -> no answer (sn=${sn})`);
                return;
            }
            const chars = party === null ? null : await this._memberChars2Async(party, []);
            const names = chars === null
                ? [CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, tableCharId(session.charId))).char_name]
                : [...chars.values()].map(row => row.char_name);
            const charName = names.find(memberName => memberName === name) ?? null;
            if (charName === null) {
                this._logger.log(`world <- own name query of a name outside the battle's party -> no answer (sn=${sn})`);
                return;
            }

            this._worldTopic.pushWorld(sn, [Tag.serialize(charName)], String(code));
        } catch (error) {
            this._logger.logError(`own name query of sn=${sn} failed`, error);
        }
    }

    /**
     * the battle-ready moment of a game that hosts its battle (a solo fight, or the leader of a ship without the userDS). The bless stones of the
     * departure used up grant their statuses: their item rows, the pets, the char's buffs, the bless notice of its statuses, then per member by
     * slot its rolls and effects. Statuses held already: the notice, the rolls, the pets. None: the rolls, the pets. On a hosted ship each other
     * member gets the notice of its own statuses, every member's rolls and the pets; a member's own battle ready gets nothing
     * @param {string} sn
     */
    async pushPetListAsync(sn) {
        const CharBuffs = TagManager.CharBuffs;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- pet list before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const party = this._partyTopic.formedPartyOf(session.charId);
            const hostedParty = party !== null && this._partyTopic.isHostedShipStarted(party) ? party : null;
            if (hostedParty !== null && hostedParty.members[0].charId !== session.charId) {
                this._logger.log(`guessed a member's own battle ready on hosted party ${hostedParty.partyId} gets nothing (the leader's game hosts the battle) (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const members = hostedParty === null ? [{ charId: session.charId, slot: BattleService.SOLO_SLOT }] : hostedParty.members.toSorted((a, b) => a.slot - b.slot);
            const grantedOf = await this._useEveryPlacedStoneAsync(members);
            const granted = grantedOf.has(session.charId) ? grantedOf.get(session.charId) : null;
            const rollsOf = await this._blessRollsAsync(members.map(member => member.charId), session.expedition !== null && session.expedition.isPracticeMode === true);
            const own = rollsOf.get(session.charId);
            const rolls = members.map(member => rollsOf.get(member.charId).roll);
            const petsOf = new Map();
            for (const member of members) petsOf.set(member.charId, await this._battleReadyPetsAsync(member.charId));
            const pets = petsOf.get(session.charId);
            const notice = this._blessNotices(own.statuses);
            const isHostedByTwoOrMore = members.length > 1;
            let frames;
            if (granted !== null || isHostedByTwoOrMore) {
                const now = this._runtime.nowUnixMs();
                const { char_name: charName } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
                const buffs = await this._charBuffsAsync(charId, charName, CharBuffs.EXPEDITION_STORMWIND, own.timed, now, await CharHandler.expeditionBuffLevelAsync(this._charRepo, this._db3Repo, charId));
                const rollsAndEffects = [];
                for (const member of members) rollsAndEffects.push(rollsOf.get(member.charId).roll, await this._expeditionEffectsFrameAsync(member.charId, member.slot));
                if (granted !== null) frames = [granted.rowsAnswer, ...granted.titleAnswers, pets, buffs, ...notice, ...rollsAndEffects];
                else {
                    this._logger.log(`guessed: the battle ready of hosted party ${hostedParty.partyId} without a fresh bless grant sends the pets, the leader's buffs only while it holds a bless sailing status (${own.statuses.length}), its notice, then per member by slot its rolls and effects (a ship placement is not wired) (sn=${sn})`);
                    frames = [pets, ...(own.statuses.length > 0 ? [buffs] : []), ...notice, ...rollsAndEffects];
                }
            } else {
                frames = [...notice, ...rolls, pets];
            }

            this._worldTopic.pushWorld(sn, frames);
            for (const member of members) {
                if (member.charId === session.charId) continue;
                const memberNotice = this._blessNotices(rollsOf.get(member.charId).statuses);
                this._logger.log(`guessed slot ${member.slot} of hosted party ${hostedParty.partyId} gets at the leader's battle ready its bless notice, every member's rolls, the pets (the userDS member lane)`);
                if (memberNotice.length > 0) this._logger.log(`guessed the bless notice of a member holding a bless sailing status first on its lane (party ${hostedParty.partyId}, slot ${member.slot})`);
                this._worldTopic.pushChar(member.charId, [...this._placedStoneAnswers(grantedOf, member.charId, hostedParty), ...memberNotice, ...rolls, petsOf.get(member.charId)]);
            }
        } catch (error) {
            this._logger.logError(`pet list of sn=${sn} failed`, error);
        }
    }

    // per chosen token the placer's held stone of the lowest db3 DeleteOrder (PartyHandler.blessStoneChoicesAsync), one piece each, with the
    // bless sailing status it grants (PartyHandler.grantBlessStatusAsync) to every receiver (the ship's members), in one write; null = no stone held
    async _useBlessStonesAsync(sn, charId, tokens, receiverCharIds) {
        const choices = await PartyHandler.blessStoneChoicesAsync(this._db3Repo, tokens);
        const now = this._runtime.nowUnixMs();
        const uses = [];
        for (const { token, stones } of choices) {
            let picked = null;
            for (const stone of stones) {
                const use = await ItemHandler.planItemUseAsync(this._charRepo, this._itemRepo, this._db3Repo, charId, { kind: ItemUse.KIND.BLESS_STONE, itemClasses: [stone.item_class_key], now: BigInt(now), isPracticeMode: false });
                if (use.refusal === undefined) {
                    picked = { use, stone };
                    break;
                }
            }
            if (picked === null) this._logger.logError(`world <- bless token ${token} without a held stone -> not used (sn=${sn})`);
            else if (picked.stone.effect_duration_sec === null) this._logger.logError(`world <- bless stone ${picked.stone.item_class_key} without a status duration in db3 -> not used (sn=${sn})`);
            else uses.push(picked);
        }
        if (uses.length === 0) return null;
        const trans = await this._db.beginAsync();
        const written = [];
        try {
            for (const { use, stone } of uses) {
                written.push(await ItemHandler.writeItemUseAsync(trans, this._charRepo, this._itemRepo, use, BigInt(now)));
                for (const receiverCharId of receiverCharIds) await PartyHandler.grantBlessStatusAsync(trans, this._charRepo, receiverCharId, stone, now);
            }
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        this._logger.log(`world <- bless stones ${uses.map(({ stone }) => stone.item_class_key).join(", ")} used, statuses ${uses.map(({ stone }) => stone.status_effect_key).join(", ")} granted (sn=${sn})`);
        const rows = { rows: written.flatMap(entry => entry.rows), usedUp: written.flatMap(entry => entry.usedUp) };
        const moved = written.flatMap(entry => entry.moved);
        return {
            rowsAnswer: await ItemHandler.itemUseRowsAnswerAsync(this._db3Repo, rows, this._runtime.nowDotNetTicksText()),
            titleAnswers: moved.length === 0 ? [] : await CharHandler.titleAnswersAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, moved, now),
        };
    }

    /** @param {string} sn */
    async pushRepairCostAsync(sn) {
        const Tag = TagManager.RepairCost;
        const code = TagManager.tagOf(Tag);
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- repair cost before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const packet = Tag.serialize(await CharHandler.repairPriceAsync(this._itemRepo, this._db3Repo, tableCharId(session.charId)));

            this._worldTopic.pushWorld(sn, [packet], String(code));
        } catch (error) {
            this._logger.logError(`repair cost of sn=${sn} failed`, error);
        }
    }

    /**
     * a hero path season quest departed (DialogHandler HERO_PATH_DEPART): the char boards a solo ship of the quest (a one-member
     * party) and the departure launches its battle; the plan's answers: the move to the quest's world, the solo ship's party opened, the
     * empty bless tokens, the party boarded, the ship, the char's bless board, the battle server order and the launched ship. Held = no
     * answer
     * @param {string} sn @param {string} questKey
     */
    async pushHeroPathDepartAsync(sn, questKey) {
        const { BattleServerOrder, BlessTokens, LaunchShip, Party, Ship, WorldMove } = TagManager;
        const ANSWER = DialogHandler.ANSWER;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- hero path departure before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const isRedeparture = session.expedition !== null && session.expedition.questKey === questKey;
            const now = this._runtime.nowUnixMs();
            const quest = { trigger: DialogHandler.QUEST_TRIGGER.HERO_PATH_DEPART, now, todayMissionId: null, questKey, heroPathPick: null, isRedeparture };
            const plan = await DialogHandler.planQuestAsync(charId, quest, { db3Repo: this._db3Repo, charRepo: this._charRepo, itemRepo: this._itemRepo });
            for (const issue of plan.issues) this._logger.log(`guessed: ${issue} (sn=${sn})`);
            if (plan.hold !== null) {
                this._logger.log(`world <- hero path departure ${questKey} held (${plan.hold}) -> no answer (sn=${sn})`);
                return;
            }
            this._boardHeroPathShip(session, questKey);
            const members = await this._soloMembers2Async(charId);
            const partyId = BigInt(this._partyTopic.expeditionPartyIdOf(session.charId));
            const departure = this._soloDeparture(sn, session.expedition);
            const title = this._soloTitle(sn, session.expedition);
            const boarding = { slot: BattleService.SOLO_SLOT, key: this._runtime.randomInt(0, LaunchShip.BOARDING_KEY_LIMIT) };
            session.heroPathBoarded({ ...boarding, departedAt: now });
            const launch = await this._launchShipAsync(charId, questKey, LaunchShip.NO_PRACTICE_ECHO, false, boarding, now);
            const { ticket, ticketSecret } = this._soloTicket2(sn, session);
            for (const entry of plan.answers) {
                if (entry.answer === ANSWER.QUEST_DEPARTURE) this._worldTopic.pushWorld(sn, [WorldMove.serialize(WorldMove.QUEST)], String(TagManager.tagOf(WorldMove)));
                else if (entry.answer === ANSWER.SHIP_PARTY_OPENED) this._worldTopic.pushWorld(sn, [Party.serialSolo(TagManager.tagOf(Party), Party.JOIN_OPENED, partyId, title, members, departure)], String(TagManager.tagOf(Party)));
                else if (entry.answer === ANSWER.BLESS_TOKENS) this._worldTopic.pushWorld(sn, [BlessTokens.serialEmpty(TagManager.tagOf(BlessTokens))], String(TagManager.tagOf(BlessTokens)));
                else if (entry.answer === ANSWER.SHIP_PARTY_BOARDED) this._worldTopic.pushWorld(sn, [Party.serialSolo(TagManager.tagOf(Party), Party.JOIN_BOARDED, partyId, title, members, departure)], String(TagManager.tagOf(Party)));
                else if (entry.answer === ANSWER.SHIP) this._worldTopic.pushWorld(sn, [Ship.serialSolo(TagManager.tagOf(Ship), Ship.JOIN, partyId, title, questKey, members, departure)], String(TagManager.tagOf(Ship)));
                else if (entry.answer === ANSWER.BLESS_BOARD) this._worldTopic.pushWorld(sn, [BlessTokens.serialize(charId)], String(TagManager.tagOf(BlessTokens)));
                else if (entry.answer === ANSWER.BATTLE_SERVER_ORDER) this._worldTopic.pushWorld(sn, [BattleServerOrder.serialize(this._runtime.bootHost(), ticket, ticketSecret)], String(TagManager.tagOf(BattleServerOrder)));
                else if (entry.answer === ANSWER.LAUNCH_SHIP) this._worldTopic.pushWorld(sn, [launch], String(TagManager.tagOf(LaunchShip)));
                else throw new Error(`hero path departure answer ${entry.answer} is not known`);
            }
        } catch (error) {
            this._logger.logError(`hero path departure ${questKey} of sn=${sn} failed`, error);
        }
    }

    /**
     * a village support assignment accepted: the move to the quest's world; with a battle of the assignment's quest the char boards a
     * solo ship of it (a one-member party) that the client's reload starts as a rejoin does, its fight load answered with the zone load
     * values of the village support and the relationship of the assignment's companion
     * @param {string} sn @param {string} questKey @param {number} companionClass the assignment's companion
     */
    async pushVillageSupportAcceptAsync(sn, questKey, companionClass) {
        const { WorldMove } = TagManager;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- village support accept before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            if (await this.hasBattleAsync(questKey)) {
                session.boardExpedition({ questKey, stage: EXPEDITION_STAGE.REJOINING, title: BattleService.NO_TITLE, difficulty: TagManager.Ship.SOLO_SHIP.difficulty, isPracticeMode: false, practice: null, isCoreBoostChosen: false, blessTokensToUse: [], isVillageSupport: true, supportCompanionClass: companionClass });
                this._partyTopic.boardExpeditionParty(session.charId, this._runtime.nowDotNetTicksText());
                this._registerSoloParty(session);
                this._logger.log(`guessed: village support ${questKey} boards a solo ship whose reload starts the battle as a rejoin does (sn=${sn})`);
            } else {
                this._logger.log(`guessed: village support ${questKey} has no battle: the move alone, its battle wave not answered (sn=${sn})`);
            }
            this._worldTopic.pushWorld(sn, [WorldMove.serialize(WorldMove.QUEST)], String(TagManager.tagOf(WorldMove)));
        } catch (error) {
            this._logger.logError(`village support accept ${questKey} of sn=${sn} failed`, error);
        }
    }

    // the char boards a solo ship of the quest whose battle the departure launches (a one-member party)
    _boardHeroPathShip(session, questKey) {
        session.boardExpedition({ questKey, stage: EXPEDITION_STAGE.FIGHTING, title: BattleService.NO_TITLE, difficulty: TagManager.Ship.SOLO_SHIP.difficulty, isPracticeMode: false, practice: null, isCoreBoostChosen: false, blessTokensToUse: [] });
        this._partyTopic.boardExpeditionParty(session.charId, this._runtime.nowDotNetTicksText());
        this._registerSoloParty(session);
    }

    async hasBattleAsync(questKey) {
        return BattleService.QUEST_KEY_FORM.test(questKey) && (await this._battleRepo.selectBattlesAsync()).some(row => row.quest_key === questKey);
    }

    /**
     * @param {string} sn
     * @param {string} askedQuestKey the rejoin's quest id, empty for the retry of the current battle
     */
    async pushRejoinAsync(sn, askedQuestKey) {
        const BlessTokens = TagManager.BlessTokens;
        const CharBuffs = TagManager.CharBuffs;
        const PetManager = TagManager.PetManager;
        const WorldMove = TagManager.WorldMove;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- rejoin before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const isCurrentBattleRetry = askedQuestKey === BattleService.REJOIN_CURRENT_QUEST && session.expedition !== null;
            const questKey = isCurrentBattleRetry ? session.expedition.questKey : askedQuestKey;
            if (isCurrentBattleRetry) this._logger.log(`guessed: a rejoin with no quest id (the client's retry after a solo win) retries the char's current battle ${questKey} (sn=${sn})`);
            const retrying = this._partyTopic.formedPartyOf(session.charId);
            if (retrying !== null && retrying.retry !== null) {
                if (retrying.members[0].charId !== session.charId) {
                    this._logger.log(`world <- rejoin of a member in the retry of party ${retrying.partyId} -> no answer (only the leader rejoins) (sn=${sn})`);
                    return;
                }
                await this._pushPartyRejoinAsync(sn, retrying);
                return;
            }
            if (!(await this.hasBattleAsync(questKey))) {
                this._logger.logError(`world <- rejoin of quest "${questKey}", no battle -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const now = this._runtime.nowUnixMs();
            const { char_name: charName } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const effects = await this._charRepo.selectTimedEffectsAsync(charId, BigInt(now));
            const same = session.expedition?.questKey === questKey ? session.expedition : null;
            const kept = same === null ? { isPracticeMode: false, practice: null, isCoreBoostChosen: false } : { difficulty: same.difficulty, isPracticeMode: same.isPracticeMode, practice: same.practice, isCoreBoostChosen: same.isCoreBoostChosen === true };
            session.boardExpedition({ questKey, stage: EXPEDITION_STAGE.REJOINING, ...kept, blessTokensToUse: [] });
            this._partyTopic.boardExpeditionParty(session.charId, this._runtime.nowDotNetTicksText());
            this._registerSoloParty(session);
            const buffs = await this._charBuffsAsync(charId, charName, CharBuffs.EXPEDITION_STORMWIND, effects, now, await CharHandler.expeditionBuffLevelAsync(this._charRepo, this._db3Repo, charId));

            this._worldTopic.pushWorld(sn, [BlessTokens.serialize(charId)], String(TagManager.tagOf(BlessTokens)));
            if (reapplied !== null) {
                this._worldTopic.pushWorld(sn, reapplied);
                return;
            }
            this._worldTopic.pushWorld(sn, [buffs], String(TagManager.tagOf(CharBuffs)));
            this._worldTopic.pushWorld(sn, [await CharHandler.petManagerFrameAsync(this._charRepo, charId, this._runtime.nowUnixMs())], String(TagManager.tagOf(PetManager)));
            this._worldTopic.pushWorld(sn, [buffs], String(TagManager.tagOf(CharBuffs)));
            this._worldTopic.pushWorld(sn, [WorldMove.serialize(WorldMove.QUEST)], String(TagManager.tagOf(WorldMove)));
        } catch (error) {
            this._logger.logError(`rejoin of sn=${sn} failed`, error);
        }
    }

    /**
     * @param {string} sn
     */
    async pushRejoinAckAsync(sn) {
        const BattleServerOrder = TagManager.BattleServerOrder;
        const BlessTokens = TagManager.BlessTokens;
        const CharRecord = TagManager.CharRecord;
        const Inventory = TagManager.Inventory;
        const LaunchShip = TagManager.LaunchShip;
        const Party = TagManager.Party;
        const QuestRecords = TagManager.QuestRecords;
        const Ship = TagManager.Ship;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- rejoin ack before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const now = this._runtime.nowUnixMs();
            const members = await this._soloMembers2Async(charId);
            const partyId = BigInt(this._partyTopic.expeditionPartyIdOf(session.charId));
            const { questKey } = session.expedition;
            const title = this._soloTitle(sn, session.expedition);
            const departure = this._soloDeparture(sn, session.expedition);
            const inventory = await this._inventory2Async(charId);
            const record = await CharHandler.charRecordAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, CharRecord.NO_REQUEST, now, 0);
            const questRecords = await this._questRecords2Async(charId, now);
            const boarding = { slot: BattleService.SOLO_SLOT, key: this._runtime.randomInt(0, TagManager.LaunchShip.BOARDING_KEY_LIMIT) };
            const launch = await this._launchShipAsync(charId, questKey, { isPracticeMode: departure.isPracticeMode ? 1 : 0, practiceHpPercent: departure.practiceHpPercent, practicePhaseIndex: departure.practicePhaseIndex }, departure.isPracticeMode, boarding, now);
            const { ticket, ticketSecret } = this._soloTicket2(sn, session);
            session.enterStage(EXPEDITION_STAGE.FIGHTING);

            this._worldTopic.pushWorld(sn, [Party.serialSolo(TagManager.tagOf(Party), Party.JOIN_OPENED, partyId, "", members, departure)], String(TagManager.tagOf(Party)));
            this._worldTopic.pushWorld(sn, [inventory], String(TagManager.tagOf(Inventory)));
            this._worldTopic.pushWorld(sn, [record], String(TagManager.tagOf(CharRecord)));
            this._worldTopic.pushWorld(sn, [questRecords], String(TagManager.tagOf(QuestRecords)));
            this._worldTopic.pushWorld(sn, [BlessTokens.serialEmpty(TagManager.tagOf(BlessTokens), )], String(TagManager.tagOf(BlessTokens)));
            this._worldTopic.pushWorld(sn, [Party.serialSolo(TagManager.tagOf(Party), Party.JOIN_BOARDED, partyId, title, members, departure)], String(TagManager.tagOf(Party)));
            this._worldTopic.pushWorld(sn, [Ship.serialSolo(TagManager.tagOf(Ship), Ship.JOIN, partyId, title, questKey, members, departure)], String(TagManager.tagOf(Ship)));
            this._worldTopic.pushWorld(sn, [BlessTokens.serialize(charId)], String(TagManager.tagOf(BlessTokens)));
            this._worldTopic.pushWorld(sn, [BattleServerOrder.serialize(this._runtime.bootHost(), ticket, ticketSecret)], String(TagManager.tagOf(BattleServerOrder)));
            this._worldTopic.pushWorld(sn, [launch], String(TagManager.tagOf(LaunchShip)));
        } catch (error) {
            this._logger.logError(`rejoin ack of sn=${sn} failed`, error);
        }
    }

    async _inventory2Async(charId) {
        const Tag = TagManager.Inventory;
        const tabs = await this._itemRepo.selectCharItemTabsAsync(charId);
        const rows = ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync((await this._itemRepo.selectCharItemsAsync(charId)).map(row => row.item_id)));
        const worn = await this._itemRepo.selectWornPartsAsync(charId);
        const { quick_slots: quickSlots } = CharacterRows.fromRow(await this._charRepo.selectQuickSlotsAsync(charId));
        return Tag.serialize(tabs, await ItemHandler.withEnchantLinesAsync(this._db3Repo, rows), worn, QuickSlots.bar(quickSlots), this._runtime.nowDotNetTicksText(), worn.filter(row => row.equipped_tab !== null));
    }

    // a solo boarding's BattleServerOrder ticket: its coordination leg joins a party of one
    _soloTicket2(sn, session) {
        const owner = MicroPlayTopic.playerOwner(session.charId, sn);
        return this._microPlayTopic.mintSoloTicket(this._partyTopic.expeditionPartyIdOf(session.charId), owner, this._runtime.randomBytes(4).readUInt32LE(0));
    }

    /** @param {string} sn */
    async pushVillageArrivalAsync(sn) {
        const BurnGauge = TagManager.BurnGauge;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- village arrival before a character is picked -> no answer (sn=${sn})`);
                return;
            }

            this._worldTopic.pushWorld(sn, [BurnGauge.serialize()], String(TagManager.tagOf(BurnGauge)));
        } catch (error) {
            this._logger.logError(`village arrival of sn=${sn} failed`, error);
        }
    }

    // the parts of a win's settlement upload of a char, the same for a solo fight and a party battle (PartyHandler.settlementUploadTablesAsync):
    // the vending progress, the fatigue message and item rows, the quest records, the worn item rows and items, the quick slot bar and refresh, the look,
    // the stats, the avatar synthesis, and its name and expedition buff level for its effects
    async _settlementUploadPartsAsync(charId) {
        const AvatarSynthesis = TagManager.AvatarSynthesis;
        const CharLook = TagManager.CharLook;
        const CharStats = TagManager.CharStats;
        const CharVendingProgress = TagManager.CharVendingProgress;
        const QuickSlotBar = TagManager.QuickSlotBar;
        const QuickSlotRefresh = TagManager.QuickSlotRefresh;
        const SystemMessage = TagManager.SystemMessage;
        const UpsertItems = TagManager.UpsertItems;
        const WornItems = TagManager.WornItems;
        const now = this._runtime.nowUnixMs();
        const nowTicks = this._runtime.nowDotNetTicksText();
        const { fatigueRows, quickSlots, worn, wornRows, char, items, effects } = await PartyHandler.settlementUploadTablesAsync({ charRepo: this._charRepo, itemRepo: this._itemRepo }, charId, now);
        const questRecords = await this._questRecords2Async(charId, now);
        const stats = await CharHandler.charStatsAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, charId);
        return {
            vendingProgress: CharVendingProgress.serialAfterSettlement(TagManager.tagOf(CharVendingProgress), ),
            fatigueSpent: SystemMessage.serialize(SystemMessage.FATIGUE_SPENT, SystemMessage.FATIGUE_SPENT_ARGS, SystemMessage.CHAT_KIND),
            quickSlotBar: QuickSlotBar.serialize(QuickSlots.bar(quickSlots)),
            quickSlotRefresh: QuickSlotRefresh.serialize(QuickSlots.bar(quickSlots)),
            fatigueRows: UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, fatigueRows), nowTicks, []),
            questRecords,
            wornRows: UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, wornRows), nowTicks, []),
            wornItems: WornItems.serialize(worn, worn.filter(row => row.equipped_tab !== null)),
            charLook: CharLook.serialize(char, items, await this._weaponEffectBasisAsync(charId), await this._crystalStateAsync(charId)),
            charStats: CharStats.serialize(stats.compute([...effects, ...await this._heroPathStatusEffectsAsync(charId)])),
            avatarSynthesis: AvatarSynthesis.serialize(),
            charName: char.char_name,
            expeditionBuffLevel: await CharHandler.expeditionBuffLevelAsync(this._charRepo, this._db3Repo, charId),
            homeServices: await this._homeServicesAsync(charId),
        };
    }

    /**
     * @param {string} sn
     * @param {string} questKey
     * @param {string} title
     * @param {number} difficulty
     * @param {{ multi: boolean, isPracticeMode: boolean, practiceHpPercent: number, practicePhaseIndex: number, unknown3: boolean, blessTokens: number[], entryId: bigint, lootBonus: boolean }} flags the join's flags (unknown3: the core boost choice, guessed)
     */
    async pushJoinAsync(sn, questKey, title, difficulty, { multi, isPracticeMode, practiceHpPercent, practicePhaseIndex, unknown3, blessTokens, lootBonus }) {
        const BattleServerOrder = TagManager.BattleServerOrder;
        const BlessTokens = TagManager.BlessTokens;
        const LaunchShip = TagManager.LaunchShip;
        const Party = TagManager.Party;
        const Ship = TagManager.Ship;
        const WorldMove = TagManager.WorldMove;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- join before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            if (!(await this.hasBattleAsync(questKey))) {
                this._logger.logError(`world <- join of quest "${questKey}", no battle -> no answer (sn=${sn})`);
                return;
            }
            const questInfo = (await this._db3Repo.selectQuestInfosAsync()).find(row => row.quest_key === questKey) ?? null;
            if (questInfo === null) {
                this._logger.logError(`world <- join of quest "${questKey}", no QuestInfo row -> no answer (sn=${sn})`);
                return;
            }
            const allowed = QuestPracticeMode.allowed(questInfo.enable_practice_mode, { isPracticeMode, practiceHpPercent, practicePhaseIndex });
            this._logger.log(`world <- join ${questKey} difficulty ${difficulty} practice ${isPracticeMode} hp ${practiceHpPercent} phase ${practicePhaseIndex} (${questInfo.enable_practice_mode}) -> practice ${allowed.isPracticeMode} hp ${allowed.practiceHpPercent} phase ${allowed.practicePhaseIndex} (sn=${sn})`);
            const charId = tableCharId(session.charId);
            const members = await this._soloMembers2Async(charId);
            const boarding = { slot: BattleService.SOLO_SLOT, key: this._runtime.randomInt(0, TagManager.LaunchShip.BOARDING_KEY_LIMIT) };
            const launch = await this._launchShipAsync(charId, questKey, { isPracticeMode: allowed.isPracticeMode ? 1 : 0, practiceHpPercent: allowed.practiceHpPercent, practicePhaseIndex: allowed.practicePhaseIndex }, allowed.isPracticeMode, boarding, this._runtime.nowUnixMs());
            const practice = BattleService.newPractice(allowed.practiceHpPercent, allowed.practicePhaseIndex);
            if (allowed.isPracticeMode && (blessTokens.length > 0 || lootBonus)) this._logger.log(`world <- practice join ${questKey}: its bless tokens [${blessTokens.join(", ")}] and core boost ${lootBonus} ignored (sn=${sn})`);
            const blessTokensToUse = allowed.isPracticeMode ? [] : blessTokens;
            const isCoreBoostChosen = allowed.isPracticeMode ? false : lootBonus;
            session.boardExpedition({ questKey, stage: EXPEDITION_STAGE.FIGHTING, title, difficulty, isPracticeMode: allowed.isPracticeMode, practice, multi, lootBonus, isCoreBoostChosen, blessTokensToUse });
            this._partyTopic.boardExpeditionParty(session.charId, this._runtime.nowDotNetTicksText());
            this._registerSoloParty(session);
            const departure = { difficulty, ...allowed };
            const partyId = BigInt(this._partyTopic.expeditionPartyIdOf(session.charId));
            const { ticket, ticketSecret } = this._soloTicket2(sn, session);

            this._worldTopic.pushWorld(sn, [WorldMove.serialize(WorldMove.QUEST)], String(TagManager.tagOf(WorldMove)));
            this._worldTopic.pushWorld(sn, [Party.serialSolo(TagManager.tagOf(Party), Party.JOIN_OPENED, partyId, "", members, departure)], String(TagManager.tagOf(Party)));
            this._worldTopic.pushWorld(sn, [BlessTokens.serialEmpty(TagManager.tagOf(BlessTokens), )], String(TagManager.tagOf(BlessTokens)));
            this._worldTopic.pushWorld(sn, [Party.serialSolo(TagManager.tagOf(Party), Party.JOIN_BOARDED, partyId, title, members, departure)], String(TagManager.tagOf(Party)));
            this._worldTopic.pushWorld(sn, [Ship.serialSolo(TagManager.tagOf(Ship), Ship.JOIN, partyId, title, questKey, members, departure)], String(TagManager.tagOf(Ship)));
            this._worldTopic.pushWorld(sn, [BlessTokens.serialChosen(TagManager.tagOf(BlessTokens), charId, blessTokens)], String(TagManager.tagOf(BlessTokens)));
            this._worldTopic.pushWorld(sn, [BattleServerOrder.serialize(this._runtime.bootHost(), ticket, ticketSecret)], String(TagManager.tagOf(BattleServerOrder)));
            this._worldTopic.pushWorld(sn, [launch], String(TagManager.tagOf(LaunchShip)));
        } catch (error) {
            this._logger.logError(`join of sn=${sn} failed`, error);
        }
    }

    /**
     * the win of a fight, the drops go into the char's items (planLootAsync), the rest is announced, not stored: per goal its result, the kill time, the core drop,
     * the char's expedition effects, the first title's progress, the record, the first mission, the baskets, the owner map and empty notice, per drop its acquire and the
     * item rows of its class with the second mission after the first, the records with the
     * rewards, the gauges, the finish, the UI records, the preschool, the other titles, the other missions. A member of a 2+ ship its game hosts
     * reports each member's result by slot: that member's party settlement (_pushPartyBattleResultAsync)
     * @param {string} sn
     * @param {number} slot the member slot the result is for
     */
    async pushBattleResultAsync(sn, slot) {
        const session = this._worldTopic.session(sn);
        const party = session.charId === null ? null : this._partyTopic.formedPartyOf(session.charId);
        if (party !== null && party.members.length > 1 && this._partyTopic.isHostedShipStarted(party)) {
            try {
                const member = this._memberOfSlot(party, slot);
                if (member === null) {
                    this._logger.log(`world <- battle result of slot ${slot} of party ${party.partyId}, no member -> no answer (sn=${sn})`);
                    return;
                }
                this._logger.log(`guessed the battle result of slot ${slot} of party ${party.partyId} without the userDS = the userDS party settlement, the relay's frames to the leader's game (sn=${sn})`);
                await this._pushPartyBattleResultAsync(party, member);
            } catch (error) {
                this._logger.logError(`battle result of slot ${slot} of sn=${sn} failed`, error);
            }
            return;
        }
        await this._pushSettlementAsync(sn);
    }

    /**
     * the win's drops with their event limit block (EventNotifyBoard.eventDropOf): a drop of a listed event item counts into the account's
     * acquired count of the item's period, the block carries the count after it; the rows to write by activity schema
     * @returns {Promise<{ drops: object[], eventItemRows: Map<string, { user_id: number, event_item_id: number, acquired_count: number }[]> }>}
     */
    async _eventDropsAsync(sn, charId, plannedDrops, now) {
        const items = await this._db3Repo.selectEventNotifyItemsAsync();
        const itemOf = new Map(plannedDrops.map(drop => [drop.itemClass, EventNotifyBoard.itemOfClass(items, drop.itemClass, now)]));
        const counted = [...itemOf.values()].filter(item => item !== null);
        if (counted.length === 0) return { drops: plannedDrops.map(drop => ({ ...drop, eventDrop: EventNotifyBoard.NO_LIMIT })), eventItemRows: new Map() };
        const { user_id: userId } = await this._userRepo.selectUserCharAsync(charId);
        const rowsByActivity = new Map();
        for (const activity of new Set(counted.map(item => EventNotifyBoard.activityOf(item)))) rowsByActivity.set(activity, await this._activityRepo.selectUserEventNotifyItemsOfCharAsync(activity, charId));
        const countOf = EventNotifyBoard.countOf(rowsByActivity);
        const acquiredOf = new Map(counted.map(item => [item.event_item_id, countOf(item)]));
        const drops = plannedDrops.map(drop => {
            const item = itemOf.get(drop.itemClass);
            if (item === null) return { ...drop, eventDrop: EventNotifyBoard.NO_LIMIT };
            acquiredOf.set(item.event_item_id, acquiredOf.get(item.event_item_id) + drop.count);
            return { ...drop, eventDrop: EventNotifyBoard.eventDropOf(item, acquiredOf.get(item.event_item_id)) };
        });
        const eventItemRows = new Map();
        for (const item of new Map(counted.map(entry => [entry.event_item_id, entry])).values()) {
            const activity = EventNotifyBoard.activityOf(item);
            if (!eventItemRows.has(activity)) eventItemRows.set(activity, []);
            eventItemRows.get(activity).push({ user_id: userId, event_item_id: item.event_item_id, acquired_count: acquiredOf.get(item.event_item_id) });
        }
        this._logger.log(`guessed: the win's event item drops count into the account's acquired count of the item's period without a cap at LimitCount (sn=${sn})`);
        return { drops, eventItemRows };
    }

    // a won battle's settlement of the char of sn, the same for a solo fight and a party battle (PartyHandler.planWinAsync): the titles the clear moved, the drops into its items, the end of its bless sailing
    // statuses (PartyHandler.endBlessStatusesAsync), its level, exp and ap (PartyHandler.writeWinProgressAsync) and its gold (ItemRepo.addGoldAsync, the overflow mailed) in one write, then
    // the battle completed event for the scheduler (BattleCompletedEv); the frames and values its settlement sends
    async _planWinAsync(sn, session) {
        const CharRecord = TagManager.CharRecord;
        const CharTitleProgress = TagManager.CharTitleProgress;
        const MissionProgress = TagManager.MissionProgress;
        const UpsertItems = TagManager.UpsertItems;
        const charId = tableCharId(session.charId);
        const now = this._runtime.nowUnixMs();
        const nowTicks = this._runtime.nowDotNetTicksText();
        const { questKey } = session.expedition;
        const { plannedRewards, gauges, blessStatuses, guild } = await PartyHandler.planWinAsync({ charRepo: this._charRepo, db3Repo: this._db3Repo, runtime: this._runtime }, charId, questKey, now);
        const modifiers = await RewardHandler.rewardModifiersAsync({ charRepo: this._charRepo, itemRepo: this._itemRepo, db3Repo: this._db3Repo }, charId, now, BattleService.NO_ACTIVITY_REWARD_MODIFIERS);
        const party = this._partyTopic.partyOf(session.charId);
        const difficulty = party !== null && party.ship !== null ? party.ship.difficulty : this._soloDeparture(sn, session.expedition).difficulty;
        const memberCharIds = party === null ? [session.charId] : party.members.map(member => member.charId);
        const blessBonuses = Object.hasOwn(session.expedition, "blessBonuses") ? session.expedition.blessBonuses : [];
        const coreBoost = await this._wonCoreBoostAsync(sn, session, questKey);
        const coreBoostId = coreBoost === null ? null : coreBoost.coreBoostId;
        const coreBoostActivity = coreBoostId === null ? null : CoreBoost.activityOf((await this._db3Repo.selectCoreBoostsAsync()).find(boost => boost.core_boost_id === coreBoostId));
        const blessed = BattleService._withBlessApRows(RewardHandler.applyModifiers(plannedRewards, modifiers), blessBonuses);
        const boosted = coreBoostId === null ? blessed : CoreBoost.withWinRows(blessed);
        const isPracticeWin = session.expedition.isPracticeMode === true;
        const rewards = isPracticeWin ? WinRewards.practice(boosted) : boosted;
        if (isPracticeWin) this._logger.log(`guessed: the practice win of ${questKey} gives nothing - every goal and result line at 0, no drops, the basket steps without items (sn=${sn})`);
        const totals = WinRewards.totals(rewards);
        this._logBlessBonuses(sn, blessBonuses);
        const progress = await PartyHandler.planWinProgressAsync({ db3Repo: this._db3Repo }, gauges, totals);
        const goldClass = totals.gold > 0 ? await RewardHandler.winGoldClassAsync(this._db3Repo) : null;
        if (progress.after.charLevel !== progress.before.charLevel) this._logger.log(`guessed a level up at the win writes the level without level-up frames (sn=${sn}, level ${progress.before.charLevel} -> ${progress.after.charLevel})`);
        if (totals.ap > 0) this._logger.log(`AP added without a cap (sn=${sn})`);
        const { goals, basketSteps, missionProgress } = rewards;
        const { char_name: charName } = gauges;
        const { drops, eventItemRows } = await this._eventDropsAsync(sn, charId, rewards.drops, now);
        // a practice fight counts no titles
        const titleEvent = session.expedition?.isPracticeMode ? { counts: [], questKey: null } : await CharHandler.titleEventAsync(this._charRepo, this._db3Repo, charId, "clearcount " + questKey, questKey, 1);
        const loot = await planLootAsync(this._charRepo, this._itemRepo, this._db3Repo, charId, drops, BigInt(now));
        if (loot.refusal !== null) this._logger.logError(`battle result of sn=${sn}: drops not stored (${loot.refusal})`);
        let moved = [];
        let lootRows = [];
        let goldOverflow = 0;
        const trans = await this._db.beginAsync();
        try {
            moved = await CharHandler.writeTitlesAsync(trans, this._charRepo, charId, titleEvent, BigInt(now));
            if (loot.refusal === null) lootRows = await writeLootAsync(trans, this._itemRepo, loot);
            await PartyHandler.endBlessStatusesAsync(trans, this._charRepo, charId, blessStatuses);
            await PartyHandler.writeWinProgressAsync(trans, this._charRepo, charId, progress);
            if (coreBoostActivity !== null) await this._activityRepo.upsertCharCoreBoostUsedCountAsync(trans, coreBoostActivity, charId, coreBoost.spentCount);
            if (loot.refusal === null) for (const [activity, rows] of eventItemRows) await this._activityRepo.upsertUserEventNotifyItemsAsync(trans, activity, rows);
            if (goldClass !== null) goldOverflow = await this._itemRepo.addGoldAsync(trans, charId, totals.gold);
            if (goldOverflow > 0) {
                const { mail, items } = RewardHandler.winGoldOverflowMail(goldClass, goldOverflow, now);
                await UserHandler.sendMailAsync(trans, this._charRepo, this._itemRepo, charId, mail, items);
            }
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        this._evQueue.enqueue(new BattleCompletedEv({ charId: session.charId, occurredAt: now, questKey, difficulty, memberCharIds }));
        if (goldOverflow > 0) this._logger.log(`guessed: the win's gold overflow ${goldOverflow} of ${totals.gold} (over the account gold max) mailed to the char as a system mail titled ${RewardHandler.WIN_GOLD_OVERFLOW_MAIL_TITLE}, the mailbox not pushed (sn=${sn})`);
        const recordBefore = await CharHandler.charRecordWithProgressAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, CharRecord.NO_REQUEST, now, progress.before);
        const recordAfter = await CharHandler.charRecordAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, CharRecord.NO_REQUEST, now, 0);
        const titleGoals = await CharHandler.titleGoalsAsync(this._db3Repo);
        // the titles the boss kill moved, one frame each
        const titleFrames = moved.map(({ row }) => CharTitleProgress.serialize([row], titleGoals));
        const missions = missionProgress.map(mission => MissionProgress.serialize(mission));
        // a class's rows go with its first ItemAcquired
        const rowsByClass = Map.groupBy(await ItemHandler.withEnchantLinesAsync(this._db3Repo, lootRows), row => row.val.item_class_key);
        const rowsOfDrop = itemClass => {
            const classRows = rowsByClass.has(itemClass) ? rowsByClass.get(itemClass) : [];
            rowsByClass.delete(itemClass);
            return classRows.map(row => UpsertItems.serialize([row], nowTicks, []));
        };
        return { charId, questKey, rewards, goals, basketSteps, drops, totals, gauges, charName, titleFrames, missions, rowsOfDrop, recordBefore, recordAfter, guild, blessStatuses, coreBoostId };
    }

    /** the win's rewards with the battle's AP bless roll as an AP row (BlessSailing.winApRows), after its other AP rows */
    static _withBlessApRows(rewards, blessBonuses) {
        const blessApRows = BlessSailing.winApRows(blessBonuses);
        if (blessApRows.length === 0) return rewards;
        return { ...rewards, result: { ...rewards.result, apLines: [...rewards.result.apLines, ...blessApRows] } };
    }

    // the core boost a win spends, for that char alone: the one it chose at its departure (solo) or on its ship (party), when the quest has one;
    // a practice fight spends none
    async _wonCoreBoostAsync(sn, session, questKey) {
        const party = this._partyTopic.partyOf(session.charId);
        const member = party?.members.find(candidate => candidate.charId === session.charId) ?? null;
        const isChosen = session.expedition.isCoreBoostChosen === true || (member !== null && BattleService._isCoreBoostOn(party, member));
        if (!isChosen) return null;
        if (session.expedition.isPracticeMode === true) {
            this._logger.log(`core boost: chosen for the practice fight of ${questKey} -> ignored, no core boost row (sn=${sn})`);
            return null;
        }
        const coreBoostId = CoreBoost.boostIdOf(await this._db3Repo.selectCoreBoostQuestsAsync(), questKey);
        if (coreBoostId === null) {
            this._logger.log(`core boost: chosen for ${questKey}, which has no core boost -> no core boost row (sn=${sn})`);
            return null;
        }
        const difficulty = party !== null && party.ship !== null ? party.ship.difficulty : this._soloDeparture(sn, session.expedition).difficulty;
        const spentCount = CoreBoost.spentCountOf(await this._db3Repo.selectCoreBoostQuestDifficultiesAsync(), questKey, difficulty);
        if (spentCount === null) {
            this._logger.log(`core boost: chosen for ${questKey} difficulty ${difficulty}, which has no core boost -> no core boost row (sn=${sn})`);
            return null;
        }
        this._logger.log(`the win's core boost ${coreBoostId} -> the gold row ${CoreBoost.WIN_ROW_KEY}(${CoreBoost.WIN_ROW_TEXT_ARG}, ${CoreBoost.WIN_GOLD_PERCENT}, floor(main goal gold x ${CoreBoost.WIN_GOLD_PERCENT} %)), the same row in the summary rows, its amount in the result word, difficulty ${difficulty} spends ${spentCount} (db3 CoreBoostQuestInfo Count, into activity_day / activity_week char_counts by its reset type) and the remaining counts pushed after the settlement${session.expedition.isPracticeMode === true ? " - a practice fight, its core boost rule not known" : ""} (sn=${sn})`);
        return { coreBoostId, spentCount };
    }

    /** a practice ship's dossiers (the leader's launch, the ones the userDS relays) carry the practice mark, as a solo practice departure's does @param {{ isPracticeMode: number }} ship */
    static _isPracticeShipDossier(ship) {
        return ship.isPracticeMode === 1;
    }

    /** the launch dossier's practice echo of a ship: the ship's own values @param {{ isPracticeMode: number, practiceHp: number, practicePhase: number }} ship */
    static _shipPracticeEcho(ship) {
        return { isPracticeMode: ship.isPracticeMode, practiceHpPercent: ship.practiceHp, practicePhaseIndex: ship.practicePhase };
    }

    /** a ship member's core boost choice counts on a ship that is not a practice one @param {object} party @param {{ coreBoostUse: number }} member */
    static _isCoreBoostOn(party, member) {
        return member.coreBoostUse === 1 && party.ship.isPracticeMode !== 1;
    }

    async _coreBoostCountsFrameAsync(charId) {
        const CoreBoostCounts = TagManager.CoreBoostCounts;
        return CoreBoostCounts.serialize(await CharHandler.coreBoostRemainingCountsAsync(this._activityRepo, this._db3Repo, tableCharId(charId)));
    }

    _logBlessBonuses(sn, blessBonuses) {
        for (const { bonusKind, bonusValue } of blessBonuses) {
            if (bonusKind === BlessSailing.BONUS_KIND.AP) this._logger.log(`bless: the win's AP row ${BlessSailing.WIN_BONUS_ROW_KEY} ${bonusValue} = the AP roll of the battle's ready, paid with the win's AP (sn=${sn})`);
            else if (bonusKind === BlessSailing.BONUS_KIND.EXP_PERCENT) this._logger.log(`the bless EXP roll ${bonusValue} % is logged only, neither shown nor paid (sn=${sn})`);
            else this._logger.log(`the bless roll kind ${bonusKind} value ${bonusValue} has no settlement row (sn=${sn})`);
        }
    }

    // the char's buffs without the bless sailing statuses its win ended, in its settlement push (a char that held none gets none)
    async _blessEndedBuffsAsync(sn, plan, parts, now) {
        const CharBuffs = TagManager.CharBuffs;
        if (plan.blessStatuses.length === 0) return [];
        const timed = await this._charRepo.selectTimedEffectsAsync(plan.charId, BigInt(now));
        this._logger.log(`guessed: the win's settlement push carries the buffs without the ${plan.blessStatuses.length} bless sailing status(es) it ended, after the vending progress (sn=${sn})`);
        return [await this._charBuffsAsync(plan.charId, plan.charName, CharBuffs.EXPEDITION_STORMWIND, timed, now, parts.expeditionBuffLevel)];
    }

    // a won battle of a char alone (a solo fight, or a party formed alone on a ship its game hosts) on its world leg: the kill's answers now, the
    // reward phase on its timer, then the settlement push; the reload asks after it are the party's (stage PARTY_WON)
    async _pushSettlementAsync(sn) {
        const BossCoreDrop = TagManager.BossCoreDrop;
        const BossKillTime = TagManager.BossKillTime;
        const ExpeditionEffects = TagManager.ExpeditionEffects;
        const GoalResult = TagManager.GoalResult;
        const GuildConnectComplete = TagManager.GuildConnectComplete;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- battle result before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const plan = await this._planWinAsync(sn, session);
            const { charId, goals, charName, titleFrames, missions, recordBefore, guild } = plan;
            const skillEnhances = await CharHandler.heldSkillEnhancesFrameAsync(this._charRepo, this._db3Repo, charId);
            const isFormedAlone = this._partyTopic.formedPartyOf(session.charId) !== null;
            const member = this._partyTopic.partyOf(session.charId)?.members.find(candidate => candidate.charId === session.charId) ?? null;
            const slot = member === null ? BattleService.SOLO_SLOT : member.slot;
            const effects = ExpeditionEffects.serialize(charName, slot, await CharHandler.expeditionBuffLevelAsync(this._charRepo, this._db3Repo, charId), await this._homeServicesAsync(charId));
            session.enterStage(EXPEDITION_STAGE.PARTY_WON);
            const wonBoarding = session.expeditionBoardingCount;
            const goalFrames = goals.map(goal => GoalResult.serialize(goal, charName));
            const awakened = skillEnhances === null ? [] : [skillEnhances];
            const winTally = guild === null ? [] : [GuildConnectComplete.serialBattleCompletion(TagManager.tagOf(GuildConnectComplete))];
            if (guild !== null) this._logger.log(`guessed the 1117 after the win's 657 for a char in a guild, the coffin values (unknown2 44, unknown4 0; both dynamic with no known source) (sn=${sn})`);
            const missionsAtKill = isFormedAlone ? missions.slice(0, 1) : [];
            const frames = isFormedAlone
                ? [...awakened, ...goalFrames, BossKillTime.serialize(), BossCoreDrop.serialize(), effects, ...titleFrames.slice(0, 1), recordBefore, ...missionsAtKill, ...winTally]
                : [...awakened, ...goalFrames.slice(0, 1), ...titleFrames.slice(0, 1), recordBefore, BossKillTime.serialize(), ...goalFrames.slice(1), ...winTally];
            this._logger.log(`state: won battle of sn=${sn} (${isFormedAlone ? "a party formed alone" : "solo"}) -> the reward phase in ${BattleService.REWARD_PHASE_AFTER_BATTLE_RESULT_MS} ms`);

            this._worldTopic.pushWorld(sn, frames);
            this._runtime.after(BattleService.REWARD_PHASE_AFTER_BATTLE_RESULT_MS, () => this._pushAloneRewardPhaseAsync(sn, wonBoarding, plan, { isFormedAlone, missionsSent: missionsAtKill.length, skillEnhances, effects }));
        } catch (error) {
            this._logger.logError(`battle result of sn=${sn} failed`, error);
        }
    }

    static _isSameBattleAtStage(session, boardingCount, stage) {
        return session.expedition !== null && session.expeditionBoardingCount === boardingCount && session.expedition.stage === stage;
    }

    async _pushAloneRewardPhaseAsync(sn, wonBoarding, plan, { isFormedAlone, missionsSent, skillEnhances, effects }) {
        const ActionPoints = TagManager.ActionPoints;
        const ItemAcquired = TagManager.ItemAcquired;
        const ItemBasket = TagManager.ItemBasket;
        const NoOwnerMap = TagManager.NoOwnerMap;
        const QuestFinish = TagManager.QuestFinish;
        const ResultNotice = TagManager.ResultNotice;
        const TransformGauge = TagManager.TransformGauge;
        try {
            const session = this._worldTopic.session(sn);
            if (session === null || !BattleService._isSameBattleAtStage(session, wonBoarding, EXPEDITION_STAGE.PARTY_WON)) {
                this._logger.log(`state: reward phase of sn=${sn} -> its battle ended meanwhile, nothing`);
                return;
            }
            const { charId, questKey, rewards, basketSteps, drops, totals, gauges, charName, missions, rowsOfDrop, recordAfter } = plan;
            const parts = await this._settlementUploadPartsAsync(charId);
            const equalQuestFlags = isFormedAlone ? [] : [await CharHandler.equalQuestFlagsFrameAsync(this._db3Repo)];
            const missionsAfterDrop = isFormedAlone ? [] : missions.slice(missionsSent, missionsSent + 1);
            const frames = [
                ...basketSteps.map(step => ItemBasket.serialize(step.items.map(item => [item.itemClass, item.count]), step.state)),
                NoOwnerMap.serialize(),
                ResultNotice.serialize(),
            ];
            for (const [index, drop] of drops.entries()) {
                frames.push(...rowsOfDrop(drop.itemClass), ItemAcquired.serialize(drop, charName));
                if (index === 0) frames.push(...missionsAfterDrop);
            }
            if (!isFormedAlone) frames.push(parts.quickSlotBar, parts.quickSlotRefresh);
            const storyFrames = await this._questClearedStoryFramesAsync(charId, questKey);
            frames.push(recordAfter, ActionPoints.serialize(gauges.ap + totals.ap, TagManager.ActionPoints.FIXED_MEDITATION_TIME), ...equalQuestFlags, ...storyFrames, TransformGauge.serialize(), QuestFinish.serialize(questKey, rewards));
            const sent = drops.length > 0 ? missionsSent + missionsAfterDrop.length : missionsSent;
            if (!BattleService._isSameBattleAtStage(session, wonBoarding, EXPEDITION_STAGE.PARTY_WON)) return;
            if (!isFormedAlone) {
                this._logger.log(`guessed: the solo win's reward phase sends the quick slot bar before its quick slot refresh on every solo win (the server does not track a quick slot item's quantity change in a battle) (sn=${sn})`);
                this._logger.log(`guessed: the solo win's reward phase sends the equal quest flags (the login wave's build) after its action points on every solo win (its condition is not known) (sn=${sn})`);
            }

            this._worldTopic.pushWorld(sn, frames);
            if (plan.coreBoostId !== null) this._worldTopic.pushWorld(sn, [await this._coreBoostCountsFrameAsync(session.charId)]);
            await this._pushAloneSettlementPushAsync(sn, plan, parts, { isFormedAlone, missionsSent: sent, skillEnhances, effects });
        } catch (error) {
            this._logger.logError(`reward phase of sn=${sn} failed`, error);
        }
    }

    async _pushAloneSettlementPushAsync(sn, plan, parts, { isFormedAlone, missionsSent, skillEnhances, effects }) {
        const CharBuffs = TagManager.CharBuffs;
        const MallStorageItems = TagManager.MallStorageItems;
        const { charId, charName, titleFrames, missions, recordAfter } = plan;
        const session = this._worldTopic.session(sn);
        const now = this._runtime.nowUnixMs();
        const petManager = await CharHandler.petManagerFrameAsync(this._charRepo, charId, now);
        const enhance = await this._enhancePointFramesAsync(session.charId, true);
        const vending = await this._vendingSettlementFramesAsync(charId, parts, now);
        const awakened = skillEnhances === null ? [] : [skillEnhances];
        const restTitles = titleFrames.slice(1);
        const restMissions = missions.slice(missionsSent);
        let frames;
        if (isFormedAlone) {
            const timed = await this._charRepo.selectTimedEffectsAsync(charId, BigInt(now));
            const buffs = await this._charBuffsAsync(charId, charName, CharBuffs.EXPEDITION_STORMWIND, timed, now, parts.expeditionBuffLevel);
            frames = [
                petManager, ...awakened, ...enhance.points, ...enhance.notice, ...restTitles, recordAfter, ...restMissions,
                MallStorageItems.serialize([]), ...vending, buffs, parts.fatigueSpent, parts.fatigueRows, parts.questRecords,
                parts.quickSlotRefresh, effects, parts.wornRows, effects, effects, parts.wornItems, parts.charLook, parts.charStats, parts.avatarSynthesis,
            ];
        } else {
            if (restTitles.length + restMissions.length > 0) this._logger.log(`guessed: the solo win's ${restTitles.length} more title(s) and ${restMissions.length} more mission(s) go after its pets in the settlement push (sn=${sn})`);
            const blessEnded = await this._blessEndedBuffsAsync(sn, plan, parts, now);
            frames = [
                MallStorageItems.serialize([]), petManager, ...awakened, ...enhance.points, ...enhance.notice, ...restTitles, ...restMissions,
                ...vending, ...blessEnded, parts.fatigueSpent, parts.fatigueRows, parts.questRecords, parts.quickSlotRefresh,
                parts.wornRows, parts.wornItems, parts.charLook, parts.charStats, parts.avatarSynthesis, effects, effects,
            ];
        }
        if (this._worldTopic.session(sn) !== session) return;

        this._worldTopic.pushWorld(sn, frames);
    }

    /**
     * the settlement's vending frames: the missions of the running vending period's event, then the progress; none without a running
     * vending period
     * @param {bigint} charId @param {{ vendingProgress: Buffer }} parts @param {number} now unix ms @returns {Promise<Buffer[]>}
     */
    async _vendingSettlementFramesAsync(charId, parts, now) {
        const period = await ActivityPeriodHandler.runningPeriodAsync({ logger: this._logger, eventRepo: this._eventRepo }, VendingBattleActivity.KEY, now);
        if (period === null) {
            this._logger.log(`rule: ${VendingBattleActivity.KEY} has no running period, the settlement's vending frames are not sent (char ${charId})`);
            return [];
        }
        const VendingMissions = TagManager.VendingMissions;
        const missions = VendingMissions.serialize(await this._db3Repo.selectVendingMissionsAsync(), period.db3_id);
        return [missions, parts.vendingProgress];
    }
}

/**
 * a win's bound drops into the char's items
 * @param {CharRepo} charRepo @param {ItemRepo} itemRepo @param {Db3Repo} db3Repo @param {bigint} charId
 * @param {{ itemClass: string, count: number }[]} drops @param {bigint} now unix ms
 * @returns {Promise<{ refusal: string } | { refusal: null, charId: bigint, classId: number, stacks: object[], stackRows: InventoryRowTable[], newItems: object[] }>}
 *   ItemHandler.addCharItemsAsync
 */
export async function planLootAsync(charRepo, itemRepo, db3Repo, charId, drops, now) {
    const items = await db3Repo.selectItemClassesAsync();
    const equipItems = await db3Repo.selectEquipItemsAsync();
    const grants = WinRewards.looted(drops).map(([itemClass, quantity]) => ItemGrants.fromClasses({ itemClass, quantity, isBound: true }, items, equipItems));
    const { class_id: classId } = CharacterRows.fromRow(await charRepo.selectCharAsync(null, charId));
    const loot = await ItemHandler.addCharItemsAsync(itemRepo, { charId, classId, now, heldAfter: null }, grants);
    return loot.refusal === null ? loot : { refusal: ItemUse.REFUSAL.NO_ROOM };
}

/** @param {Trans} trans @param {ItemRepo} itemRepo @param {object} loot planLootAsync, not refused @returns {Promise<InventoryRowTable[]>} the stacks, then the new items */
export async function writeLootAsync(trans, itemRepo, loot) {
    return await ItemHandler.writePlacedItemsAsync(trans, itemRepo, loot);
}
