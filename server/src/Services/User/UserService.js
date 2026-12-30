import { CharHandler } from "../../Handlers/CharHandler.js";
import { PartyHandler } from "../../Handlers/PartyHandler.js";
import { DialogHandler } from "../../Handlers/DialogHandler.js";
import { UserHandler } from "../../Handlers/UserHandler.js";
import { GmHandler } from "../../Handlers/GmHandler.js";
import { VillageHandler } from "../../Handlers/VillageHandler.js";
/** @import { Db3Repo } from "../../Repos/Db3/Db3Repo.js" */
import { CharacterRows } from "../../Models/Char/CharacterRows.js";
import { ItemRows } from "../../Models/Item/ItemRows.js";
import { characterIdHex } from "../../Models/Char/Ids.js";
import { TagManager } from "../../Models/TagManager.js";
import { OwnedMates } from "../../Models/Mates/OwnedMates.js";
import { Activity } from "../../Models/Activity/Activity.js";
import { CharDeletion } from "../../Models/Char/CharDeletion.js";
import { NmcoFlow } from "../../Models/Wires/NmcoFlow.js";
import { NewCharacterPick } from "../../Models/Char/NewCharacterPick.js";
import { CharCreateRequests } from "../../Models/Char/CharCreateRequests.js";
import { OwnedPets } from "../../Models/Pets/OwnedPets.js";
import { CareMark } from "../../Models/User/CareMark.js";
import { ItemHandler } from "../../Handlers/ItemHandler.js";
import { GainedItems } from "../../Models/Item/GainedItems.js";
import { GuildFarm } from "../../Models/Guild/GuildFarm.js";

const NO_ARGS = Object.freeze([]);

// rows of a batch query that carries a char_id column, grouped by char id in the order they came back
function groupRowsByCharId(rows) {
    const byCharId = new Map();
    for (const row of rows) {
        const list = byCharId.get(row.char_id);
        if (list === undefined) byCharId.set(row.char_id, [row]);
        else list.push(row);
    }
    return byCharId;
}

// a batch row with its grouping char_id column removed
function withoutCharId({ char_id: _charId, ...row }) {
    return row;
}

// Login and authentication: the NMCO leg, the world connection, the second password, the character select (the creation screen,
// the delete char) and the pick of a char.
export class UserService {
    constructor({ logger, runtime, nmcoTopic, worldTopic, villageTopic, partyTopic, db, userRepo, charRepo, itemRepo, shareRepo, db3Repo, activityRepo }) {
        this._logger = logger;
        this._runtime = runtime;
        this._nmcoTopic = nmcoTopic;
        this._worldTopic = worldTopic;
        this._villageTopic = villageTopic;
        this._partyTopic = partyTopic;
        this._db = db;
        this._userRepo = userRepo;
        this._charRepo = charRepo;
        this._itemRepo = itemRepo;
        this._shareRepo = shareRepo;
        this._db3Repo = db3Repo;
        this._activityRepo = activityRepo;
        // the UI layouts uploaded but not yet committed, by user id (the last uploaded value wins); a save that fails
        // stays here and is written again before the server exits (flushPendingUiLayoutsAsync)
        this._pendingUiLayouts = new Map();
    }

    /** @param {string} sn @returns {Promise<boolean>} */
    async hasAccountAsync(sn) {
        return (await this._userRepo.selectUserBySnAsync(sn)) !== null;
    }

    /** the character id form the sessions use (characterIdHex) of a table char id @param {bigint | string} charId */
    static sessionCharId(charId) {
        return characterIdHex(String(charId));
    }

