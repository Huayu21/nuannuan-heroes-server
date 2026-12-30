import { TagManager } from "../Models/TagManager.js";
import { CharHandler } from "./CharHandler.js";
import { characterIdHex, tableCharId } from "../Models/Char/Ids.js";
import { PartyTopic } from "../Topics/Party/PartyTopic.js";
import { CareMark } from "../Models/User/CareMark.js";
import { CharacterRows } from "../Models/Char/CharacterRows.js";
import { ItemRows } from "../Models/Item/ItemRows.js";
import { CharLookModel } from "../Models/Char/CharLookModel.js";
import { BlessSailing } from "../Models/Expedition/BlessSailing.js";
import { EXPEDITION_STAGE } from "../Models/Expedition/ExpeditionStage.js";
import { Activity } from "../Models/Activity/Activity.js";
import { CoreQuests } from "../Models/Quest/CoreQuests.js";
import { CharProgress } from "../Models/Char/CharProgress.js";
import { BattlePassLines } from "../Models/Activity/BattlePassLines.js";
import { BattlePassMissions } from "../Models/Activity/BattlePassMissions.js";
/** @import { Trans } from "../Repos/Db/Db.js" */
/** @import { ItemRepo } from "../Repos/Item/ItemRepo.js" */
/** @import { WorldTopic } from "../Topics/World/WorldTopic.js" */
/** @import { WorldSession } from "../Topics/World/WorldSession.js" */
/** @import { MicroPlayTopic } from "../Topics/Coord/MicroPlayTopic.js" */
/** @import { UserDsTopic } from "../Topics/UserDs/UserDsTopic.js" */
/** @import { CharRepo } from "../Repos/Char/CharRepo.js" */
/** @import { Db3Repo } from "../Repos/Db3/Db3Repo.js" */
/** @import { EventRepo } from "../Repos/Event/EventRepo.js" */
/** @import { CfgActivityPeriodsTable } from "../Repos/Event/Tables/CfgActivityPeriodsTable.js" */
/** @import { QuestUpdateTable } from "../Repos/Char/Tables/QuestUpdateTable.js" */
/** @import { ActivityRepo } from "../Repos/Activity/ActivityRepo.js" */
/** @import { QuestRecordTable } from "../Repos/Char/Tables/QuestRecordTable.js" */

// the party's steps, the same for a party of 1..4 (a solo run is a party of one)
export class PartyHandler {
    static SUICIDE_SQUAD_BONUS_BOX = "randomitem_squad_bonusbox_120";
    static FATIGUE_BONUS_CLASS = "fatigue_bonus_point";
    static SETTLEMENT_ROW_PARTS = new Set([1, 2, 3, 4, 5, 6, 7, 8, 11, 12, 13, 14, 15, 16, 17, 18, 19]);
    static NO_PLAY_COUNT = 0;
    static NO_PERCENT = 0;
    static NO_PASS_PROGRESS = 0;
    static QUEST_NOT_IN_DB3_ORDER = Infinity;
    static NO_QUEST_SET = null;
    static SPECIAL_MODE_QUEST_KEY_PREFIXES = Object.freeze(["quest_mirage_tower", "quest_struggle_tower", "quest_training_ground"]);

    /** @param {{ state: number }} member */
    static hasEnteredBattle(member) {
        return member.state === PartyTopic.MEMBER_STATE.BATTLE;
    }

    /** @param {object} party @param {string} charId */
    static isMemberInBattle(party, charId) {
        return PartyHandler.hasEnteredBattle(party.members.find(member => member.charId === charId));
    }

    /** the member is in the battle of its party's started ship @param {object} party @param {string} charId */
    static isInShipBattle(party, charId) {
        return party.shipState === PartyTopic.SHIP_STATE.STARTED && PartyHandler.isMemberInBattle(party, charId);
    }

    /** the leader's expedition choice of a party of 2+ in game belongs to the party flow @param {object | null} party @param {string} charId */
    static choosesExpeditionForParty(party, charId) {
        return party !== null && party.members[0].charId === charId && party.partyState === PartyTopic.PARTY_STATE.IN_GAME && party.members.length > 1;
    }

    /** the member gave the battle of its party's ship up @param {object} party @param {string} charId */
    static hasGivenBattleUp(party, charId) {
        return party.members.some(member => member.charId === charId && member.isAbandoned);
    }

    /** @param {object} party @param {string} exceptCharId @returns {object[]} the members other than exceptCharId not in the battle yet */
    static othersNotInBattle(party, exceptCharId) {
        return party.members.filter(other => other.charId !== exceptCharId && !PartyHandler.hasEnteredBattle(other));
    }

