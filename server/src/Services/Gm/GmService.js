import { UserHandler } from "../../Handlers/UserHandler.js";
import { CharHandler } from "../../Handlers/CharHandler.js";
import { GuildHandler } from "../../Handlers/GuildHandler.js";
import { VocationSwitch } from "../../Models/Char/VocationSwitch.js";
import { ItemHandler } from "../../Handlers/ItemHandler.js";
import { MailHandler } from "../../Handlers/MailHandler.js";
import { VillageHandler } from "../../Handlers/VillageHandler.js";
import { GmHandler } from "../../Handlers/GmHandler.js";
/** @import { ItemsTable } from "../../Repos/Item/Tables/ItemsTable.js" */
/** @import { MailsTable } from "../../Repos/Char/Tables/MailsTable.js" */
import { CharacterRows } from "../../Models/Char/CharacterRows.js";
import { ItemRows } from "../../Models/Item/ItemRows.js";
/** @import { Db, Trans } from "../../Repos/Db/Db.js" */
/** @import { Logger } from "../../Logger.js" */
/** @import { ShareRepo } from "../../Repos/Share/ShareRepo.js" */
/** @import { Db3Repo } from "../../Repos/Db3/Db3Repo.js" */
/** @import { GmGameText } from "../../Models/Gm/GmGameText.js" */
/** @import { UserRepo } from "../../Repos/User/UserRepo.js" */
/** @import { CharRepo } from "../../Repos/Char/CharRepo.js" */
/** @import { ActivityRepo } from "../../Repos/Activity/ActivityRepo.js" */
/** @import { EventRepo } from "../../Repos/Event/EventRepo.js" */
/** @import { CfgActivityPeriodsTable } from "../../Repos/Event/Tables/CfgActivityPeriodsTable.js" */
/** @import { CharService } from "../Char/CharService.js" */
/** @import { ItemRepo } from "../../Repos/Item/ItemRepo.js" */
/** @import { CharsTable } from "../../Repos/Char/Tables/CharsTable.js" */
/** @import { GmItemClassTable } from "../../Repos/Item/Tables/GmItemClassTable.js" */
/** @import { WorldTopic } from "../../Topics/World/WorldTopic.js" */
/** @import { HotSpringTopic } from "../../Topics/Village/HotSpringTopic.js" */
/** @import { MailboxEntry } from "../../Repos/Char/Tables/MailboxEntry.js" */
/** @import { MailBoxTable } from "../../Repos/Char/Tables/MailBoxTable.js" */
import { TagManager } from "../../Models/TagManager.js";
import { VillageTopic } from "../../Topics/Village/VillageTopic.js";
import { characterIdHex } from "../../Models/Char/Ids.js";
import { ReviveEffectsModel } from "../../Models/Item/ReviveEffectsModel.js";
/** @import { PartyTopic } from "../../Topics/Party/PartyTopic.js" */
/** @import { BattleService } from "../Battle/BattleService.js" */
import { MailType } from "../../Models/Mail/MailType.js";
import { GmCatalog } from "../../Models/Gm/GmCatalog.js";
import { GmItemRules } from "../../Models/Gm/GmItemRules.js";
import { NewCharacterDefaults } from "../../Models/Char/NewCharacterDefaults.js";
import { EquipPart } from "../../Models/Names.js";
import { BadRequestError } from "../../Models/Errors/BadRequestError.js";
import { NotFoundError } from "../../Models/Errors/NotFoundError.js";
import { ConflictError } from "../../Models/Errors/ConflictError.js";
import { GmRequestIds } from "../../Models/Gm/GmRequestIds.js";
import { NewItem } from "../../Models/Item/NewItem.js";
import { ItemGrants } from "../../Models/Item/ItemGrants.js";
import { FamilyName } from "../../Models/User/FamilyName.js";
import { Emotes } from "../../Models/Social/Emotes.js";
import { HotSpringPour } from "../../Models/Village/HotSpringPour.js";
import { GuildMembership } from "../../Models/Guild/GuildMembership.js";
import { GmEmotionTriggerCandidates } from "../../Models/Gm/GmEmotionTriggerCandidates.js";
import { StartupHandler } from "../../Handlers/StartupHandler.js";
import { ActivityManager } from "../../Models/Activity/ActivityManager.js";
import { ActivityPeriod } from "../../Models/Activity/ActivityPeriod.js";

const GM_USER_ID = 1;
const SN = /^\d{9}$/;
const NO_SECOND_PASSWORD = null;
const SECOND_PASSWORD = /^(\d+)?$/;
const DIGITS = /^\d+$/;
const MAX_WALLET_AMOUNT = 0xFFFFFFFF;
const MEGAPHONE = Object.freeze({ isBlessphone: 0, isChannel: 1, isServer: 0 });
const SYSTEM_NOTICE_BUFFER_BYTES = 0x800;
const ACCOUNT_LIST_LIMIT_MAX = 100;
const ITEM_SEARCH_LIMIT = 100;
const BASE_PARTS = Object.freeze(["body", "hair", "eyebrow", "inner"]);
const BODY_COLOUR_KEYS = Object.freeze(["skin", "skin_sss", "eye"]);
const CHAR_GRANTS = Object.freeze([
    { key: "maxSkills", label: "Max class skills" },
    { key: "ownedEmotions", label: "Furniture and emotes" },
    { key: "heroPathEnd", label: "Complete quests and tips" },
]);
const isFilledText = value => typeof value === "string" && value.trim() !== "";
const isCount = value => Number.isSafeInteger(value) && value >= 0;
const isColourSets = value => Array.isArray(value) && value.length > 0 && value.every(colourSet => Array.isArray(colourSet) && colourSet.every(isCount));
const isNumberMap = value => value !== null && typeof value === "object" && Object.values(value).every(Number.isFinite);

const catalogByTextAndRepo = new WeakMap();

// The GM actions behind GMApiController: sn, chars, the item catalog, the page's meta, the mails from the GM char, the
// activity and event resets an outside schedule calls and the activity periods. Edits read
// the tables first, then write in one transaction; an online char sees them on its next read of the tables, except a mail (a sent
// mail, a mail or attachment edited or deleted): the whole box goes out at once, a char mail's to its char when picked, an account
// mail's to the account's picked char.
export class GmService {
    /** @param {{ logger: Logger, runtime: object, worldTopic: WorldTopic, villageTopic: VillageTopic, hotSpringTopic: HotSpringTopic, db: Db, shareRepo: ShareRepo, gmText: GmGameText, userRepo: UserRepo, charRepo: CharRepo, itemRepo: ItemRepo, staticContents: Map, db3Repo: Db3Repo, activityRepo: ActivityRepo, eventRepo: EventRepo, charService: CharService }} deps */
    constructor({ logger, runtime, worldTopic, villageTopic, hotSpringTopic, db, shareRepo, gmText, userRepo, charRepo, itemRepo, staticContents, db3Repo, activityRepo, eventRepo, charService, battleService }) {
        this._logger = logger;
        this._runtime = runtime;
        this._worldTopic = worldTopic;
        this._villageTopic = villageTopic;
        this._hotSpringTopic = hotSpringTopic;
        this._db = db;
        this._shareRepo = shareRepo;
        this._gmText = gmText;
        this._userRepo = userRepo;
        this._charRepo = charRepo;
        this._itemRepo = itemRepo;
        this._staticContents = staticContents;
        this._db3Repo = db3Repo;
        this._activityRepo = activityRepo;
        this._eventRepo = eventRepo;
        this._charService = charService;
        /** @type {PartyTopic} */
        /** @type {BattleService} */
        this._battleService = battleService;
        /** @type {GmItemClassTable[]} */
        this._itemClasses = [];
        /** @type {Map<string, GmItemClassTable>} */
        this._itemClassByKey = new Map();
        /** @type {GmItemRules | null} */
        this._itemRules = null;
        GmService._logFailuresOf(this);
    }

    /**
     * every public method of the service: a failure (a BadRequestError, NotFoundError or ConflictError too) is written to the log,
     * then thrown on to the caller, which answers it to the GM page; a write's own catch has rolled its transaction back before that
     * @param {GmService} service
     */
    static _logFailuresOf(service) {
        const prototype = GmService.prototype;
        for (const name of Object.getOwnPropertyNames(prototype)) {
            if (name === "constructor" || name.startsWith("_") || typeof prototype[name] !== "function") continue;
            const method = prototype[name];
            service[name] = (...args) => {
                const fail = error => {
                    service._logger.logError(`gm ${name} failed: ${error?.message ?? error}`, error);
                    throw error;
                };
                try {
                    const result = method.apply(service, args);
                    return result instanceof Promise ? result.catch(fail) : result;
                } catch (error) {
                    return fail(error);
                }
            };
        }
    }

    async initAsync() {
        const catalog = await GmService.catalogAsync(this._db3Repo, this._gmText);
        this._itemClasses = catalog.itemClasses;
        this._itemClassByKey = catalog.itemClassByKey;
        this._itemRules = catalog.itemRules;
    }

