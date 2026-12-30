import { VillageHandler } from "../../Handlers/VillageHandler.js";
import { CharHandler } from "../../Handlers/CharHandler.js";
import { CharSkillsModel } from "../../Models/Char/CharSkillsModel.js";
import { SkillTables } from "../../Models/Char/SkillTables.js";
import { QuickSlots } from "../../Models/Char/QuickSlots.js";
import { ItemRows } from "../../Models/Item/ItemRows.js";
import { titleCount as titleCountOf } from "../../Models/Title/TitleCount.js";
import { CharacterRows } from "../../Models/Char/CharacterRows.js";
import { randomInt } from "node:crypto";
import { TagManager } from "../../Models/TagManager.js";
import { PvpTopic } from "../../Topics/Pvp/PvpTopic.js";
import { PvpModes } from "../../Models/Pvp/PvpModes.js";
import { PvpValues } from "../../Models/Pvp/PvpValues.js";
import { PvpDossierStats } from "../../Models/Pvp/PvpDossierStats.js";
import { ArenaGame } from "./ArenaGame.js";
import { FreeDuelGame } from "./FreeDuelGame.js";
import { GodMatchGame } from "./GodMatchGame.js";
import { tableCharId } from "../../Models/Char/Ids.js";

/*
 * World-line PvP flow for the DS-hosted Arena. PVP = the modes of PvpModes (Arena p05, the free duel p03_free, the god match
 * p04; a mode not in PvpModes gets an empty channel list and an InvalidPvpMode answer).
 * Arena (p05, one srcds per arena channel; the client's arena tournament tab):
 * Inside the room (the client is on srcds): EB813C09 / 71F8A4C6 ArenaDialog waiting queue and srcds PvpReport go to the
 * channel's ArenaGame (created with the srcds), which sends the game-rule PvpCommands
 * (matching, AllPlayerReady, StartGame / rounds, results) to srcds; a member leaving the room leaves its arena first.
 * Wire layouts in Models/Pvp; DSIP = this server's host (it replaces the DSIP that srcds registers).
 * Before each host transfer the same GameJoinMemberInfo goes to srcds as PvpMemberInfo; both carry the char's battle dossier
 * (LaunchShip.dossier with the member's slot and key), read once at the registration.
 * Hooks without behaviour (error log "... not built"): reward item hand-out (ArenaGame).
 * Beside the Arena, the free duel (p03_free, the free row of the death-match tab) and the god match (p04 神像保衛戰) are
 * served on the same queue: see "free duel" below.
 */
export class PvpService {
    // JoinComplete of the waiting members 10000 ms after the host registered
    static HOST_INFO_DELAY_MS = 10000;
    // free duel: the account whose first char is the template of the idle bots (read only)
    static BOT_TEMPLATE_SN = "000000001";
    // PvpGameHosted to srcds: HostInfo null, TeamID Invalid (-1), Tag -1, Config
    static DS_GAME_HOSTED_TEAM_ID = -1;
    static DS_GAME_HOSTED_TAG = -1;
    // the state answer's schedule reward ids of the mode
    static SCHEDULE_WINNER_REWARD_ID = 1;
    static SCHEDULE_LOSER_REWARD_ID = 2;
    // message keys (HeroesString formats)
    static TEXT = Object.freeze({
        WAITING_HOST: "GameUI_Heroes_PvpJoin_WaitingHost",
        WHOIS_COMPLETE: "GameUI_Heroes_PvpJoin_WhoisComplete",
        WAITING_EMPTY_SPACE: "GameUI_Heroes_PvpJoin_WaitingEmptySpace",
        INVALID_PVP_MODE: "GameUI_Heroes_PvpJoinFail_InvalidPvpMode",
        INVALID_CHANNEL: "GameUI_Heroes_PvpJoinFail_InvalidChannel",
        DODGED: "GameUI_Heroes_PvpJoinFail_Dodged",
        START_GAME_FAILED: "GameUI_Heroes_PvpJoinFail_StartGameFailed",
    });

    constructor({ logger, host, worldTopic, villageTopic, pvpTopic, dsLauncher, hostInfoDelayMs, userRepo, charRepo, itemRepo, shareRepo, db3Repo }) {
        this._userRepo = userRepo;
        this._itemRepo = itemRepo;
        this._logger = logger;
        this._host = host;
        this._worldTopic = worldTopic;
        this._villageTopic = villageTopic;
        this._pvpTopic = pvpTopic;
        this._dsLauncher = dsLauncher;
        this._hostInfoDelayMs = hostInfoDelayMs;
        this._charRepo = charRepo;
        this._shareRepo = shareRepo;
        this._db3Repo = db3Repo;
    }