    /** @param {object} party */
    static isUserDsShipStarted(party) {
        return party.shipState === PartyTopic.SHIP_STATE.STARTED && party.userDs !== null;
    }

    /** @param {object} party */
    static isLeaderLoaded(party) {
        return party.members[0].isLoaded;
    }

    /** @param {object} party @returns {number} */
    static loadedCount(party) {
        return party.members.filter(member => member.isLoaded).length;
    }

    /** every member in the battle has its battle result in @param {object} party @param {object} win */
    static isEveryBattleResultIn(party, win) {
        return party.members.every(member => !PartyHandler.hasEnteredBattle(member) || win.reportedSlots.has(member.slot));
    }

    /** the members the leader's abandon asks to leave with it: every other member still in the battle that has not given it up @param {object} party @returns {string[]} */
    static membersToAskLeaveWithHost(party) {
        const leaderCharId = party.members[0].charId;
        return party.members.filter(member => member.charId !== leaderCharId && PartyHandler.hasEnteredBattle(member) && !member.isAbandoned)
            .map(member => member.charId);
    }

    /** the member is waited for its answer to the leader's abandon and has not answered @param {object | null} party @param {string} charId */
    static isAskedToLeaveWithHost(party, charId) {
        return party !== null && party.hostLeave !== null && party.hostLeave.waited.has(charId) && !party.hostLeave.answered.has(charId);
    }

    /** @param {object} party @param {string} charId */
    static isWaitedToLeaveWithHost(party, charId) {
        return party.hostLeave !== null && party.hostLeave.waited.has(charId);
    }

    /** every member voted ready in the leader's retry @param {object} party */
    static isEveryMemberReadyToRetry(party) {
        return party.members.every(member => party.retry.readyStates.get(member.charId) === TagManager.RetryRelay.READY_STATE.READY);
    }

    /** the party moved into its retry's new ship @param {object} party */
    static isMovedIntoRetryShip(party) {
        return party.retry !== null && party.retry.isMoved;
    }

    /** the member's reload in the retry's new ship is still to come @param {object | null} party @param {string} charId */
    /** @param {object | null} party @param {boolean} isUserDsShip @returns {boolean} */
    static isFormedAloneOnHostedShip(party, isUserDsShip) {
        return party !== null && party.members.length === 1 && !isUserDsShip;
    }

    static awaitsRetryReload(party, charId) {
        return party !== null && PartyHandler.isMovedIntoRetryShip(party) && !party.retry.reloaded.has(charId);
    }

    /** the retry ship starts: the leader's lobby is loaded and every member is ready @param {object} party */
    static startsRetryShip(party) {
        return party.retry.isBoarded && PartyHandler.isEveryMemberReadyToRetry(party);
    }

    /**
     * the leader's retry goes through the party retry flow on the battle of its formed party's started ship, at any member count (solo is a
     * one-member party); the topic's solo party has no formed party and keeps the solo retry
     * @param {object | null} party the char's formed party @param {string} charId
     */
    static retriesAsParty(party, charId) {
        return party !== null && party.members[0].charId === charId && party.shipState === PartyTopic.SHIP_STATE.STARTED && party.partyState === PartyTopic.PARTY_STATE.IN_GAME;
    }

    /** the way back ends a party of one (a solo run's party, or a formed party alone on its started ship); a party of 2+ stays together @param {object | null} party */
    static endsWithWayBack(party) {
        return party !== null && party.members.length === 1 && (party.isSolo || party.shipState === PartyTopic.SHIP_STATE.STARTED);
    }

    /**
     * a member rides its party's ship quest at a stage, with the bless stones it placed on the ship to use at its battle ready; a practice ship
     * uses none (its placement stays on the board)
     * @param {WorldTopic} worldTopic @param {PartyTopic} partyTopic @param {object} party @param {string} charId
     * @param {string} stage EXPEDITION_STAGE @param {{ practiceHpPercent: number, practicePhaseIndex: number } | null} practice
     * @returns {number[]} the placed bless tokens it rides with
     */
    static rideShipQuest(worldTopic, partyTopic, party, charId, stage, practice) {
        const sn = worldTopic.snOfChar(charId);
        if (sn === null) throw new Error(`party member ${charId} has no session`);
        const isPracticeMode = party.ship.isPracticeMode === 1;
        const blessTokensToUse = isPracticeMode ? [] : partyTopic.placedBlessTokensOf(party, charId);
        worldTopic.session(sn).boardExpedition({ questKey: party.ship.questId, stage, isPracticeMode, practice, blessTokensToUse });
        partyTopic.boardExpeditionParty(charId, party.partyId);
        return blessTokensToUse;
    }