    /** the item catalog and item rules of a db3 and a game text, built once and shared by every GmService on them */
    static async catalogAsync(db3Repo, gmText) {
        const catalogByRepo = catalogByTextAndRepo.get(gmText) ?? new WeakMap();
        catalogByTextAndRepo.set(gmText, catalogByRepo);
        if (!catalogByRepo.has(db3Repo)) {
            const rows = {
                equipItems: await db3Repo.selectEquipItemInfosAsync(),
                customizeDefaults: await db3Repo.selectCustomizeDefaultInfosAsync(),
                itemClasses: await db3Repo.selectItemClassInfosAsync(),
            };
            const itemClasses = GmCatalog.itemClassesOf(rows, gmText.selectTextByToken());
            catalogByRepo.set(db3Repo, {
                itemClasses,
                itemClassByKey: new Map(itemClasses.map(itemClass => [itemClass.item_class, itemClass])),
                itemRules: new GmItemRules({
                    enhanceRecipes: await db3Repo.selectEnhanceRecipesAsync(),
                    enhanceStats: await db3Repo.selectEnhanceStatsAsync(),
                    enchants: await db3Repo.selectEnchantsAsync(),
                    equipItems: await db3Repo.selectEquipItemsAsync(),
                    qualityStats: await db3Repo.selectQualityStatsAsync(),
                    gemstones: await db3Repo.selectGemstonesAsync(),
                    tuningStats: await db3Repo.selectTuningStatsAsync(),
                }),
            });
        }
        return catalogByRepo.get(db3Repo);
    }

    /** @returns {GmItemClassTable[]} in db3 order */
    selectItemClasses() {
        return this._itemClasses;
    }

    /** @param {string} itemClass @returns {GmItemClassTable | null} */
    selectItemClass(itemClass) {
        return this._itemClassByKey.get(itemClass) ?? null;
    }

    async pageContentAsync(pathname) {
        return this._staticContents.get(pathname) ?? null;
    }

    /** the first sn in sn order with their count of live chars @param {string | null} limitText decimal, 1 to 100 */
    async accountsAsync(limitText) {
        const limit = limitText !== null && DIGITS.test(limitText) ? Number(limitText) : 0;
        if (limit < 1 || limit > ACCOUNT_LIST_LIMIT_MAX) throw new BadRequestError(`limit must be 1 to ${ACCOUNT_LIST_LIMIT_MAX}`);
        return (await this._userRepo.selectAccountSummariesAsync(limit)).map(row => ({ sn: row.sn, familyName: row.family_name, charCount: row.char_count }));
    }

    /** the sn and its live chars in character select order @param {string} sn */
    async accountAsync(sn) {
        const user = await this._userRepo.selectUserBySnAsync(sn);
        if (user === null) throw new NotFoundError(`no sn ${sn}`);
        const charIds = (await this._userRepo.selectUserCharsAsync(user.id)).map(userChar => userChar.char_id);
        const charById = new Map((CharacterRows.fromRows(await this._charRepo.selectCharsAsync(charIds))).map(char => [char.id, char]));
        return {
            sn: user.sn, familyName: user.family_name, secondPassword: user.second_password, nexonCash: Number(user.nexon_cash), gold2nd: Number(user.gold_2nd),
            chars: charIds.filter(charId => charById.has(charId)).map(charId => GmService._charSummary(charById.get(charId))),
        };
    }

    /**
     * a new sn with its chars: the user row (user id = the sn number, family id = the next of users.family_id), the shared tab
     * 30 and the account gold at 0, then every char in the list's order (char select order); the family name is the first char's. An account with chars
     * needs a second password; without one the player sets it up at the first login. Every row needs a name and a class
     * with a template, the names differ (ignoring case) and are free, else nothing is written
     * @param {{ sn: string, secondPassword: string, chars: { name: string, classId: number }[] }} request secondPassword "" = none
     * @returns {Promise<{ sn: string, charIds: string[] }>} in the list's order
     */
    async addAccountAsync({ sn, secondPassword, chars: newChars }) {
        if (typeof sn !== "string" || !SN.test(sn)) throw new BadRequestError("sn must be 9 digits");
        if (!Array.isArray(newChars) || !newChars.every(newChar => newChar !== null && typeof newChar === "object")) throw new BadRequestError("chars must be a list of { name, classId }");
        if (typeof secondPassword !== "string" || !SECOND_PASSWORD.test(secondPassword)) throw new BadRequestError("secondPassword must be digits or empty");
        if (newChars.length > 0 && secondPassword === "") throw new BadRequestError("an account with chars needs a second password");
        for (const newChar of newChars) await this._checkNewCharAsync(newChar);
        const names = newChars.map(newChar => newChar.name);
        const keys = names.map(name => name.toLowerCase());
        const repeated = names.find((name, index) => keys.indexOf(keys[index]) !== index);
        if (repeated !== undefined) throw new BadRequestError(`char name ${repeated} is given twice (names ignore case)`);
        const userId = Number(sn);
        if ((await this._userRepo.selectUserBySnAsync(sn)) !== null || (await this._userRepo.selectUserAsync(userId)) !== null) throw new ConflictError(`sn ${sn} already exists`);
        const characters = [];
        for (const newChar of newChars) characters.push(await this._prepareCharacterAsync(newChar));
        const createdAt = BigInt(this._runtime.nowUnixMs());
        const grantData = await this._newCharacterGrantDataAsync(userId);
        const goldCategory = await UserHandler.accountGoldCategoryAsync(this._db3Repo);

        const trans = await this._db.beginAsync();
        const charIds = [];
        try {
            const stored = await UserHandler.addAccountAsync(trans, { userRepo: this._userRepo, itemRepo: this._itemRepo }, {
                sn, secondPassword: secondPassword === "" ? NO_SECOND_PASSWORD : secondPassword, createdAt, goldCategory,
            });
            for (const character of characters) {
                const char = await this._createCharacterAsync(trans, stored, character, createdAt, grantData);
                charIds.push(char.id.toString());
            }
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            if (error?.code === "23505" && error.constraint === "chars_name") throw new ConflictError("a character name is already taken");
            if (error?.code === "23505" && ["users_pkey", "users_sn"].includes(error.constraint)) throw new ConflictError(`sn ${sn} already exists`);
            throw error;
        }
        return { sn, charIds };
    }