    _channelState(channel) {
        return `state=${channel.state} ds=${channel.ds !== null} gameInfo=${channel.gameInfo !== null} members=${channel.members.size} waiting=${channel.waitingPlayers.length}`;
    }

    // a served mode by its PvpMode key (own keys only: a request may carry any word), null = not served
    static _modeOf(pvpMode) {
        return Object.hasOwn(PvpModes, pvpMode) ? PvpModes[pvpMode] : null;
    }

    // the first free slot of the play
    static _freeSlot(channel) {
        const used = new Set([...channel.members.values()].map((member) => member.slot));
        let slot = 0;
        while (used.has(slot)) slot += 1;
        return slot;
    }

    // srcds PvpReport -> the room's game rule (DS mode: every srcds report is the host's, PvpReportProcessor CID check)
    _onDsReport(channel, session, report, label) {
        if (channel.ds !== session || channel.game === null) return;
        this._logger.log(`pvp ds ${label} <- PvpReport ${JSON.stringify(report)} -> arena game`);
        try {
            channel.game.onReport(report);
        } catch (error) {
            this._logger.logError(`pvp ds ${label} report failed`, error);
        }
    }

    _closeChannel(channel) {
        channel.game?.close();
        this._pvpTopic.resetChannel(channel);
        this._logger.log(`pvp ${channel.pvpMode}#${channel.channelId} closed -> ${this._channelState(channel)}`);
    }

    /**
     * the channels of a PvP mode: 1152, empty for a mode not served; no answer while registered
     * @param {string} sn
     * @param {string} pvpMode
     * @param {string} key
     */
    async pushChannelListAsync(sn, pvpMode, key) {
        const Tag = TagManager.PvpChannelList;
        const code = TagManager.tagOf(Tag);
        try {
            if (this._pvpTopic.isRegistered(sn)) {
                this._logger.log(`pvp <- query channel list ${pvpMode} while registered -> no answer (sn=${sn})`);
                return;
            }
            const mode = PvpService._modeOf(pvpMode);
            const memberCounts = Array.from({ length: mode?.channelCount ?? 0 }, (_, channelId) => this._pvpTopic.memberCount(pvpMode, channelId));

            this._worldTopic.pushWorld(sn, [Tag.serialize(pvpMode, key, memberCounts, mode?.maxSize)], String(code));
        } catch (error) {
            this._logger.logError(`channel list of sn=${sn} failed`, error);
        }
    }

    /**
     * the state ask of a mode dialog (the god match dialog's first request, before its register): 1143, its open byte lets
     * the dialog's register button work — a served mode is open without a limit (the schedule the client shows is its own)
     * @param {string} sn
     * @param {string} modeKey
     */
    pushQueryStateAsync(sn, modeKey) {
        const Tag = TagManager.PvpState;
        const code = TagManager.tagOf(Tag);
        const mode = PvpService._modeOf(modeKey);
        if (mode?.rule.rewardItem === undefined || mode.rule.winSignet === undefined || mode.rule.loseSignet === undefined) {
            this._logger.log(`pvp <- query state ${modeKey} -> no answer (not a served reward mode) (sn=${sn})`);
            return;
        }
        this._worldTopic.pushWorld(sn, [Tag.serialize(modeKey, true, PvpService.SCHEDULE_WINNER_REWARD_ID, PvpService.SCHEDULE_LOSER_REWARD_ID,
            mode.rule.rewardItem, mode.rule.winSignet, mode.rule.loseSignet)], String(code));
    }