    /**
     * the bless stones a member placed for its battle ready (a solo run: its departure's, a party ship: its placement), from its expedition
     * @param {WorldTopic} worldTopic @param {string} charId
     * @returns {{ sn: string, session: WorldSession, tokens: number[] } | null} null = offline, or none placed (a practice fight places none)
     */
    static placedStonesOf(worldTopic, charId) {
        const sn = worldTopic.snOfChar(charId);
        const session = sn === null ? null : worldTopic.session(sn);
        if (session === null || session.expedition === null || session.expedition.blessTokensToUse.length === 0) return null;
        return { sn, session, tokens: session.expedition.blessTokensToUse };
    }

    /** a member's placed bless stones are used: none left on its expedition, nor placed on its party's ship @param {PartyTopic} partyTopic @param {WorldSession} session @param {string} charId */
    static blessStonesUsed(partyTopic, session, charId) {
        session.blessStonesUsed();
        const party = partyTopic.partyOf(charId);
        if (party !== null) partyTopic.placeBlessTokens(party, charId, []);
    }

    /**
     * the party's battle ticket for a leg that joins the ship's MicroPlay service as owner; it is forgotten when the party id ends
     * @param {PartyTopic} partyTopic @param {MicroPlayTopic} microPlayTopic @param {object} party @param {object} owner @param {number} word
     * @returns {{ ticket: object, ticketSecret: number }}
     */
    static mintPartyTicket(partyTopic, microPlayTopic, party, owner, word) {
        const partyId = party.partyId;
        const minted = microPlayTopic.mintPartyTicket(partyId, owner, word);
        partyTopic.keepUntilPartyIdEnds(party, () => microPlayTopic.forgetParty(partyId));
        return minted;
    }

    /** the party goes on under a new party id, its MicroPlay service follows @param {PartyTopic} partyTopic @param {MicroPlayTopic} microPlayTopic @param {object} party @param {string} newPartyId */
    static renumberParty(partyTopic, microPlayTopic, party, newPartyId) {
        microPlayTopic.renumberParty(party.partyId, newPartyId);
        partyTopic.renumber(party, newPartyId);
        partyTopic.keepUntilPartyIdEnds(party, () => microPlayTopic.forgetParty(newPartyId));
    }

    /** the ship with its userDS starts; the userDS waits for its relay until the party id ends @param {PartyTopic} partyTopic @param {UserDsTopic} userDsTopic @param {object} party @param {string} userDsEntityIdText */
    static startUserDsShip(partyTopic, userDsTopic, party, userDsEntityIdText) {
        partyTopic.startShip(party, userDsEntityIdText);
        const startedPartyId = party.partyId;
        userDsTopic.shipStarted(startedPartyId);
        partyTopic.keepUntilPartyIdEnds(party, () => userDsTopic.endParty(startedPartyId));
    }

    /** the chars by topic char id, each with its care mark byte @param {CharRepo} charRepo @param {Db3Repo} db3Repo @param {string[]} charIds @param {number} now unix ms */
    static async partyCharsAsync(charRepo, db3Repo, charIds, now) {
        const rows = await charRepo.selectPartyMembersAsync(charIds.map(charId => tableCharId(charId)));
        const chars = new Map();
        for (const row of rows) chars.set(characterIdHex(row.id), CareMark.ofChar(await db3Repo.selectFeaturesAsync(), row, now));
        return chars;
    }

    static async readMembersAsync(party, readAsync, joining) {
        const idsOf = () => [...party.members.map(member => member.charId), ...joining];
        let ids;
        let read;
        do {
            ids = idsOf();
            read = await readAsync(ids);
        } while (idsOf().some(id => !ids.includes(id)));
        return read;
    }