    /** the UI layout the client uploads (tag 0 A203C6F0), kept per account for the next world load; no answer @param {string} sn @param {string} uiLayout */
    async saveUiLayoutAsync(sn, uiLayout) {
        let userId = null;
        try {
            const user = await this._userRepo.selectUserBySnAsync(sn);
            userId = user.id;
            this._pendingUiLayouts.set(userId, uiLayout);
            const trans = await this._db.beginAsync();
            try {
                await this._userRepo.upsertUserUiLayoutAsync(trans, user.id, uiLayout);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            if (this._pendingUiLayouts.get(userId) === uiLayout) this._pendingUiLayouts.delete(userId);
        } catch (error) {
            this._logger.logError(`ui layout of sn=${sn} failed`, error);
        }
    }

    /**
     * writes again the UI layouts whose save did not complete (graceful shutdown)
     * @returns {Promise<{ saved: number, failed: number }>} accounts written / accounts whose write failed
     */
    async flushPendingUiLayoutsAsync() {
        let saved = 0;
        let failed = 0;
        for (const [userId, uiLayout] of [...this._pendingUiLayouts.entries()]) {
            try {
                const trans = await this._db.beginAsync();
                try {
                    await this._userRepo.upsertUserUiLayoutAsync(trans, userId, uiLayout);
                    await trans.commitAsync();
                } catch (error) {
                    await trans.rollbackAsync();
                    throw error;
                }
                if (this._pendingUiLayouts.get(userId) === uiLayout) this._pendingUiLayouts.delete(userId);
                saved += 1;
            } catch (error) {
                this._logger.logError(`shutdown: writing the pending ui layout of user ${userId} failed`, error);
                failed += 1;
            }
        }
        return { saved, failed };
    }

    /** the UI layout asked (tag 0 9F1CD9A3): the account's stored one, when present @param {string} sn */
    async pushUiLayoutAsync(sn) {
        const Tag = TagManager.AccountUiLayout;
        const code = TagManager.tagOf(Tag);
        try {
            const user = await this._userRepo.selectUserBySnAsync(sn);
            const uiLayout = (await this._userRepo.selectUserUiLayoutAsync(user.id))?.ui_layout ?? null;
            if (uiLayout === null) {
                this._logger.log(`world <- ui layout of an account without one -> no answer (sn=${sn})`);
                return;
            }

            this._worldTopic.pushWorld(sn, [Tag.serialize(uiLayout)], String(code));
        } catch (error) {
            this._logger.logError(`ui layout query of sn=${sn} failed`, error);
        }
    }

    /**
     * a new world connection, before any login: the message registry, then the feature switches
     * @param {(frames: Buffer[]) => void} writeFrames the connection's writer
     */
    async pushConnectAsync(writeFrames) {
        const FeatureSwitches = TagManager.FeatureSwitches;
        const MessageRegistry = TagManager.MessageRegistry;
        try {
            const registry = MessageRegistry.serialWorld(TagManager.tagOf(MessageRegistry), TagManager.registryMessages());

            writeFrames([registry]);
            writeFrames([FeatureSwitches.serialize()]);
        } catch (error) {
            this._logger.logError("world connect answers failed", error);
        }
    }

    /** an account logs in to the world: 1556, the roster, 687, 842, the wallet; an account without chars gets no 687 and no wallet @param {string} sn */
    async pushLoginAsync(sn) {
        const CharSelectPrompt = TagManager.CharSelectPrompt;
        const EquipSharing = TagManager.EquipSharing;
        const GetRoster = TagManager.GetRoster;
        const SecondPasswordState = TagManager.SecondPasswordState;
        try {
            const user = await this._userRepo.selectUserBySnAsync(sn);
            const { roster, charCount } = await this._rosterAsync(user);

            this._worldTopic.pushWorld(sn, [EquipSharing.serialize()], String(TagManager.tagOf(EquipSharing)));
            this._worldTopic.pushWorld(sn, [roster], String(TagManager.tagOf(GetRoster)));
            if (charCount > 0) this._worldTopic.pushWorld(sn, [CharSelectPrompt.serialize()], String(TagManager.tagOf(CharSelectPrompt)));
            this._worldTopic.pushWorld(sn, [this._secondPasswordState(sn, user)], String(TagManager.tagOf(SecondPasswordState)));
            if (await this._hasCharsAsync(user)) await this._pushWalletAsync(sn);
        } catch (error) {
            this._logger.logError(`login of sn=${sn} failed`, error);
        }
    }

    /** the roster again after a char was made or deleted and after a back to the char select: 842, 1556, the roster @param {string} sn */
    async pushRosterAsync(sn) {
        const EquipSharing = TagManager.EquipSharing;
        const GetRoster = TagManager.GetRoster;
        const SecondPasswordState = TagManager.SecondPasswordState;
        try {
            const user = await this._userRepo.selectUserBySnAsync(sn);
            const { roster } = await this._rosterAsync(user);

            this._worldTopic.pushWorld(sn, [this._secondPasswordState(sn, user)], String(TagManager.tagOf(SecondPasswordState)));
            this._worldTopic.pushWorld(sn, [EquipSharing.serialize()], String(TagManager.tagOf(EquipSharing)));
            this._worldTopic.pushWorld(sn, [roster], String(TagManager.tagOf(GetRoster)));
        } catch (error) {
            this._logger.logError(`roster of sn=${sn} failed`, error);
        }
    }

    // an account without a second password is asked for its first setup and counts as passed
    _secondPasswordState(sn, user) {
        const hasSecondPassword = user.second_password !== null;
        return TagManager.SecondPasswordState.serialize(hasSecondPassword, !hasSecondPassword || this._worldTopic.session(sn)?.secwinPassed === true);
    }

    // the roster frame of the account: every char with its look, summoned pet and selected mate; a deleted char is gone @returns {Promise<{ roster: Buffer, charCount: number }>}
    async _rosterAsync(user) {
        const GetRoster = TagManager.GetRoster;
        const now = this._runtime.nowUnixMs();
        // the exp each char's level needs (a disabled level, the level cap on = 0) and today's plays
        const levelExps = await this._db3Repo.selectLevelExpsAsync();
        const appearances = CharacterRows.fromRows(await this._charRepo.selectCharAppearancesAsync(user.id));
        const charIds = appearances.map(char => char.id);
        // P2-04: the per-char rows (today's plays, pets) are read once for all char ids and grouped by char id in memory
        const questsByChar = groupRowsByCharId(charIds.length === 0 ? [] : await this._activityRepo.selectCharQuestsByCharIdsAsync(Activity.DAY, charIds));
        const chars = appearances.map(char => {
            const levelExp = levelExps.find(row => row.char_level === char.char_level) ?? null;
            return { ...char, required_exp: levelExp.is_disabled ? 0n : levelExp.required_exp, quest_clear_count: Activity.todayPlayCount(questsByChar.get(char.id) ?? []) };
        });
        const items = ItemRows.fromRows(await this._itemRepo.selectItemsAsync(GetRoster.itemIds(chars)));
        const weaponEffectBases = await CharHandler.weaponEffectBasesAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, charIds);
        const ownedMatesByChar = await CharHandler.ownedMatesByCharIdAsync(this._charRepo, this._db3Repo, charIds);
        const petIds = [...new Set(chars.map(char => char.summoned_pet_id).filter(petId => petId !== null && petId !== undefined))];
        const petsByChar = groupRowsByCharId(charIds.length === 0 || petIds.length === 0 ? [] : await this._charRepo.selectCharPetsByCharIdsAsync(charIds, petIds));
        const petInfos = await this._db3Repo.selectPetsAsync();
        const petLevels = await this._db3Repo.selectPetLevelsAsync();
        const pets = new Map();
        const mates = new Map();
        for (const char of chars) {
            const petRow = (petsByChar.get(char.id) ?? []).find(pet => pet.id === char.summoned_pet_id) ?? null;
            pets.set(char.id, OwnedPets.of(petRow === null ? null : withoutCharId(petRow), petInfos, petLevels));
            const selected = (ownedMatesByChar.get(char.id) ?? []).find(mate => mate.is_selected) ?? null;
            mates.set(char.id, selected === null ? null : GetRoster.mateWithOwnStats(selected));
        }
        return { roster: GetRoster.serialize(CareMark.ofUser(await this._db3Repo.selectFeaturesAsync(), user, now), chars, items, weaponEffectBases, pets, mates, now), charCount: chars.length };
    }