    /**
     * a registration: 824 InvalidPvpMode, InvalidChannel or StartGameFailed when it cannot be kept; else 824 WaitingHost, then within the
     * room the member joins the play, beyond it 824 WaitingEmptySpace with its place in line. The first member launches the srcds.
     * The member's values are read here once, nothing is read between the checks and the channel change.
     * @param {string} sn
     * @param {string} pvpMode
     * @param {number} channelId
     */
    async pushRegisterAsync(sn, pvpMode, channelId) {
        const Tag = TagManager.PvpRegisterResult;
        const code = TagManager.tagOf(Tag);
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`pvp <- register before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, tableCharId(session.charId)));
            // the exp the char's level needs; a disabled level (the level cap on) = 0
            const levelExp = (await this._db3Repo.selectLevelExpsAsync()).find(row => row.char_level === char.char_level) ?? null;
            const expToLevelUp = levelExp.is_disabled ? 0n : levelExp.required_exp;
            if (this._pvpTopic.isRegistered(sn)) {
                this._logger.log(`pvp <- register ${pvpMode} channel=${channelId} while registered -> no answer (sn=${sn})`);
                return;
            }
            const mode = PvpService._modeOf(pvpMode);
            if (mode === null) {
                this._worldTopic.pushWorld(sn, [Tag.serialize(pvpMode, Tag.CANCELED, true, false, Tag.INVALID_PVP_MODE, [])], String(code));
                return;
            }
            if (channelId >= mode.channelCount) {
                this._worldTopic.pushWorld(sn, [Tag.serialize(pvpMode, Tag.CANCELED, false, false, Tag.INVALID_CHANNEL, [])], String(code));
                return;
            }
            const channel = this._pvpTopic.channel(pvpMode, channelId);
            const label = `${pvpMode}#${channel.channelId}`;
            if (channel.state === PvpTopic.CHANNEL_STATE.INITIAL && !this._dsLauncher.canLaunch) {
                this._logger.logError(`pvp ${label} register of sn=${sn}: no game folder argument, srcds cannot start -> StartGameFailed`);
                this._worldTopic.pushWorld(sn, [Tag.serialize(pvpMode, Tag.CANCELED, false, false, Tag.START_GAME_FAILED, [])], String(code));
                return;
            }
            this._logger.log(`pvp ${label} register ${char.char_name} (sn=${sn}): ${this._channelState(channel)}`);
            const dossierTables = await dossierTablesAsync(
                { charRepo: this._charRepo, itemRepo: this._itemRepo, shareRepo: this._shareRepo, db3Repo: this._db3Repo }, tableCharId(session.charId), Date.now());
            const member = {
                sn, charId: session.charId, name: char.char_name, key: randomInt(0, 0x7FFFFFFF), slot: null, teamId: null,
                state: PvpTopic.MEMBER_STATE.WAITING_HOST, char, expToLevelUp, dossierTables, memberBytes: null,
            };
            this._pvpTopic.addMember(channel, member);

            this._worldTopic.pushWorld(sn, [Tag.serialize(pvpMode, Tag.WAIT, true, false, Tag.WAITING_HOST, [])], String(code));
            if (PvpService._isFreeDuel(mode)) {
                this._queueFreeDuel(channel, member, label, mode);
                return;
            }
            if (channel.state !== PvpTopic.CHANNEL_STATE.INITIAL && channel.members.size > mode.maxSize) {
                this._pvpTopic.waitForSpace(channel, member);
                this._worldTopic.pushWorld(sn, [Tag.serialize(pvpMode, Tag.WAIT, false, true, Tag.WAITING_EMPTY_SPACE, [String(channel.waitingPlayers.length)])], String(code));
                return;
            }
            this._pushJoinPlay(channel, member, mode);
            if (channel.state === PvpTopic.CHANNEL_STATE.INITIAL) this._launchDs2(channel, label, mode);
        } catch (error) {
            this._logger.logError(`register of sn=${sn} failed`, error);
        }
    }

    // the member joins the play: 824 WhoisComplete, then JoinComplete
    _pushJoinPlay(channel, member, mode) {
        const Tag = TagManager.PvpRegisterResult;
        const code = TagManager.tagOf(Tag);
        this._pvpTopic.joinPlay(member, PvpService._freeSlot(channel), TagManager.PvpHostInfo.NO_TEAM);
        if (PvpService._isFreeDuel(mode)) this._pvpTopic.joinPlay(member, member.slot, PvpService._teamOfPlace(member.slot));
        this._worldTopic.pushWorld(member.sn, [Tag.serialize(channel.pvpMode, Tag.WAIT, true, false, Tag.WHOIS_COMPLETE, [])], String(code));
        this._pushJoinComplete(channel, member, mode);
    }

    // JoinComplete: the host's game known -> the member to srcds, then 864 to the client; else 824 WaitingHost
    _pushJoinComplete(channel, member, mode) {
        const PvpHostInfo = TagManager.PvpHostInfo;
        const PvpRegisterResult = TagManager.PvpRegisterResult;
        if (channel.gameInfo === null) {
            const Tag = PvpRegisterResult;
            const code = TagManager.tagOf(Tag);
            this._logger.log(`pvp ${channel.pvpMode}#${channel.channelId} join complete of ${member.name}: WaitingHost, host info ${this._hostInfoDelayMs} ms after RegisterServer`);
            this._worldTopic.pushWorld(member.sn, [Tag.serialize(channel.pvpMode, Tag.WAIT, true, false, Tag.WAITING_HOST, [])], String(code));
            return;
        }
        this._pvpTopic.memberReady(member);
        member.memberBytes = TagManager.LaunchShip.dossier({ slot: member.slot, key: member.key }, ...member.dossierTables);
        const hostInfo = PvpHostInfo.serialize(channel.gameInfo, member, mode.clientConfig);
        this._logger.log(`pvp ${channel.pvpMode}#${channel.channelId} 864 -> ${member.name} (sn=${member.sn}): connect ${channel.gameInfo.dsIp}:${channel.gameInfo.dsPort}, hostId ${channel.gameInfo.hostId}, slot ${member.slot}, key ${member.key}, member ${member.memberBytes.length}B, frame ${hostInfo.length}B`);
        channel.ds.sendPvpMemberInfo(PvpHostInfo.memberPayload(member), `${member.name} slot=${member.slot} key=${member.key} team=${member.teamId}`);
        this._worldTopic.pushWorld(member.sn, [hostInfo], String(TagManager.tagOf(PvpHostInfo)));
        if (VillageHandler.leaveOfSn(this._worldTopic, this._villageTopic, member.sn)) this._logger.log(`pvp ${channel.pvpMode}#${channel.channelId} 864 -> ${member.name}: its character left its village channel (no village frames while it plays)`);
    }

    // the channel goes back to its initial state once its srcds is gone
    _launchDs2(channel, label, mode) {
        const Tag = TagManager.SystemMessage;
        const code = TagManager.tagOf(Tag);
        const portIndex = this._pvpTopic.freePortIndex();
        const session = this._dsLauncher.createSession({
            host: this._host,
            dsId: portIndex,
            portIndex,
            gameHosted: { teamId: PvpService.DS_GAME_HOSTED_TEAM_ID, tag: PvpService.DS_GAME_HOSTED_TAG, config: mode.clientConfig },
        });
        this._pvpTopic.launch(channel, session, portIndex);
        if (PvpService._isFreeDuel(mode)) this._keepFreeDuelGame(channel, session, label, mode);
        else this._pvpTopic.keepGame(channel, new ArenaGame({
            logger: this._logger,
            label,
            rule: mode.rule,
            playersInRoom: () => [...channel.members.values()].filter(member => member.slot !== null).sort((a, b) => a.slot - b.slot),
            sendCommand: (commandInt, arg) => session.sendPvpCommand(commandInt, arg),
            sendDialog: (member, key, args) => this._worldTopic.pushWorld(member.sn, [Tag.serialize(key, args.map(String), Tag.DIALOG_KIND)], String(code)),
        }));
        session.on("registerServer", theInfo => this._onDsRegistered2(channel, session, theInfo, label, mode));
        session.on("pvpReport", report => this._onDsReport(channel, session, report, label));
        session.on("ended", result => this._onDsEnded2(channel, session, result, label));
        this._logger.log(`pvp ds ${label} launch dsId=${portIndex} portIndex=${portIndex}`);
        session.executeAsync().catch(error => this._logger.logError(`pvp ds ${label} failed`, error));
    }

    _onDsRegistered2(channel, session, theInfo, label, mode) {
        if (channel.ds !== session || channel.gameInfo !== null) return;
        this._pvpTopic.launched(channel, {
            name: theInfo.Name, map: theInfo.Map, gameDir: theInfo.GameDir, description: theInfo.Description,
            hostId: theInfo.HostID >>> 0,
            dsIp: this._host,
            dsPort: theInfo.DSPort >>> 0,
        });
        this._logger.log(`pvp ds ${label} registered ${JSON.stringify(theInfo)} -> host info in ${this._hostInfoDelayMs} ms`);
        setTimeout(() => this._pushHostInfoToWaiting(channel, session, label, mode), this._hostInfoDelayMs);
    }

    _pushHostInfoToWaiting(channel, session, label, mode) {
        try {
            if (channel.ds !== session) return;
            for (const member of channel.members.values()) {
                if (member.state === PvpTopic.MEMBER_STATE.WAITING_HOST) this._pushJoinComplete(channel, member, mode);
            }
        } catch (error) {
            this._logger.logError(`pvp ds ${label} host info failed`, error);
        }
    }

    // srcds gone: before its RegisterServer every member gets 824 StartGameFailed; after it the play members get 823, the members beyond
    // the room 824 StartGameFailed
    _onDsEnded2(channel, session, result, label) {
        const PvpKicked = TagManager.PvpKicked;
        const Tag = TagManager.PvpRegisterResult;
        const code = TagManager.tagOf(Tag);
        try {
            if (channel.ds !== session) return;
            const isStartFailed = channel.gameInfo === null;
            this._logger.log(`pvp ds ${label} ended (${result.stopReason})${isStartFailed ? " before RegisterServer" : ""} -> members ${channel.members.size}, waiting ${channel.waitingPlayers.length}`);
            for (const member of channel.members.values()) {
                if (isStartFailed || channel.waitingPlayers.includes(member)) {
                    this._worldTopic.pushWorld(member.sn, [Tag.serialize(channel.pvpMode, Tag.CANCELED, false, false, Tag.START_GAME_FAILED, [])], String(code));
                } else {
                    this._worldTopic.pushWorld(member.sn, [PvpKicked.serialize()], String(TagManager.tagOf(PvpKicked)));
                }
            }
            this._closeChannel(channel);
        } catch (error) {
            this._logger.logError(`pvp ds ${label} end failed`, error);
        }
    }

    /** the char leaves: a member in line gets 824 Dodged, a play member 823 @param {string} sn */
    async pushUnregisterAsync(sn) {
        const PvpKicked = TagManager.PvpKicked;
        const Tag = TagManager.PvpRegisterResult;
        const code = TagManager.tagOf(Tag);
        try {
            const registration = this._pvpTopic.registrationOf(sn);
            if (registration === null) {
                this._logger.log(`pvp <- unregister, not registered -> no answer (sn=${sn})`);
                return;
            }
            const { channel, member } = registration;
            const wasWaiting = channel.waitingPlayers.includes(member);
            this._removeMember2(channel, member, "unregister");

            if (wasWaiting) {
                this._worldTopic.pushWorld(sn, [Tag.serialize(channel.pvpMode, Tag.CANCELED, true, false, Tag.DODGED, [member.name])], String(code));
            } else {
                this._worldTopic.pushWorld(sn, [PvpKicked.serialize()], String(TagManager.tagOf(PvpKicked)));
            }
        } catch (error) {
            this._logger.logError(`unregister of sn=${sn} failed`, error);
        }
    }

    // a play member's place goes to the first in line; the last member leaving stops the srcds
    _removeMember2(channel, member, reason) {
        const label = `${channel.pvpMode}#${channel.channelId}`;
        if (channel.waitingPlayers.includes(member)) {
            this._pvpTopic.removeMember(channel, member);
            this._logger.log(`pvp ${label} - ${member.name} (${reason}, waiting) -> members ${channel.members.size}`);
            return;
        }
        // the game sees the leaver while it still holds its slot
        channel.game?.removePlayer(member);
        this._pvpTopic.removeMember(channel, member);
        this._logger.log(`pvp ${label} - ${member.name} (${reason}) -> members ${channel.members.size}`);
        const next = this._pvpTopic.nextWaiting(channel);
        if (next !== undefined) {
            this._logger.log(`pvp ${label} ${next.name} takes the free place`);
            this._pushJoinPlay(channel, next, PvpService._modeOf(channel.pvpMode));
        } else if (channel.members.size === 0) {
            const session = channel.ds;
            this._closeChannel(channel);
            if (session !== null) session.stopAsync("arena channel empty").catch(error => this._logger.logError("pvp ds stop failed", error));
        }
        if (next === undefined) this._stopFreeDuelRoomWithoutPlayers(channel);
    }

    /** world connection gone: the member leaves, nothing to send to it @param {string} sn */
    handleWorldOffline2(sn) {
        try {
            const registration = this._pvpTopic.registrationOf(sn);
            if (registration !== null) this._removeMember2(registration.channel, registration.member, "world offline");
        } catch (error) {
            this._logger.logError(`world offline of sn=${sn} failed`, error);
        }
    }

    /** back to the character select: the registration ends, nothing to send to it @param {string} sn */
    handleCharacterSelectReturn2(sn) {
        try {
            const registration = this._pvpTopic.registrationOf(sn);
            if (registration !== null) this._removeMember2(registration.channel, registration.member, "back to the character select");
        } catch (error) {
            this._logger.logError(`back to the character select of sn=${sn} failed`, error);
        }
    }

    /**
     * the ArenaDialog queue of an arena, after the member's 864: nothing goes back on success, a failure is a 1051 force dialog; no answer
     * outside a game
     * @param {string} sn
     * @param {number} gameIndex
     */
    async pushRegisterWaitingQueueAsync(sn, gameIndex) {
        const Tag = TagManager.SystemMessage;
        const code = TagManager.tagOf(Tag);
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`pvp <- register waiting queue before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const { char_level: level } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, tableCharId(session.charId)));
            const registration = this._pvpTopic.registrationOf(sn);
            if (registration === null || registration.member.state !== PvpTopic.MEMBER_STATE.READY || registration.channel.game === null) {
                this._logger.log(`pvp <- register waiting queue ${gameIndex} not in a game -> no answer (sn=${sn})`);
                return;
            }
            const failure = registration.channel.game.registerWaitingQueue(gameIndex, registration.member, level);
            if (failure === null) return;

            this._worldTopic.pushWorld(sn, [Tag.serialize(failure.key, failure.args.map(String), Tag.FORCE_DIALOG_KIND)], String(code));
        } catch (error) {
            this._logger.logError(`register waiting queue of sn=${sn} failed`, error);
        }
    }

    /** out of the ArenaDialog queue: nothing goes back @param {string} sn */
    async pushUnregisterWaitingQueueAsync(sn) {
        try {
            const registration = this._pvpTopic.registrationOf(sn);
            if (registration !== null && registration.channel.game !== null) registration.channel.game.unregisterWaitingQueue(registration.member);
        } catch (error) {
            this._logger.logError(`unregister waiting queue of sn=${sn} failed`, error);
        }
    }

    // ---------------------------------------------------------------- free duel (p03_free 自由決鬥)

    /*
     * The free duel = the free row of the death-match tab: the client registers p03_free, srcds runs PvpMode p03 (PvpModes).
     * The answers are the Arena ones above (824, the member to srcds, 864). What differs:
     *   - a registered player waits in a queue (the channel's waitingPlayers, registration order) without a place or a team;
     *   - the room's rule is FreeDuelGame: at the departure the queue takes the places 0, 1, ... in its order, idle bots take the
     *     places after it, and each place has its team: even blue, odd red (the first of the queue is blue). Parties are not
     *     looked at. Once the room is full and srcds has every member, the door opens (AllPlayerReady, then StartGame);
     *   - a bot is a copy of the template char (the first char of the account BOT_TEMPLATE_SN, read through the dossier path of a
     *     registrant) with only the name changed: bot01, bot02, ... in fill order. A bot is a member record of the room and
     *     nothing else: no account, char or item is made or written for it, the template's rows are only read, and it goes
     *     with the room. Without a template char no bot is added and the room waits for players;
     *   - the bots never leave, so the room ends when its last player leaves.
     * Not built: the Make / Wait / Joinable answers and ConfirmJoin, parties, rounds, scores, rewards, level limits.
     */
    static _isFreeDuel(mode) {
        return mode.matching === "freeDuel";
    }

    // the free-duel queue's in-room rule: the god match runs its own round scoring, the free duel only the door
    static _roomRuleOf(mode) {
        return mode.gameRule === "GodMatch" ? GodMatchGame : FreeDuelGame;
    }

    // place 0 blue, 1 red, 2 blue, ...
    static _teamOfPlace(place) {
        return place % 2 === 0 ? PvpValues.TEAM_ID.BLUE : PvpValues.TEAM_ID.RED;
    }

    static _placedMembers(channel) {
        return [...channel.members.values()].filter(member => member.slot !== null);
    }

    // bot01, bot02, ... by fill order (1-based)
    static _botName(order) {
        return `bot${String(order).padStart(2, "0")}`;
    }

    // a bot of the room: the template's dossier tables with the bot's own name, its own place, key and team
    static _makeBot(place, order, templateTables) {
        const [templateChar, ...otherTables] = templateTables;
        const name = PvpService._botName(order);
        return {
            sn: `bot#${place}`, charId: null, isBot: true, name, key: randomInt(0, 0x7FFFFFFF), slot: place, teamId: PvpService._teamOfPlace(place),
            state: PvpTopic.MEMBER_STATE.READY, dossierTables: [{ ...templateChar, char_name: name }, ...otherTables], memberBytes: null,
        };
    }

    // a registration: into the queue; the first one makes the room (srcds and its rule)
    _queueFreeDuel(channel, member, label, mode) {
        this._pvpTopic.waitForSpace(channel, member);
        if (channel.state === PvpTopic.CHANNEL_STATE.INITIAL) this._launchDs2(channel, label, mode);
        channel.game.playerQueued();
    }

    // the dossier tables of the template char, null (one error line) when the account has no char
    async _readBotTemplateAsync(label) {
        const user = await this._userRepo.selectUserBySnAsync(PvpService.BOT_TEMPLATE_SN);
        const [userChar] = user === null ? [] : await this._userRepo.selectUserCharsAsync(user.id);
        if (userChar === undefined) {
            this._logger.logError(`pvp ${label} bot template: account ${PvpService.BOT_TEMPLATE_SN} has no char -> no bots, the room waits for players`);
            return null;
        }
        return await dossierTablesAsync(
            { charRepo: this._charRepo, itemRepo: this._itemRepo, shareRepo: this._shareRepo, db3Repo: this._db3Repo }, BigInt(userChar.char_id), Date.now());
    }

    // the queue takes the free places in its order (each: 824 WhoisComplete, then JoinComplete)
    _placeFreeDuelQueue(channel, mode) {
        while (channel.waitingPlayers.length > 0 && PvpService._placedMembers(channel).length < mode.rule.targetCount) {
            this._pushJoinPlay(channel, this._pvpTopic.nextWaiting(channel), mode);
        }
    }

    // the places after the players get bots; no template -> none
    _fillWithBots(channel, mode, templateTables) {
        const label = `${channel.pvpMode}#${channel.channelId}`;
        if (templateTables === null) {
            this._logger.log(`pvp ${label} bot fill: no bot template -> no bots`);
            return;
        }
        const placed = PvpService._placedMembers(channel).length;
        for (let order = 1; placed + order <= mode.rule.targetCount; order += 1) {
            const bot = PvpService._makeBot(PvpService._freeSlot(channel), order, templateTables);
            this._pvpTopic.addMember(channel, bot);
            this._logger.log(`pvp ${label} + ${bot.name} (bot) place=${bot.slot} team=${bot.teamId}`);
        }
    }

    // the bots srcds does not have yet go to it as members, once its game is known
    _sendBotsToDs(channel) {
        if (channel.gameInfo === null) return;
        for (const bot of channel.members.values()) {
            if (!bot.isBot || bot.memberBytes !== null) continue;
            bot.memberBytes = TagManager.LaunchShip.dossier({ slot: bot.slot, key: bot.key }, ...bot.dossierTables);
            channel.ds.sendPvpMemberInfo(TagManager.PvpHostInfo.memberPayload(bot), `${bot.name} slot=${bot.slot} key=${bot.key} team=${bot.teamId}`);
        }
    }

    // the departure: the queue, then the bots; a queue that emptied meanwhile ends the room
    _departFreeDuelRoom(channel, mode, templateTables) {
        if (channel.waitingPlayers.length === 0) {
            const session = channel.ds;
            this._closeChannel(channel);
            if (session !== null) session.stopAsync("free duel queue empty").catch(error => this._logger.logError("pvp ds stop failed", error));
            return;
        }
        this._placeFreeDuelQueue(channel, mode);
        this._fillWithBots(channel, mode, templateTables);
    }

    // after the departure: late players take the free places, the bots go to srcds; true = the room is full and srcds has every member
    _settleFreeDuelRoom(channel, mode) {
        this._placeFreeDuelQueue(channel, mode);
        this._sendBotsToDs(channel);
        const placed = PvpService._placedMembers(channel);
        return placed.length >= mode.rule.targetCount
            && placed.every(member => (member.isBot ? member.memberBytes !== null : member.state === PvpTopic.MEMBER_STATE.READY));
    }

    // the room's rule; the bot template is read now, so it is there at the departure
    _keepFreeDuelGame(channel, session, label, mode) {
        const Tag = TagManager.SystemMessage;
        const code = TagManager.tagOf(Tag);
        const kickedTag = TagManager.PvpKicked;
        const kickedCode = TagManager.tagOf(kickedTag);
        let templateTables = null;
        this._readBotTemplateAsync(label)
            .then(tables => { templateTables = tables; })
            .catch(error => this._logger.logError(`pvp ${label} bot template read failed -> no bots, the room waits for players`, error));
        this._pvpTopic.keepGame(channel, new (PvpService._roomRuleOf(mode))({
            logger: this._logger,
            label,
            rule: mode.rule,
            queuedCount: () => channel.waitingPlayers.length,
            depart: () => this._departFreeDuelRoom(channel, mode, templateTables),
            settleRoom: () => this._settleFreeDuelRoom(channel, mode),
            sendCommand: (commandInt, arg) => session.sendPvpCommand(commandInt, arg),
            playersInRoom: () => PvpService._placedMembers(channel).sort((a, b) => a.slot - b.slot),
            sendSystemMessage: (member, key, args) => this._worldTopic.pushWorld(member.sn, [Tag.serialize(key, args.map(String), Tag.CHAT_KIND)], String(code)),
            kickMember: (member) => {
                if (!member.isBot) this._worldTopic.pushWorld(member.sn, [kickedTag.serial(TagManager.tagOf(kickedTag), )], String(kickedCode));
                this._removeMember2(channel, member, "the game's end unconfirmed");
            },
        }));
    }

    // a free duel room whose last player left: the bots go with it
    _stopFreeDuelRoomWithoutPlayers(channel) {
        const mode = PvpService._modeOf(channel.pvpMode);
        if (!PvpService._isFreeDuel(mode) || channel.state === PvpTopic.CHANNEL_STATE.INITIAL) return;
        if (channel.waitingPlayers.length > 0 || PvpService._placedMembers(channel).some(member => !member.isBot)) return;
        const session = channel.ds;
        this._closeChannel(channel);
        if (session !== null) session.stopAsync("free duel room without players").catch(error => this._logger.logError("pvp ds stop failed", error));
    }
}