    /**
     * the members' chars and the buffs each gets when the party ends for it: the permanent effects, the member's Hero's Path status effects,
     * its timed effects
     * @param {CharRepo} charRepo @param {Db3Repo} db3Repo
     * @param {(charId: bigint) => Promise<{ type: string, level: number }[]>} heroPathStatusEffectsAsync the member's Hero's Path status effects, from the service
     */
    static async memberBuffsAsync(charRepo, db3Repo, runtime, party, heroPathStatusEffectsAsync) {
        const Tag = TagManager.CharBuffs;
        return PartyHandler.readMembersAsync(party, async ids => {
            const now = runtime.nowUnixMs();
            const chars = await PartyHandler.partyCharsAsync(charRepo, db3Repo, ids, now);
            const buffsOf = new Map();
            for (const id of ids) {
                const effects = await charRepo.selectTimedEffectsAsync(tableCharId(id), BigInt(now));
                const heroPathEffects = await heroPathStatusEffectsAsync(tableCharId(id));
                buffsOf.set(id, Tag.serialLeveled(TagManager.tagOf(Tag), chars.get(id).char_name, Tag.EXPEDITION_STORMWIND, heroPathEffects, effects, now, await CharHandler.expeditionBuffLevelAsync(charRepo, db3Repo, tableCharId(id))));
            }
            return { chars, buffsOf };
        }, []);
    }

    /**
     * a party member leaves; the leader leaving ends the party. Every leaver's expedition ends
     * @param {{ logger: object, runtime: object, worldTopic: object, partyTopic: PartyTopic, charRepo: CharRepo, db3Repo: Db3Repo, heroPathStatusEffectsAsync: (charId: bigint) => Promise<{ type: string, level: number }[]> }} deps
     * @param {string} charId the leaver
     */
    static async leaveAsync({ logger, runtime, worldTopic, partyTopic, charRepo, db3Repo, heroPathStatusEffectsAsync }, charId) {
        const BlessTokens = TagManager.BlessTokens;
        const Party = TagManager.Party;
        const party = partyTopic.partyOf(charId);
        if (party === null) {
            logger.log(`leave of ${charId}, already out of a party -> no answer`);
            return;
        }
        const { chars, buffsOf } = await PartyHandler.memberBuffsAsync(charRepo, db3Repo, runtime, party, heroPathStatusEffectsAsync);
        const petManagerOf = new Map();
        const arrivalSkillEnhanceOf = new Map();
        for (const member of party.members) {
            petManagerOf.set(member.charId, await CharHandler.petManagerFrameAsync(charRepo, tableCharId(member.charId), runtime.nowUnixMs()));
            arrivalSkillEnhanceOf.set(member.charId, await CharHandler.arrivalSkillEnhanceFramesAsync(charRepo, db3Repo, tableCharId(member.charId)));
        }
        if (!partyTopic.isAlive(party)) {
            logger.log(`party ${party.partyId} ended meanwhile -> no answer (${charId})`);
            return;
        }
        if (!party.members.some(member => member.charId === charId)) {
            logger.log(`${charId} left party ${party.partyId} meanwhile -> no answer`);
            return;
        }
        if (party.members[0].charId === charId) {
            partyTopic.remove(party);

            const memberOf = new Map(party.members.map(member => [member.charId, member]));
            worldTopic.pushChars([...memberOf.keys()], memberCharId => [{ frames: PartyHandler._endExpeditionWithLeftFrames(worldTopic, partyTopic, memberOf.get(memberCharId), buffsOf.get(memberCharId), petManagerOf.get(memberCharId), arrivalSkillEnhanceOf.get(memberCharId)) }]);
            return;
        }
        const leaver = party.members.find(member => member.charId === charId);
        partyTopic.removeMember(party, charId);
        const info = Party.serialize(party, party.members, chars, party.partyState);

        worldTopic.pushChar(charId, PartyHandler._endExpeditionWithLeftFrames(worldTopic, partyTopic, leaver, buffsOf.get(charId), petManagerOf.get(charId), arrivalSkillEnhanceOf.get(charId)));
        worldTopic.pushPartyMembers(party.partyId, memberCharId => {
            const ship = party.ship !== null && party.last1062 !== null ? [party.last1062] : [];
            return [{ frames: [info, ...ship, BlessTokens.serialize(tableCharId(memberCharId))] }];
        });
    }

    // arrivalSkillEnhance: the awakening member (637 or the charge notice), sent outside the town between the pet manager and the last buffs
    static _endExpeditionWithLeftFrames(worldTopic, partyTopic, member, buffs, petManager, arrivalSkillEnhance) {
        const PartyCleared = TagManager.PartyCleared;
        const WorldMove = TagManager.WorldMove;
        const isInTown = member.state === PartyTopic.MEMBER_STATE.TOWN;
        const frames = isInTown
            ? [PartyCleared.serialize(), buffs, buffs]
            : [WorldMove.serialize(WorldMove.VILLAGE), PartyCleared.serialize(), buffs, petManager, ...arrivalSkillEnhance, buffs];
        const sn = worldTopic.snOfChar(member.charId);
        if (sn !== null) {
            const session = worldTopic.session(sn);
            session.endExpedition();
            partyTopic.endExpeditionParty(member.charId);
            if (!isInTown) session.movedByParty();
        }
        return frames;
    }