    /**
     * changes the given fields of an sn; an account with chars keeps a second password
     * @param {string} sn
     * @param {{ familyName?: string, secondPassword?: string, nexonCash?: number, gold2nd?: number }} request nexonCash = the
     * account's nPoint, gold2nd = its second currency
     */
    async editAccountAsync(sn, { familyName, secondPassword, nexonCash, gold2nd }) {
        if (typeof sn !== "string" || !SN.test(sn)) throw new BadRequestError("sn must be 9 digits");
        if (familyName !== undefined && typeof familyName !== "string") throw new BadRequestError("familyName must be text");
        if (secondPassword !== undefined && (typeof secondPassword !== "string" || !SECOND_PASSWORD.test(secondPassword))) throw new BadRequestError("secondPassword must be digits or empty");
        if (nexonCash !== undefined && !(Number.isInteger(nexonCash) && nexonCash >= 0 && nexonCash <= MAX_WALLET_AMOUNT)) throw new BadRequestError(`nexonCash must be a whole number from 0 to ${MAX_WALLET_AMOUNT}`);
        if (gold2nd !== undefined && !(Number.isInteger(gold2nd) && gold2nd >= 0 && gold2nd <= MAX_WALLET_AMOUNT)) throw new BadRequestError(`gold2nd must be a whole number from 0 to ${MAX_WALLET_AMOUNT}`);
        const user = await this._userRepo.selectUserBySnAsync(sn);
        if (user === null) throw new NotFoundError(`no sn ${sn}`);
        if (secondPassword === "" && (await this._userRepo.selectUserCharsAsync(user.id)).length > 0) throw new BadRequestError("an account with chars needs a second password");

        const trans = await this._db.beginAsync();
        try {
            await this._userRepo.updateUserAsync(trans, {
                ...user,
                family_name: familyName === undefined ? user.family_name : FamilyName.ofText(familyName),
                second_password: secondPassword === undefined ? user.second_password : (secondPassword === "" ? NO_SECOND_PASSWORD : secondPassword),
                nexon_cash: nexonCash === undefined ? user.nexon_cash : BigInt(nexonCash),
                gold_2nd: gold2nd === undefined ? user.gold_2nd : BigInt(gold2nd),
            });
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        return await this.accountAsync(sn);
    }

    /**
     * a new char after the sn's live chars; the account needs a second password first
     * @param {string} sn
     * @param {{ name: string, classId: number }} request
     * @returns {Promise<{ charId: string }>}
     */
    async addCharAsync(sn, request) {
        await this._checkNewCharAsync(request);
        const user = await this._userRepo.selectUserBySnAsync(sn);
        if (user === null) throw new NotFoundError(`no sn ${sn}`);
        if (user.second_password === NO_SECOND_PASSWORD) throw new BadRequestError("an account with chars needs a second password");
        const character = await this._prepareCharacterAsync(request);
        const createdAt = BigInt(this._runtime.nowUnixMs());
        const grantData = await this._newCharacterGrantDataAsync(user.id);

        const trans = await this._db.beginAsync();
        let char;
        try {
            char = await this._createCharacterAsync(trans, user, character, createdAt, grantData);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            if (error?.code === "23505" && error.constraint === "chars_name") throw new ConflictError(`char name ${request.name} is taken`);
            throw error;
        }
        return { charId: char.id.toString() };
    }

    async _prepareCharacterAsync({ name, classId }) {
        return { charName: name, classId, looks: await CharHandler.baseLooksAsync(this._db3Repo, classId) };
    }

    // what a new char's grants need, read before the transaction opens (the account may not exist yet: its id is the sn number)
    async _newCharacterGrantDataAsync(userId) {
        return {
            newCharacter: await GmHandler.grantNewCharacterOnlyDataAsync(this._db3Repo),
            commonCharacter: await GmHandler.grantCommonCharacterDataAsync(this._db3Repo),
            commonAccount: await GmHandler.grantCommonAccountDataAsync(this._charRepo, this._db3Repo, userId),
        };
    }

    // the char and the grants every new char gets, as an in-game creation (UserService.pushCreateAsync) does
    async _createCharacterAsync(trans, user, character, createdAt, grantData) {
        const char = await CharHandler.addCharAsync(trans, { charRepo: this._charRepo, userRepo: this._userRepo, itemRepo: this._itemRepo, db3Repo: this._db3Repo }, user, { ...character, createdAt });
        const grantRepos = { userRepo: this._userRepo, charRepo: this._charRepo, itemRepo: this._itemRepo };
        await GmHandler.grantNewCharacterOnlyAsync(trans, this._charRepo, char, grantData.newCharacter);
        await GmHandler.grantFullProgressCharacterAsync(trans, this._charRepo, CharacterRows.fromRow(await this._charRepo.selectCharAsync(trans, char.id)), grantData.commonCharacter);
        await GmHandler.grantCommonCharacterAsync(trans, grantRepos, char.id, user.id, grantData.commonCharacter);
        await GmHandler.grantCommonAccountAsync(trans, grantRepos, user.id, grantData.commonAccount);
        return char;
    }

    /**
     * a grant applied to one existing character (the GM "max skills" / "furniture and emotes" / "complete quests and tips" buttons), never at
     * creation; "Complete quests and tips" (heroPathEnd) is the hero path end (CharService.endHeroPathAsync: its own transaction, pushed to the
     * char when online)
     * @param {string} charId @param {string} grant one of CHAR_GRANTS @returns {Promise<{ charId: string, grant: string }>}
     */
    async applyCharGrantAsync(charId, grant) {
        if (!DIGITS.test(charId)) throw new BadRequestError("charId must be digits");
        if (!CHAR_GRANTS.some(choice => choice.key === grant)) throw new BadRequestError(`grant must be one of ${CHAR_GRANTS.map(choice => choice.key).join(", ")}`);
        const row = await this._charRepo.selectCharAsync(null, BigInt(charId));
        if (row === null || row === undefined) throw new NotFoundError(`no char ${charId}`);
        if (grant === "heroPathEnd") {
            await this._charService.endHeroPathAsync(BigInt(charId));
            return { charId, grant };
        }
        const char = { id: BigInt(charId), class_id: row.class_id, vocation: row.vocation };
        const db3Repo = this._db3Repo;

        const trans = await this._db.beginAsync();
        try {
            if (grant === "ownedEmotions") {
                await GmHandler.grantMissingOwnedEmotionItemsAsync(trans, { charRepo: this._charRepo, itemRepo: this._itemRepo }, [char], await db3Repo.selectEmotionsAsync(), await db3Repo.selectItemClassInfosAsync());
            } else {
                await GmHandler.grantMaxClassAndVocationSkillsAsync(trans, this._charRepo, [char], await db3Repo.selectClassSkillsAsync(), await db3Repo.selectSkillRanksAsync(), await db3Repo.selectVocationSkillRanksAsync());
            }
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        return { charId, grant };
    }

    /**
     * every table the activity schema has emptied, in one transaction: the reset an outside schedule calls (DELETE
     * activities/day every day, activities/week every week, activities/month every month; activities/other basically never)
     * @param {string} activity one of Activity.ALL @returns {Promise<{ activity: string, tables: string[] }>}
     */
    async resetActivityAsync(activity) {
        const tableNames = await this._activityRepo.selectTableNamesAsync(activity);

        const trans = await this._db.beginAsync();
        try {
            await this._activityRepo.deleteActivityTableRowsAsync(trans, activity, tableNames);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        return { activity, tables: tableNames };
    }

    /**
     * every table the event schema has emptied, in one transaction (DELETE events/vending | feeding | battle_pass | attendance_race);
     * the activity periods are not touched
     * @param {string} eventSchema one of EventSchema.ALL @returns {Promise<{ eventSchema: string, tables: string[] }>}
     */
    async resetEventAsync(eventSchema) {
        const tableNames = await this._eventRepo.selectEventTableNamesAsync(eventSchema);

        const trans = await this._db.beginAsync();
        try {
            await this._eventRepo.deleteEventTableRowsAsync(trans, eventSchema, tableNames);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        return { eventSchema, tables: tableNames };
    }

    /** every activity period with whether it runs and is rewardable now, by activity, then by start */
    async activityPeriodsAsync() {
        const now = this._runtime.nowUnixMs();
        return (await this._eventRepo.selectActivityPeriodsAsync()).map(period => GmService._activityPeriodSummary(period, now));
    }

    /**
     * a new activity period; the cache is read again after the commit
     * @param {{ activityKey: unknown, db3Id: unknown, startedAt: unknown, endedAt: unknown, rewardEndedAt: unknown }} request times unix ms
     */
    async addActivityPeriodAsync(request) {
        const row = GmService._activityPeriodRowOf(request);

        const trans = await this._db.beginAsync();
        let period;
        try {
            period = await this._eventRepo.insertActivityPeriodAsync(trans, row);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        await this._reloadActivityPeriodsAsync(`period ${period.period_id} added`);
        return GmService._activityPeriodSummary(period, this._runtime.nowUnixMs());
    }

    /**
     * an activity period changed whole; the cache is read again after the commit
     * @param {string} periodIdText decimal
     * @param {{ activityKey: unknown, db3Id: unknown, startedAt: unknown, endedAt: unknown, rewardEndedAt: unknown }} request times unix ms
     */
    async editActivityPeriodAsync(periodIdText, request) {
        const periodId = GmService._periodIdOf(periodIdText);
        const row = GmService._activityPeriodRowOf(request);

        const trans = await this._db.beginAsync();
        let period;
        try {
            period = await this._eventRepo.updateActivityPeriodAsync(trans, { period_id: periodId, ...row });
            if (period === null) throw new NotFoundError(`no activity period ${periodId}`);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        await this._reloadActivityPeriodsAsync(`period ${periodId} changed`);
        return GmService._activityPeriodSummary(period, this._runtime.nowUnixMs());
    }

    /** an activity period gone; the cache is read again after the commit @param {string} periodIdText decimal @returns {Promise<{ periodId: number }>} */
    async deleteActivityPeriodAsync(periodIdText) {
        const periodId = GmService._periodIdOf(periodIdText);

        const trans = await this._db.beginAsync();
        try {
            if (!(await this._eventRepo.deleteActivityPeriodAsync(trans, periodId))) throw new NotFoundError(`no activity period ${periodId}`);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        await this._reloadActivityPeriodsAsync(`period ${periodId} deleted`);
        return { periodId };
    }

    async _reloadActivityPeriodsAsync(change) {
        await StartupHandler.loadEventsAsync(this._eventRepo);
        const enabledKeys = await StartupHandler.enabledActivityKeysAsync({ db3Repo: this._db3Repo, eventRepo: this._eventRepo }, this._runtime.nowUnixMs());
        this._logger.log(`gm: activity ${change}, periods read again; running now: ${enabledKeys.length === 0 ? "none" : enabledKeys.join(", ")}`);
    }

    /** @param {string} periodIdText */
    static _periodIdOf(periodIdText) {
        if (!DIGITS.test(periodIdText)) throw new BadRequestError("periodId must be digits");
        return Number(periodIdText);
    }

    /**
     * the period row of a request: a known activity key, db3Id a whole number for ActivityManager.DB3_ID_KEYS and null for the rest
     * (required), startedAt < endedAt <= rewardEndedAt in unix ms
     * @returns {Omit<CfgActivityPeriodsTable, "period_id">}
     */
    static _activityPeriodRowOf({ activityKey, db3Id, startedAt, endedAt, rewardEndedAt }) {
        if (!ActivityManager.PERIOD_KEYS.includes(activityKey)) throw new BadRequestError(`activityKey must be one of ${ActivityManager.PERIOD_KEYS.join(", ")}`);
        if (db3Id === undefined || (db3Id !== null && !Number.isSafeInteger(db3Id))) throw new BadRequestError("db3Id is required: a whole number or null");
        const hasDb3Id = ActivityManager.DB3_ID_KEYS.includes(activityKey);
        if (hasDb3Id && db3Id === null) throw new BadRequestError(`a ${activityKey} period needs its db3Id`);
        if (!hasDb3Id && db3Id !== null) throw new BadRequestError(`a ${activityKey} period has no db3Id: give null`);
        if (!isCount(startedAt) || !isCount(endedAt) || !isCount(rewardEndedAt)) throw new BadRequestError("startedAt, endedAt and rewardEndedAt must be unix ms");
        if (!(startedAt < endedAt)) throw new BadRequestError("startedAt must be before endedAt");
        if (!(endedAt <= rewardEndedAt)) throw new BadRequestError("rewardEndedAt must not be before endedAt");
        return { activity_key: activityKey, db3_id: db3Id, started_at: BigInt(startedAt), ended_at: BigInt(endedAt), reward_ended_at: BigInt(rewardEndedAt) };
    }

    /** @param {CfgActivityPeriodsTable} period @param {number} now unix ms */
    static _activityPeriodSummary(period, now) {
        return {
            periodId: period.period_id, activityKey: period.activity_key, db3Id: period.db3_id, startedAt: Number(period.started_at), endedAt: Number(period.ended_at),
            rewardEndedAt: Number(period.reward_ended_at), isRunning: ActivityPeriod.isRunning(period, now), isRewardable: ActivityPeriod.isRewardable(period, now),
        };
    }

    /** the live chars whose name contains the text (any case) @param {string} nameText */
    async findCharsAsync(nameText) {
        return (await this._charRepo.selectCharsByNameContainingAsync(nameText)).map(row => ({ charId: row.id.toString(), name: row.char_name, classId: row.class_id, level: row.char_level, sn: row.sn }));
    }

    /** a live char @param {unknown} charIdText decimal */
    async charAsync(charIdText) {
        const char = await this._liveCharAsync(charIdText);
        const { sn } = await this._userRepo.selectUserAsync((await this._userRepo.selectUserCharAsync(char.id)).user_id);
        return { ...GmService._charSummary(char), exp: Number(char.exp), ap: char.ap, vocation: char.vocation, sn, createdAt: Number(char.created_at) };
    }

    /** every guild with its member count, by id @returns {Promise<{ guildId: string, name: string, level: number, memberCount: number }[]>} */
    async guildsAsync() {
        const guilds = [];
        for (const guild of await this._charRepo.selectGuildsAsync()) {
            const members = await this._charRepo.selectGuildMembersAsync(guild.id);
            guilds.push({ guildId: guild.id.toString(), name: guild.guild_name, level: guild.guild_level, memberCount: members.length });
        }
        return guilds;
    }

    /**
     * the guild a live char is in, with its rank and title; guild null = none
     * @param {unknown} charIdText decimal
     * @returns {Promise<{ charId: string, guild: { guildId: string, name: string } | null, rank: number | null, title: string | null }>}
     */
    async charGuildAsync(charIdText) {
        const char = await this._liveCharAsync(charIdText);
        const guild = await this._charRepo.selectGuildOfCharAsync(char.id);
        if (guild === null) return { charId: char.id.toString(), guild: null, rank: null, title: null };
        const member = (await this._charRepo.selectGuildMembersAsync(guild.id)).find(row => BigInt(row.char_id) === char.id);
        return { charId: char.id.toString(), guild: { guildId: guild.id.toString(), name: guild.guild_name }, rank: member.member_rank, title: member.member_title };
    }

    /**
     * a live char outside every guild joins a guild with a rank (GuildMembership.RANK) and a title, having given nothing yet; an
     * online char gets the join accepted notice and its guild at once, otherwise its client shows it from its next world load
     * @param {unknown} charIdText decimal
     * @param {{ guildId: string, rank: number, title: string }} request
     */
    async joinGuildAsync(charIdText, { guildId, rank, title }) {
        if (typeof guildId !== "string" || !DIGITS.test(guildId)) throw new BadRequestError("guildId must be digits");
        if (!GuildMembership.isRank(rank)) throw new BadRequestError(`rank must be one of ${Object.values(GuildMembership.RANK).join(", ")}`);
        if (typeof title !== "string") throw new BadRequestError("title must be text");
        const char = await this._liveCharAsync(charIdText);
        const guild = await this._charRepo.selectGuildAsync(BigInt(guildId));
        if (guild === null) throw new NotFoundError(`no guild ${guildId}`);
        const current = await this._charRepo.selectGuildOfCharAsync(char.id);
        if (current !== null) throw new ConflictError(`${char.char_name} is already in the guild ${current.guild_name}`);

        const trans = await this._db.beginAsync();
        try {
            await this._charRepo.insertGuildMemberAsync(trans, GuildMembership.newMember(char.id, guild.id, rank, title));
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        this._worldTopic.joinGuildOnline(characterIdHex(char.id), guild.id);
        const sn = GuildHandler.onlineSnOf(this._worldTopic, char.id);
        if (sn !== null) {
            const nowMs = this._runtime.nowUnixMs();
            const members = await GuildHandler.memberViewsAsync({ charRepo: this._charRepo, worldTopic: this._worldTopic }, guild.id, nowMs);
            const houseObjects = await this._charRepo.selectGuildHouseObjectsAsync(guild.id);
            const farmPlots = await this._charRepo.selectGuildFarmPlotsAsync(guild.id);
            const histories = await this._charRepo.selectGuildHistoriesAsync(guild.id, TagManager.GuildHistory.HISTORY_MAX);
            this._worldTopic.pushWorld(sn, [TagManager.NoticeBoardEntry.serialJoinAccepted()], String(TagManager.NoticeBoardEntry.ROUTED_TAG));
            this._worldTopic.session(sn).guildJoinPendingId = BigInt(guild.id);
            GuildHandler.pushGuildSnapshot(this._worldTopic, sn, { guild, members, houseObjects, histories, farmPlots, charId: char.id, nowMs });
        }
        return await this.charGuildAsync(charIdText);
    }

    /**
     * changes the given fields of a live char; the level stays one of the cfg's, the name stays free; a new vocation washes the
     * vocation skills and sets the new side's at their top rank (CharHandler.setVocationAsync), pushed to the char when online
     * @param {unknown} charIdText decimal
     * @param {{ name?: string, level?: number, exp?: number, ap?: number, vocation?: number }} request
     */
    async editCharAsync(charIdText, { name, level, exp, ap, vocation }) {
        if (name !== undefined && !isFilledText(name)) throw new BadRequestError("name must be text");
        if (level !== undefined && (!isCount(level) || !(await this._db3Repo.selectLevelExpsAsync()).some(row => row.char_level === level))) throw new BadRequestError(`no level ${level}`);
        if (exp !== undefined && !isCount(exp)) throw new BadRequestError("exp must be a count");
        if (ap !== undefined && !isCount(ap)) throw new BadRequestError("ap must be a count");
        if (vocation !== undefined && !VocationSwitch.VOCATIONS.includes(vocation)) throw new BadRequestError(`vocation must be one of ${VocationSwitch.VOCATIONS.join(", ")}`);
        const char = await this._liveCharAsync(charIdText);
        const isVocationSet = vocation !== undefined && vocation !== char.vocation;
        const vocationSkillRanks = isVocationSet ? await this._db3Repo.selectVocationSkillRanksAsync() : null;
        if (name !== undefined && name !== char.char_name) await this._checkCharNameFreeAsync(name);

        const trans = await this._db.beginAsync();
        try {
            if (isVocationSet) await CharHandler.setVocationAsync(trans, this._charRepo, char, vocation, vocationSkillRanks);
            await GmHandler.updateCharNameLevelExpApAsync(trans, this._charRepo, isVocationSet ? { ...char, vocation } : char, {
                charName: name ?? char.char_name, charLevel: level ?? char.char_level, exp: exp === undefined ? char.exp : BigInt(exp), ap: ap ?? char.ap,
            });
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        const sn = isVocationSet ? GuildHandler.onlineSnOf(this._worldTopic, char.id) : null;
        if (sn !== null) {
            const repos = { charRepo: this._charRepo, itemRepo: this._itemRepo, shareRepo: this._shareRepo, db3Repo: this._db3Repo, activityRepo: this._activityRepo };
            for (const { frames, tags } of await CharHandler.vocationSetAnswersAsync(repos, char.id, this._runtime.nowUnixMs())) this._worldTopic.pushWorld(sn, frames, tags);
        }
        return await this.charAsync(charIdText);
    }

    /** soft delete: the char leaves every list and keeps its name; the GM char stays, it sends the GM mails @param {unknown} charIdText decimal */
    async deleteCharAsync(charIdText) {
        const char = await this._liveCharAsync(charIdText);
        const [gmChar] = await this._userRepo.selectUserCharsAsync(GM_USER_ID);
        if (gmChar?.char_id === char.id) throw new ConflictError("the GM char cannot be deleted");
        const deletedAt = BigInt(this._runtime.nowUnixMs());

        const trans = await this._db.beginAsync();
        try {
            await this._charRepo.updateCharDeletedAtAsync(trans, char.id, deletedAt);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        return { charId: char.id.toString(), deletedAt: Number(deletedAt) };
    }

    /**
     * the base look items of a live char with every parameter (items.val), and the body value template of its class
     * @param {unknown} charIdText decimal
     */
    async baseItemsAsync(charIdText) {
        const char = await this._liveCharAsync(charIdText);
        const itemById = new Map((ItemRows.fromRows(await this._itemRepo.selectItemsAsync(BASE_PARTS.map(part => char[`base_${part}_item_id`])))).map(item => [item.id, item]));
        return {
            charId: char.id.toString(), classId: char.class_id, bodyTemplate: NewItem.bodyTemplateOf(char.class_id),
            items: BASE_PARTS.map(part => {
                const item = itemById.get(char[`base_${part}_item_id`]);
                return { part, itemId: item.id.toString(), category: item.category, val: item.val };
            }),
        };
    }

    /**
     * replaces the parameters of one base look item of a live char; no limits, only the types the look needs. A logged-in char
     * sees it at its next pick, as the other edits of the tables
     * @param {unknown} charIdText decimal
     * @param {unknown} itemIdText decimal
     * @param {{ val?: unknown }} request
     */
    async editBaseItemAsync(charIdText, itemIdText, { val }) {
        const char = await this._liveCharAsync(charIdText);
        const itemId = GmRequestIds.charIdOf(itemIdText);
        const part = BASE_PARTS.find(basePart => char[`base_${basePart}_item_id`] === itemId);
        if (part === undefined) throw new NotFoundError(`no base item ${itemIdText} on char ${charIdText}`);
        GmService._checkBaseVal(part, val);
        const item = ItemRows.fromRow(await this._itemRepo.selectItemAsync(itemId));

        const trans = await this._db.beginAsync();
        try {
            await this._itemRepo.updateItemAsync(trans, ItemRows.toRow({ ...item, val }));
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        return await this.baseItemsAsync(charIdText);
    }

    /**
     * the items a live char holds in place order (tab, then slot), each with its place, class, category, catalog name, quantity
     * and every parameter (items.val)
     * @param {unknown} charIdText decimal
     */
    async charItemsAsync(charIdText) {
        const char = await this._liveCharAsync(charIdText);
        return { charId: char.id.toString(), items: await this._heldItemsAsync(char.id) };
    }

    /**
     * replaces the parameters of one item a live char holds, as GmItemRules.editedValOf allows. A logged-in char sees it at its
     * next read of the tables, as the other edits
     * @param {unknown} charIdText decimal
     * @param {unknown} itemIdText decimal
     * @param {{ val?: unknown }} request
     */
    async editCharItemAsync(charIdText, itemIdText, { val }) {
        const char = await this._liveCharAsync(charIdText);
        const itemId = GmRequestIds.charIdOf(itemIdText);
        if (!(await this._holdsItemAsync(char.id, itemId))) throw new NotFoundError(`no item ${itemIdText} on char ${charIdText}`);
        const item = ItemRows.fromRow(await this._itemRepo.selectItemAsync(itemId));
        const editedVal = this._editedValOf(item, val);

        const trans = await this._db.beginAsync();
        try {
            await this._itemRepo.updateItemAsync(trans, ItemRows.toRow({ ...item, val: editedVal }));
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        return await this.charItemsAsync(charIdText);
    }

    /**
     * adds items made from mail-style forms to a live char's inventory, all or none, each bound as its is_bound says
     * @param {unknown} charIdText decimal
     * @param {{ items?: unknown }} request one { itemClass, quantity, is_bound, ...the fields of the kind's template } per item
     */
    async addCharItemsAsync(charIdText, { items }) {
        const char = await this._liveCharAsync(charIdText);
        if (!Array.isArray(items) || items.length === 0) throw new BadRequestError("items must be a list with an item");
        const rules = await this._itemRulesOfAsync(char);
        const grants = items.map(item => {
            const { catalogItem, row } = this._newItemOf(item, rules);
            const grant = ItemGrants.ofClass({ itemClass: catalogItem.item_class, quantity: row.val.quantity, isBound: row.val.is_bound }, catalogItem, catalogItem.equip);
            return { ...grant, val: row.val };
        });
        const now = BigInt(this._runtime.nowUnixMs());
        const added = await ItemHandler.addCharItemsAsync(this._itemRepo, { charId: char.id, classId: char.class_id, now, heldAfter: null }, grants);
        if (added.refusal !== null) throw new ConflictError("not enough room in the character's bags");

        const trans = await this._db.beginAsync();
        try {
            await added.writeAsync(trans);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        return await this.charItemsAsync(charIdText);
    }

    /**
     * deletes one item a live char holds (its items row, the chars_has_items row goes with it); a worn item stays, 409: an equipment
     * set would keep its id; the account gold (AccountGold) is money, not an item, and is never deleted, 409
     * @param {unknown} charIdText decimal
     * @param {unknown} itemIdText decimal
     */
    async deleteCharItemAsync(charIdText, itemIdText) {
        const char = await this._liveCharAsync(charIdText);
        const itemId = GmRequestIds.charIdOf(itemIdText);
        if (!(await this._holdsItemAsync(char.id, itemId))) throw new NotFoundError(`no item ${itemIdText} on char ${charIdText}`);
        if ((await this._wornItemIdsAsync(char)).has(itemId.toString())) throw new ConflictError(`item ${itemIdText} is worn, take it off first`);
        if ((await this._itemRepo.selectAccountGoldAsync(this._db, char.id)).id === itemId) throw new ConflictError(`item ${itemIdText} is the account gold, which is never deleted`);

        const trans = await this._db.beginAsync();
        try {
            await this._itemRepo.deleteItemAsync(trans, itemId);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        return { charId: char.id.toString(), itemId: itemId.toString(), deleted: true };
    }

    /**
     * the items of the account's shared storage (users_has_items, the account tabs) in place order (tab, then slot), each with
     * the fields of a char's held item
     * @param {string} sn
     */
    async sharedItemsAsync(sn) {
        const user = await this._userOfSnAsync(sn);
        const shared = ItemRows.fromRows(await this._itemRepo.selectSharedItemsAsync(user.id)).toSorted((a, b) => a.tab_no - b.tab_no || a.slot_idx - b.slot_idx);
        return { sn: user.sn, items: shared.map(item => this._placedItemEntryOf(item)) };
    }

    /**
     * replaces the parameters of one item of the account's shared storage, as GmItemRules.editedValOf allows (the char item edit);
     * a logged-in account sees it at its next read of the tables
     * @param {string} sn
     * @param {unknown} itemIdText decimal
     * @param {{ val?: unknown }} request
     */
    async editSharedItemAsync(sn, itemIdText, { val }) {
        const user = await this._userOfSnAsync(sn);
        const item = await this._sharedItemAsync(user, itemIdText);
        const editedVal = this._editedValOf(item, val);

        const trans = await this._db.beginAsync();
        try {
            await this._itemRepo.updateItemAsync(trans, ItemRows.toRow({ id: item.id, category: item.category, val: editedVal }));
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        return await this.sharedItemsAsync(sn);
    }

    /**
     * deletes one item of the account's shared storage (its items row, the users_has_items row goes with it); an item a char row
     * still names stays, 409
     * @param {string} sn
     * @param {unknown} itemIdText decimal
     */
    async deleteSharedItemAsync(sn, itemIdText) {
        const user = await this._userOfSnAsync(sn);
        const item = await this._sharedItemAsync(user, itemIdText);

        const trans = await this._db.beginAsync();
        try {
            await this._itemRepo.deleteItemAsync(trans, item.id);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            if (error?.code === "23503") throw new ConflictError(`item ${itemIdText} is still named by another row (${error.constraint}), take it off first`);
            throw error;
        }
        return { sn: user.sn, itemId: item.id.toString(), deleted: true };
    }

    /**
     * replaces the parameters of one attachment of a mail in either box, as GmItemRules.editedValOf allows (the char item edit); an
     * online owner gets its whole box again, as after sendMailAsync
     * @param {unknown} mailIdText decimal
     * @param {unknown} itemIdText decimal
     * @param {{ val?: unknown }} request
     * @returns {Promise<object>} the mail's summary
     */
    async editMailItemAsync(mailIdText, itemIdText, { val }) {
        const box = await this._mailBoxAsync(mailIdText);
        const item = await this._mailItemAsync(box, itemIdText);
        const editedVal = this._editedValOf(item, val);
        const owner = await this._mailOwnerAsync(box);

        const trans = await this._db.beginAsync();
        try {
            await this._itemRepo.updateItemAsync(trans, ItemRows.toRow({ id: item.id, category: item.category, val: editedVal }));
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        await this._pushMailboxAsync(owner);
        return await this._mailSummaryInBoxAsync(owner, box.mail_id);
    }

    /**
     * deletes one attachment of a mail in either box (its items row, the mails_has_items row goes with it). The last attachment of a
     * mail not yet received leaves the mail received, as a GM mail without items is sent. An online owner gets its whole box again
     * @param {unknown} mailIdText decimal
     * @param {unknown} itemIdText decimal
     * @returns {Promise<object>} the mail's summary
     */
    async deleteMailItemAsync(mailIdText, itemIdText) {
        const box = await this._mailBoxAsync(mailIdText);
        const item = await this._mailItemAsync(box, itemIdText);
        const owner = await this._mailOwnerAsync(box);
        const { mail, items } = await this._mailEntryInBoxAsync(owner, box.mail_id);
        const isLastAttachment = items.length === 1;

        const trans = await this._db.beginAsync();
        try {
            await this._itemRepo.deleteItemAsync(trans, item.id);
            if (isLastAttachment && !mail.is_received) await this._charRepo.updateMailTakenAsync(trans, { id: mail.id, is_read: mail.is_read, is_received: true });
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        await this._pushMailboxAsync(owner);
        return await this._mailSummaryInBoxAsync(owner, box.mail_id);
    }

    /**
     * deletes a mail of either box with its attachments (their items rows, then the mail; its box row goes with it); an online owner
     * gets its whole box again
     * @param {unknown} mailIdText decimal
     */
    async deleteMailAsync(mailIdText) {
        const box = await this._mailBoxAsync(mailIdText);
        const owner = await this._mailOwnerAsync(box);
        const attachments = await this._itemRepo.selectMailAttachmentsAsync([box.mail_id]);

        const trans = await this._db.beginAsync();
        try {
            for (const attachment of attachments) await this._itemRepo.deleteItemAsync(trans, attachment.id);
            await this._charRepo.deleteMailAsync(trans, box.mail_id);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        await this._pushMailboxAsync(owner);
        return { mailId: box.mail_id.toString(), deleted: true };
    }

    /**
     * the first 100 catalog classes in a category (all when none) whose key or name contains the text (any case), in db3 order, with
     * what the mail form needs; any class matches an empty text. A class without a game text has an empty name
     * @param {string} query
     * @param {string | null} category exact ItemClassInfo.Category, null = every category
     */
    findItemClasses(query, category) {
        const text = query.toLowerCase();
        const inCategory = category === null || category === "";
        return this.selectItemClasses()
            .filter(itemClass => (inCategory || itemClass.category === category) && (itemClass.item_class.toLowerCase().includes(text) || (itemClass.name ?? "").toLowerCase().includes(text)))
            .slice(0, ITEM_SEARCH_LIMIT)
            .map(itemClass => ({
                itemClass: itemClass.item_class, name: itemClass.name ?? "", category: itemClass.category, maxStack: itemClass.max_stack, kind: NewItem.kindOf(itemClass), defaults: NewItem.defaultsOf(itemClass),
                defaultColours: NewItem.defaultColoursOf(itemClass), limits: this._itemRules.limitsOf(itemClass),
            }));
    }

    /**
     * what the GM page needs: classes, item kinds, field templates, the char-creation template per class; with a class id also the
     * body value template of that class
     * @param {string | null} classIdText
     */
    async metaAsync(classIdText) {
        const baseLookRows = await CharHandler.classBaseLooksAsync(this._db3Repo);
        const bodyColorRows = await this._db3Repo.selectNewCharBodyColorsAsync();
        const classes = this._gmText.selectCharClasses().map(charClass => ({ classId: charClass.class_id, classKey: charClass.class_key, name: charClass.name ?? "" }));
        const meta = {
            classes,
            categories: [...new Set(this.selectItemClasses().map(itemClass => itemClass.category))],
            itemsPerMail: NewItem.itemsPerMail,
            itemKinds: NewItem.kinds,
            fieldTemplates: NewItem.fieldTemplates,
            itemRules: this._itemRules.choices(),
            charTemplates: NewCharacterDefaults.classIds(baseLookRows).map(classId => NewCharacterDefaults.templateOf(classId, baseLookRows, bodyColorRows)),
            charGrants: CHAR_GRANTS,
            emotions: await this._emotionChoicesAsync(),
            hotSpringPowders: await this._hotSpringPowderChoicesAsync(),
            guildRanks: Object.entries(GuildMembership.RANK).map(([key, rank]) => ({ key, rank })),
            activityKeys: ActivityManager.PERIOD_KEYS,
        };
        if (classIdText === null) return meta;
        const classId = Number(classIdText);
        if (!classes.some(charClass => charClass.classId === classId)) throw new BadRequestError(`no class ${classIdText}`);
        return { ...meta, bodyTemplate: NewItem.bodyTemplateOf(classId) };
    }

    /** the char's mailbox newest first @param {unknown} charIdText decimal */
    async charMailsAsync(charIdText) {
        const char = await this._liveCharAsync(charIdText);
        return (await MailHandler.charMailsAsync(this._charRepo, this._itemRepo, char.id)).map(entry => this._mailSummaryOf(entry));
    }

    /** the account's mailbox newest first @param {string} sn */
    async accountMailsAsync(sn) {
        const user = await this._userRepo.selectUserBySnAsync(sn);
        if (user === null) throw new NotFoundError(`no sn ${sn}`);
        return (await MailHandler.userMailsAsync(this._userRepo, this._itemRepo, user.id)).map(entry => this._mailSummaryOf(entry));
    }

    /**
     * a mail from the GM char (user 1) with items made from their template forms, received from the start without items; to the
     * char's box (charId) or the account's box (sn, its first char's class makes the items)
     * @param {{ charId?: unknown, sn?: unknown, title: unknown, content: unknown, items: unknown, expiresAt: unknown }} request expiresAt unix ms, null = never
     * @returns {Promise<{ mailId: string }>}
     */
    async sendMailAsync({ charId, sn, title, content, items, expiresAt }) {
        if ((charId === undefined) === (sn === undefined)) throw new BadRequestError("give charId or sn");
        if (typeof title !== "string" || title.trim() === "") throw new BadRequestError("title is required");
        if (typeof content !== "string") throw new BadRequestError("content must be text");
        if (!Array.isArray(items)) throw new BadRequestError("items must be a list");
        if (expiresAt !== null && !Number.isSafeInteger(expiresAt)) throw new BadRequestError("expiresAt must be unix ms");
        if (items.length > NewItem.itemsPerMail) throw new BadRequestError(`at most ${NewItem.itemsPerMail} items in a mail`);
        const user = sn === undefined ? null : await this._userRepo.selectUserBySnAsync(typeof sn === "string" ? sn : "");
        if (sn !== undefined && user === null) throw new NotFoundError(`no sn ${sn}`);
        const receiver = user === null ? await this._liveCharAsync(charId) : await this._firstLiveCharAsync(user.id);
        if (receiver === null) throw new ConflictError(`sn ${sn} has no character`);
        const rules = await this._itemRulesOfAsync(receiver);
        const itemRows = items.map(item => this._newItemOf(item, rules).row);
        const [gmChar] = await this._userRepo.selectUserCharsAsync(GM_USER_ID);
        if (gmChar === undefined) throw new Error("the GM char is missing");
        const mail = {
            mail_type: MailType.GM, from_char_id: gmChar.char_id, mail_title: title, mail_body: content, charge_gold: 0, sent_at: BigInt(this._runtime.nowUnixMs()),
            expires_at: expiresAt === null ? null : BigInt(expiresAt), is_read: false, is_received: itemRows.length === 0,
        };
        const trans = await this._db.beginAsync();
        let stored;
        try {
            stored = user === null
                ? await UserHandler.sendMailAsync(trans, this._charRepo, this._itemRepo, receiver.id, mail, itemRows)
                : await sendUserMailAsync(trans, this._charRepo, this._userRepo, this._itemRepo, user.id, mail, itemRows);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        if (user !== null) await this._pushUserMailsAsync(user);
        else await this._pushCharMailsAsync(receiver);
        return { mailId: stored.id.toString() };
    }

    /**
     * a village chat line from a char to every player of the village location it stands in, in the given channel; the sender need
     * not be online (a passer-by stands too)
     * @param {{ charId: unknown, channel: unknown, message: unknown }} request
     * @returns {Promise<{ receivers: number }>}
     */
    async sayAsync({ charId, channel, message }) {
        const sender = await this._liveCharAsync(charId);
        const target = GmService._channelOf(channel);
        const text = GmService._chatText(message);
        const location = this._standingLocationIn(sender, target);
        const receivers = await VillageHandler.sayAsync({ charRepo: this._charRepo, userRepo: this._userRepo, villageTopic: this._villageTopic }, sender.id, location, text, TagManager.Say.WORD);
        return { receivers };
    }

    /**
     * a whisper from a char to an online char; the sender need not be online
     * @param {{ charId: unknown, targetCharId: unknown, message: unknown }} request
     * @returns {Promise<{ receivers: number }>}
     */
    async whisperAsync({ charId, targetCharId, message }) {
        const sender = await this._liveCharAsync(charId);
        const target = await this._liveCharAsync(targetCharId);
        const targetSn = this._worldTopic.snOfChar(characterIdHex(target.id));
        if (targetSn === null) throw new ConflictError(`char ${target.char_name} is not online`);
        await VillageHandler.whisperAsync({ charRepo: this._charRepo, userRepo: this._userRepo, worldTopic: this._worldTopic }, sender.id, targetSn, GmService._chatText(message), TagManager.Whisper.WORD);
        return { receivers: 1 };
    }

    /**
     * a channel megaphone line from a char to every picked char in a village channel, no item used
     * @param {{ charId: unknown, channel: unknown, message: unknown }} request
     * @returns {Promise<{ receivers: number }>}
     */
    async channelMegaphoneAsync({ charId, channel, message }) {
        const target = GmService._channelOf(channel);
        const megaphoneLine = await this._megaphoneLineAsync(charId, message, MEGAPHONE.isChannel);
        return { receivers: this._worldTopic.pushWorldChannel(target, null, megaphoneLine.frames, megaphoneLine.label) };
    }

    /**
     * a server megaphone line from a char to every picked char, no item used
     * @param {{ charId: unknown, message: unknown }} request
     * @returns {Promise<{ receivers: number }>}
     */
    async worldMegaphoneAsync({ charId, message }) {
        const megaphoneLine = await this._megaphoneLineAsync(charId, message, MEGAPHONE.isServer);
        return { receivers: this._worldTopic.pushWorldAll(megaphoneLine.frames, megaphoneLine.label) };
    }

    /**
     * a system notice of the GM's own text to every picked char: one SystemMessage of the telepathy notice kind, the text as the
     * message with no arguments
     * @param {{ text: unknown }} request
     * @returns {Promise<{ receivers: number }>}
     */
    async systemNoticeAsync({ text }) {
        const SystemMessage = TagManager.SystemMessage;
        const notice = SystemMessage.serialize(GmService._systemNoticeText(text), [], SystemMessage.TELEPATHY_NOTICE_KIND);
        return { receivers: this._worldTopic.pushWorldAll([notice], String(TagManager.tagOf(SystemMessage))) };
    }

    async _megaphoneLineAsync(charId, message, isChannel) {
        const sender = await this._liveCharAsync(charId);
        return await VillageHandler.megaphoneLineAsync({ charRepo: this._charRepo, userRepo: this._userRepo }, sender.id, isChannel, GmService._chatText(message), TagManager.Megaphone.WORD);
    }

    /**
     * a test push to an online char's world lane, to see which candidate opens its emotion window (GmEmotionTriggerCandidates); no game
     * flow sends it. ConflictError when the char is not online
     * @param {string} charIdText decimal @param {{ candidate: unknown }} request
     * @returns {Promise<{ charId: string, candidate: string }>}
     */
    async emotionTriggerAsync(charIdText, { candidate }) {
        const { BattlePass } = TagManager;
        const { CANDIDATE, BATTLE_PASS_RECORD } = GmEmotionTriggerCandidates;
        if (!GmEmotionTriggerCandidates.isCandidate(candidate)) throw new BadRequestError(`candidate must be one of ${Object.values(CANDIDATE).join(", ")}`);
        const char = await this._liveCharAsync(charIdText);
        const sn = this._worldTopic.snOfChar(characterIdHex(char.id));
        if (sn === null) throw new ConflictError(`char ${char.char_name} is not online`);
        const framesOfCandidate = {
            [CANDIDATE.BATTLE_PASS_RECORD]: () => ({ frame: BattlePass.serialRecord(TagManager.tagOf(BattlePass), BATTLE_PASS_RECORD), code: TagManager.tagOf(BattlePass) }),
        };
        const { frame, code } = framesOfCandidate[candidate]();

        this._worldTopic.pushWorld(sn, [frame], `GM ${code}`);
        return { charId: charIdText, candidate };
    }

    /**
     * the GM revives the online char named targetName with a guild feather in the name of the char named casterName: no feather used, no
     * battle check
     * @param {{ casterName: string, targetName: string, featherClass: string }} revive
     * @returns {Promise<{ casterName: string, targetName: string, featherClass: string }>}
     */
    async reviveByGuildFeatherAsync({ casterName, targetName, featherClass }) {
        if (!ReviveEffectsModel.isGuildFeather(featherClass)) throw new BadRequestError(`featherClass must be ${ReviveEffectsModel.GUILD_ADVANCED_FEATHER} or ${ReviveEffectsModel.GUILD_HIGHEST_FEATHER}`);
        if (typeof casterName !== "string" || casterName === "") throw new BadRequestError("casterName is required");
        if (typeof targetName !== "string" || targetName === "") throw new BadRequestError("targetName is required");
        const caster = (await this._charRepo.selectCharsByNameContainingAsync(casterName)).find(row => row.char_name === casterName);
        if (caster === undefined) throw new BadRequestError(`no char is named ${casterName}`);
        const target = (await this._charRepo.selectCharsByNameContainingAsync(targetName)).find(row => row.char_name === targetName);
        if (target === undefined) throw new BadRequestError(`no char is named ${targetName}`);
        if (this._worldTopic.snOfChar(characterIdHex(target.id)) === null) throw new ConflictError(`char ${targetName} is not online`);
        this._battleService.reviveByGuildFeather(characterIdHex(target.id), characterIdHex(caster.id), featherClass);
        return { casterName, targetName, featherClass };
    }

    /**
     * a char's emote to every player of the village location it stands in, in the given channel, as a client sends it: the emote text (when it has one), the voice of a
     * voice emotion; the row of the char's class, else the one for every class
     * @param {{ charId: unknown, channel: unknown, emotionId: unknown }} request
     * @returns {Promise<{ receivers: number, text: string | null, voice: string | null }>}
     */
    // TODO: the motion of an animated emotion (a client sends with motionA / motionB, the emotion's animation index in the
    // class model) is not sent; the GM page has no emote section until it is
    async emoteAsync({ charId, channel, emotionId }) {
        const target = GmService._channelOf(channel);
        if (!Number.isSafeInteger(emotionId)) throw new BadRequestError("emotionId must be a whole number");
        const sender = await this._liveCharAsync(charId);
        const classKey = this._gmText.selectCharClasses().find(charClass => charClass.class_id === sender.class_id)?.class_key ?? "";
        const rows = (await this._db3Repo.selectEmotionSequencesAsync()).filter(row => row.emotion_id === emotionId);
        const row = rows.find(each => each.required_class_key === classKey) ?? rows.find(each => each.required_class_key === "") ?? null;
        if (row === null) throw new NotFoundError(`no emotion ${emotionId} for class ${classKey}`);
        const emotion = { emotionId, sequence: row.emotion_sequence };
        const text = Emotes.textOf(emotion, sender.char_name, this._gmText.selectTextByToken());
        const voice = Emotes.isVoice(row.emotion_sequence) ? row.emotion_sequence : null;
        if (text === null && voice === null) throw new BadRequestError(`emotion ${emotionId} has no text or voice to send`);
        const EmotionText = TagManager.EmotionText;
        const Voice = TagManager.Voice;
        const charIdHex = characterIdHex(sender.id);
        const frames = [...(text === null ? [] : [EmotionText.serialize(sender.char_name, text)]), ...(voice === null ? [] : [Voice.serialize(charIdHex, voice)])];
        const label = ["GM", ...(text === null ? [] : [TagManager.tagOf(EmotionText)]), ...(voice === null ? [] : [TagManager.tagOf(Voice)])].join(" ");
        return { receivers: this._villageTopic.broadcastToLocation(this._standingLocationIn(sender, target), frames, label, true), text, voice };
    }

    /**
     * a char pours a hot spring powder into a spring of a village channel, as a client's 551 does without the item: the powder over the
     * one there, 550 of it to every player of the village location the char stands in, in that channel; the char need not be online
     * @param {{ charId: unknown, channel: unknown, itemClass: unknown }} request
     * @returns {Promise<{ receivers: number, endsAt: number }>}
     */
    async pourHotSpringAsync({ charId, channel, itemClass }) {
        const channelText = GmService._channelOf(channel);
        const target = Number(channelText);
        const owner = await this._liveCharAsync(charId);
        const potion = (await this._db3Repo.selectHotSpringPotionsAsync()).find(row => row.item_class_key === itemClass);
        if (potion === undefined) throw new NotFoundError(`no hot spring powder ${itemClass}`);
        const location = this._standingLocationIn(owner, channelText);
        const powder = HotSpringPour.powderOf(potion, { channel: target, town: HotSpringPour.TOWN, ownerName: owner.char_name, now: this._runtime.nowUnixMs() });
        return { receivers: VillageHandler.pour({ hotSpringTopic: this._hotSpringTopic, villageTopic: this._villageTopic, worldTopic: this._worldTopic }, potion, powder, location, "GM"), endsAt: powder.ends_at };
    }

    // the powders the GM page offers: every HotSpringPotionInfo item class with its name
    async _hotSpringPowderChoicesAsync() {
        return (await this._db3Repo.selectHotSpringPotionsAsync()).map(potion => ({
            itemClass: potion.item_class_key, name: this._itemClassByKey.get(potion.item_class_key)?.name ?? "", effectLevel: potion.effect_level,
            bathTimeSec: potion.bath_time_sec,
        }));
    }

    // the emotions the GM page offers: one per emotion and class with an emote text or a voice
    async _emotionChoicesAsync() {
        const textByToken = this._gmText.selectTextByToken();
        return (await this._db3Repo.selectEmotionSequencesAsync())
            .filter(row => Emotes.isVoice(row.emotion_sequence) || textByToken.has(Emotes.textKeyOf(row.emotion_id)))
            .map(row => ({
                emotionId: row.emotion_id, sequence: row.emotion_sequence, requiredClass: row.required_class_key, requiredItem: row.required_item_class_key,
                name: textByToken.get(row.chat_command.toUpperCase()) ?? row.chat_command, isVoice: Emotes.isVoice(row.emotion_sequence),
            }));
    }

    static _chatText(message) {
        if (!isFilledText(message)) throw new BadRequestError("message is required");
        return message;
    }

    static _systemNoticeText(text) {
        if (!isFilledText(text)) throw new BadRequestError("text is required");
        if (Buffer.byteLength(text, "utf8") >= SYSTEM_NOTICE_BUFFER_BYTES) throw new BadRequestError(`text must be under ${SYSTEM_NOTICE_BUFFER_BYTES} UTF-8 bytes`);
        return text;
    }

    /** @param {CharsTable} char @param {string} channel decimal text @returns {string} */
    _standingLocationIn(char, channel) {
        const location = this._villageTopic.locationOfChar(characterIdHex(char.id));
        if (location === null || VillageTopic.channelOfLocation(location) !== channel) throw new ConflictError(`char ${char.char_name} stands in no village location of channel ${channel}`);
        return location;
    }

    static _channelOf(channel) {
        const text = typeof channel === "number" && Number.isSafeInteger(channel) ? String(channel) : channel;
        if (typeof text !== "string" || !DIGITS.test(text)) throw new BadRequestError("channel must be a decimal number");
        return BigInt(text).toString();
    }

    /** @param {CharsTable} char */
    async _pushCharMailsAsync(char) {
        const sn = this._worldTopic.snOfChar(characterIdHex(char.id));
        if (sn === null) return;
        const CharMails = TagManager.CharMails;
        const entries = await MailHandler.charMailsAsync(this._charRepo, this._itemRepo, char.id);
        this._worldTopic.pushWorld(sn, [CharMails.serialize(entries, char.char_name, this._runtime.nowUnixMs())], String(TagManager.tagOf(CharMails)));
    }

    async _pushUserMailsAsync(user) {
        if ((this._worldTopic.session(user.sn)?.charId ?? null) === null) return;
        const UserMails = TagManager.UserMails;
        const entries = await MailHandler.userMailsAsync(this._userRepo, this._itemRepo, user.id);
        this._worldTopic.pushWorld(user.sn, [UserMails.serialize(entries, this._runtime.nowUnixMs())], String(TagManager.tagOf(UserMails)));
    }

    /** @param {number} userId @returns {Promise<CharsTable | null>} */
    async _firstLiveCharAsync(userId) {
        const charIds = (await this._userRepo.selectUserCharsAsync(userId)).map(userChar => userChar.char_id);
        const charById = new Map((CharacterRows.fromRows(await this._charRepo.selectCharsAsync(charIds))).map(char => [char.id, char]));
        return charIds.map(charId => charById.get(charId)).find(char => char !== undefined) ?? null;
    }

    /** a mail with each attachment's fields as a held item's, without the place @param {MailboxEntry} entry */
    _mailSummaryOf({ mail, items }) {
        return {
            mailId: mail.id.toString(), mailType: mail.mail_type, title: mail.mail_title, content: mail.mail_body, sentAt: Number(mail.sent_at), isRead: mail.is_read, isReceived: mail.is_received,
            items: ItemRows.fromRows(items).map(item => this._itemEntryOf(item)),
        };
    }

    /** the box of a mail @param {unknown} mailIdText decimal @returns {Promise<MailBoxTable>} */
    async _mailBoxAsync(mailIdText) {
        const box = await this._charRepo.selectMailBoxAsync(GmRequestIds.mailIdOf(mailIdText));
        if (box === null) throw new NotFoundError(`no mail ${mailIdText}`);
        if (box.char_id === null && box.user_id === null) throw new ConflictError(`mail ${mailIdText} is in no mailbox`);
        return box;
    }

    /** an attachment of the mail @param {MailBoxTable} box @param {unknown} itemIdText decimal */
    async _mailItemAsync(box, itemIdText) {
        const itemId = GmRequestIds.itemIdOf(itemIdText);
        const item = ItemRows.fromRows(await this._itemRepo.selectMailAttachmentsAsync([box.mail_id])).find(attachment => attachment.id === itemId);
        if (item === undefined) throw new NotFoundError(`no item ${itemIdText} on mail ${box.mail_id}`);
        return item;
    }

    /**
     * whose box the mail is in: an account (user) or a char (charId; char = null when it is no longer live, its box stays)
     * @param {MailBoxTable} box
     * @returns {Promise<{ user: object | null, charId: bigint | null, char: CharsTable | null }>}
     */
    async _mailOwnerAsync(box) {
        if (box.user_id !== null) return { user: await this._userRepo.selectUserAsync(box.user_id), charId: null, char: null };
        return { user: null, charId: box.char_id, char: CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, box.char_id)) };
    }

    async _mailboxEntriesAsync(owner) {
        return owner.user !== null
            ? await MailHandler.userMailsAsync(this._userRepo, this._itemRepo, owner.user.id)
            : await MailHandler.charMailsAsync(this._charRepo, this._itemRepo, owner.charId);
    }

    /** @returns {Promise<MailboxEntry>} */
    async _mailEntryInBoxAsync(owner, mailId) {
        const entry = (await this._mailboxEntriesAsync(owner)).find(each => each.mail.id === mailId);
        if (entry === undefined) throw new NotFoundError(`no mail ${mailId} in its box`);
        return entry;
    }

    async _mailSummaryInBoxAsync(owner, mailId) {
        return this._mailSummaryOf(await this._mailEntryInBoxAsync(owner, mailId));
    }

    // the owner's whole box to it when online, as sendMailAsync does
    async _pushMailboxAsync(owner) {
        if (owner.user !== null) await this._pushUserMailsAsync(owner.user);
        else if (owner.char !== null) await this._pushCharMailsAsync(owner.char);
    }

    /** @param {string} sn */
    async _userOfSnAsync(sn) {
        const user = await this._userRepo.selectUserBySnAsync(sn);
        if (user === null) throw new NotFoundError(`no sn ${sn}`);
        return user;
    }

    /** an item of the account's shared storage @param {{ id: number, sn: string }} user @param {unknown} itemIdText decimal */
    async _sharedItemAsync(user, itemIdText) {
        const itemId = GmRequestIds.itemIdOf(itemIdText);
        const item = ItemRows.fromRows(await this._itemRepo.selectSharedItemsAsync(user.id)).find(shared => shared.id === itemId);
        if (item === undefined) throw new NotFoundError(`no item ${itemIdText} in the shared storage of sn ${user.sn}`);
        return item;
    }

    /** the val a GM edit of a stored item writes (GmItemRules.editedValOf) @param {{ id: bigint, val: object }} item @param {unknown} val */
    _editedValOf(item, val) {
        const catalogItem = this.selectItemClass(item.val.item_class_key ?? "");
        if (catalogItem === null) throw new ConflictError(`item ${item.id}: its class ${item.val.item_class_key} is not in the catalog, the GM cannot edit it`);
        return this._itemRules.editedValOf(catalogItem, item.val, val, this._runtime.nowUnixMs());
    }

    async _itemRulesOfAsync(char) {
        return { receiverClassId: char.class_id, enhanceStats: await this._db3Repo.selectEnhanceStatsAsync() };
    }

    // an item of a request: { itemClass, ...form } -> its catalog class and items row
    _newItemOf(item, rules) {
        if (item === null || typeof item !== "object") throw new BadRequestError("an item needs itemClass");
        const { itemClass, ...form } = item;
        const catalogItem = this.selectItemClass(itemClass);
        if (catalogItem === null) throw new BadRequestError(`unknown item class ${itemClass}`);
        const row = NewItem.rowOf(catalogItem, form, rules);
        this._itemRules.checkNewVal(catalogItem, row.val, this._runtime.nowUnixMs());
        return { catalogItem, row };
    }

    /** the items a char holds, in place order, with their place, class, category, catalog name, quantity and val @param {bigint} charId */
    async _heldItemsAsync(charId) {
        return ItemRows.fromRows(await this._itemRepo.selectHeldItemsAsync(charId)).map(item => this._placedItemEntryOf(item));
    }

    /** an item with its place (tab, slot) @param {{ id: bigint, category: string, val: object, tab_no: number, slot_idx: number | null }} item */
    _placedItemEntryOf(item) {
        const { itemId, ...entry } = this._itemEntryOf(item);
        return { itemId, tabNo: item.tab_no, slotIdx: item.slot_idx, ...entry };
    }

    /** an item with its class, category, catalog name, quantity, val, kind and the class's limits @param {{ id: bigint, category: string, val: object }} item */
    _itemEntryOf(item) {
        const catalogItem = this.selectItemClass(item.val.item_class_key ?? "");
        return {
            itemId: item.id.toString(), category: item.category,
            itemClass: item.val.item_class_key ?? "", name: catalogItem?.name ?? "", quantity: item.val.quantity ?? 1, val: item.val,
            kind: catalogItem === null ? null : NewItem.kindOf(catalogItem), limits: catalogItem === null ? null : this._itemRules.limitsOf(catalogItem),
        };
    }

    /** whether the char holds the item (a chars_has_items row) @param {bigint} charId @param {bigint} itemId */
    async _holdsItemAsync(charId, itemId) {
        return (await this._itemRepo.selectCharItemsAsync(charId)).some(charItem => charItem.item_id === itemId);
    }

    /** the items a char wears in any of its equipment sets, and on the parts kept on the char row, as decimal text @param {CharsTable} char */
    async _wornItemIdsAsync(char) {
        const equipSets = await this._charRepo.selectCharEquipSetItemIdsAsync(char.id);
        const wornOf = equipSet => EquipPart.names.map(name => (EquipPart.setNames.includes(name) ? equipSet : char)[`${name}_item_id`]);
        return new Set(equipSets.flatMap(wornOf).filter(itemId => itemId !== null && itemId !== undefined).map(String));
    }

    static _checkBaseVal(part, val) {
        if (val === null || typeof val !== "object" || Array.isArray(val)) throw new BadRequestError("val must be a JSON object");
        if (part === "body") {
            if (!BODY_COLOUR_KEYS.every(key => isCount(val[key]))) throw new BadRequestError(`${BODY_COLOUR_KEYS.join(", ")} must be colour ints`);
            if (!isNumberMap(val.body_shape) || !Number.isFinite(val.body_shape.height)) throw new BadRequestError("body_shape must hold numbers, height included");
            return;
        }
        if (!Number.isSafeInteger(val.look)) throw new BadRequestError("look must be an int");
        if (!isColourSets(val.color_sets)) throw new BadRequestError("color_sets must be lists of colour ints");
        if (!isCount(val.color_set_idx) || val.color_set_idx >= val.color_sets.length) throw new BadRequestError("color_set_idx must point at a colour set");
    }

    static _charSummary(char) {
        return { charId: char.id.toString(), name: char.char_name, classId: char.class_id, level: char.char_level };
    }

    async _checkNewCharAsync({ name, classId }) {
        const { REFUSAL } = CharHandler;
        const refusal = await CharHandler.refusalOfAsync(this._charRepo, this._db3Repo, { name, classId });
        if (refusal === REFUSAL.NO_NAME) throw new BadRequestError("char name is required");
        if (refusal === REFUSAL.NO_TEMPLATE) throw new BadRequestError(`class ${classId} has no char template`);
        if (refusal === REFUSAL.NAME_TAKEN) throw new ConflictError(`char name ${name} is taken`);
    }

    async _checkCharNameFreeAsync(name) {
        if (await this._charRepo.selectNameExistsAsync(name)) throw new ConflictError(`char name ${name} is taken`);
    }

    async _liveCharAsync(charIdText) {
        const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, GmRequestIds.charIdOf(charIdText)));
        if (char === null) throw new NotFoundError(`no char ${charIdText}`);
        return char;
    }
}

/**
 * a mail in the account's mailbox with its attachments, as sendMailAsync
 * @param {Trans} trans @param {CharRepo} charRepo @param {UserRepo} userRepo @param {ItemRepo} itemRepo @param {number} toUserId
 * @param {MailsTable} mail @param {ItemsTable[]} items new rows, ids left undefined
 * @returns {Promise<MailsTable>} the stored mail
 */
export async function sendUserMailAsync(trans, charRepo, userRepo, itemRepo, toUserId, mail, items) {
    const stored = await charRepo.insertMailAsync(trans, mail);
    await userRepo.insertUserMailAsync(trans, { mail_id: stored.id, user_id: toUserId });
    await UserHandler.attachMailItemsAsync(trans, charRepo, itemRepo, stored, items);
    return stored;
}