    /**
     * the second password typed: the verdict, 1008; a wrong one counts as a failure
     * @param {string} sn
     * @param {string} pin
     */
    async pushSecondPasswordAsync(sn, pin) {
        const Tag = TagManager.SecondPassword;
        const code = TagManager.tagOf(Tag);
        try {
            const session = this._worldTopic.session(sn);
            const { second_password: secondPassword } = await this._userRepo.selectUserBySnAsync(sn);
            session.secondPasswordTried(pin === secondPassword);

            this._worldTopic.pushWorld(sn, [Tag.serialize(session.secwinPassed, session.secwinFailCount, false)], String(code));
        } catch (error) {
            this._logger.logError(`second password of sn=${sn} failed`, error);
        }
    }

    /**
     * the first setup of an account without a second password: stored, passed, marked as a setup; an account that
     * already has one gets the verdict instead
     * @param {string} sn
     * @param {string} pin
     */
    async pushSecondPasswordSetUpAsync(sn, pin) {
        const Tag = TagManager.SecondPassword;
        const code = TagManager.tagOf(Tag);
        try {
            const user = await this._userRepo.selectUserBySnAsync(sn);
            if (user.second_password !== null) return await this.pushSecondPasswordAsync(sn, pin);
            const trans = await this._db.beginAsync();
            try {
                await this._userRepo.updateUserAsync(trans, { ...user, second_password: pin });
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const session = this._worldTopic.session(sn);
            session.secondPasswordTried(true);

            this._worldTopic.pushWorld(sn, [Tag.serialize(session.secwinPassed, session.secwinFailCount, true)], String(code));
        } catch (error) {
            this._logger.logError(`second password setup of sn=${sn} failed`, error);
        }
    }

    /**
     * back to the character select: a char in a party leaves it first (PartyHandler.leaveAsync) and its expedition ends; then the 800
     * of a left village, 922, the roster as after a create (842 passed: no second password again) and the wallet; no char is picked
     * until the next pick, whose world load is answered again
     * @param {string} sn
     */
    async pushBackToCharSelectAsync(sn) {
        const BackToCharSelect = TagManager.BackToCharSelect;
        const VillageEndpoint = TagManager.VillageEndpoint;
        const Endpoint = TagManager.VillageEndpoint;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId !== null && this._partyTopic.formedPartyOf(session.charId) !== null) {
                await PartyHandler.leaveAsync({
                    logger: this._logger, runtime: this._runtime, worldTopic: this._worldTopic, partyTopic: this._partyTopic, charRepo: this._charRepo, db3Repo: this._db3Repo,
                    heroPathStatusEffectsAsync: charId => this._heroPathStatusEffectsAsync(charId),
                }, session.charId);
            }
            this._partyTopic.removeSoloPartyOf(session.charId);
            session.endExpedition();
            this._partyTopic.endExpeditionParty(session.charId);
            session.startVillageEntry();
            session.answeredOnce.clear();
            this._worldTopic.leaveCharacter(sn);

            this._worldTopic.pushWorld(sn, [Endpoint.serialize(Endpoint.LEFT_CHANNEL, Endpoint.NO_HOST, Endpoint.NO_PORT, Endpoint.NO_CREDENTIAL)], String(TagManager.tagOf(VillageEndpoint)));
            this._worldTopic.pushWorld(sn, [BackToCharSelect.serialize()], String(TagManager.tagOf(BackToCharSelect)));
            await this.pushRosterAsync(sn);
            await this._pushWalletAsync(sn);
        } catch (error) {
            this._logger.logError(`back to the character select of sn=${sn} failed`, error);
        }
    }

    /**
     * the pick of a char: the account keeps it as its last login (last in CareMark returnIntervalDays or more ago: its return state begins),
     * then the session takes the char at the roster position
     * @param {string} sn
     * @param {number} rosterIndex
     * @returns {Promise<boolean>} false = no char was picked
     */
    async pickCharAsync(sn, rosterIndex) {
        try {
            const worldSocket = this._worldTopic.session(sn)?.worldSocket ?? null;
            if (this._isWorldLegGone(sn, worldSocket)) return false;
            const user = await this._userRepo.selectUserBySnAsync(sn);
            const userId = user.id;
            const now = this._runtime.nowUnixMs();
            const userChars = await this._userRepo.selectUserCharsAsync(userId);
            const picked = userChars[rosterIndex];
            if (picked === undefined) {
                this._logger.logError(`world <- pick of roster position ${rosterIndex} (account has ${userChars.length}) -> no answer (sn=${sn})`);
                return false;
            }
            const returnedAt = CareMark.returnedAtOnLogin(user.last_login_at, user.returned_at, CareMark.rulesOf(await this._db3Repo.selectFeaturesAsync()), now);
            if (returnedAt !== user.returned_at) this._logger.log(`world <- pick: account ${userId} last in at ${user.last_login_at}, its return state begins (sn=${sn})`);
            const wateringTokens = await this._wateringTokenRefillAsync(BigInt(picked.char_id), now);
            const guild = await this._charRepo.selectGuildOfCharAsync(BigInt(picked.char_id));
            if (this._isWorldLegGone(sn, worldSocket)) return false;
            const trans = await this._db.beginAsync();
            try {
                await this._userRepo.updateUserLoginAsync(trans, userId, BigInt(now), returnedAt);
                if (wateringTokens !== null) await wateringTokens.writeAsync(trans);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            if (this._isWorldLegGone(sn, worldSocket)) return false;
            const pickedCharId = characterIdHex(String(picked.char_id));
            const heldCharId = this._worldTopic.session(sn).charId;
            if (heldCharId !== null && heldCharId !== pickedCharId) VillageHandler.leaveOfSn(this._worldTopic, this._villageTopic, sn);
            this._worldTopic.selectCharacter(sn, pickedCharId);
            if (guild !== null) this._worldTopic.joinGuildOnline(pickedCharId, guild.id);
            return true;
        } catch (error) {
            this._logger.logError(`pick of sn=${sn} failed`, error);
            return false;
        }
    }

    _isWorldLegGone(sn, worldSocket) {
        if (worldSocket !== null && this._worldTopic.session(sn)?.worldSocket === worldSocket) return false;
        this._logger.log(`world <- pick: the world leg of sn=${sn} is gone -> dropped`);
        return true;
    }

    /**
     * a guild member's daily watering tokens, due on its first entry after a daily reset
     * @param {bigint} charId @param {number} now unix ms
     * @returns {Promise<{ writeAsync: (trans: object) => Promise<object[]> } | null>} null = none due
     */
    async _wateringTokenRefillAsync(charId, now) {
        if (await this._charRepo.selectGuildOfCharAsync(charId) === null) return null;
        const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
        const held = ItemRows.fromRows(await this._itemRepo.selectHeldItemsOfClassesAsync(charId, [GuildFarm.WATERING_TOKEN_CLASS]));
        const heldTokens = held.reduce((sum, item) => sum + item.val.quantity, 0);
        const quantity = GuildFarm.wateringTokenRefill(char.last_logout_at, heldTokens, now);
        if (quantity === 0) return null;
        const grants = GainedItems.grantsOf([GainedItems.plain({ itemClass: GuildFarm.WATERING_TOKEN_CLASS, quantity, isBound: GuildFarm.IS_BOUND })],
            await this._db3Repo.selectItemClassesAsync(), await this._db3Repo.selectEquipItemsAsync());
        const added = await ItemHandler.addCharItemsAsync(this._itemRepo, { charId, classId: char.class_id, now: BigInt(now), heldAfter: null }, grants);
        if (added.refusal !== null) {
            this._logger.log(`world <- pick: ${quantity} daily watering token(s) of ${charId} refused (${added.refusal})`);
            return null;
        }
        this._logger.log(`world <- pick: ${charId} gets ${quantity} daily watering token(s)`);
        return added;
    }

    answerHello(socket, wire) {
        const freshPassportTail = this._runtime.randomText(NmcoFlow.MINT_TAIL_ALPHABET, NmcoFlow.MINT_TAIL_LENGTH);
        const { sn, reply } = NmcoFlow.onHelloWire(wire, this._runtime.randomBytes(4), freshPassportTail);
        this._nmcoTopic.nmcoHello(sn, socket);
        socket.write(reply);
        this._logger.recordTcpOutput?.("frame nmco s2c type=22", reply);
        this._logger.log(`nmco type24 hello sn=${sn} -> type22 ${reply.length}B`);
    }

    async answerSignInAsync(socket, wire) {
        const sn = NmcoFlow.signInSn(wire);
        const ack = NmcoFlow.signInAckWire(this._runtime.randomBytes(4), NmcoFlow.SIGN_IN_ACK);
        socket.write(ack);
        this._logger.recordTcpOutput?.("frame nmco s2c type=46", ack);
        this._logger.log(`nmco type45 sign-in sn=${sn} -> type46 ${ack.length}B`);
    }

    answerLogout(socket, wire) {
        const { sn, reply } = NmcoFlow.onLogoutWire(wire, this._runtime.randomBytes(4));
        socket.write(reply);
        this._logger.recordTcpOutput?.("frame nmco s2c type=54", reply);
        this._logger.log(`nmco type53 logout sn=${sn} -> type54 ${reply.length}B`);
        return sn;
    }

    /** 867: 871 @param {string} sn */
    pushEditOpened(sn) {
        const Tag = TagManager.CharEditOpened;
        const code = TagManager.tagOf(Tag);
        this._worldTopic.pushWorld(sn, [Tag.serialize()], String(code));
    }

    /** 712: 1051 as a dialog, the name taken or free @param {string} sn @param {string} name */
    async pushNameCheckAsync(sn, name) {
        const Tag = TagManager.SystemMessage;
        const code = TagManager.tagOf(Tag);
        try {
            const key = (await this._charRepo.selectNameExistsAsync(name)) ? CharCreateRequests.NAME_TAKEN : CharCreateRequests.NAME_FREE;
            this._worldTopic.pushWorld(sn, [Tag.serialize(key, NO_ARGS, Tag.DIALOG_KIND)], String(code));
        } catch (error) {
            this._logger.logError(`name check of sn=${sn} failed`, error);
        }
    }

    /**
     * 910: the char after the account's chars with the picked looks, then 842, 1556, the roster and the wallet (the client's 93 after
     * it gets none); a taken name gets 913 and the wallet, no roster; a class without a template gets the name check's dialog and no char
     * @param {string} sn
     * @param {ReturnType<typeof CharCreateRequests.create2>} pick
     */
    async pushCreateAsync(sn, pick) {
        try {
            const refusal = await CharHandler.refusalOfAsync(this._charRepo, this._db3Repo, pick);
            if (refusal === CharHandler.REFUSAL.NAME_TAKEN) {
                this._logger.log(`world <- create ${pick.name} refused, the name is taken (sn=${sn})`);
                return await this._pushRefusedAsync(sn, TagManager.CharCreateRefused.NAME_TAKEN);
            }
            if (refusal !== null) {
                this._logger.log(`world <- create ${pick.name} class ${pick.classId} refused, ${refusal} (sn=${sn})`);
                return await this.pushNameCheckAsync(sn, pick.name);
            }
            const baseLooks = await CharHandler.baseLooksAsync(this._db3Repo, pick.classId);
            const looks = NewCharacterPick.looks(pick, baseLooks, await costumeTypeOfAsync(this._db3Repo));
            const user = await this._userRepo.selectUserBySnAsync(sn);
            const newChar = { classId: pick.classId, charName: pick.name, createdAt: BigInt(this._runtime.nowUnixMs()), looks };
            const newCharacterData = await GmHandler.grantNewCharacterOnlyDataAsync(this._db3Repo);
            const commonCharacterData = await GmHandler.grantCommonCharacterDataAsync(this._db3Repo);
            const commonAccountData = await GmHandler.grantCommonAccountDataAsync(this._charRepo, this._db3Repo, user.id);
            const grantRepos = { userRepo: this._userRepo, charRepo: this._charRepo, itemRepo: this._itemRepo };
            const trans = await this._db.beginAsync();
            try {
                const char = await CharHandler.addCharAsync(trans, { charRepo: this._charRepo, userRepo: this._userRepo, itemRepo: this._itemRepo, db3Repo: this._db3Repo }, user, newChar);
                await GmHandler.grantMaxSkillsAsync(trans, this._charRepo, char, newCharacterData);
                await GmHandler.grantCommonCharacterAsync(trans, grantRepos, char.id, user.id, commonCharacterData);
                await GmHandler.grantCommonAccountAsync(trans, grantRepos, user.id, commonAccountData);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                if (error?.code !== "23505" || error?.constraint !== "chars_name") throw error;
                this._logger.log(`world <- create ${pick.name} refused, the name was taken meanwhile (sn=${sn})`);
                return await this._pushRefusedAsync(sn, TagManager.CharCreateRefused.NAME_TAKEN);
            }
            this._logger.log(`guessed: a char created with the grants every char gets (max skills, AP, gold, fatigue, furniture and emotion acts, titles, mates, Elach records, suicide squad quests, patterns, ornament crystals, tabs, settings, the account grants); the level, vocation and full quests wait for the main-story pick (sn=${sn})`);
            await this.pushRosterAsync(sn);
            await this._pushWalletAsync(sn);
            this._worldTopic.session(sn).isWalletSentByRoster = true;
        } catch (error) {
            this._logger.logError(`create of sn=${sn} failed`, error);
        }
    }

    /**
     * a delete at the char select, the char found by its name and roster creation second: a live char freezes (chars.deleting_at =
     * the request time), a frozen one is soft-deleted (chars.deleted_at, the row kept) and leaves the roster. Then CharDeleting (frozen
     * or deleted), the
     * roster and the wallet (the client's next wallet probe gets no second one); a char not found gets no answer
     * @param {string} sn
     * @param {ReturnType<typeof CharCreateRequests.deleteChar2>} request
     */
    async pushDeleteCharAsync(sn, { name, createdAt }) {
        const CharDeleting = TagManager.CharDeleting;
        try {
            const user = await this._userRepo.selectUserBySnAsync(sn);
            const char = await this._charByRosterIdentityAsync(user.id, name, createdAt);
            if (char === undefined) return this._logger.log(`world <- delete char ${name} (created ${createdAt}) -> no such char, no answer (sn=${sn})`);
            const now = BigInt(this._runtime.nowUnixMs());
            const isFrozen = CharDeletion.isDeleting(char.deleting_at);
            const trans = await this._db.beginAsync();
            try {
                if (isFrozen) await this._charRepo.updateCharDeletedAtAsync(trans, char.id, now);
                else await this._charRepo.updateCharDeletingAtAsync(trans, char.id, now);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._logger.log(`world <- delete char ${name} -> ${isFrozen ? "deleted" : "frozen"} (sn=${sn})`);
            const state = isFrozen ? CharDeleting.STATE_DELETED : CharDeleting.STATE_FROZEN;
            this._worldTopic.pushWorld(sn, [CharDeleting.serialize(createdAt, state)], String(TagManager.tagOf(CharDeleting)));
            await this._pushRosterAndWalletAsync(sn);
        } catch (error) {
            this._logger.logError(`delete char of sn=${sn} failed`, error);
        }
    }

    /**
     * a cancel of a frozen char's deletion: CharDeleteCancelResult, then on success the roster and the wallet (the client's next wallet
     * probe gets no second one); a char not found (a deleted one included) = no such character, a live char = invalid status
     * @param {string} sn
     * @param {ReturnType<typeof CharCreateRequests.deleteChar2>} request
     */
    async pushCancelCharDeletionAsync(sn, { name, createdAt }) {
        const Result = TagManager.CharDeleteCancelResult;
        const pushResult = result => this._worldTopic.pushWorld(sn, [Result.serialize(createdAt, result)], String(TagManager.tagOf(Result)));
        let canceled;
        try {
            const user = await this._userRepo.selectUserBySnAsync(sn);
            const char = await this._charByRosterIdentityAsync(user.id, name, createdAt);
            if (char === undefined) return pushResult(Result.NO_SUCH_CHARACTER);
            if (!CharDeletion.isDeleting(char.deleting_at)) return pushResult(Result.INVALID_STATUS);
            const trans = await this._db.beginAsync();
            try {
                canceled = await this._charRepo.cancelCharDeletionAsync(trans, char.id, char.deleting_at);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
        } catch (error) {
            this._logger.logError(`cancel char deletion of sn=${sn} failed`, error);
            return pushResult(Result.FAILED);
        }
        pushResult(canceled ? Result.CANCELED : Result.INVALID_STATUS);
        if (canceled) await this._pushRosterAndWalletAsync(sn);
    }

    async _pushRosterAndWalletAsync(sn) {
        await this.pushRosterAsync(sn);
        await this._pushWalletAsync(sn);
        this._worldTopic.session(sn).isWalletSentByRoster = true;
    }

    async _charByRosterIdentityAsync(userId, name, createdAt) {
        const chars = CharacterRows.fromRows(await this._charRepo.selectCharAppearancesAsync(userId));
        return chars.find(char => char.char_name.toLowerCase() === name.toLowerCase() && Number(char.created_at / 1000n) === createdAt);
    }

    async _pushRefusedAsync(sn, refusalCode) {
        const CharCreateRefused = TagManager.CharCreateRefused;
        this._worldTopic.pushWorld(sn, [CharCreateRefused.serialize(refusalCode)], String(TagManager.tagOf(CharCreateRefused)));
        await this._pushWalletAsync(sn);
    }

    async _hasCharsAsync(user) {
        return (await this._userRepo.selectUserCharsAsync(user.id)).length > 0;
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

    async _pushWalletAsync(sn) {
        const Tag = TagManager.CharWallet;
        const code = TagManager.tagOf(Tag);
        this._worldTopic.pushWorld(sn, [Tag.serialize(await this._userRepo.selectUserBySnAsync(sn))], String(code));
    }

    /** the wallet poll the client fires before a pick (the UI option upload of the char-select screen): the wallet twice @param {string} sn */
    async pushWalletPollAsync(sn) {
        try {
            await this._pushWalletAsync(sn);
            await this._pushWalletAsync(sn);
        } catch (error) {
            this._logger.logError(`wallet poll of sn=${sn} failed`, error);
        }
    }

}

/** @param {Db3Repo} db3Repo @returns {Promise<(itemClass: string) => number | null>} EquipItemInfo.CostumeType of an item class */
async function costumeTypeOfAsync(db3Repo) {
    const costumeTypes = new Map((await db3Repo.selectCostumeTypesAsync()).map(row => [row.item_class, row.costume_type]));
    return itemClass => costumeTypes.get(itemClass) ?? null;
}