    /**
     * a special-mode quest: an equal quest, a suicide squad quest, the mirage tower, the struggle tower or the training ground
     * @param {Db3Repo} db3Repo @param {string} questKey @returns {Promise<boolean>}
     */
    static async isSpecialModeQuestAsync(db3Repo, questKey) {
        if (PartyHandler.SPECIAL_MODE_QUEST_KEY_PREFIXES.some(prefix => questKey.startsWith(prefix))) return true;
        if ((await db3Repo.selectEqualQuestsAsync()).some(quest => quest.quest_key === questKey)) return true;
        return (await db3Repo.selectSuicideSquadQuestsAsync()).some(quest => quest.quest_key === questKey);
    }

    /**
     * the account's battle pass of the battle pass period (its db3_id): every mission of the pass in the pass's mission order with the
     * account's progress (event_battle_pass.stats, no row = nothing done) and the periods it shows (BattlePassMissions.periodCountOf), the
     * lines it opened with the level claimed on each (BattlePassLines, from its histories of the pass), by line, and the exp and level the
     * clears give:
     * total_exp = Σ cleared_count × GoalExp over the missions; level = min(LevelMax, floor(total_exp / LevelExp));
     * level_progress_exp = total_exp mod LevelExp; goal_total = GoalCount × period_count
     * @param {{ logger: object, eventRepo: EventRepo, db3Repo: Db3Repo }} deps @param {bigint} charId @param {CfgActivityPeriodsTable} period the battle pass period
     * @param {number} now unix ms
     * @returns {Promise<{ pass_id: number, level: number, level_progress_exp: number, total_exp: number, lines: { line_id: number, claimed_level: number }[],
     *   missions: { mission_id: number, progress: number, goal_total: number, cleared_count: number, period_count: number }[] }>}
     */
    static async battlePassAsync({ logger, eventRepo, db3Repo }, charId, period, now) {
        const passId = period.db3_id;
        const pass = (await db3Repo.selectBattlePassMainsAsync()).find(main => main.pass_id === passId);
        if (pass === undefined) throw new Error(`battle pass ${passId} is not in BattlePassV2MainInfo`);
        const goals = (await db3Repo.selectBattlePassGoalsAsync()).filter(goal => goal.pass_id === passId);
        const statByMission = new Map((await eventRepo.selectBattlePassStatsAsync(charId, passId)).map(stat => [stat.mission_id, stat]));
        const histories = await eventRepo.selectBattlePassHistoriesAsync(charId, passId);
        const lastClearAtByMission = BattlePassMissions.lastClearAtByMissionOf(histories);
        const passStartedAt = Number(period.started_at);
        if (goals.some(goal => !statByMission.has(goal.mission_id))) {
            logger.log(`rule: battle pass ${passId} mission without a row of the account of char ${charId} shows progress ${PartyHandler.NO_PASS_PROGRESS}`);
        }
        const missions = goals.map(goal => {
            const stat = statByMission.has(goal.mission_id) ? statByMission.get(goal.mission_id) : null;
            const clearedCount = stat === null ? PartyHandler.NO_PASS_PROGRESS : stat.cleared_count;
            const lastClearAt = lastClearAtByMission.has(goal.mission_id) ? lastClearAtByMission.get(goal.mission_id) : null;
            const periodCount = BattlePassMissions.periodCountOf(goal, clearedCount, lastClearAt, passStartedAt, now);
            return {
                mission_id: goal.mission_id, progress: stat === null ? PartyHandler.NO_PASS_PROGRESS : stat.progress, goal_total: goal.goal_count * periodCount,
                cleared_count: clearedCount, period_count: periodCount, goal_exp: goal.goal_exp,
            };
        });
        const totalExp = missions.reduce((sum, mission) => sum + mission.cleared_count * mission.goal_exp, 0);
        const passLines = (await db3Repo.selectBattlePassLinesAsync()).filter(line => line.pass_id === passId);
        const lines = BattlePassLines.openedLinesOf(passLines, histories);
        const openedLineIds = BattlePassLines.openedLineIdsOf(histories);
        const claimedLevelByLine = BattlePassLines.claimedLevelByLineOf(histories);
        if (passLines.some(line => line.line_type === BattlePassLines.FREE_LINE_TYPE && !openedLineIds.has(line.line_id))) {
            logger.log(`rule: battle pass ${passId} free line (LineType ${BattlePassLines.FREE_LINE_TYPE}) is open without an ${BattlePassLines.OPEN_LINE} history of the account of char ${charId}`);
        }
        if (lines.some(line => !claimedLevelByLine.has(line.line_id))) {
            logger.log(`rule: battle pass ${passId} line without a ${BattlePassLines.CLAIM_LINE} history of the account of char ${charId} has claimed level ${BattlePassLines.NO_CLAIMED_LEVEL}`);
        }
        return {
            pass_id: pass.pass_id,
            level: Math.min(pass.level_max, Math.floor(totalExp / pass.level_exp)),
            level_progress_exp: totalExp % pass.level_exp,
            total_exp: totalExp,
            lines,
            missions: missions.map(({ goal_exp: goalExp, ...mission }) => mission),
        };
    }