async function dossierTablesAsync({ charRepo, itemRepo, shareRepo, db3Repo }, charId, now) {
    const char = CharacterRows.fromRow(await charRepo.selectCharAppearanceAsync(charId));
    const items = ItemRows.fromRows(await itemRepo.selectItemsAsync(TagManager.LaunchShip.itemIds(char)));
    const charTitles = await charRepo.selectCharTitlesAsync(charId);
    const userTitles = await CharHandler.accountTitlesAsync(charRepo, db3Repo, charId);
    const stats = await CharHandler.charStatsAsync(charRepo, itemRepo, shareRepo, db3Repo, charId);
    const effects = await charRepo.selectActiveEffectsAsync(charId, BigInt(now));
    const { quick_slots: quickSlots } = CharacterRows.fromRow(await charRepo.selectQuickSlotsAsync(charId));
    const filled = await CharHandler.battleQuickSlotsAsync(charRepo, itemRepo, db3Repo, charId, QuickSlots.bar(quickSlots));
    const skillRows = await charRepo.selectCharSkillsAsync(charId);
    const { sp_skill_slots: spSkillSlots } = CharacterRows.fromRow(await charRepo.selectCharAsync(null, charId));
    const { skills, vocationSkills } = CharSkillsModel.charSkillsOf(skillRows, char.char_level, new SkillTables({ skillRanks: await db3Repo.selectSkillRanksAsync(), vocationSkillRanks: await db3Repo.selectVocationSkillRanksAsync() }));
    return [
        char, items, await CharHandler.weaponEffectBasisAsync(charRepo, itemRepo, shareRepo, db3Repo, charId), titleCountOf(charTitles, userTitles, char.char_level), PvpDossierStats.of(stats.compute(effects).total), stats.armor(), filled,
        Object.entries(skills).map(([skillKey, skill]) => [skillKey, skill.rank]), spSkillSlots, Object.entries(vocationSkills), stats.wornItems, null, null, now,
        await CharHandler.expeditionBuffLevelAsync(charRepo, db3Repo, charId),
    ];
}