    /**
     * the char's quests with what their record reads, by quest number (a quest db3 has not last), then key
     * @param {CharRepo} charRepo @param {ActivityRepo} activityRepo @param {Db3Repo} db3Repo @param {bigint} charId @param {number} now unix ms
     * @returns {Promise<QuestRecordTable[]>}
     */
    static async questRecordsAsync(charRepo, activityRepo, db3Repo, charId, now) {
        const questByKey = new Map((await db3Repo.selectQuestsAsync()).map(quest => [quest.quest_key, quest]));
        const suicideSquadKeys = new Set((await db3Repo.selectSuicideSquadQuestsAsync()).map(quest => quest.quest_key));
        const bonusBoxKeysOf = questKey => (suicideSquadKeys.has(questKey) ? [PartyHandler.SUICIDE_SQUAD_BONUS_BOX] : []);
        const playCountOf = await PartyHandler.questPlayCountOfAsync(activityRepo, charId);
        const percentOf = await PartyHandler.questPercentOfAsync(charRepo, db3Repo, charId);
        const hasVipPlayBonus = await PartyHandler.hasVipPlayBonusAsync(charRepo, charId, now);
        const questNoOf = quest => (questByKey.has(quest.quest_key) && questByKey.get(quest.quest_key).quest_no !== null ? questByKey.get(quest.quest_key).quest_no : PartyHandler.QUEST_NOT_IN_DB3_ORDER);
        return (await charRepo.selectCharQuestsAsync(charId)).map(quest => ({
            quest_key: quest.quest_key, clear_count: quest.clear_count, newbie_support_buff_count: quest.newbie_support_buff_count, is_unlocked: quest.is_unlocked,
            is_revealed: quest.is_revealed, play_count: playCountOf(quest.quest_key), last_played_at: quest.last_played_at,
            quest_set: questByKey.has(quest.quest_key) ? questByKey.get(quest.quest_key).quest_set : PartyHandler.NO_QUEST_SET, is_suicide_squad: suicideSquadKeys.has(quest.quest_key),
            bonus_box_keys: bonusBoxKeysOf(quest.quest_key), percent: percentOf(quest.quest_key),
            play_limit: CoreQuests.playLimitWithVipOf(quest.quest_key, questByKey.has(quest.quest_key) ? questByKey.get(quest.quest_key).quest_set : PartyHandler.NO_QUEST_SET, hasVipPlayBonus),
        })).toSorted((a, b) => questNoOf(a) - questNoOf(b) || (a.quest_key < b.quest_key ? -1 : a.quest_key > b.quest_key ? 1 : 0));
    }

    /**
     * a quest as the char stands in it; the char columns are null when it has no row
     * @param {CharRepo} charRepo @param {ActivityRepo} activityRepo @param {Db3Repo} db3Repo @param {bigint} charId @param {string} questKey
     * @param {number} now unix ms
     * @returns {Promise<QuestUpdateTable | undefined>} undefined = db3 has no such quest
     */
    static async questUpdateAsync(charRepo, activityRepo, db3Repo, charId, questKey, now) {
        const quest = (await db3Repo.selectQuestsAsync()).find(row => row.quest_key === questKey);
        if (quest === undefined) return undefined;
        const charQuest = await charRepo.selectCharQuestAsync(charId, questKey);
        const playCountOf = await this.questPlayCountOfAsync(activityRepo, charId);
        const percentOf = await this.questPercentOfAsync(charRepo, db3Repo, charId);
        const hasRow = charQuest !== null;
        return {
            quest_set: quest.quest_set, clear_count: hasRow ? charQuest.clear_count : null, is_unlocked: hasRow ? charQuest.is_unlocked : null, is_revealed: hasRow ? charQuest.is_revealed : null,
            play_count: charQuest === null ? null : playCountOf(questKey), last_played_at: hasRow ? charQuest.last_played_at : null,
            newbie_support_buff_count: hasRow ? charQuest.newbie_support_buff_count : null, percent: percentOf(questKey),
            play_limit: CoreQuests.playLimitWithVipOf(questKey, quest.quest_set, await PartyHandler.hasVipPlayBonusAsync(charRepo, charId, now)),
        };
    }

    /** the char holds HOME VIP itself, or any char of its account holds HOME VVIP @param {CharRepo} charRepo @param {bigint} charId @param {number} now unix ms */
    static async hasVipPlayBonusAsync(charRepo, charId, now) {
        return (await charRepo.selectAccountActiveEffectsAsync(charId, BigInt(now))).some(effect => effect.status_effect_key === CoreQuests.VIP_PLAY_BONUS.accountStatusEffectKey
            || (effect.status_effect_key === CoreQuests.VIP_PLAY_BONUS.charStatusEffectKey && String(effect.char_id) === String(charId)));
    }

    static async questPlayCountOfAsync(activityRepo, charId) {
        const playCountByKey = new Map((await activityRepo.selectCharQuestsAsync(Activity.DAY, charId)).map(quest => [quest.quest_key, quest.play_count]));
        return questKey => (playCountByKey.has(questKey) ? playCountByKey.get(questKey) : PartyHandler.NO_PLAY_COUNT);
    }

    static async questPercentOfAsync(charRepo, db3Repo, charId) {
        const goalById = new Map((await db3Repo.selectQuestGoalsAsync()).map(goal => [goal.goal_id, goal]));
        const percentByKey = new Map();
        const percentOf = questKey => (percentByKey.has(questKey) ? percentByKey.get(questKey) : PartyHandler.NO_PERCENT);
        for (const { goal_id: goalId } of await charRepo.selectCharQuestGoalsAsync(charId)) {
            const goal = goalById.get(goalId);
            // a quest's percent = Σ weight of the char's cleared goals of it
            if (goal !== undefined) percentByKey.set(goal.quest_key, percentOf(goal.quest_key) + goal.weight);
        }
        return percentOf;
    }

    /**
     * a won battle's settlement plan of a char, the same for every member of a party of any size: the quest's planned rewards (before the
     * char's reward modifiers), the char's row (its name and gauges), the bless sailing statuses the win ends, its guild
     * @param {{ charRepo: CharRepo, db3Repo: Db3Repo, runtime: object }} deps @param {bigint} charId @param {string} questKey @param {number} now unix ms
     */
    static async planWinAsync({ charRepo, db3Repo, runtime }, charId, questKey, now) {
        const percent = (await PartyHandler.questPercentOfAsync(charRepo, db3Repo, charId))(questKey);
        const mainGoals = (await db3Repo.selectQuestGoalsAsync()).filter(goal => goal.quest_key === questKey && goal.goal_relation === 0);
        const plannedRewards = runtime.questRewards(questKey, mainGoals, percent, percent);
        const gauges = CharacterRows.fromRow(await charRepo.selectCharAsync(null, charId));
        const blessStatuses = BlessSailing.statusesOf(await charRepo.selectTimedEffectsAsync(charId, BigInt(now)));
        const guild = await charRepo.selectGuildOfCharAsync(charId);
        return { plannedRewards, gauges, blessStatuses, guild };
    }

    /**
     * what a win writes to the char's progress: its level and exp before and after the win's exp (CharProgress.afterExpWon), its ap after the
     * win's ap; the win's gold goes through ItemRepo.addGoldAsync (RewardHandler.winGoldClassAsync)
     * @param {{ db3Repo: Db3Repo }} deps @param {{ char_level: number, exp: bigint, ap: number }} char the char's row
     * @param {{ exp: number, ap: number }} totals WinRewards.totals of the modified rewards
     * @returns {Promise<{ before: { charLevel: number, exp: bigint }, after: { charLevel: number, exp: bigint }, apBefore: number, apAfter: number }>}
     */
    static async planWinProgressAsync({ db3Repo }, char, totals) {
        const before = { charLevel: char.char_level, exp: BigInt(char.exp) };
        const after = CharProgress.afterExpWon(before, totals.exp, await db3Repo.selectLevelExpsAsync());
        // ap after = ap before + the win's ap
        return { before, after, apBefore: char.ap, apAfter: char.ap + totals.ap };
    }

    /**
     * a win's level, exp and ap written (planWinProgressAsync)
     * @param {Trans} trans @param {CharRepo} charRepo @param {bigint} charId
     * @param {{ before: { charLevel: number, exp: bigint }, after: { charLevel: number, exp: bigint }, apBefore: number, apAfter: number }} progress
     */
    static async writeWinProgressAsync(trans, charRepo, charId, { before, after, apBefore, apAfter }) {
        if (after.charLevel !== before.charLevel || after.exp !== before.exp) await charRepo.updateCharLevelExpAsync(trans, charId, after.charLevel, after.exp);
        if (apAfter !== apBefore) await charRepo.updateCharApAsync(trans, charId, apAfter);
    }

    /** a win ends the char's bless sailing statuses @param {Trans} trans @param {CharRepo} charRepo @param {bigint} charId @param {{ status_effect_key: string }[]} statuses */
    static async endBlessStatusesAsync(trans, charRepo, charId, statuses) {
        for (const status of statuses) await charRepo.deleteStatusEffectAsync(trans, charId, status.status_effect_key);
    }

    /**
     * the tables of a char's win settlement upload, the same for a solo run and a party battle: its fatigue bonus item rows, its quick slots, its
     * worn parts and the item rows of the settlement parts, its appearance and look items, its active effects
     * @param {{ charRepo: CharRepo, itemRepo: ItemRepo }} repos @param {bigint} charId @param {number} now unix ms
     */
    static async settlementUploadTablesAsync({ charRepo, itemRepo }, charId, now) {
        const fatigueItems = ItemRows.fromRows(await itemRepo.selectHeldItemsOfClassesAsync(charId, [PartyHandler.FATIGUE_BONUS_CLASS]));
        const fatigueRows = ItemRows.fromRows(await itemRepo.selectInventoryRowsAsync(fatigueItems.map(item => item.id)));
        const { quick_slots: quickSlots } = CharacterRows.fromRow(await charRepo.selectQuickSlotsAsync(charId));
        const worn = await itemRepo.selectWornPartsAsync(charId);
        const wornRows = ItemRows.fromRows(await itemRepo.selectInventoryRowsAsync(worn.filter(row => PartyHandler.SETTLEMENT_ROW_PARTS.has(row.part)).map(row => row.item_id)));
        const char = CharacterRows.fromRow(await charRepo.selectCharAppearanceAsync(charId));
        const items = ItemRows.fromRows(await itemRepo.selectItemsAsync(CharLookModel.itemIds(char)));
        const effects = await charRepo.selectActiveEffectsAsync(charId, BigInt(now));
        return { fatigueRows, quickSlots, worn, wornRows, char, items, effects };
    }

    /** per placed bless token the db3 stones of its type, in db3 order (the use takes the first one held) @param {Db3Repo} db3Repo @param {number[]} tokens */
    static async blessStoneChoicesAsync(db3Repo, tokens) {
        const stones = await db3Repo.selectBlessStonesAsync();
        return tokens.map(token => ({ token, stones: stones.filter(row => row.stone_type === token) }));
    }

    /**
     * a used bless stone grants its status to the char that placed it
     * @param {Trans} trans @param {CharRepo} charRepo @param {bigint} charId
     * @param {{ status_effect_key: string, effect_level: number, effect_duration_sec: number }} stone @param {number} now unix ms
     */
    static async grantBlessStatusAsync(trans, charRepo, charId, stone, now) {
        // the status runs for its db3 duration from the use
        await charRepo.upsertStatusEffectAsync(trans, charId, stone.status_effect_key, stone.effect_level, BigInt(now + stone.effect_duration_sec * 1000));
    }

    /**
     * a char gives its battle up, the same for every member of a party of any size: its solo tickets end, its expedition is abandoned, its party
     * knows it gave up; its bless sailing statuses are kept
     * @param {{ worldTopic: WorldTopic, partyTopic: PartyTopic, microPlayTopic: MicroPlayTopic }} topics @param {string} sn
     */
    static abandonBattle({ worldTopic, partyTopic, microPlayTopic }, sn) {
        const session = worldTopic.session(sn);
        microPlayTopic.forgetSoloTickets(sn);
        session.enterStage(EXPEDITION_STAGE.ABANDONED);
        const party = partyTopic.partyOf(session.charId);
        if (party !== null) partyTopic.abandonBattle(party, session.charId);
    }

    /** a char's expedition returns from its battle (the way back), the same for every member of a party of any size @param {WorldSession} session */
    static returnFromBattle(session) {
        session.backToDock(EXPEDITION_STAGE.RETURNING);
    }
}
