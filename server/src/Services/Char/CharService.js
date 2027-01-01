import { CharHandler } from "../../Handlers/CharHandler.js";
import { DressPoints } from "../../Models/Dress/DressPoints.js";
import { MailHandler } from "../../Handlers/MailHandler.js";
import { DialogHandler } from "../../Handlers/DialogHandler.js";
import { UserHandler } from "../../Handlers/UserHandler.js";
import { GuildHandler } from "../../Handlers/GuildHandler.js";
import { GuildFarm } from "../../Models/Guild/GuildFarm.js";
import { WorldTopic } from "../../Topics/World/WorldTopic.js";
/** @import { SuicideSquadStep } from "../../Models/Tags/SuicideSquadSteps.js" */
import { PartyHandler } from "../../Handlers/PartyHandler.js";
import { ActivityPeriodHandler } from "../../Handlers/ActivityPeriodHandler.js";
import { EventHandler } from "../../Handlers/EventHandler.js";
import { OnTimeEvents } from "../../Models/Activity/OnTimeEvents.js";
import { EventNotifyBoard } from "../../Models/Activity/EventNotifyBoard.js";
import { ActivityManager } from "../../Models/Activity/ActivityManager.js";
import { VendingBattleActivity } from "../../Models/Activity/Battle/VendingBattleActivity.js";
import { AttendanceRaceBattleActivity } from "../../Models/Activity/Battle/AttendanceRaceBattleActivity.js";
import { CharLoggedInEv } from "../Sch/Evs/CharLoggedInEv.js";
import { FeedingBattleActivity } from "../../Models/Activity/Battle/FeedingBattleActivity.js";
import { BattlePassBattleActivity } from "../../Models/Activity/Battle/BattlePassBattleActivity.js";
/** @import { EventRepo } from "../../Repos/Event/EventRepo.js" */
/** @import { Db3Repo } from "../../Repos/Db3/Db3Repo.js" */
/** @import { FoodTable } from "../../Repos/Db3/Tables/FoodTable.js" */
/** @import { CharRepo } from "../../Repos/Char/CharRepo.js" */
/** @import { DressCartRequests } from "../../Models/Char/DressCartRequests.js" */
/** @import { ActivityRepo } from "../../Repos/Activity/ActivityRepo.js" */
import { EquipPart } from "../../Models/Names.js";
/** @import { Trans } from "../../Repos/Db/Db.js" */
/** @import { ItemRepo } from "../../Repos/Item/ItemRepo.js" */
/** @import { GainedItem } from "../../Models/Item/GainedItems.js" */
/** @import { InventoryRowTable } from "../../Repos/Item/Tables/InventoryRowTable.js" */
import { CharacterRows } from "../../Models/Char/CharacterRows.js";
import { ItemRows } from "../../Models/Item/ItemRows.js";
import { CraftPayment } from "../../Models/Item/CraftPayment.js";
import { CharSettingsModel } from "../../Models/Settings/CharSettingsModel.js";
import { HeroPathModel } from "../../Models/Story/HeroPathModel.js";
import { CharSkillsModel } from "../../Models/Char/CharSkillsModel.js";
import { CharLookModel } from "../../Models/Char/CharLookModel.js";
import { TagManager } from "../../Models/TagManager.js";
import { OrderedOutfitSlots } from "../../Models/Dress/OrderedOutfitSlots.js";
import { OutfitPartItemVal } from "../../Models/Dress/OutfitPartItemVal.js";
import { OutfitRequests } from "../../Models/Dress/OutfitRequests.js";
import { OutfitSlotSelect } from "../../Models/Dress/OutfitSlotSelect.js";
import { DressSkillReward } from "../../Models/Dress/DressSkillReward.js";
import { CustomizePurchase } from "../../Models/Char/CustomizePurchase.js";
import { ItemOnItemUse } from "../../Models/Item/ItemOnItemUse.js";
import { BuffTicket } from "../../Models/Item/BuffTicket.js";
/** @import { CustomizeRequests } from "../../Models/Char/CustomizeRequests.js" */
import { GainedItems } from "../../Models/Item/GainedItems.js";
import { CraftedWeaponAbility } from "../../Models/Item/CraftedWeaponAbility.js";
import { GivenEquipmentColours } from "../../Models/Item/GivenEquipmentColours.js";
import { ItemKey } from "../../Models/Item/ItemKey.js";
import { GlossItem } from "../../Models/Item/GlossItem.js";
import { ExpiredItems } from "../../Models/Item/ExpiredItems.js";
import { SelectGachaDraw } from "../../Models/Item/SelectGachaDraw.js";
import { TutorialGuideBoard } from "../../Models/Char/TutorialGuideBoard.js";
import { ShortcutStorylines } from "../../Models/Char/ShortcutStorylines.js";
import { GearTuningRequests } from "../../Models/Item/GearTuningRequests.js";
import { ItemEnchant } from "../../Models/Item/ItemEnchant.js";
import { SpiritInjection } from "../../Models/Item/SpiritInjection.js";
import { GearSelectSlots } from "../../Models/Item/GearSelectSlots.js";
import { BraceletGems } from "../../Models/Item/BraceletGems.js";
import { ItemTuning } from "../../Models/Item/ItemTuning.js";
import { ItemTuningRequests } from "../../Models/Item/ItemTuningRequests.js";
import { ItemRarityUp } from "../../Models/Item/ItemRarityUp.js";
/** @import { ItemGrant } from "../../Models/Item/ItemPlacement.js" */
import { ItemHandler } from "../../Handlers/ItemHandler.js";
import { QuickSlots } from "../../Models/Char/QuickSlots.js";
import { EquipmentSetState } from "../../Models/Equipment/EquipmentSetState.js";
import { EquipSetSlots } from "../../Models/Equipment/EquipSetSlots.js";
import { ItemTab } from "../../Models/Item/ItemTab.js";
import { InventorySort } from "../../Models/Item/InventorySort.js";
import { MateBodyGroup } from "../../Models/Mates/MateBodyGroup.js";
import { MateRequests } from "../../Models/Mates/MateRequests.js";
import { characterIdHex, tableCharId } from "../../Models/Char/Ids.js";
import { StatRanking } from "../../Models/Ranking/StatRanking.js";
import { OwnedPets } from "../../Models/Pets/OwnedPets.js";
import { SeedPets } from "../../Models/Pets/SeedPets.js";
import { GmHandler } from "../../Handlers/GmHandler.js";
import { CharSkills } from "../../Models/Tags/CharSkills.js";
import { CharStats } from "../../Models/Tags/CharStats.js";
import { ItemAttributes } from "../../Models/Item/ItemAttributes.js";
import { CraftCommissionMenu } from "../../Models/Tags/CraftCommissionMenu.js";
import { SkillTables } from "../../Models/Char/SkillTables.js";
import { VocationSwitch } from "../../Models/Char/VocationSwitch.js";
import { SkillAwakening } from "../../Models/Char/SkillAwakening.js";
import { CoreQuests } from "../../Models/Quest/CoreQuests.js";
import { TimeUtil } from "../../Utils/TimeUtil.js";
import { InventoryRows } from "../../Models/Item/InventoryRows.js";
import { ItemUse } from "../../Models/Item/ItemUse.js";
import { LookOptions } from "../../Models/Char/LookOptions.js";
import { DyeRequests } from "../../Models/Dye/DyeRequests.js";
import { ItemDye } from "../../Models/Dye/ItemDye.js";
import { DyePalette } from "../../Models/Dye/DyePalette.js";
import { ColourDyeMaking } from "../../Models/Dye/ColourDyeMaking.js";
import { InteractionReward } from "../../Models/Interaction/InteractionReward.js";
import { CouponShop } from "../../Models/Shop/CouponShop.js";
import { AmpleCraft } from "../../Models/Dress/AmpleCraft.js";
import { ShopTrade } from "../../Models/Shop/ShopTrade.js";
import { AccountGold } from "../../Models/Wallet/AccountGold.js";
import { ExchangeReflect } from "../../Models/Shop/ExchangeReflect.js";
import { DyeColourOffers } from "../../Models/Shop/DyeColourOffers.js";
import { ItemEnhance } from "../../Models/Item/ItemEnhance.js";
import { DressCart } from "../../Models/Char/DressCart.js";
import { ManufactureLevels } from "../../Models/Char/ManufactureLevels.js";
import { LevelPotion } from "../../Models/Char/LevelPotion.js";
import { HeroPathTick } from "../../Models/Story/HeroPathTick.js";
import { titleCountAtLevel } from "../../Models/Title/TitleCount.js";
import { HeroPathSeasonProgress } from "../../Models/Tags/HeroPathSeasonProgress.js";
import { HeroPath } from "../../Models/Tags/HeroPath.js";
import { EXPEDITION_STAGE } from "../../Models/Expedition/ExpeditionStage.js";
import { ExpeditionSlots } from "../../Models/Expedition/ExpeditionSlots.js";
import { ExpeditionBonus } from "../../Models/Expedition/ExpeditionBonus.js";
import { CharWriteQueue } from "./CharWriteQueue.js";

// session.charId (id hex without the leading 08 byte) -> chars.id

/*
 * The picked character: its world loads, stats, rankings, potion, a bag item used, and the equipment requests (world leg): put on / take off (also fashion, inner, badge parts),
 * move in the inventory, equipment set switch, quick slot set / clear, set tab rename.
 * These are written to the tables; answer frames in
 * one fixed order (refresh / look positions may float).
 * Every change that can alter stats updates the char's stat ranking entry before the answer.
 * The village look with the new look is published as an event of the actor's member (_pushVillageLook2Async).
 */
// the FeatureMatrix features naming the gold a gear tuning's slot 2 costs
const ENCHANT_SLOT_UNLOCK_PRICE_FEATURE = "EnchantSlotUnlockPrice";
const SPIRIT_SLOT_UNLOCK_PRICE_FEATURE = "SpiritInjectionSlotUnlockPrice";
const SECOND_SLOT_INDEX = 1;

export class CharService {

    // the hero path step sends the full transform gauge this many times
    static HERO_PATH_STEP_GAUGE_COUNT = 3;
    static MEDITATION_CLAIM_AP = 2;
    // the vocation the hero path end gives, as db3 VocationSkillInfo.VocationClass spells it
    static HERO_PATH_END_VOCATION_CLASS = "DarkKnight";
    static EXPEDITION_REWARD_KEY = "GameUI_Heroes_ExpeditionReward_SystemMessage";

    static EXPEDITION_REWARD_ITEM_CLASS = "life_potion_lvl4";
    static EXPEDITION_REWARD_COUNT = 5;
    static EXPEDITION_REWARD_IS_BOUND = false;
    static EXPEDITION_MISSION_SECONDS = 1800;
    static EXPEDITION_COLLECT_EXP = 0n;
    static EXPEDITION_COLLECT_RELIC_POINTS = 10;
    static EXPEDITION_STARTED_POINTS = 11;
    // the message of a select package's given item: its key is not known (placeholder: the random item
    // GetItem key, args [item key, count])
    static SELECT_PACKAGE_MESSAGE_KEY = "GameUI_Heroes_RandomItem_GetItem";

    static NOT_A_BUG_INTENTIONAL_WAIT_FOR_CLIENT_FAVORITE_CHANNEL_MS = 1000;
    static NO_WORN_PATTERN = 0;
    static RECORD_FIRST_GROWTH_MISSION_TYPE = 2;
    static CRAFT_COMMISSION_CRAFT_MS = 2000;
    // the school exp a manufacture craft gains, held at 0 by the owner's ruling
    static CRAFT_EXP_GAIN_HELD = 0;
    // the QUALITY grade a manufacture-made item carries with its crafter's name
    static MANUFACTURE_QUALITY_GRADE = 2;
    static PATTERN_SLOTS = Object.freeze([0, 1]);
    static DYE_RESULT_FIRST_ROLL = 7;
    static DYE_RESULT_RETRY = 8;
    static DYE_EVEN_PART_LEVEL = 25;
    static DYE_ODD_PART_LEVEL = 230;
    static RANDOM_DYE_CHARGES_LEFT = 2;
    static RANDOM_DYE_FIRST_ROLL_GOLD = 65080;
    static WORLD_LOAD_STEPS = Object.freeze(["worldLoad1", "worldLoad2", "worldLoad3", "worldLoad4"]);

    // P2-08: the CharService entries that open a write transaction and go through the per-char write queue (CharWriteQueue);
    // the first list takes the world session's sn first (the char id comes from the picked session), the second the table char id
    // directly. flushPendingSettingsAsync (shutdown flush of the pending settings, no request) is not queued.
    static CHAR_WRITE_SN_ENTRIES = Object.freeze([
        "pushAmpleColourAsync", "pushAmpleCraftAsync", "pushAmpleNewCandidateAsync",
        "pushCouponShopBuyAsync", "pushCraftCommissionCollectAsync", "pushCraftShopCraftAsync",
        "pushCustomizePurchaseAsync", "pushDressAmpleColourSaveAsync", "pushDressCartAddAsync",
        "pushDressCartRemoveAsync", "pushDressItemGrantAsync", "pushDyeApplyAsync",
        "pushDyeBuyAsync", "pushDyeCashAsync", "pushDyeColorSlotSelectAsync",
        "pushDyeRandomRollAsync", "pushEnchantAsync", "pushEnchantSlotSwitchAsync",
        "pushEnchantSlotUnlockAsync", "pushEnhanceAsync", "pushEquipItemAsync",
        "pushExchangeBuyAsync", "pushExpeditionAssignAsync", "pushExpeditionCollectAsync",
        "pushFavoriteColoursSaveAsync", "pushGemCombineAsync", "pushGemRollbackAsync",
        "pushGlossApplyAsync", "pushGrowthMissionRewardClaimAsync", "pushGuildApplyAsync",
        "pushGuildDisbandAsync", "pushHeroPathClaimAsync", "pushHeroPathKillAsync",
        "pushHeroPathSeasonClearAsync", "pushHidePartAsync", "pushHideWeaponAsync",
        "pushInteractionRewardAsync", "pushItemDiscardAsync", "pushItemOnItemUseAsync",
        "pushItemRarityUpAsync", "pushItemTuningAsync", "pushKeyBindingAsync",
        "pushLevelPotionApplyAsync", "pushLevelPotionUseAsync", "pushMakeColourDyeAsync",
        "pushManufactureCraftAsync", "pushMateBodyAsync", "pushMateSelectAsync",
        "pushMateTraitUpAsync", "pushMeditationClaimAsync", "pushMissionGuideRewardClaimAsync",
        "pushMoveItemAsync", "pushNpcLookAsync", "pushOrnamentWearAsync",
        "pushOutfitApplyAsync", "pushOutfitRulesAsync", "pushOutfitSaveAllAsync",
        "pushOutfitSaveNameAsync", "pushOutfitSlotSelectAsync", "pushPathPickAsync",
        "pushPatternFavoritesAsync", "pushPatternItemUseAsync", "pushPatternWearAsync",
        "pushPetCreateAsync", "pushPetPreschoolDepositAsync", "pushPetPreschoolRecallAsync",
        "pushPetSummonAsync", "pushQuickBulkUseAsync", "pushQuickSlotBindAsync",
        "pushQuickSlotMoveAsync", "pushQuickSlotUseAsync", "pushRemoveExpiredItemsAsync",
        "pushRenameEquipSetAsync", "pushSelectEquipSetAsync", "pushSelectGachaDrawAsync",
        "pushSelectGachaTakeAsync", "pushSelectPackageChoiceAsync", "pushSetQuickSlotAsync",
        "pushSkillEnhanceChargeAsync", "pushSkillEnhanceCommitAsync", "pushSkillEnhanceFeedAsync",
        "pushSkillEnhanceSelectAsync", "pushSortItemsAsync", "pushSpiritInjectionAsync",
        "pushSpiritSlotUnlockAsync", "pushStorageExpansionUseAsync", "pushTitleColourAsync",
        "pushTitleEquipAsync", "pushTrainSkillAsync", "pushUseItemAsync",
        "pushVocationCouponUseAsync", "pushWeaponEffectAsync", "pushWeaponSynthesisAsync",
        "pushWorldLoad4Async", "saveChatTabAsync", "saveConsoleVariableAsync",
        "savePhotoPresetAsync", "savePostProcessingPresetAsync", "saveUiOptionAsync",
    ]);
    static CHAR_WRITE_CHARID_ENTRIES = Object.freeze(["endHeroPathAsync"]);

    // evQueue = the scheduler's event queue (EvQueue) the flows raise their events into
    // charWriteQueue = optional overrides of the per-char write queue ({ maxPending, waitWarnMs }), tests only
    constructor({ logger, runtime, worldTopic, villageTopic, partyTopic, db, userRepo, charRepo, itemRepo, shareRepo, eventRepo, db3Repo, activityRepo, statRankings, evQueue, charWriteQueue }) {
        this._logger = logger;
        this._runtime = runtime;
        this._worldTopic = worldTopic;
        this._villageTopic = villageTopic;
        this._partyTopic = partyTopic;
        this._db = db;
        this._userRepo = userRepo;
        this._charRepo = charRepo;
        this._itemRepo = itemRepo;
        this._shareRepo = shareRepo;
        this._eventRepo = eventRepo;
        this._db3Repo = db3Repo;
        this._activityRepo = activityRepo;
        this._statRankings = statRankings;
        this._evQueue = evQueue;
        this._isHeroPathPickEnabled = true;
        // the settings uploads not yet committed, by char id -> column -> JSON text (the last uploaded value wins); a save
        // that fails stays here and is written again before the server exits (flushPendingSettingsAsync)
        this._pendingSettings = new Map();
        // P2-08: per-char serial queue of the write entries (same char one at a time in arrival order, different chars independent)
        const queueOptions = charWriteQueue ?? {};
        this._charWriteQueue = new CharWriteQueue({
            logger,
            maxPending: queueOptions.maxPending,
            waitWarnMs: queueOptions.waitWarnMs,
            queueWaitScope: typeof db?.withQueueWaitAsync === "function" ? (enqueuedAt, task) => db.withQueueWaitAsync(enqueuedAt, task) : null,
        });
        this._wrapCharWriteEntries();
    }

    // P2-08: wraps the write entries of CHAR_WRITE_SN_ENTRIES / CHAR_WRITE_CHARID_ENTRIES in the char's queue turn; the entry
    // itself is unchanged and an entry called inside a running turn of the same char runs at once (CharWriteQueue reentrancy)
    _wrapCharWriteEntries() {
        for (const name of CharService.CHAR_WRITE_SN_ENTRIES) {
            const entry = this[name];
            this[name] = async (sn, ...args) => {
                const charId = this._charIdOfSn(sn);
                if (charId === null) return await entry.call(this, sn, ...args);
                return await this._charWriteQueue.runAsync(charId, name, () => entry.call(this, sn, ...args));
            };
        }
        for (const name of CharService.CHAR_WRITE_CHARID_ENTRIES) {
            const entry = this[name];
            this[name] = async (charId, ...args) => {
                if (charId === null || charId === undefined) return await entry.call(this, charId, ...args);
                return await this._charWriteQueue.runAsync(BigInt(charId), name, () => entry.call(this, charId, ...args));
            };
        }
    }

    // the table char id of the picked character of the session, null when no character is picked (the entry answers nothing itself)
    _charIdOfSn(sn) {
        const session = this._worldTopic.session(sn);
        if (session === null || session === undefined || session.charId === null || session.charId === undefined) return null;
        return tableCharId(session.charId);
    }

    _rememberPendingSetting(charId, column, text) {
        let columns = this._pendingSettings.get(charId);
        if (columns === undefined) {
            columns = new Map();
            this._pendingSettings.set(charId, columns);
        }
        columns.set(column, text);
    }

    _forgetPendingSetting(charId, column) {
        const columns = this._pendingSettings.get(charId);
        if (columns === undefined) return;
        columns.delete(column);
        if (columns.size === 0) this._pendingSettings.delete(charId);
    }

    /**
     * writes again the settings whose save did not complete (graceful shutdown): each char's pending columns go in one
     * transaction; a column uploaded again while the flush runs keeps its newer value
     * @returns {Promise<{ saved: number, failed: number }>} chars written / chars whose write failed
     */
    async flushPendingSettingsAsync() {
        let saved = 0;
        let failed = 0;
        for (const [charId, columns] of [...this._pendingSettings.entries()]) {
            const writes = [...columns.entries()];
            if (writes.length === 0) continue;
            try {
                const trans = await this._db.beginAsync();
                try {
                    for (const [column, text] of writes) {
                        if (column === "key_binding") await this._charRepo.insertCharKeyBindingAsync(trans, charId, text);
                        else if (column === "console_variable") await this._charRepo.insertCharConsoleVariableAsync(trans, charId, text);
                        else if (column === "chat_tab") await this._charRepo.insertCharChatTabAsync(trans, charId, text);
                        else if (column === "ui_option") await this._charRepo.insertCharUiOptionAsync(trans, charId, text);
                    }
                    await trans.commitAsync();
                } catch (error) {
                    await trans.rollbackAsync();
                    throw error;
                }
                for (const [column, text] of writes) {
                    if (columns.get(column) === text) {
                        columns.delete(column);
                        if (columns.size === 0) this._pendingSettings.delete(charId);
                    }
                }
                saved += 1;
            } catch (error) {
                this._logger.logError(`shutdown: writing the pending settings of char ${charId} failed`, error);
                failed += 1;
            }
        }
        return { saved, failed };
    }

    /** what the char's weapon's highest pickable effect comes from (its looks carry it) @param {bigint} charId */
    async _weaponEffectBasisAsync(charId) {
        return CharHandler.weaponEffectBasisAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, charId);
    }

    async _crystalStateAsync(charId) {
        return CharHandler.crystalStateAsync(this._itemRepo, this._db3Repo, charId);
    }

    /**
     * an item on a part, null takes off what is there: the village look, then the items that changed, the worn items, the quick slots,
     * [the mates when a mate's stats changed], the look, [the look again when an item went back to the bag], the stat rank score, the stats,
     * the avatar synthesis.
     * Taking off an empty part or putting on an item the char does not hold = no answer
     * @param {string} sn
     * @param {number} equipPart
     * @param {bigint | null} itemId
     */
    async pushEquipItemAsync(sn, equipPart, itemId) {
        const AvatarSynthesis = TagManager.AvatarSynthesis;
        const CharLook = TagManager.CharLook;
        const CharMates = TagManager.CharMates;
        const CharStats = TagManager.CharStats;
        const QuickSlotRefresh = TagManager.QuickSlotRefresh;
        const StatRankScore = TagManager.StatRankScore;
        const UpsertItems = TagManager.UpsertItems;
        const WornItems = TagManager.WornItems;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- equip item before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const wornBefore = await this._itemRepo.selectWornPartsAsync(charId);
            const setItemsBefore = await this._itemRepo.selectSetItemsAsync(charId);
            EquipmentSetState.inStep2(session, wornBefore, setItemsBefore);
            const oldItemId = wornBefore.find(row => row.part === equipPart)?.item_id ?? null;
            const item = itemId === null ? null : ItemRows.fromRow(await this._itemRepo.selectHeldItemAsync(charId, itemId));
            if (itemId === null ? oldItemId === null : item === null) {
                this._logger.log(`world <- equip item ${itemId ?? "take off"} part ${equipPart} refused (sn=${sn})`);
                return;
            }
            const before = await this._statAnswers2Async(charId);
            const wearState = await this._readWearStateAsync(charId);
            const trans = await this._db.beginAsync();
            try {
                await wearItemAsync(trans, this._charRepo, charId, equipPart, item, wearState);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const changedIds =[oldItemId, itemId].filter(id => id !== null);
            const rows = ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync(changedIds));
            const worn = await this._itemRepo.selectWornPartsAsync(charId);
            const setItems = await this._itemRepo.selectSetItemsAsync(charId);
            session.equipmentSetState.syncDictionary2(setItems);
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAppearanceAsync(charId));
            const items = ItemRows.fromRows(await this._itemRepo.selectItemsAsync(CharLookModel.itemIds(char)));
            const { quick_slots: quickSlots } = CharacterRows.fromRow(await this._charRepo.selectQuickSlotsAsync(charId));
            const after = await this._statAnswers2Async(charId);
            this._statRankings[StatRanking.statTypeOf(after.classId)].update(charId, after.score);
            const look = CharLook.serialize(char, items, await this._weaponEffectBasisAsync(charId), await this._crystalStateAsync(charId));
            await this._pushVillageLook2Async(session, charId);

            this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, changedIds.map(id => rows.find(row => row.id === id))), this._runtime.nowDotNetTicksText(), [])], String(TagManager.tagOf(UpsertItems)));
            this._worldTopic.pushWorld(sn, [WornItems.serialize(worn, session.equipmentSetState.listed2(setItems))], String(TagManager.tagOf(WornItems)));
            this._worldTopic.pushWorld(sn, [QuickSlotRefresh.serialize(QuickSlots.bar(quickSlots))], String(TagManager.tagOf(QuickSlotRefresh)));
            if (after.mates !== null && !after.mates.equals(before.mates)) this._worldTopic.pushWorld(sn, [after.mates], String(TagManager.tagOf(CharMates)));
            this._worldTopic.pushWorld(sn, [look], String(TagManager.tagOf(CharLook)));
            if (oldItemId !== null) this._worldTopic.pushWorld(sn, [look], String(TagManager.tagOf(CharLook)));
            this._worldTopic.pushWorld(sn, [StatRankScore.serialize(after.score)], String(TagManager.tagOf(StatRankScore)));
            this._worldTopic.pushWorld(sn, [CharStats.serialize(after.stats)], String(TagManager.tagOf(CharStats)));
            this._worldTopic.pushWorld(sn, [AvatarSynthesis.serialize()], String(TagManager.tagOf(AvatarSynthesis)));
        } catch (error) {
            this._logger.logError(`equip item ${itemId ?? "take off"} part ${equipPart} of sn=${sn} failed`, error);
        }
    }

    /**
     * the ample colours saved onto an item the char holds: the item switched to the colour slot (a slot it does not have yet starting
     * from its CustomizeDefaultInfo colours), then inner colours 1..3 of that set, its other colours as they are, or that set's inner
     * colours removed when it uses the basic colours; then
     * the answers of an equip: the village look, the item's upsert, the worn items, the quick slots, [the mates when their stats
     * changed], the look, [the stat rank score when it changed], the stats, the avatar synthesis. An item the char does not hold or a
     * slot past the account's unlocked colour slots = no answer
     * @param {string} sn
     * @param {{ itemUid: bigint, colorSlotIndex: number, colours: number[], usesBasicColours: boolean }} request
     */
    async pushDressAmpleColourSaveAsync(sn, { itemUid, colorSlotIndex, colours, usesBasicColours }) {
        const AvatarSynthesis = TagManager.AvatarSynthesis;
        const CharLook = TagManager.CharLook;
        const CharMates = TagManager.CharMates;
        const CharStats = TagManager.CharStats;
        const QuickSlotRefresh = TagManager.QuickSlotRefresh;
        const StatRankScore = TagManager.StatRankScore;
        const UpsertItems = TagManager.UpsertItems;
        const WornItems = TagManager.WornItems;
        const label = `dress ample colour save of item ${itemUid} on colour slot ${colorSlotIndex}`;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- ${label} before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const wornBefore = await this._itemRepo.selectWornPartsAsync(charId);
            const setItemsBefore = await this._itemRepo.selectSetItemsAsync(charId);
            EquipmentSetState.inStep2(session, wornBefore, setItemsBefore);
            const item = ItemRows.fromRow(await this._itemRepo.selectHeldItemAsync(charId, itemUid));
            if (item === null) {
                this._logger.log(`world <- ${label} refused: not the char's item -> no answer (sn=${sn})`);
                return;
            }
            if (colorSlotIndex >= await this._dyeColorSlotCountAsync(charId)) {
                this._logger.log(`world <- ${label} refused: past the account's unlocked colour slots -> no answer (sn=${sn})`);
                return;
            }
            const newSet = ItemDye.newSetOf(await this._customizeDefaultColoursAsync(item.val.item_class_key));
            const switched = ItemDye.withColorSlot(item.val, colorSlotIndex, newSet);
            const recoloured = { ...item, val: usesBasicColours ? ItemDye.withoutInnerColoursInUse(switched) : ItemDye.withInnerColoursInUse(switched, colours) };
            const before = await this._statAnswers2Async(charId);
            const trans = await this._db.beginAsync();
            try {
                await this._itemRepo.updateItemAsync(trans, ItemRows.toRow(recoloured));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const rows = ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync([itemUid]));
            const worn = await this._itemRepo.selectWornPartsAsync(charId);
            const setItems = await this._itemRepo.selectSetItemsAsync(charId);
            session.equipmentSetState.syncDictionary2(setItems);
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAppearanceAsync(charId));
            const items = ItemRows.fromRows(await this._itemRepo.selectItemsAsync(CharLookModel.itemIds(char)));
            const { quick_slots: quickSlots } = CharacterRows.fromRow(await this._charRepo.selectQuickSlotsAsync(charId));
            const after = await this._statAnswers2Async(charId);
            this._statRankings[StatRanking.statTypeOf(after.classId)].update(charId, after.score);
            const look = CharLook.serialize(char, items, await this._weaponEffectBasisAsync(charId), await this._crystalStateAsync(charId));
            await this._pushVillageLook2Async(session, charId);

            this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, rows), this._runtime.nowDotNetTicksText(), [])], String(TagManager.tagOf(UpsertItems)));
            this._worldTopic.pushWorld(sn, [WornItems.serialize(worn, session.equipmentSetState.listed2(setItems))], String(TagManager.tagOf(WornItems)));
            this._worldTopic.pushWorld(sn, [QuickSlotRefresh.serialize(QuickSlots.bar(quickSlots))], String(TagManager.tagOf(QuickSlotRefresh)));
            if (after.mates !== null && !after.mates.equals(before.mates)) this._worldTopic.pushWorld(sn, [after.mates], String(TagManager.tagOf(CharMates)));
            this._worldTopic.pushWorld(sn, [look], String(TagManager.tagOf(CharLook)));
            if (after.score !== before.score) this._worldTopic.pushWorld(sn, [StatRankScore.serialize(after.score)], String(TagManager.tagOf(StatRankScore)));
            this._worldTopic.pushWorld(sn, [CharStats.serialize(after.stats)], String(TagManager.tagOf(CharStats)));
            this._worldTopic.pushWorld(sn, [AvatarSynthesis.serialize()], String(TagManager.tagOf(AvatarSynthesis)));
            this._logger.log(`world <- ${label}: colours saved (sn=${sn})`);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * the char uses another set, whose slots go onto its items: the village 813 of the new look, then 993, 1250, 656, 875 of the old
     * look, 1061 of the items that changed, 887, [319 when a mate's stats changed], 875 of the new look, 993, [875 when items went back
     * to the bag], [421 when the score changed], 1063, 489. A tab the char does not have = no answer
     * @param {string} sn
     * @param {number} setTab
     */
    async pushSelectEquipSetAsync(sn, setTab) {
        const AvatarSynthesis = TagManager.AvatarSynthesis;
        const CharLook = TagManager.CharLook;
        const CharMates = TagManager.CharMates;
        const CharStats = TagManager.CharStats;
        const QuickSlotBar = TagManager.QuickSlotBar;
        const QuickSlotRefresh = TagManager.QuickSlotRefresh;
        const SelectedEquipSet = TagManager.SelectedEquipSet;
        const StatRankScore = TagManager.StatRankScore;
        const UpsertItems = TagManager.UpsertItems;
        const WornItems = TagManager.WornItems;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- select equipment set before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const tab = (await this._charRepo.selectEquipTabsAsync(charId))[setTab];
            if (tab === undefined) {
                this._logger.log(`world <- select equipment set ${setTab} refused, no such tab (sn=${sn})`);
                return;
            }
            const wornBefore = await this._itemRepo.selectWornPartsAsync(charId);
            const setItemsBefore = await this._itemRepo.selectSetItemsAsync(charId);
            EquipmentSetState.inStep2(session, wornBefore, setItemsBefore);
            const before = await this._statAnswers2Async(charId);
            const charBefore = CharacterRows.fromRow(await this._charRepo.selectCharAppearanceAsync(charId));
            const lookBefore = CharLook.serialize(charBefore, ItemRows.fromRows(await this._itemRepo.selectItemsAsync(CharLookModel.itemIds(charBefore))), await this._weaponEffectBasisAsync(charId), await this._crystalStateAsync(charId));
            const equipSet = CharacterRows.fromRow(await this._charRepo.selectEquipSetAsync(null, tab.equip_set_id));
            const slotItems = EquipSetSlots.appliedItems(equipSet, ItemRows.fromRows(await this._itemRepo.selectItemsAsync(EquipSetSlots.itemIds(equipSet))));

            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.updateCharEquipSetAsync(trans, charId, tab.equip_set_id);
                for (const item of slotItems) await this._itemRepo.updateItemAsync(trans, ItemRows.toRow(item));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const worn = await this._itemRepo.selectWornPartsAsync(charId);
            const setItems = await this._itemRepo.selectSetItemsAsync(charId);
            session.equipmentSetState.syncDictionary2(setItems);
            const { changedItemIds, hasLeaving } = EquipmentSetState.setChange2(wornBefore, worn);
            const rows = ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync(changedItemIds));
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAppearanceAsync(charId));
            const look = CharLook.serialize(char, ItemRows.fromRows(await this._itemRepo.selectItemsAsync(CharLookModel.itemIds(char))), await this._weaponEffectBasisAsync(charId), await this._crystalStateAsync(charId));
            const { quick_slots: quickSlots } = CharacterRows.fromRow(await this._charRepo.selectQuickSlotsAsync(charId));
            const bar = QuickSlots.bar(quickSlots);
            const after = await this._statAnswers2Async(charId);
            this._statRankings[StatRanking.statTypeOf(after.classId)].update(charId, after.score);
            await this._pushVillageLook2Async(session, charId);

            this._worldTopic.pushWorld(sn, [QuickSlotBar.serialize(bar)], String(TagManager.tagOf(QuickSlotBar)));
            this._worldTopic.pushWorld(sn, [SelectedEquipSet.serialize(setTab)], String(TagManager.tagOf(SelectedEquipSet)));
            this._worldTopic.pushWorld(sn, [QuickSlotRefresh.serialize(bar)], String(TagManager.tagOf(QuickSlotRefresh)));
            this._worldTopic.pushWorld(sn, [lookBefore], String(TagManager.tagOf(CharLook)));
            this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, changedItemIds.map(id => rows.find(row => row.id === id))), this._runtime.nowDotNetTicksText(), [])], String(TagManager.tagOf(UpsertItems)));
            this._worldTopic.pushWorld(sn, [WornItems.serialize(worn, session.equipmentSetState.listed2(setItems))], String(TagManager.tagOf(WornItems)));
            if (after.mates !== null && !after.mates.equals(before.mates)) this._worldTopic.pushWorld(sn, [after.mates], String(TagManager.tagOf(CharMates)));
            this._worldTopic.pushWorld(sn, [look], String(TagManager.tagOf(CharLook)));
            this._worldTopic.pushWorld(sn, [QuickSlotBar.serialize(bar)], String(TagManager.tagOf(QuickSlotBar)));
            if (hasLeaving) this._worldTopic.pushWorld(sn, [look], String(TagManager.tagOf(CharLook)));
            if (after.score !== before.score) this._worldTopic.pushWorld(sn, [StatRankScore.serialize(after.score)], String(TagManager.tagOf(StatRankScore)));
            this._worldTopic.pushWorld(sn, [CharStats.serialize(after.stats)], String(TagManager.tagOf(CharStats)));
            this._worldTopic.pushWorld(sn, [AvatarSynthesis.serialize()], String(TagManager.tagOf(AvatarSynthesis)));
        } catch (error) {
            this._logger.logError(`select equipment set ${setTab} of sn=${sn} failed`, error);
        }
    }

    // what the char's stats give right now: the stats, the rank score and its 319, null without mates
    async _statAnswers2Async(charId) {
        const Tag = TagManager.CharMates;
        const charStats = await CharHandler.charStatsAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, charId);
        const titles = await this._charRepo.selectCharTitlesAsync(charId);
        const effects = await this._countedStatusEffectsAsync(charId, BigInt(this._runtime.nowUnixMs()));
        const mates = await CharHandler.ownedMatesAsync(this._charRepo, this._db3Repo, charId);
        const stats = charStats.compute(effects);
        return {
            classId: charStats.classId,
            stats,
            score: charStats.statRankScore(titles),
            mates: mates.length === 0 ? null : Tag.serialize(mates, stats.mainAttack, stats.total.Critical),
        };
    }

    // the new 813 as an event of the member
    /**
     * the char's arrival in a town (the client's arrival asks, not a channel change): its own appearance on the village lane
     * @param {string} sn
     */
    async pushTownArrivalAppearanceAsync(sn) {
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null || session.onExpedition) return;
            await this._pushVillageLook2Async(session, tableCharId(session.charId));
        } catch (error) {
            this._logger.logError(`town arrival appearance of sn=${sn} failed`, error);
        }
    }

    async _pushVillageLook2Async(session, charId) {
        const code = TagManager.tagOf(TagManager.CharAppearance);
        const member = this._villageTopic.member(session.charId);
        if (member === null || member.villageSocket === null) return;
        const { packet } = await CharHandler.charAppearanceAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, this._runtime.nowUnixMs());
        this._villageTopic.publishOwnEvent(member.charId, { statePatch: { appearance: packet }, frame: packet, label: String(code) });
    }

    /**
     * an item takes (tab, slot), an item already there takes its old place: the char's stat ranking entry, then 1061 of the moved
     * items; not the char's item = no answer
     * @param {string} sn
     * @param {bigint} itemId
     * @param {number} tabNo
     * @param {number} slotIdx
     */
    async pushMoveItemAsync(sn, itemId, tabNo, slotIdx) {
        const Tag = TagManager.UpsertItems;
        const code = TagManager.tagOf(Tag);
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- move item before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const move = await planMoveItemAsync(this._itemRepo, charId, itemId, tabNo, slotIdx);
            if (move === null) {
                this._logger.log(`world <- move item ${itemId} refused, not the character's (sn=${sn})`);
                return;
            }
            const stats = await CharHandler.charStatsAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, charId);
            const titles = await this._charRepo.selectCharTitlesAsync(charId);
            const trans = await this._db.beginAsync();
            try {
                await writeMoveItemAsync(trans, this._itemRepo, move);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const { rows } = move;
            this._statRankings[StatRanking.statTypeOf(stats.classId)].update(charId, stats.statRankScore(titles));

            this._worldTopic.pushWorld(sn, [Tag.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, rows), this._runtime.nowDotNetTicksText(), [])], String(code));
        } catch (error) {
            this._logger.logError(`move item ${itemId} of sn=${sn} failed`, error);
        }
    }

    _sortedByTab(items, classByKey, wornItemIds) {
        const byTab = Map.groupBy(items, item => item.tab_no);
        return [...byTab.keys()].toSorted((a, b) => a - b).flatMap(no => InventorySort.byWornThenFilterThenLevelThenClassKey(byTab.get(no), classByKey, wornItemIds));
    }

    /**
     * the sort of one grid tab (null = every grid tab): each item stays in its own tab, ordered by
     * InventorySort.byWornThenFilterThenLevelThenClassKey, re-laid from slot 0, the answer one 1065 of every re-laid row at its new place;
     * the wallet keeps its off-grid row
     * @param {string} sn
     * @param {number | null} tabNo
     */
    async pushSortItemsAsync(sn, tabNo) {
        const Tag = TagManager.UpsertItems;
        const code = TagManager.tagOf(Tag);
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- sort items before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const held = (ItemRows.fromRows(await this._itemRepo.selectHeldItemsAsync(charId)))
                .filter(item => item.slot_idx !== null && (tabNo === null || item.tab_no === tabNo));
            const classByKey = new Map((await this._db3Repo.selectItemClassesAsync()).map(row => [row.item_class_key, row]));
            const wornItemIds = new Set((await this._itemRepo.selectWornItemsAsync(charId)).map(item => String(item.id)));
            const scope = this._sortedByTab(held, classByKey, wornItemIds);
            const places = InventorySort.relayout(scope);
            const trans = await this._db.beginAsync();
            try {
                for (const place of places) await this._itemRepo.updateItemPlaceAsync(trans, place.itemId, place.tabNo, place.slotIdx);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const rows = ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync(scope.map(item => item.id)));

            this._worldTopic.pushWorld(sn, [Tag.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, rows), this._runtime.nowDotNetTicksText(), [])], String(code));
        } catch (error) {
            this._logger.logError(`sort items ${tabNo ?? "all"} of sn=${sn} failed`, error);
        }
    }

    /**
     * the mate the char picks as its active companion (the roster refresh rides the answer): the roster chain
     * naming the mate's own skill; a mate the char does not own, or another uid, = no answer
     * the all-ff body is the dismiss: accepted silently (no roster / dialog push) and persists the deselection
     * @param {string} sn
     * @param {bigint} mateUid
     * @param {number} mateId
     */
    async pushMateSelectAsync(sn, mateUid, mateId) {
        try {
            const charId = await this._pickedCharIdAsync(sn, "mate select");
            if (charId === null) return;
            if (MateRequests.isDismiss(mateUid, mateId)) {
                // dismiss: the answer is the same roster chain as the summon —
                // roster + keyed status push + the dialog push in its unselect kind (05, "GameUI_Heroes_Mate_Unselect", the dismissed
                // mate's skill key); the deselection persists before the push. A dismiss with nothing selected = roster only.
                const deselected = (CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId))).selected_mate_id ?? null;
                const trans = await this._db.beginAsync();
                try {
                    await this._charRepo.updateCharSelectedMateAsync(trans, charId, null);
                    await trans.commitAsync();
                } catch (error) {
                    await trans.rollbackAsync();
                    throw error;
                }
                this._carryShipMate(this._worldTopic.session(sn), null);
                await this._pushMateRosterAsync(sn, charId);
                if (deselected !== null) {
                    const skillKey = (await this._db3Repo.selectMatesAsync()).find(row => row.mate_id === deselected)?.skill_key ?? "";
                    const MateSelect = TagManager.MateSelect;
                    await this._pushVillageLook2Async(this._worldTopic.session(sn), charId);
                    this._worldTopic.pushWorld(sn, [MateSelect.serialize(skillKey, MateSelect.UNSELECT_KIND)], String(TagManager.tagOf(MateSelect)));
                }
                return;
            }
            const mate = (await CharHandler.ownedMatesAsync(this._charRepo, this._db3Repo, charId)).find(row => row.mate_id === mateId) ?? null;
            if (mate === null || mate.uid !== mateUid) {
                this._logger.log(`world <- mate select ${mateId} refused, not the char's mate ${mateUid} (sn=${sn})`);
                return;
            }
            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.updateCharSelectedMateAsync(trans, charId, mateId);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const skillKey = (await this._db3Repo.selectMatesAsync()).find(row => row.mate_id === mateId)?.skill_key ?? "";
            this._carryShipMate(this._worldTopic.session(sn), { mateUid, mateId });

            await this._pushMateRosterAsync(sn, charId);
            const MateSelect = TagManager.MateSelect;
            await this._pushVillageLook2Async(this._worldTopic.session(sn), charId);
            this._worldTopic.pushWorld(sn, [MateSelect.serialize(skillKey, MateSelect.SELECT_KIND)], String(TagManager.tagOf(MateSelect)));
        } catch (error) {
            this._logger.logError(`mate select ${mateId} of sn=${sn} failed`, error);
        }
    }

    /**
     * one mate trait a rank up, the price = MateSkillRankInfo.RequiredAP of the next rank (db3 is the authority,
     * the wire carries none): 321 with the grown stats, the keyed 1057, 687 of the AP left; a trait the mate does
     * not have, a rank past its last, or AP the char lacks, = no answer
     * @param {string} sn
     * @param {bigint} mateUid
     * @param {number} mateId
     * @param {number} traitId
     */
    async pushMateTraitUpAsync(sn, mateUid, mateId, traitId) {
        try {
            const charId = await this._pickedCharIdAsync(sn, "mate trait up");
            if (charId === null) return;
            const mate = (await CharHandler.ownedMatesAsync(this._charRepo, this._db3Repo, charId)).find(row => row.mate_id === mateId) ?? null;
            if (mate === null || mate.uid !== mateUid) {
                this._logger.log(`world <- mate trait up ${traitId} of mate ${mateId} refused, not the char's mate (sn=${sn})`);
                return;
            }
            const trait = mate.skills.find(skill => skill.mate_skill_id === traitId);
            const nextRank = (await this._db3Repo.selectMateSkillRanksAsync()).find(rank => rank.mate_skill_id === traitId && rank.skill_rank === (trait?.skill_rank ?? 0) + 1) ?? null;
            const maxRank = Math.max(...(await this._db3Repo.selectMateSkillRanksAsync()).filter(rank => rank.mate_skill_id === traitId).map(rank => rank.skill_rank), 0);
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            if (trait === undefined || trait.skill_rank >= maxRank || nextRank === null || char.ap < nextRank.required_ap) {
                this._logger.log(`world <- mate trait up ${traitId} of mate ${mateId} refused (sn=${sn})`);
                return;
            }
            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.insertCharMateSkillAsync(trans, charId, traitId, trait.skill_rank + 1);
                await this._charRepo.updateCharApAsync(trans, charId, char.ap - nextRank.required_ap);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }

            await this._pushMateRosterAsync(sn, charId);
            await this._pushActionPointsAsync(sn, charId);
        } catch (error) {
            this._logger.logError(`mate trait up ${traitId} of sn=${sn} failed`, error);
        }
    }

    /**
     * one body-appearance group of the mate: 321, the keyed 1057; a group outside 1..4, or a mate the char does not
     * own, = no answer
     * @param {string} sn
     * @param {bigint} mateUid
     * @param {number} mateId
     * @param {number} groupNo
     * @param {number} value
     */
    async pushMateBodyAsync(sn, mateUid, mateId, groupNo, value) {
        try {
            const charId = await this._pickedCharIdAsync(sn, "mate body");
            if (charId === null) return;
            const mate = (await CharHandler.ownedMatesAsync(this._charRepo, this._db3Repo, charId)).find(row => row.mate_id === mateId) ?? null;
            if (mate === null || mate.uid !== mateUid || !MateBodyGroup.contains(groupNo)) {
                this._logger.log(`world <- mate body ${groupNo} of mate ${mateId} refused (sn=${sn})`);
                return;
            }
            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.updateCharMateBodyAsync(trans, charId, mateId, groupNo, value);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }

            await this._pushMateRosterAsync(sn, charId);
        } catch (error) {
            this._logger.logError(`mate body ${groupNo} of sn=${sn} failed`, error);
        }
    }

    /**
     * a skill the char learns / trains a rank up, priced by SkillRankInfo.RequiredAP of the next rank;
     * a skill the class cannot have, no rank row, or AP the char lacks = no answer
     * @param {string} sn
     * @param {string} skillKey
     * @param {number | null} requestAp null = the request carries none
     */
    async pushTrainSkillAsync(sn, skillKey, requestAp) {
        const CharSkillsTag = TagManager.CharSkills;
        try {
            const charId = await this._pickedCharIdAsync(sn, "skill train");
            if (charId === null) return;
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const classSkill = (await this._db3Repo.selectClassSkillsAsync()).find(row => row.class_id === char.class_id && row.skill_key === skillKey);
            const rank = ((await this._charRepo.selectCharSkillsAsync(charId)).find(row => row.skill_key === skillKey)?.skill_rank ?? 0) + 1;
            const price = (await this._db3Repo.selectSkillRanksAsync()).find(row => row.skill_key === skillKey && row.skill_rank === rank)?.required_ap ?? null;
            if (classSkill === undefined || price === null || char.ap < price) {
                this._logger.log(`world <- skill train ${skillKey} for ${price ?? "?"} AP refused (sn=${sn})`);
                return;
            }
            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.insertCharSkillAsync(trans, charId, skillKey, rank);
                await this._charRepo.updateCharApAsync(trans, charId, char.ap - price);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const skillRows = await this._charRepo.selectCharSkillsAsync(charId);
            const tables = new SkillTables({ skillRanks: await this._db3Repo.selectSkillRanksAsync(), vocationSkillRanks: await this._db3Repo.selectVocationSkillRanksAsync() });
            const skillEntries = Object.entries(CharSkillsModel.charSkillsOf(skillRows, char.char_level, tables).skills);
            const enhancesBySkill = await this._skillEnhancesBySkillAsync(charId);
            const list = CharSkillsTag.serialize(char.ap - price, skillEntries, enhancesBySkill);
            const CharStats = TagManager.CharStats;
            const stats = await CharHandler.charStatsAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, charId);
            const AvatarSynthesis = TagManager.AvatarSynthesis;
            await this._pushVillageLook2Async(this._worldTopic.session(sn), charId);

            if (requestAp !== null && rank > 1) {
                const session = this._worldTopic.session(sn);
                const now = this._runtime.nowUnixMs();
                const { CharRecord, QuickSlotRefresh, SkillRankChanged } = TagManager;
                const { quick_slots: quickSlots } = CharacterRows.fromRow(await this._charRepo.selectQuickSlotsAsync(charId));
                const record = await CharHandler.charRecordAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, CharRecord.NO_REQUEST, now, 0);
                const wornAppearance = await this._wornAppearanceFramesAsync(session, charId, [EquipPart.earring, EquipPart.belt, EquipPart.right_finger, EquipPart.left_finger]);
                this._worldTopic.pushWorld(sn, [list], String(TagManager.tagOf(CharSkillsTag)));
                await this._pushActionPointsAsync(sn, charId);
                this._worldTopic.pushWorld(sn, [
                    list, record, QuickSlotRefresh.serialize(QuickSlots.bar(quickSlots)), SkillRankChanged.serialize(skillKey, rank), ...wornAppearance,
                ], "1036 1057 658 1035 1065 890 878");
            } else {
                this._worldTopic.pushWorld(sn, [list], String(TagManager.tagOf(CharSkillsTag)));
                this._worldTopic.pushWorld(sn, [CharSkillsTag.serialize(0, skillEntries, enhancesBySkill)], String(TagManager.tagOf(CharSkillsTag)));
                await this._pushActionPointsAsync(sn, charId);
            }
            this._worldTopic.pushWorld(sn, [CharStats.serialize(stats.compute(await this._countedStatusEffectsAsync(charId, BigInt(this._runtime.nowUnixMs()))))], String(TagManager.tagOf(CharStats)));
            this._worldTopic.pushWorld(sn, [AvatarSynthesis.serialize()], String(TagManager.tagOf(AvatarSynthesis)));
        } catch (error) {
            this._logger.logError(`skill train ${skillKey} of sn=${sn} failed`, error);
        }
    }

    // the pet preschool's answer: the account's stay (or the empty preschool), the preschool list, the second list
    async pushPetPreschoolOpenAsync(sn) {
        try {
            const charId = await this._pickedCharIdAsync(sn, "pet preschool open");
            if (charId === null) return;
            const stabled = await CharHandler.petManagerFrameAsync(this._charRepo, charId, this._runtime.nowUnixMs());
            this._worldTopic.pushWorld(sn, [stabled], String(TagManager.tagOf(TagManager.PetManager)));
            const PetPreschoolList = TagManager.PetPreschoolList;
            this._worldTopic.pushWorld(sn, [PetPreschoolList.serialize(PetPreschoolList.NO_PETS)], String(TagManager.tagOf(PetPreschoolList)));
            this._worldTopic.pushWorld(sn, [TagManager.PetPreschoolSecondList.serialize()], String(TagManager.tagOf(TagManager.PetPreschoolSecondList)));
        } catch (error) {
            this._logger.logError(`pet preschool open of sn=${sn} failed`, error);
        }
    }

    async pushPetPreschoolDepositAsync(sn, petUid) {
        try {
            const charId = await this._pickedCharIdAsync(sn, "pet preschool deposit");
            if (charId === null) return;
            if (await this._charRepo.selectCharPetAsync(charId, petUid) === null) {
                this._logger.log(`world <- pet preschool deposit ${petUid} refused, not the account's pet (sn=${sn})`);
                return;
            }
            if (await this._charRepo.selectAccountPetPreschoolStayAsync(charId) !== null) {
                this._logger.log(`world <- pet preschool deposit ${petUid} refused, a pet of the account already stays (sn=${sn})`);
                return;
            }
            if (await this._charRepo.selectGuildOfCharAsync(charId) === null) {
                this._logger.log(`world <- pet preschool deposit ${petUid} refused, no guild (sn=${sn})`);
                return;
            }
            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.insertPetPreschoolStayAsync(trans, { pet_id: petUid, deposited_at: BigInt(this._runtime.nowUnixMs()) });
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            await this._pushPetPreschoolChangeAsync(sn, charId, petUid);
        } catch (error) {
            this._logger.logError(`pet preschool deposit ${petUid} of sn=${sn} failed`, error);
        }
    }

    async pushPetPreschoolRecallAsync(sn) {
        try {
            const charId = await this._pickedCharIdAsync(sn, "pet preschool recall");
            if (charId === null) return;
            const stay = await this._charRepo.selectAccountPetPreschoolStayAsync(charId);
            if (stay === null) {
                this._logger.log(`world <- pet preschool recall refused, no pet of the account stays (sn=${sn})`);
                return;
            }
            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.deletePetPreschoolStayAsync(trans, stay.pet_id);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            await this._pushPetPreschoolChangeAsync(sn, charId, TagManager.CharPets.NO_PET);
        } catch (error) {
            this._logger.logError(`pet preschool recall of sn=${sn} failed`, error);
        }
    }

    // 757 twice (flag 1 then 0) with the staying pet in the tail, then 253 of the stay as it is now
    async _pushPetPreschoolChangeAsync(sn, charId, preschoolPetId) {
        const CharPetsTag = TagManager.CharPets;
        const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
        const pets = OwnedPets.ofAll(await this._charRepo.selectOwnerPetsAsync(charId), await this._db3Repo.selectPetsAsync(), await this._db3Repo.selectPetLevelsAsync());
        const stabled = await CharHandler.petManagerFrameAsync(this._charRepo, charId, this._runtime.nowUnixMs());
        const tag = TagManager.tagOf(CharPetsTag);
        for (const tailFlag of [CharPetsTag.TAIL_PRESCHOOL_FIRST, CharPetsTag.TAIL_PRESCHOOL_SECOND]) {
            this._worldTopic.pushWorld(sn, [CharPetsTag.serial(tag, pets, char.summoned_pet_id, this._runtime.nowDotNetTicksText(), tailFlag, CharPetsTag.NO_SUMMON_COUNT, preschoolPetId)], String(tag));
        }
        this._worldTopic.pushWorld(sn, [stabled], String(TagManager.tagOf(TagManager.PetManager)));
    }

    /**
     * the pet the char summons (uid 0 = unsummon, the same message): in a fight the summoned pet's state rides before
     * the roster with the battle summon count, outside it the roster alone, then the pet manager; a pet the char's
     * account does not own = no answer
     * @param {string} sn
     * @param {bigint} petUid
     */
    async pushPetSummonAsync(sn, petUid) {
        const CharPetsTag = TagManager.CharPets;
        const PetManager = TagManager.PetManager;
        const PetState = TagManager.PetState;
        try {
            const charId = await this._pickedCharIdAsync(sn, "pet summon");
            if (charId === null) return;
            if (petUid !== CharPetsTag.NO_PET && await this._charRepo.selectCharPetAsync(charId, petUid) === null) {
                this._logger.log(`world <- pet summon ${petUid} refused, not the account's pet (sn=${sn})`);
                return;
            }
            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.updateCharSummonedPetAsync(trans, charId, petUid === CharPetsTag.NO_PET ? null : petUid);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const pets = OwnedPets.ofAll(await this._charRepo.selectOwnerPetsAsync(charId), await this._db3Repo.selectPetsAsync(), await this._db3Repo.selectPetLevelsAsync());
            const session = this._worldTopic.session(sn);
            const summoned = petUid === CharPetsTag.NO_PET ? null : pets.find(pet => pet.id === petUid) ?? null;
            const summonCount = session.onExpedition && summoned !== null ? CharPetsTag.BATTLE_SUMMON_COUNT : CharPetsTag.NO_SUMMON_COUNT;
            this._carryShipPet(session, summoned, summonCount);

            if (!session.onExpedition) await this._pushVillageLook2Async(session, charId);
            if (session.onExpedition) {
                const summonedAt = this._runtime.nowUnixMs();
                if (session.expedition !== null) session.petSummonedInBattle(summoned === null ? null : { petId: summoned.id, summonedAt });
                this._worldTopic.pushWorld(sn, [PetState.serialize(summoned, summonedAt)], String(TagManager.tagOf(PetState)));
            }
            const preschoolPetId = await CharHandler.preschoolPetIdAsync(this._charRepo, charId);
            const petManager = await CharHandler.petManagerFrameAsync(this._charRepo, charId, this._runtime.nowUnixMs());
            this._worldTopic.pushWorld(sn, [CharPetsTag.serialize(pets, petUid, this._runtime.nowDotNetTicksText(), CharPetsTag.TAIL_AFTER_REQUEST, summonCount, preschoolPetId)], String(TagManager.tagOf(CharPetsTag)));
            this._worldTopic.pushWorld(sn, [petManager], String(TagManager.tagOf(PetManager)));
        } catch (error) {
            this._logger.logError(`pet summon ${petUid} of sn=${sn} failed`, error);
        }
    }

    /**
     * an action on one of the account's pets: the roster as after the summon ask, then the pet manager; the action changes no pet
     * state. A pet the char's account does not own = no answer
     * @param {string} sn
     * @param {{ petUid: bigint, unknownActionArg: number }} action
     */
    async pushPetActionAsync(sn, { petUid, unknownActionArg }) {
        const CharPetsTag = TagManager.CharPets;
        const PetManager = TagManager.PetManager;
        const label = `pet action ${unknownActionArg} on ${petUid}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            if (await this._charRepo.selectCharPetAsync(charId, petUid) === null) {
                this._logger.log(`world <- ${label} refused, not the account's pet (sn=${sn})`);
                return;
            }
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const pets = OwnedPets.ofAll(await this._charRepo.selectOwnerPetsAsync(charId), await this._db3Repo.selectPetsAsync(), await this._db3Repo.selectPetLevelsAsync());
            const preschoolPetId = await CharHandler.preschoolPetIdAsync(this._charRepo, charId);
            const petManager = await CharHandler.petManagerFrameAsync(this._charRepo, charId, this._runtime.nowUnixMs());
            this._logger.log(`guessed: ${label} changes no pet state (the action arg is not named) (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [CharPetsTag.serialize(pets, char.summoned_pet_id, this._runtime.nowDotNetTicksText(), CharPetsTag.TAIL_AFTER_REQUEST, CharPetsTag.NO_SUMMON_COUNT, preschoolPetId)], String(TagManager.tagOf(CharPetsTag)));
            this._worldTopic.pushWorld(sn, [petManager], String(TagManager.tagOf(PetManager)));
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * the assignment slots the char is offered (the bond panel): 207, per assignment group the quest it offers
     * @param {string} sn
     */
    async pushAssignmentSlotsAsync(sn) {
        const AssignmentSlots = TagManager.AssignmentSlots;
        try {
            const charId = await this._pickedCharIdAsync(sn, "assignment slots");
            if (charId === null) return;
            const offeredQuests = await this._charRepo.selectOfferedAssignmentQuestsAsync(charId);
            this._logger.log(`guessed: the assignment slots answer 207 alone, no 1057 after it (the 1057 rides one of the two slot asks seen) (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [AssignmentSlots.serialize(offeredQuests)], String(TagManager.tagOf(AssignmentSlots)));
        } catch (error) {
            this._logger.logError(`assignment slots of sn=${sn} failed`, error);
        }
    }

    // the session's ship.pet: the summoned pet carried present, or the carried one recalled
    _carryShipPet(session, summoned, summonCount) {
        if (summoned !== null) {
            session.shipPet = {
                petUid: summoned.id,
                petName: summoned.pet_name,
                infoId: summoned.pet_info_id,
                level: summoned.pet_level,
                exp: summoned.exp,
                hunger: summoned.hunger,
                stats: [summoned.required_exp, summoned.max_exp, summoned.hp, summoned.res_damage, summoned.hp_recovery, summoned.def_break, summoned.atk_balance, summoned.atk, summoned.def, summoned.critical, summoned.res_critical],
                skillRows: summoned.skills ?? [],
                state: "present",
                summonCount,
            };
        } else if (session.shipPet !== null) {
            session.shipPet = { ...session.shipPet, state: "recalled", summonCount };
        }
    }

    // the session's ship.mate: the picked mate carried operating, or the carried one stopped
    _carryShipMate(session, picked) {
        session.shipMate = picked === null ? (session.shipMate === null ? null : { ...session.shipMate, state: "stopped" }) : { mateUid: picked.mateUid, mateId: picked.mateId, state: "operating" };
    }

    // the char id of the picked char, null with a log when none is picked
    async _pickedCharIdAsync(sn, what) {
        const session = this._worldTopic.session(sn);
        if (session.charId === null) {
            this._logger.debug?.(`world <- ${what} before a character is picked -> no answer (sn=${sn})`);
            return null;
        }
        return tableCharId(session.charId);
    }

    // the answers every mate flow ends with: 321 of the char's mates as its stats give them now, then the keyed 1057
    async _pushMateRosterAsync(sn, charId) {
        const after = await this._statAnswers2Async(charId);
        if (after.mates !== null) this._worldTopic.pushWorld(sn, [after.mates], String(TagManager.tagOf(TagManager.CharMates)));
        const record = await CharHandler.charRecordAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, BigInt(this._runtime.nowDotNetTicksText()), this._runtime.nowUnixMs(), 0);
        this._worldTopic.pushWorld(sn, [record], String(TagManager.tagOf(TagManager.CharRecord)));
    }

    // 687 of the char's AP as it stands
    async _pushActionPointsAsync(sn, charId) {
        const ActionPoints = TagManager.ActionPoints;
        const { ap } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
        this._worldTopic.pushWorld(sn, [ActionPoints.serialize(ap, TagManager.ActionPoints.FIXED_MEDITATION_TIME)], String(TagManager.tagOf(ActionPoints)));
    }

    /**
     * one quick slot of the set in use ("" clears it): the whole bar, then the town refresh; in a solo fight the battle quick slots
     * first. Every bind is answered
     * @param {string} sn
     * @param {number} slotIndex
     * @param {string} shortcut
     */
    async pushSetQuickSlotAsync(sn, slotIndex, shortcut) {
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- quick slot before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const slot = await CharHandler.planSetSlotAsync(this._charRepo, charId, slotIndex, shortcut);
            const trans = await this._db.beginAsync();
            try {
                await CharHandler.writeSetSlotAsync(trans, this._charRepo, slot);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }

            if (session.expedition?.stage === EXPEDITION_STAGE.FIGHTING) {
                const { SOLO_MEMBER_INDEX } = TagManager.BattleInventory;
                const inventory = await CharHandler.battleInventoryAsync(this._charRepo, this._itemRepo, this._db3Repo, charId, slot.bar, SOLO_MEMBER_INDEX, Number(sn));
                const answers = [inventory, ...CharHandler.setSlotAnswers(slot)];
                this._worldTopic.pushWorld(sn, answers, WorldTopic.frameTags(answers));
                return;
            }
            const answers = CharHandler.setSlotAnswers(slot);
            this._worldTopic.pushWorld(sn, answers, WorldTopic.frameTags(answers));
        } catch (error) {
            this._logger.logError(`quick slot ${slotIndex} of sn=${sn} failed`, error);
        }
    }

    /**
     * a set tab's new name, then the tabs; a name with a space, or a tab the char does not have, is refused: 1051 before the tabs
     * @param {string} sn
     * @param {number} setTab
     * @param {string} name
     */
    async pushRenameEquipSetAsync(sn, setTab, name) {
        const EquipTabs = TagManager.EquipTabs;
        const SystemMessage = TagManager.SystemMessage;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- equipment set rename before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const tabs = await this._charRepo.selectEquipTabsAsync(charId);
            const isAccepted = EquipmentSetState.isSetName(name) && tabs[setTab] !== undefined;
            if (isAccepted) {
                const trans = await this._db.beginAsync();
                try {
                    await this._charRepo.updateEquipSetNameAsync(trans, tabs[setTab].equip_set_id, name);
                    await trans.commitAsync();
                } catch (error) {
                    await trans.rollbackAsync();
                    throw error;
                }
            } else {
                this._worldTopic.pushWorld(sn, [SystemMessage.serialize(SystemMessage.RENAME_REFUSED, [], SystemMessage.NOTICE_KIND)], String(TagManager.tagOf(SystemMessage)));
            }
            this._worldTopic.pushWorld(sn, [EquipTabs.serialize(isAccepted ? tabs.with(setTab, { ...tabs[setTab], set_name: name }) : tabs)], String(TagManager.tagOf(EquipTabs)));
        } catch (error) {
            this._logger.logError(`equipment set ${setTab} rename of sn=${sn} failed`, error);
        }
    }

    /**
     * the quick quest list of the quick quest dialog: 466, no party for any quest asked
     * @param {string} sn
     * @param {number[]} questIndexes
     */
    async pushQuickQuestListAsync(sn, questIndexes) {
        const Tag = TagManager.NoQuickParties;
        const code = TagManager.tagOf(Tag);
        try {
            if (this._worldTopic.session(sn).charId === null) {
                this._logger.debug?.(`world <- quick quest list before a character is picked -> no answer (sn=${sn})`);
                return;
            }

            this._worldTopic.pushWorld(sn, [Tag.serialize(questIndexes.length)], String(code));
        } catch (error) {
            this._logger.logError(`quick quest list of sn=${sn} failed`, error);
        }
    }

    /** the idle ack: 419, the char's stat rank and score @param {string} sn */
    async pushIdleAckAsync(sn) {
        const Tag = TagManager.StatRank;
        const code = TagManager.tagOf(Tag);
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- idle ack before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const stats = await CharHandler.charStatsAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, charId);
            const titles = await this._charRepo.selectCharTitlesAsync(charId);
            const rank = this._statRankings[StatRanking.statTypeOf(stats.classId)].rankOf(charId);

            this._worldTopic.pushWorld(sn, [Tag.serialize(rank, stats.statRankScore(titles))], String(code));
        } catch (error) {
            this._logger.logError(`idle ack of sn=${sn} failed`, error);
        }
    }

    /**
     * the quest journal opened: 410, the char's stored UI options; a char that never uploaded them gets the absent record, so the
     * client does not keep the options (quickEmotion and the rest) of the char played before it in the session
     * @param {string} sn
     */
    async pushQuestJournalAsync(sn) {
        const Tag = TagManager.UiOptions;
        const code = TagManager.tagOf(Tag);
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- quest journal before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const uiOption = (await this._charRepo.selectCharUiOptionAsync(tableCharId(session.charId)))?.ui_option ?? null;
            if (uiOption === null) this._logger.log(`world <- quest journal of a char without UI options -> the absent record (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [Tag.serialize(uiOption)], String(code));
        } catch (error) {
            this._logger.logError(`quest journal of sn=${sn} failed`, error);
        }
    }

    /** the UI options the client uploads (409), kept for the next 410; no answer @param {string} sn @param {string} uiOption the JSON text */
    async saveUiOptionAsync(sn, uiOption) {
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- ui options before a character is picked -> not kept (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            this._rememberPendingSetting(charId, "ui_option", uiOption);
            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.insertCharUiOptionAsync(trans, charId, uiOption);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._forgetPendingSetting(charId, "ui_option");
        } catch (error) {
            this._logger.logError(`ui options of sn=${sn} failed`, error);
        }
    }

    /**
     * the equipped weapon hidden or shown: kept, then the new look, the village look
     * @param {string} sn
     * @param {{ isHidden: boolean }} request
     */
    async pushHideWeaponAsync(sn, { isHidden }) {
        await this._changeLookAsync(sn, `hide weapon ${isHidden}`, options => LookOptions.withWeaponHidden(options, isHidden));
    }

    /**
     * the equipped helmet or an avatar part hidden or shown: kept, then the new look, the village look; a part no look option
     * shows = no answer
     * @param {string} sn
     * @param {{ isHelmetHidden: boolean, part: number, isPartHidden: boolean }} request
     */
    async pushHidePartAsync(sn, request) {
        await this._changeLookAsync(sn, `hide part ${request.part}`, options => LookOptions.withPartHidden(options, request));
    }

    /**
     * the weapon effect the player selected: a setting of the set in use, stored in the char's and the set's look options as it is
     * asked (the effect shown is worked out by WeaponEffect from the worn weapon), then the answer order look -> dress toast -> the
     * village look event
     * @param {string} sn
     * @param {{ level: number }} request
     */
    async pushWeaponEffectAsync(sn, { level }) {
        const SystemMessage = TagManager.SystemMessage;
        const CharLook = TagManager.CharLook;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- weapon effect ${level} before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const before = CharacterRows.fromRow(await this._charRepo.selectCharAppearanceAsync(charId));
            const lookOptionsJson = CharacterRows.toJson({ ...before.look_options, weapon_effect: level });
            const trans = await this._db.beginAsync();
            let equipSetId;
            try {
                equipSetId = await this._charRepo.updateCharLookOptionsAsync(trans, charId, lookOptionsJson);
                if (equipSetId !== null) await this._charRepo.updateEquipSetLookOptionsAsync(trans, equipSetId, lookOptionsJson);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._logger.log(`world <- weapon effect ${level} set on the set in use ${equipSetId} (sn=${sn})`);
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAppearanceAsync(charId));
            const items = ItemRows.fromRows(await this._itemRepo.selectItemsAsync(CharLookModel.itemIds(char)));
            this._worldTopic.pushWorld(sn, [CharLook.serialize(char, items, await this._weaponEffectBasisAsync(charId), await this._crystalStateAsync(charId))], String(TagManager.tagOf(CharLook)));
            this._worldTopic.pushWorld(sn, [SystemMessage.serialize(SystemMessage.WEAPON_EFFECT_SET, [], SystemMessage.CHAT_KIND)], String(TagManager.tagOf(SystemMessage)));
            await this._pushVillageLook2Async(session, charId);
        } catch (error) {
            this._logger.logError(`weapon effect ${level} of sn=${sn} failed`, error);
        }
    }

    /**
     * the dye dialog's submit: the dye answer with one entry per held dye code among the submitted options, with its palette
     * colours; nothing held = no answer
     * @param {string} sn
     * @param {{ options: string[], actionSeq: number, chosenName: string | null }} request
     */
    async pushDyeSubmitAsync(sn, { options, actionSeq, chosenName }) {
        const SearchItemResult = TagManager.SearchItemResult;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- dye submit before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const held = ItemRows.fromRows(await this._itemRepo.selectHeldItemsOfClassesAsync(charId, options));
            const dyes = [...new Set(held.map(row => row.val.item_class_key))]
                .map(code => ({ code, palette: DyePalette.of(code) }))
                .filter(dye => dye.palette !== null)
                .map(dye => ({ code: dye.code, head: dye.palette.head, coloursHex: dye.palette.coloursHex }));
            if (dyes.length === 0) {
                this._logger.log(`world <- dye submit ${JSON.stringify(chosenName)}: no held dye item -> no answer (sn=${sn})`);
                return;
            }
            this._worldTopic.pushWorld(sn, [SearchItemResult.serialize(dyes, actionSeq)], String(TagManager.tagOf(SearchItemResult)));
        } catch (error) {
            this._logger.logError(`dye submit of sn=${sn} failed`, error);
        }
    }

    /**
     * a dye apply: one dye item of the effect code is used up and the dye colour goes over the visible channels of
     * code or a buff class on the tag = no answer.
     * @param {string} sn
     * @param {{ effectCode: string, count: number, actionSeq: number, targetIndex: number, effectClass: number }} request
     */
    async pushDyeApplyAsync(sn, { effectCode, count, actionSeq, targetIndex, effectClass }) {
        const CharLook = TagManager.CharLook;
        const UpsertItems = TagManager.UpsertItems;
        const label = `dye apply ${effectCode} target ${targetIndex}`;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- ${label} before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            if (effectClass !== DyeRequests.CLASS_DYE) {
                this._logger.log(`world <- ${label}: effect class ${effectClass} is a buff on the dye tag -> no answer (sn=${sn})`);
                return;
            }
            const palette = DyePalette.of(effectCode);
            const colour = DyePalette.colourOf(effectCode);
            if (palette === null || colour === null) {
                this._logger.log(`world <- ${label}: unknown dye code -> no answer (sn=${sn})`);
                return;
            }
            const held = ItemRows.fromRows(await this._itemRepo.selectHeldItemsOfClassesAsync(charId, [effectCode]));
            const dye = held[0];
            if (dye === undefined) {
                this._logger.log(`world <- ${label}: no held dye item -> no answer (sn=${sn})`);
                return;
            }
            const worn = await this._itemRepo.selectWornPartsAsync(charId);
            const items = ItemRows.fromRows(await this._itemRepo.selectItemsAsync(DyePalette.scopeOf(effectCode, worn).map(row => row.item_id)));
            const painted = items.map(item => DyePalette.painted(item, colour));
            const quantityLeft = dye.val.quantity - count;
            const usedUp = quantityLeft > 0 ? [] : [dye.id];
            const trans = await this._db.beginAsync();
            try {
                if (quantityLeft > 0) await this._itemRepo.updateItemAsync(trans, ItemRows.toRow({ ...dye, val: { ...dye.val, quantity: quantityLeft } }));
                else await this._itemRepo.deleteItemAsync(trans, dye.id);
                for (const item of painted) await this._itemRepo.updateItemAsync(trans, ItemRows.toRow(item));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const paintedIds = painted.map(item => item.id);
            const rows = ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync(quantityLeft > 0 ? [...paintedIds, dye.id] : paintedIds));
            this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, rows), this._runtime.nowDotNetTicksText(), usedUp)], String(TagManager.tagOf(UpsertItems)));
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAppearanceAsync(charId));
            this._worldTopic.pushWorld(sn, [CharLook.serialize(char, ItemRows.fromRows(await this._itemRepo.selectItemsAsync(CharLookModel.itemIds(char))), await this._weaponEffectBasisAsync(charId), await this._crystalStateAsync(charId))], String(TagManager.tagOf(CharLook)));
            await this._pushVillageLook2Async(session, charId);
            this._logger.log(`world <- ${label} actionSeq ${actionSeq}: ${painted.length} part(s) painted, dye item used (sn=${sn})`);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * the item uses another colour slot, a slot it does not have yet starting from its CustomizeDefaultInfo colours: the village
     * 813 when the item is worn, then 1065 of the item, 890, 878, 658, 1067, 491. Not the char's item, or a slot past the account's
     * unlocked colour slots = no answer
     * @param {string} sn
     * @param {{ itemId: bigint, colorSlotIndex: number }} request
     */
    async pushDyeColorSlotSelectAsync(sn, { itemId, colorSlotIndex }) {
        const UpsertItems = TagManager.UpsertItems;
        const label = `dye colour slot ${colorSlotIndex} of item ${itemId}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const item = ItemRows.fromRow(await this._itemRepo.selectHeldItemAsync(charId, itemId));
            if (item === null || colorSlotIndex >= await this._dyeColorSlotCountAsync(charId)) {
                this._logger.log(`world <- ${label} refused (sn=${sn})`);
                return;
            }
            const newSet = ItemDye.newSetOf(await this._customizeDefaultColoursAsync(item.val.item_class_key));
            const changed = { ...item, val: ItemDye.withColorSlot(item.val, colorSlotIndex, newSet) };
            const trans = await this._db.beginAsync();
            try {
                await this._itemRepo.updateItemAsync(trans, ItemRows.toRow(changed));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const rows = ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync([itemId]));
            const itemFrame = UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, rows), this._runtime.nowDotNetTicksText(), []);
            await this._pushDyeAnswersAsync(sn, charId, itemId, itemFrame);
            this._logger.log(`world <- ${label}: in use (sn=${sn})`);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * a part of the item's colour slot dyed with the colour the ampoule carries, one ampoule used: the village 813 when the item is
     * worn, then UpsertItems of the dyed item and the ampoule (the dyed item first), WornItems, CharLook, QuickSlotRefresh,
     * CharStats, AvatarSynthesis. An item or ampoule the char
     * does not hold, an ampoule that does not dye the item's kind, a part the item does not dye, a slot past the account's unlocked
     * colour slots or an ampoule without a colour = no answer
     * @param {string} sn
     * @param {{ targetItemId: bigint, dyeItemId: bigint, partIndex: number, colorSlotIndex: number }} request
     */
    async pushDyeCashAsync(sn, { targetItemId, dyeItemId, partIndex, colorSlotIndex }) {
        const UpsertItems = TagManager.UpsertItems;
        const label = `dye cash item ${targetItemId} part ${partIndex} slot ${colorSlotIndex} with ${dyeItemId}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const target = ItemRows.fromRow(await this._itemRepo.selectHeldItemAsync(charId, targetItemId));
            const dye = ItemRows.fromRow(await this._itemRepo.selectHeldItemAsync(charId, dyeItemId));
            const refusalOf = async () => {
                if (target === null || dye === null || targetItemId === dyeItemId) return "not the char's items";
                if (!ItemDye.dyesCategory(dye.val.item_class_key, target.category)) return `${dye.val.item_class_key} does not dye ${target.category}`;
                const itemClass = target.val.item_class_key;
                const equipInfos = (await this._db3Repo.selectEquipItemInfosByClassAsync()).get(itemClass) ?? [];
                const isDyeable = equipInfos.some(row => row.dyeable === 1);
                const usesExtendedColours = equipInfos.some(row => row.use_ex_color === 1);
                const dyeableParts = (await this._db3Repo.selectDyeablePartByClassAsync()).get(itemClass);
                if (!isDyeable || !ItemDye.isDyeablePart(dyeableParts, partIndex, usesExtendedColours)) return `part ${partIndex} of ${itemClass} takes no dye`;
                if (colorSlotIndex >= await this._dyeColorSlotCountAsync(charId)) return `colour slot ${colorSlotIndex} not unlocked`;
                if (ItemDye.colourOf(dye.val) === null) return "the ampoule carries no colour";
                return null;
            };
            const refusal = await refusalOf();
            if (refusal !== null) {
                this._logger.log(`world <- ${label} refused: ${refusal} (sn=${sn})`);
                return;
            }
            const newSet = ItemDye.newSetOf(await this._customizeDefaultColoursAsync(target.val.item_class_key));
            const dyed = { ...target, val: ItemDye.dyed(target.val, colorSlotIndex, partIndex, ItemDye.colourOf(dye.val), newSet) };
            const trans = await this._db.beginAsync();
            let quantityLeft;
            try {
                await this._itemRepo.updateItemAsync(trans, ItemRows.toRow(dyed));
                quantityLeft = await this._itemRepo.updateConsumedItemAsync(trans, dyeItemId, 1);
                if (quantityLeft < 0) throw new Error(`ampoule ${dyeItemId} not held`);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const rowIds = quantityLeft > 0 ? [targetItemId, dyeItemId] : [targetItemId];
            const found = ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync(rowIds));
            const rows = await ItemHandler.withEnchantLinesAsync(this._db3Repo, rowIds.map(id => found.find(row => row.id === id)));
            const nowTicks = this._runtime.nowDotNetTicksText();
            const itemFrame = quantityLeft > 0
                ? UpsertItems.serialize(rows, nowTicks, [])
                : UpsertItems.serialRowsBeforeUsedUp(TagManager.tagOf(UpsertItems), rows, nowTicks, [dyeItemId]);
            await this._pushCashDyeAnswersAsync(sn, charId, targetItemId, itemFrame);
            this._logger.log(`world <- ${label}: dyed, ${quantityLeft} ampoule(s) left (sn=${sn})`);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    // the colour slots the char's account has unlocked (DyeColorSlots), at most the client's 5
    async _dyeColorSlotCountAsync(charId) {
        const { user_id: userId } = await this._userRepo.selectUserCharAsync(charId);
        const unlocked = DressSkillReward.colorSlotCountOf(await this._db3Repo.selectDressSkillRewardsAsync(), await this._userRepo.selectUserDressOwnersAsync(userId));
        return Math.min(unlocked, ItemDye.MAX_COLOR_SLOTS);
    }

    /** the item's CustomizeDefaultInfo colours, undefined when it has none @param {string} itemClass */
    async _customizeDefaultColoursAsync(itemClass) {
        return (await this._db3Repo.selectBaseLookColorByClassAsync()).get(itemClass);
    }

    // a cash dye's answers after the items: the village look when the item is worn, then the look, the stats, the avatar synthesis, the quick slots
    async _pushCashDyeAnswersAsync(sn, charId, itemId, itemFrame) {
        const AvatarSynthesis = TagManager.AvatarSynthesis;
        const CharLook = TagManager.CharLook;
        const CharStats = TagManager.CharStats;
        const QuickSlotRefresh = TagManager.QuickSlotRefresh;
        const UpsertItems = TagManager.UpsertItems;
        const session = this._worldTopic.session(sn);
        const worn = await this._itemRepo.selectWornPartsAsync(charId);
        const char = CharacterRows.fromRow(await this._charRepo.selectCharAppearanceAsync(charId));
        const lookItems = ItemRows.fromRows(await this._itemRepo.selectItemsAsync(CharLookModel.itemIds(char)));
        const { quick_slots: quickSlots } = CharacterRows.fromRow(await this._charRepo.selectQuickSlotsAsync(charId));
        const { stats } = await this._statAnswers2Async(charId);
        if (worn.some(row => String(row.item_id) === String(itemId))) await this._pushVillageLook2Async(session, charId);

        this._worldTopic.pushWorld(sn, [itemFrame], String(TagManager.tagOf(UpsertItems)));
        this._worldTopic.pushWorld(sn, [CharLook.serialize(char, lookItems, await this._weaponEffectBasisAsync(charId), await this._crystalStateAsync(charId))], String(TagManager.tagOf(CharLook)));
        this._worldTopic.pushWorld(sn, [CharStats.serialize(stats)], String(TagManager.tagOf(CharStats)));
        this._worldTopic.pushWorld(sn, [AvatarSynthesis.serialize()], String(TagManager.tagOf(AvatarSynthesis)));
        this._worldTopic.pushWorld(sn, [QuickSlotRefresh.serialize(QuickSlots.bar(quickSlots))], String(TagManager.tagOf(QuickSlotRefresh)));
    }

    // a dye's answers after its 1065: the village 813 when the item is worn, then 890, 878, 658, 1067, 491
    async _pushDyeAnswersAsync(sn, charId, itemId, itemFrame) {
        const AvatarSynthesis = TagManager.AvatarSynthesis;
        const CharLook = TagManager.CharLook;
        const CharStats = TagManager.CharStats;
        const QuickSlotRefresh = TagManager.QuickSlotRefresh;
        const UpsertItems = TagManager.UpsertItems;
        const WornItems = TagManager.WornItems;
        const session = this._worldTopic.session(sn);
        const worn = await this._itemRepo.selectWornPartsAsync(charId);
        const setItems = await this._itemRepo.selectSetItemsAsync(charId);
        const equipmentSetState = EquipmentSetState.inStep2(session, worn, setItems);
        const char = CharacterRows.fromRow(await this._charRepo.selectCharAppearanceAsync(charId));
        const lookItems = ItemRows.fromRows(await this._itemRepo.selectItemsAsync(CharLookModel.itemIds(char)));
        const { quick_slots: quickSlots } = CharacterRows.fromRow(await this._charRepo.selectQuickSlotsAsync(charId));
        const { stats } = await this._statAnswers2Async(charId);
        if (worn.some(row => String(row.item_id) === String(itemId))) await this._pushVillageLook2Async(session, charId);

        this._worldTopic.pushWorld(sn, [itemFrame], String(TagManager.tagOf(UpsertItems)));
        this._worldTopic.pushWorld(sn, [WornItems.serialize(worn, equipmentSetState.listed2(setItems))], String(TagManager.tagOf(WornItems)));
        this._worldTopic.pushWorld(sn, [CharLook.serialize(char, lookItems, await this._weaponEffectBasisAsync(charId), await this._crystalStateAsync(charId))], String(TagManager.tagOf(CharLook)));
        this._worldTopic.pushWorld(sn, [QuickSlotRefresh.serialize(QuickSlots.bar(quickSlots))], String(TagManager.tagOf(QuickSlotRefresh)));
        this._worldTopic.pushWorld(sn, [CharStats.serialize(stats)], String(TagManager.tagOf(CharStats)));
        this._worldTopic.pushWorld(sn, [AvatarSynthesis.serialize()], String(TagManager.tagOf(AvatarSynthesis)));
    }

    // the new look options of the char, then its 875 and village 813; false = nothing changed
    async _changeLookAsync(sn, label, change) {
        const CharLook = TagManager.CharLook;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- ${label} before a character is picked -> no answer (sn=${sn})`);
                return false;
            }
            const charId = tableCharId(session.charId);
            const before = CharacterRows.fromRow(await this._charRepo.selectCharAppearanceAsync(charId));
            const lookOptions = change(before.look_options);
            if (lookOptions === null) {
                this._logger.log(`world <- ${label}: no look option -> no answer (sn=${sn})`);
                return false;
            }
            const trans = await this._db.beginAsync();
            try {
                const lookOptionsJson = CharacterRows.toJson(lookOptions);
                const equipSetId = await this._charRepo.updateCharLookOptionsAsync(trans, charId, lookOptionsJson);
                if (equipSetId !== null) await this._charRepo.updateEquipSetLookOptionsAsync(trans, equipSetId, lookOptionsJson);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAppearanceAsync(charId));
            const items = ItemRows.fromRows(await this._itemRepo.selectItemsAsync(CharLookModel.itemIds(char)));
            this._worldTopic.pushWorld(sn, [CharLook.serialize(char, items, await this._weaponEffectBasisAsync(charId), await this._crystalStateAsync(charId))], String(TagManager.tagOf(CharLook)));
            await this._pushVillageLook2Async(session, charId);
            return true;
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
            return false;
        }
    }

    /**
     * the key bindings the client uploads: kept, then KeyBindings with the kept key bindings
     * @param {string} sn
     * @param {{ control_mode: number, bindings: { button_code: number, bound_command: string }[] }} keyBinding
     */
    async pushKeyBindingAsync(sn, keyBinding) {
        const KeyBindings = TagManager.KeyBindings;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- key bindings before a character is picked -> not kept (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const keyBindingText = CharSettingsModel.toJson(keyBinding);
            this._rememberPendingSetting(charId, "key_binding", keyBindingText);
            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.insertCharKeyBindingAsync(trans, charId, keyBindingText);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._forgetPendingSetting(charId, "key_binding");
            const settings = CharSettingsModel.fromRow(await this._charRepo.selectCharSettingsAsync(charId));

            this._worldTopic.pushWorld(sn, [KeyBindings.serialize(settings.key_binding)], String(TagManager.tagOf(KeyBindings)));
        } catch (error) {
            this._logger.logError(`key bindings of sn=${sn} failed`, error);
        }
    }

    /**
     * console variables the client uploads (all or some): merged by name into the stored ones, no answer
     * @param {string} sn
     * @param {Record<string, number>} consoleVariable
     */
    async saveConsoleVariableAsync(sn, consoleVariable) {
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- console variables before a character is picked -> not kept (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const settings = CharSettingsModel.fromRow(await this._charRepo.selectCharSettingsAsync(charId));
            const stored = settings?.console_variable ?? {};
            const consoleVariableText = CharSettingsModel.toJson({ ...stored, ...consoleVariable });
            this._rememberPendingSetting(charId, "console_variable", consoleVariableText);
            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.insertCharConsoleVariableAsync(trans, charId, consoleVariableText);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._forgetPendingSetting(charId, "console_variable");
        } catch (error) {
            this._logger.logError(`console variables of sn=${sn} failed`, error);
        }
    }

    /**
     * a photo mode preset saved in the photo studio: the char's preset of that slot is replaced and becomes the selected one; the 111
     * answer carries the saved preset
     * @param {string} sn
     * @param {{ slotIdx: number, presetText: string }} ask
     */
    async savePhotoPresetAsync(sn, { slotIdx, presetText }) {
        const PhotoPresetSaveAck = TagManager.PhotoPresetSaveAck;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- photo preset save before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const stored = CharSettingsModel.fromRow(await this._charRepo.selectCharSettingsAsync(charId))?.photo_mode_preset ?? null;
            const saved = { slot_idx: slotIdx, preset_text: presetText };
            const settings = [...(stored?.settings ?? []).filter(setting => setting.slot_idx !== slotIdx), saved].toSorted((a, b) => a.slot_idx - b.slot_idx);
            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.insertCharPhotoModePresetAsync(trans, charId, CharSettingsModel.toJson({ selected_idx: slotIdx, settings }));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._worldTopic.pushWorld(sn, [PhotoPresetSaveAck.serialize(PhotoPresetSaveAck.RESULT_SAVED, [saved])], String(TagManager.tagOf(PhotoPresetSaveAck)));
        } catch (error) {
            this._logger.logError(`photo preset save of sn=${sn} failed`, error);
        }
    }

    /**
     * a post processing config put into a preset slot: the char's preset of that slot is replaced and becomes the selected one; the
     * 114 answer carries every preset the char has saved, by slot
     * @param {string} sn
     * @param {{ slotIndex: number, configJson: string }} ask
     */
    async savePostProcessingPresetAsync(sn, { slotIndex, configJson }) {
        const PostProcessingPresetSaveAck = TagManager.PostProcessingPresetSaveAck;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- post processing preset save before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const stored = CharSettingsModel.fromRow(await this._charRepo.selectCharSettingsAsync(charId))?.post_processing_preset ?? null;
            const saved = { slot_idx: slotIndex, preset_text: configJson };
            const settings = [...(stored?.settings ?? []).filter(setting => setting.slot_idx !== slotIndex), saved].toSorted((a, b) => a.slot_idx - b.slot_idx);
            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.upsertCharPostProcessingPresetAsync(trans, charId, CharSettingsModel.toJson({ selected_idx: slotIndex, settings }));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._worldTopic.pushWorld(sn, [PostProcessingPresetSaveAck.serialize(PostProcessingPresetSaveAck.RESULT_SAVED, settings)], String(TagManager.tagOf(PostProcessingPresetSaveAck)));
        } catch (error) {
            this._logger.logError(`post processing preset save of sn=${sn} failed`, error);
        }
    }

    /** the chat tabs the client uploads (505), kept for the next 504; no answer @param {string} sn @param {object[]} chatTab */
    async saveChatTabAsync(sn, chatTab) {
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- chat tabs before a character is picked -> not kept (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const chatTabText = CharSettingsModel.toJson(chatTab);
            this._rememberPendingSetting(charId, "chat_tab", chatTabText);
            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.insertCharChatTabAsync(trans, charId, chatTabText);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._forgetPendingSetting(charId, "chat_tab");
        } catch (error) {
            this._logger.logError(`chat tabs of sn=${sn} failed`, error);
        }
    }

    /**
     * a quick-slot bind: the item of the uid onto the slot, answered with the whole item-bound entries
     * table - a bind never drops the rows the session already carries
     * @param {string} sn
     * @param {Buffer} body [guid16][01][u32 slot][u64 uid][str container]
     */
    async pushQuickSlotBindAsync(sn, body) {
        const QuickSlotEntries = TagManager.QuickSlotEntries;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- quick slot bind before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const slotNo = body.readUInt32BE(17);
            const uid = body.readBigUInt64BE(21);
            const [item] = ItemRows.fromRows(await this._itemRepo.selectItemsAsync([uid]));
            if (item === undefined) {
                this._logger.log(`world <- quick slot bind of an item the char does not have -> no answer (sn=${sn})`);
                return;
            }
            const shortcut = item.val.item_class_key;
            const slot = await CharHandler.planSetSlotAsync(this._charRepo, charId, slotNo, shortcut);
            const trans = await this._db.beginAsync();
            try {
                await CharHandler.writeSetSlotAsync(trans, this._charRepo, slot);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            for (const [rowSlot, row] of session.quickSlotItemRows) if (row.uid === uid) session.quickSlotItemRows.delete(rowSlot);
            session.quickSlotItemRows.set(slotNo, { uid, key: shortcut });
            this._worldTopic.pushWorld(sn, [QuickSlotEntries.serialize(this._quickSlotItemRows(session))], String(TagManager.tagOf(QuickSlotEntries)));
        } catch (error) {
            this._logger.logError(`quick slot bind of sn=${sn} failed`, error);
        }
    }

    /**
     * a quick-slot drag between two slots: both slots' contents swap (the bar and the item-bound table),
     * answered with the whole entries table
     * @param {string} sn
     * @param {Buffer} body [guid16][01][u32 from][u32 to]
     */
    async pushQuickSlotMoveAsync(sn, body) {
        const QuickSlotEntries = TagManager.QuickSlotEntries;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- quick slot move before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const from = body.readUInt32BE(17);
            const to = body.readUInt32BE(21);
            const { equip_set_id: equipSetId, quick_slots: stored } = CharacterRows.fromRow(await this._charRepo.selectQuickSlotsAsync(charId));
            const bar = QuickSlots.bar(stored);
            const carried = bar[String(from)] ?? "";
            bar[String(from)] = bar[String(to)] ?? "";
            bar[String(to)] = carried;
            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.updateQuickSlotsAsync(trans, equipSetId, CharacterRows.toJson(QuickSlots.filled(bar)));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const movedFrom = session.quickSlotItemRows.get(from) ?? null;
            const movedTo = session.quickSlotItemRows.get(to) ?? null;
            session.quickSlotItemRows.delete(from);
            session.quickSlotItemRows.delete(to);
            if (movedTo !== null) session.quickSlotItemRows.set(from, movedTo);
            if (movedFrom !== null) session.quickSlotItemRows.set(to, movedFrom);
            this._worldTopic.pushWorld(sn, [QuickSlotEntries.serialize(this._quickSlotItemRows(session))], String(TagManager.tagOf(QuickSlotEntries)));
        } catch (error) {
            this._logger.logError(`quick slot move of sn=${sn} failed`, error);
        }
    }

    /** the session's item-bound rows as the 381 table wants them: slot ascending @param {object} session */
    _quickSlotItemRows(session) {
        return [...session.quickSlotItemRows.entries()].sort((a, b) => a[0] - b[0]).map(([slot, row]) => ({ slot, uid: row.uid, key: row.key }));
    }

    /** the quick slot refresh: the bar's shortcuts bound to a character @param {string} sn */
    async pushQuickSlotRefreshAsync(sn) {
        const Tag = TagManager.QuickSlotRefresh;
        const code = TagManager.tagOf(Tag);
        try {
            const charId = await this._pickedCharIdAsync(sn, "quick slot refresh");
            if (charId === null) return;
            const { quick_slots: quickSlots } = CharacterRows.fromRow(await this._charRepo.selectQuickSlotsAsync(charId));

            this._worldTopic.pushWorld(sn, [Tag.serialize(QuickSlots.bar(quickSlots))], String(code));
        } catch (error) {
            this._logger.logError(`quick slot refresh of sn=${sn} failed`, error);
        }
    }

    async _wornAppearanceFramesAsync(session, charId, accessoryParts) {
        const { UpsertItems, WornItems, CharLook } = TagManager;
        const worn = await this._itemRepo.selectWornPartsAsync(charId);
        const setItems = await this._itemRepo.selectSetItemsAsync(charId);
        session.equipmentSetState.syncDictionary2(setItems);
        const char = CharacterRows.fromRow(await this._charRepo.selectCharAppearanceAsync(charId));
        const items = ItemRows.fromRows(await this._itemRepo.selectItemsAsync(CharLookModel.itemIds(char)));
        const wornByPart = new Map(worn.map(row => [row.part, row.item_id]));
        const accessoryIds = accessoryParts.filter(part => wornByPart.has(part)).map(part => wornByPart.get(part));
        const accessoryRows = accessoryIds.length > 0 ? ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync(accessoryIds)) : [];
        return [
            UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, accessoryRows), this._runtime.nowDotNetTicksText(), []),
            WornItems.serialize(worn, session.equipmentSetState.listed2(setItems)),
            CharLook.serialize(char, items, await this._weaponEffectBasisAsync(charId), await this._crystalStateAsync(charId)),
        ];
    }

    /**
     * a title equipped from the title window: the title persists on the char and the answer set
     * re-pushes its state frames (echo, bar refresh, the worn parts 11-14 rows, the worn parts, the look,
     * the record, the stats, the synthesis)
     * @param {string} sn
     * @param {Buffer} body [guid16][01][u32BE titleId]
     */
    async pushTitleEquipAsync(sn, body) {
        const TitleEcho = TagManager.TitleEcho;
        const CharStats = TagManager.CharStats;
        const AvatarSynthesis = TagManager.AvatarSynthesis;
        const QuickSlotRefresh = TagManager.QuickSlotRefresh;
        const CharRecord = TagManager.CharRecord;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- title equip before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const titleId = body.readUInt32BE(17);
            const now = this._runtime.nowUnixMs();
            const charRow = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.updateCharTitleAsync(trans, charId, titleId, charRow.title_color_idx);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const wornAppearance = await this._wornAppearanceFramesAsync(session, charId, [EquipPart.right_finger, EquipPart.left_finger, EquipPart.earring, EquipPart.belt]);
            const { quick_slots: quickSlots } = CharacterRows.fromRow(await this._charRepo.selectQuickSlotsAsync(charId));
            const after = await this._statAnswers2Async(charId);
            await this._pushVillageLook2Async(session, charId);
            this._worldTopic.pushWorld(sn, [
                TitleEcho.serialize(titleId),
                QuickSlotRefresh.serialize(QuickSlots.bar(quickSlots)),
                ...wornAppearance,
                await CharHandler.charRecordAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, CharRecord.NO_REQUEST, now, 0),
                CharStats.serialize(after.stats),
                AvatarSynthesis.serialize(),
            ], "1015 658 1065 890 878 1057 1067 491");
        } catch (error) {
            this._logger.logError(`title equip of sn=${sn} failed`, error);
        }
    }

    /**
     * a pattern worn or taken off in the character window, kept with its side: the char's look 1057 carrying it, then the 1249 echo of the asked id and slot
     * @param {string} sn
     * @param {{ patternId: number, slot: number }} ask patternId 0 = taken off; slot 0 left, 1 right
     */
    async pushPatternWearAsync(sn, { patternId, slot }) {
        const CharRecord = TagManager.CharRecord;
        const WornPattern = TagManager.WornPattern;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- pattern wear before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const known = patternId === CharService.NO_WORN_PATTERN || (await this._db3Repo.selectPatternsAsync()).some(row => row.pattern_id === patternId);
            if (!known || !CharService.PATTERN_SLOTS.includes(slot)) {
                this._logger.debug?.(`world <- pattern wear of an unknown pattern ${patternId} or slot ${slot} -> no answer (sn=${sn})`);
                return;
            }
            const now = this._runtime.nowUnixMs();
            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.updateCharEquippedPatternAsync(trans, charId, patternId, slot);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const { char, items, weaponEffectBasis, titleCount, pet, mate } = await CharHandler.recordTablesAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, CharRecord, charId, now);
            await this._pushVillageLook2Async(session, charId);
            this._worldTopic.pushWorld(sn, [
                CharRecord.serialize(CharRecord.NO_REQUEST, char, items, weaponEffectBasis, titleCount, pet, mate, now),
                WornPattern.serialize(patternId, slot),
            ], "1057 1249");
        } catch (error) {
            this._logger.logError(`pattern wear of sn=${sn} failed`, error);
        }
    }

    /**
     * pattern favourites set and cleared in the pattern window: the char's patterns take or lose their favourite slot, and the single 1240
     * answer echoes the ask byte-exact
     * @param {string} sn
     * @param {{ setList: { patternId: number, favoriteSlotIdx: number }[], clearList: { patternId: number, favoriteSlotIdx: number }[], payload: Buffer }} ask
     */
    async pushPatternFavoritesAsync(sn, { setList, clearList, payload }) {
        const PatternFavoritesEcho = TagManager.PatternFavoritesEcho;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- pattern favourites before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const trans = await this._db.beginAsync();
            try {
                for (const { patternId, favoriteSlotIdx } of setList) await this._charRepo.updateCharPatternFavoriteSlotAsync(trans, charId, patternId, favoriteSlotIdx);
                for (const { patternId } of clearList) await this._charRepo.updateCharPatternFavoriteSlotAsync(trans, charId, patternId, null);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._worldTopic.pushWorld(sn, [PatternFavoritesEcho.serialize(payload)], String(TagManager.tagOf(PatternFavoritesEcho)));
        } catch (error) {
            this._logger.logError(`pattern favourites of sn=${sn} failed`, error);
        }
    }

    /**
     * a title colour picked in the title window: the colour persists and the single echo answer
     * carries it
     * @param {string} sn
     * @param {Buffer} body [guid16][01][u32BE colourIdx]
     */
    async pushTitleColourAsync(sn, body) {
        const TitleColourEcho = TagManager.TitleColourEcho;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- title colour before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const colourIdx = body.readUInt32BE(17);
            const charRow = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.updateCharTitleAsync(trans, charId, charRow.title_id, colourIdx);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            await this._pushVillageLook2Async(session, charId);
            this._worldTopic.pushWorld(sn, [TitleColourEcho.serialize(colourIdx)], String(TagManager.tagOf(TitleColourEcho)));
        } catch (error) {
            this._logger.logError(`title colour of sn=${sn} failed`, error);
        }
    }

    /**
     * items thrown into the trash can: every listed item row is deleted and one UpsertItems carries their used-up rows; an item the
     * char does not hold refuses the whole request with no answer. The unnamed second list is read and not acted on
     * @param {string} sn
     * @param {{ itemIds: bigint[], text: string | null, unnamedIds: bigint[] }} request
     */
    async pushItemDiscardAsync(sn, request) {
        const UpsertItems = TagManager.UpsertItems;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- item discard before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const { itemIds } = request;
            if (itemIds.length === 0) {
                this._logger.log(`world <- item discard of no item -> no answer (sn=${sn})`);
                return;
            }
            const held = await Promise.all(itemIds.map(itemId => this._itemRepo.selectHeldItemAsync(charId, itemId)));
            const notHeld = itemIds.filter((itemId, index) => held[index] === null);
            if (notHeld.length > 0) {
                this._logger.log(`world <- item discard of items not held ${notHeld.join(",")} refused -> no answer (sn=${sn})`);
                return;
            }
            const trans = await this._db.beginAsync();
            try {
                for (const itemId of itemIds) await this._itemRepo.deleteItemAsync(trans, itemId);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._logger.debug?.(`world <- item discard ${itemIds.join(",")} text=${JSON.stringify(request.text)} unnamed=${request.unnamedIds.join(",")} (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [UpsertItems.serialize([], this._runtime.nowDotNetTicksText(), itemIds)], String(TagManager.tagOf(UpsertItems)));
        } catch (error) {
            this._logger.logError(`item discard of sn=${sn} failed`, error);
        }
    }

    /** the dress cart asked (the dress room entered): DressCartState its rows by cart index @param {string} sn */
    async pushDressCartStateAsync(sn) {
        const DressCartState = TagManager.DressCartState;
        try {
            const charId = await this._pickedCharIdAsync(sn, "dress cart state");
            if (charId === null) return;
            const { rows, cart } = await this._dressCartAsync(sn, charId);
            this._worldTopic.pushWorld(sn, [DressCartState.serialize(DressCart.entriesOf(rows, cart))], String(TagManager.tagOf(DressCartState)));
        } catch (error) {
            this._logger.logError(`dress cart state of sn=${sn} failed`, error);
        }
    }

    /**
     * a row put in the dress cart (DressCart.add: -1 = a new row with the next cart index, a held index = that row replaced), the cart
     * written: DressCartRowAdded the row with its cart index; an index the cart does not hold = no answer
     * @param {string} sn @param {ReturnType<typeof DressCartRequests.add2>} request
     */
    async pushDressCartAddAsync(sn, { cartIndex, row }) {
        const DressCartRowAdded = TagManager.DressCartRowAdded;
        const label = `dress cart add ${row.product_key} at ${cartIndex === DressCart.NEW_ROW ? "new" : cartIndex}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const held = await this._dressCartAsync(sn, charId);
            const added = DressCart.add(held.rows, held.cart, cartIndex, row);
            if (added === null) {
                this._logger.log(`world <- ${label} refused, no such row -> no answer (sn=${sn})`);
                return;
            }
            const trans = await this._db.beginAsync();
            try {
                await CharHandler.writeDressCartAsync(trans, this._charRepo, charId, held.hasRoom, added.rows);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._worldTopic.session(sn).dressCartIndices = added.cart;
            this._logger.log(`world <- ${label} -> cart index ${added.cartIndex} (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [DressCartRowAdded.serialize(added.cartIndex, row, added.isNewRow)], String(TagManager.tagOf(DressCartRowAdded)));
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /** a row taken out of the dress cart, the cart written: DressCartRowRemoved its cart index; an index the cart does not hold = no answer @param {string} sn @param {{ cartIndex: number }} request */
    async pushDressCartRemoveAsync(sn, { cartIndex }) {
        const DressCartRowRemoved = TagManager.DressCartRowRemoved;
        const label = `dress cart remove ${cartIndex}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const held = await this._dressCartAsync(sn, charId);
            const removed = DressCart.remove(held.rows, held.cart, cartIndex);
            if (removed === null) {
                this._logger.log(`world <- ${label} refused, no such row -> no answer (sn=${sn})`);
                return;
            }
            const trans = await this._db.beginAsync();
            try {
                await CharHandler.writeDressCartAsync(trans, this._charRepo, charId, held.hasRoom, removed.rows);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._worldTopic.session(sn).dressCartIndices = removed.cart;
            this._worldTopic.pushWorld(sn, [DressCartRowRemoved.serialize(cartIndex)], String(TagManager.tagOf(DressCartRowRemoved)));
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /** the checkout screen opened on cart rows: DressCartPrices for each asked row @param {string} sn @param {ReturnType<typeof DressCartRequests.priceQuery2>} request */
    async pushDressCartPricesAsync(sn, { rows }) {
        const DressCartPrices = TagManager.DressCartPrices;
        try {
            const charId = await this._pickedCharIdAsync(sn, "dress cart prices");
            if (charId === null) return;
            this._worldTopic.pushWorld(sn, [DressCartPrices.serialize(rows)], String(TagManager.tagOf(DressCartPrices)));
        } catch (error) {
            this._logger.logError(`dress cart prices of sn=${sn} failed`, error);
        }
    }

    /** the dress room's favourite colours asked: FavoriteColours "Success" with the saved colours (none saved = an empty list) @param {string} sn */
    async pushFavoriteColoursAsync(sn) {
        const FavoriteColours = TagManager.FavoriteColours;
        try {
            const charId = await this._pickedCharIdAsync(sn, "favourite colours");
            if (charId === null) return;
            const { favoriteColours: colours } = await CharHandler.dressRoomAsync(this._charRepo, charId);
            this._worldTopic.pushWorld(sn, [FavoriteColours.serialize(FavoriteColours.RESULT.QUERIED, colours)], String(TagManager.tagOf(FavoriteColours)));
        } catch (error) {
            this._logger.logError(`favourite colours of sn=${sn} failed`, error);
        }
    }

    /** the dress room's favourite colours saved whole: FavoriteColours "Success_SaveFavoriteColor" with them echoed @param {string} sn @param {{ colours: number[] }} request */
    async pushFavoriteColoursSaveAsync(sn, { colours }) {
        const FavoriteColours = TagManager.FavoriteColours;
        try {
            const charId = await this._pickedCharIdAsync(sn, "favourite colours save");
            if (charId === null) return;
            const { hasRoom } = await CharHandler.dressRoomAsync(this._charRepo, charId);
            const trans = await this._db.beginAsync();
            try {
                if (hasRoom) await this._charRepo.updateDressRoomFavoriteColoursAsync(trans, charId, JSON.stringify(colours));
                else await this._charRepo.insertDressRoomAsync(trans, charId, JSON.stringify(DressCart.EMPTY), JSON.stringify(colours));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._worldTopic.pushWorld(sn, [FavoriteColours.serialize(FavoriteColours.RESULT.SAVED, colours)], String(TagManager.tagOf(FavoriteColours)));
        } catch (error) {
            this._logger.logError(`favourite colours save of sn=${sn} failed`, error);
        }
    }

    // the char's stored cart rows and this login's cart indices (DressCart.freshIndices on the login's first cart ask)
    async _dressCartAsync(sn, charId) {
        const session = this._worldTopic.session(sn);
        const { hasRoom, cart: rows } = await CharHandler.dressRoomAsync(this._charRepo, charId);
        session.dressCartIndices ??= DressCart.freshIndices(rows);
        return { hasRoom, rows, cart: session.dressCartIndices };
    }


    /**
     * hairs / makeups / underwears / costume packages bought in the customize window or from the dress-room cart's checkout: each item
     * paid with a held coupon of the product's category (CustomizeCouponInfo, the item lasts CustomizePurchase.COUPON_DURATION_DAYS) or
     * with cash (CustomizePriceInfo of the product and term), the look item made and worn (CustomizePurchase.PART_OF_CATEGORY; a
     * package is the box, not worn). Then one answer set whatever the count: [the wallet after a cash buy], UpsertItems (the coupons
     * after their use and the bought items), TirCoinBalances (the constant map this ask answers), CustomizePurchaseAck naming the
     * bought items' cart indices and those not bought, [the wallet again after a cash buy]; the bought rows leave the dress cart. An item of a category without a worn part,
     * no price row, too little cash, a coupon not held or no bag room is not bought; none bought = CustomizePurchaseAck alone
     * @param {string} sn
     * @param {ReturnType<typeof CustomizeRequests.purchase2>} request
     */
    async pushCustomizePurchaseAsync(sn, { currency, items, facePaintings, bodyPaintings, appearances }) {
        const { CharWallet, CustomizePurchaseAck, TirCoinBalances, UpsertItems } = TagManager;
        const label = `customize purchase ${items.map(item => `${item.productKey} term ${item.term} paid ${item.paymentText}`).join(", ")}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const bought = [];
            const refusedIndices = [];
            for (const item of items) {
                const settingsOf = list => list.find(entry => entry.cartIndex === item.cartIndex) ?? null;
                const settings = { facePainting: settingsOf(facePaintings), bodyPainting: settingsOf(bodyPaintings), appearance: settingsOf(appearances) };
                const result = await this._buyCustomizeItemAsync(sn, charId, currency, item, settings);
                if (result === null) refusedIndices.push(item.cartIndex);
                else bought.push(result);
            }
            if (bought.length === 0) {
                this._worldTopic.pushWorld(sn, [CustomizePurchaseAck.serialize([], refusedIndices)], String(TagManager.tagOf(CustomizePurchaseAck)));
                return;
            }
            const held = await this._dressCartAsync(sn, charId);
            const left = bought.reduce((cart, { cartIndex }) => DressCart.remove(cart.rows, cart.cart, cartIndex) ?? cart, { rows: held.rows, cart: held.cart });
            if (left.rows.length !== held.rows.length) {
                const trans = await this._db.beginAsync();
                try {
                    await CharHandler.writeDressCartAsync(trans, this._charRepo, charId, held.hasRoom, left.rows);
                    await trans.commitAsync();
                } catch (error) {
                    await trans.rollbackAsync();
                    throw error;
                }
                this._worldTopic.session(sn).dressCartIndices = left.cart;
            }
            const nowTicks = this._runtime.nowDotNetTicksText();
            const upsertRows = bought.flatMap(result => result.upsertRows);
            const usedUpIds = bought.flatMap(result => result.usedUpIds);
            const isCashPaid = bought.some(result => result.isCash);
            const wallet = isCashPaid ? CharWallet.serialize(await this._userRepo.selectUserBySnAsync(sn)) : null;
            if (wallet !== null) this._worldTopic.pushWorld(sn, [wallet], String(TagManager.tagOf(CharWallet)));
            this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, upsertRows), nowTicks, usedUpIds)], String(TagManager.tagOf(UpsertItems)));
            this._worldTopic.pushWorld(sn, [TirCoinBalances.serialize()], String(TagManager.tagOf(TirCoinBalances)));
            this._worldTopic.pushWorld(sn, [CustomizePurchaseAck.serialize(bought.map(result => result.cartIndex), refusedIndices)], String(TagManager.tagOf(CustomizePurchaseAck)));
            if (wallet !== null) {
                this._logger.log(`guessed: a cash purchase ends with the wallet again, its payment mileage as stored (no mileage is credited) (sn=${sn})`);
                this._worldTopic.pushWorld(sn, [wallet], String(TagManager.tagOf(CharWallet)));
            }
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    // one item of a customize purchase bought in its own transaction (a painting with its settings; an appearance change with its
    // settings: the saved body shape; a colour change voucher: the worn item recoloured): its cart index, whether cash paid, the rows to
    // upsert and the used-up coupon ids; null = not bought (logged)
    async _buyCustomizeItemAsync(sn, charId, currency, item, { facePainting, bodyPainting, appearance }) {
        const { productKey, colours, term, paymentText, couponUid, cartIndex } = item;
        const label = `customize purchase ${productKey} term ${term} paid ${paymentText}`;
        const now = this._runtime.nowUnixMs();
        const user = await this._userRepo.selectUserBySnAsync(sn);
        const category = (await this._db3Repo.selectCustomizeItemCategoriesAsync()).find(row => row.item_class === productKey)?.category ?? null;
        const equipPart = category === null ? null : CustomizePurchase.PART_OF_CATEGORY[category] ?? null;
        const isPackage = category === CustomizePurchase.PACKAGE_CATEGORY;
        const isAppearance = category === CustomizePurchase.APPEARANCE_CATEGORY;
        const colourChangePart = category === null ? null : CustomizePurchase.COLOUR_CHANGE_PART_OF_CATEGORY[category] ?? null;
        const wornId = colourChangePart === null ? null : (await this._itemRepo.selectWornPartsAsync(charId)).find(row => row.part === colourChangePart)?.item_id ?? null;
        const worn = wornId === null ? null : ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync([wornId]))[0] ?? null;
        const costumeTypes = await this._db3Repo.selectCostumeTypesAsync();
        const eyebrowType = appearance === null ? null : costumeTypes.find(row => row.item_class === appearance.eyebrowKey)?.costume_type ?? null;
        const isCoupon = CustomizePurchase.isCouponPayment(couponUid);
        const walletColumn = CustomizePurchase.walletColumnOf(currency);
        const coupon = isCoupon ? ItemRows.fromRow(await this._itemRepo.selectHeldItemAsync(charId, couponUid)) : null;
        // the coupon's CustomizeCouponInfo row of the product's category; of several, the one whose price code the ask's term names (a hair
        // coupon's term is its price code; an appearance coupon's term is -1, its Price 9800)
        const couponInfoRows = isCoupon ? (await this._db3Repo.selectCustomizeCouponsAsync()).filter(row => row.item_class === paymentText && row.category === category) : [];
        const couponInfo = couponInfoRows.find(row => row.price_code === term) ?? couponInfoRows[0] ?? null;
        const price = isCoupon ? null : (await this._db3Repo.selectCustomizePricesAsync()).find(row => row.item_class === productKey && row.duration_days === term) ?? null;
        const refusal = equipPart === null && !isPackage && colourChangePart === null ? `category ${category} has no worn part`
            : colourChangePart !== null && worn === null ? `no item worn on part ${colourChangePart} to recolour`
            : isAppearance && appearance === null ? "no appearance settings"
            : isAppearance && eyebrowType === null ? `eyebrow ${appearance.eyebrowKey} has no costume type`
            : isCoupon && (coupon === null || couponInfo === null || coupon.val.item_class_key !== paymentText) ? "no such coupon held"
                : !isCoupon && price === null ? "no price row"
                    : !isCoupon && walletColumn === null ? `currency ${currency} not known`
                        : !isCoupon && user[walletColumn] < BigInt(price.price) ? `${user[walletColumn]} ${walletColumn}, ${price.price} needed` : null;
        if (refusal !== null) {
            this._logger.log(`world <- ${label} refused, ${refusal} (sn=${sn})`);
            return null;
        }
        if (colourChangePart !== null) return await this._buyColourChangeAsync(sn, label, { item, user, walletColumn, isCoupon, coupon, price, worn });
        const durationDays = isCoupon ? CustomizePurchase.COUPON_DURATION_DAYS : price.duration_days;
        const look = costumeTypes.find(row => row.item_class === productKey)?.costume_type ?? null;
        const expiresAt = CustomizePurchase.expiresAtOf(durationDays, now);
        const { class_id: classId } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
        const val = isPackage ? CustomizePurchase.packageVal({ productKey, expiresAt })
            : isAppearance ? CustomizePurchase.bodyShapeVal({ appearance, classId, eyebrowType, expiresAt })
                : {
                    ...CustomizePurchase.itemVal({ productKey, colours, look, expiresAt }),
                    ...(facePainting === null ? {} : CustomizePurchase.paintingFieldsOf(CustomizePurchase.FACE_PAINTING_FIELDS, facePainting.values)),
                    ...(bodyPainting === null ? {} : CustomizePurchase.paintingFieldsOf(CustomizePurchase.BODY_PAINTING_FIELDS, bodyPainting.values)),
                };
        const plan = await this._planItemGrantAsync(charId, { itemClass: val.item_class_key, quantity: 1, isBound: CustomizePurchase.ITEM_IS_BOUND, val }, now);
        if (plan === null) {
            this._logger.log(`world <- ${label} refused, no room (sn=${sn})`);
            return null;
        }
        const wearState = isPackage ? null : await this._readWearStateAsync(charId);
        const trans = await this._db.beginAsync();
        let itemRows;
        try {
            if (isCoupon) await this._itemRepo.updateConsumedItemAsync(trans, couponUid, 1);
            else await this._userRepo.updateUserAsync(trans, { ...user, [walletColumn]: user[walletColumn] - BigInt(price.price) });
            itemRows = await this._writeItemGrantAsync(trans, charId, plan);
            if (!isPackage) await this._wearItemAsync(trans, charId, equipPart, itemRows.at(-1), wearState);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        const isCouponUsedUp = isCoupon && coupon.val.quantity <= 1;
        // the bought item always, after the coupon left (a coupon buy sends the new item too)
        const couponRows = !isCoupon || isCouponUsedUp ? [] : ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync([couponUid]));
        const upsertRows = [...couponRows, ...itemRows];
        this._logger.log(`world <- ${label} -> bought (sn=${sn})`);
        return { cartIndex, isCash: !isCoupon, upsertRows, usedUpIds: isCouponUsedUp ? [couponUid] : [] };
    }

    // a colour change voucher bought: paid as any item, the worn item's colour set in use takes the ask's colours (no new item)
    async _buyColourChangeAsync(sn, label, { item, user, walletColumn, isCoupon, coupon, price, worn }) {
        const recoloured = { ...worn, val: CustomizePurchase.recolouredVal(worn, item.colours) };
        const trans = await this._db.beginAsync();
        try {
            if (isCoupon) await this._itemRepo.updateConsumedItemAsync(trans, item.couponUid, 1);
            else await this._userRepo.updateUserAsync(trans, { ...user, [walletColumn]: user[walletColumn] - BigInt(price.price) });
            await this._itemRepo.updateItemAsync(trans, ItemRows.toRow(recoloured));
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        const isCouponUsedUp = isCoupon && coupon.val.quantity <= 1;
        const couponRows = !isCoupon || isCouponUsedUp ? [] : ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync([item.couponUid]));
        this._logger.log(`world <- ${label} -> ${worn.val.item_class_key} recoloured (sn=${sn})`);
        return { cartIndex: item.cartIndex, isCash: !isCoupon, upsertRows: [...couponRows, ...ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync([worn.id]))], usedUpIds: isCouponUsedUp ? [item.couponUid] : [] };
    }

    /**
     * @param {string} sn
     * @param {number} slotNo
     */
    async pushQuickSlotUseAsync(sn, slotNo) {
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- quick slot use before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const now = this._runtime.nowUnixMs();
            const drink = await CharHandler.planQuickSlotUseAsync(this._charRepo, this._itemRepo, this._db3Repo, charId, slotNo, { isInParty: false, now: BigInt(now), isPracticeMode: session.expedition?.isPracticeMode === true });
            const { refusal } = drink.use;
            if (refusal !== undefined) {
                if (refusal === ItemUse.REFUSAL.NOT_CONSUMED) {
                    this._logger.log(`world <- quick slot ${slotNo} (${drink.bar[slotNo] || "empty"}) not a consumable -> the bar and town refresh (sn=${sn})`);
                    this._worldTopic.pushWorld(sn, CharHandler.setSlotAnswers({ bar: drink.bar }), `${TagManager.tagOf(TagManager.QuickSlotBar)} ${TagManager.tagOf(TagManager.QuickSlotRefresh)}`);
                    return;
                }
                const text = `world <- quick slot ${slotNo} (${drink.bar[slotNo] || "empty"}) refused (${refusal}) -> no answer (sn=${sn})`;
                if (ItemUse.isNoUse(refusal)) this._logger.log(text);
                else this._logger.logError(text);
                return;
            }
            let written;
            const trans = await this._db.beginAsync();
            try {
                written = await ItemHandler.writeItemUseAsync(trans, this._charRepo, this._itemRepo, drink.use, BigInt(now));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const answers = drink.use.isThrown
                ? await CharHandler.reviveItemAnswersAsync(this._db3Repo, drink.bar, written, this._runtime.nowDotNetTicksText())
                : await CharHandler.potionAnswersAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, drink, written, now,
                    await ItemHandler.itemUseRowsAnswerAsync(this._db3Repo, written, this._runtime.nowDotNetTicksText()));

            this._worldTopic.pushWorld(sn, answers);
        } catch (error) {
            this._logger.logError(`quick slot use of sn=${sn} failed`, error);
        }
    }

    /**
     * a bag item used: its answers and the titles it moved
     * @param {string} sn
     * @param {{ itemId: bigint, targetItemId: bigint, count: number }} request
     */
    async pushUseItemAsync(sn, request) {
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- use item before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const now = this._runtime.nowUnixMs();
            const use = await ItemHandler.planItemUseAsync(this._charRepo, this._itemRepo, this._db3Repo, charId, {
                kind: ItemUse.KIND.BAG, itemId: request.itemId, count: request.count, isInQuest: ItemUse.isInQuest(session.expedition), now: BigInt(now), isPracticeMode: session.expedition?.isPracticeMode === true,
                pickOne: list => this._runtime.randomPick(list),
            });
            if (use.refusal !== undefined) {
                this._logger.log(`world <- use item ${request.itemId} x${request.count} refused (${use.refusal}) -> ${ItemUse.FAILURE_KEYS[use.refusal]} (sn=${sn})`);
                this._worldTopic.pushWorld(sn, [useBagItemRefusalAnswer(request, use.refusal)]);
                return;
            }
            let written;
            const trans = await this._db.beginAsync();
            try {
                written = await ItemHandler.writeItemUseAsync(trans, this._charRepo, this._itemRepo, use, BigInt(now));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const answers = await useBagItemAnswersAsync(this._db3Repo, use, request, written, this._runtime.nowDotNetTicksText());
            const titles = await CharHandler.titleAnswersAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, written.moved, now);
            this._worldTopic.pushWorld(sn, [...answers, ...titles]);
            if (use.apAfter !== null) {
                this._logger.log(`world <- use item ${use.itemClass} x${use.count}: AP -> ${use.apAfter} (sn=${sn})`);
                await this._pushActionPointsAsync(sn, charId);
            }
        } catch (error) {
            this._logger.logError(`use item ${request.itemId} of sn=${sn} failed`, error);
        }
    }

    /**
     * a QuickBulkRandomItemInfo box used count times from the multi-use dialog: 1505 (the box's RandomItemID and the gained item
     * keys, counts summed), 1065 the item rows, [title answers], then [997 + 658 when a gained class sits on the quick slot bar].
     * A refusal: 1505 failed
     * @param {string} sn @param {{ itemId: bigint, count: number }} request
     */
    async pushQuickBulkUseAsync(sn, request) {
        const QuickBulkUseResult = TagManager.QuickBulkUseResult;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- quick bulk use before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const now = this._runtime.nowUnixMs();
            const use = await ItemHandler.planItemUseAsync(this._charRepo, this._itemRepo, this._db3Repo, charId, {
                kind: ItemUse.KIND.QUICK_BULK, itemId: request.itemId, count: request.count, isInQuest: ItemUse.isInQuest(session.expedition), now: BigInt(now),
                isPracticeMode: session.expedition?.isPracticeMode === true, pickOne: list => this._runtime.randomPick(list),
            });
            if (use.refusal !== undefined) {
                this._logger.log(`world <- quick bulk use ${request.itemId} x${request.count} refused (${use.refusal}) (sn=${sn})`);
                this._worldTopic.pushWorld(sn, [QuickBulkUseResult.serialize(QuickBulkUseResult.RESULT.FAILED, QuickBulkUseResult.REFUSED_RANDOM_ITEM_ID, [])], String(TagManager.tagOf(QuickBulkUseResult)));
                return;
            }
            let written;
            const trans = await this._db.beginAsync();
            try {
                written = await ItemHandler.writeItemUseAsync(trans, this._charRepo, this._itemRepo, use, BigInt(now));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const counts = new Map();
            for (const gained of use.gained) counts.set(gained.itemKey, (counts.get(gained.itemKey) ?? 0) + gained.quantity);
            const items = [...counts].map(([itemClass, count]) => ({ itemClass, count }));
            const titles = await CharHandler.titleAnswersAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, written.moved, now);
            const bar = await CharHandler.barAsync(this._charRepo, charId);
            const consumables = await this._db3Repo.selectConsumableClassesAsync();
            const gainedClasses = use.gained.map(gained => ItemKey.parse(gained.itemKey).itemClass);
            const isOnBar = Object.values(bar).some(shortcut => [...QuickSlots.itemClassesOfShortcut(shortcut), ...ItemUse.consumedClassesOf(shortcut, consumables)]
                .some(itemClass => gainedClasses.includes(itemClass)));
            const answers = [
                QuickBulkUseResult.serialize(QuickBulkUseResult.RESULT.SUCCESS, use.quickBulkBox.random_item_id, items),
                await ItemHandler.itemUseRowsAnswerAsync(this._db3Repo, written, this._runtime.nowDotNetTicksText()),
                ...titles,
                ...(isOnBar ? CharHandler.setSlotAnswers({ bar }) : []),
            ];
            this._worldTopic.pushWorld(sn, answers);
        } catch (error) {
            this._logger.logError(`quick bulk use ${request.itemId} of sn=${sn} failed`, error);
        }
    }

    /**
     * a select package opened with the player's choice: count boxes used, the SelectPackageRecipe row of the chosen ItemNo given
     * once per box (a row of another class, or no such row = refused). Then 1055 (SELECT_PACKAGE_MESSAGE_KEY), 1065 the box and
     * the given rows, [title answers]. A refusal = no answer
     * @param {string} sn @param {{ itemId: bigint, itemNo: number, count: number }} request
     */
    async pushSelectPackageChoiceAsync(sn, request) {
        const SystemMessage = TagManager.SystemMessage;
        const label = `select package ${request.itemId} choice ${request.itemNo} x${request.count}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const now = this._runtime.nowUnixMs();
            const session = this._worldTopic.session(sn);
            const use = await ItemHandler.planItemUseAsync(this._charRepo, this._itemRepo, this._db3Repo, charId, {
                kind: ItemUse.KIND.SELECT_PACKAGE, itemId: request.itemId, count: request.count, choiceNo: request.itemNo, isInQuest: ItemUse.isInQuest(session.expedition),
                now: BigInt(now), isPracticeMode: session.expedition?.isPracticeMode === true, pickOne: list => this._runtime.randomPick(list),
            });
            if (use.refusal !== undefined) {
                this._logger.log(`world <- ${label} refused (${use.refusal}) -> no answer (sn=${sn})`);
                return;
            }
            let written;
            const trans = await this._db.beginAsync();
            try {
                written = await ItemHandler.writeItemUseAsync(trans, this._charRepo, this._itemRepo, use, BigInt(now));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const titles = await CharHandler.titleAnswersAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, written.moved, now);
            this._worldTopic.pushWorld(sn, [
                ...use.gained.map(gained => SystemMessage.serialize(CharService.SELECT_PACKAGE_MESSAGE_KEY, [gained.itemKey, String(gained.quantity)], SystemMessage.CHAT_KIND)),
                await ItemHandler.itemUseRowsAnswerAsync(this._db3Repo, written, this._runtime.nowDotNetTicksText()),
                ...titles,
            ]);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * every expired item (items.val expires_at at or before now) the account holds removed: the picked char's items of every tab
     * and the account's shared storage; a worn item stays. One 1065 names the removed items used up
     * @param {string} sn
     */
    async pushRemoveExpiredItemsAsync(sn) {
        const UpsertItems = TagManager.UpsertItems;
        const label = "remove expired items";
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const now = this._runtime.nowUnixMs();
            const { user_id: userId } = await this._userRepo.selectUserCharAsync(charId);
            const wornIds = new Set((await this._itemRepo.selectWornPartsAsync(charId)).map(row => String(row.item_id)));
            const held = [...ItemRows.fromRows(await this._itemRepo.selectHeldItemsAsync(charId)), ...ItemRows.fromRows(await this._itemRepo.selectSharedItemsAsync(userId))];
            const expiredIds = held.filter(item => ExpiredItems.isExpired(item.val, now) && !wornIds.has(String(item.id))).map(item => item.id);
            const trans = await this._db.beginAsync();
            try {
                for (const itemId of expiredIds) await this._itemRepo.deleteItemAsync(trans, itemId);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._logger.log(`world <- ${label}: ${expiredIds.length} removed (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [UpsertItems.serialize([], this._runtime.nowDotNetTicksText(), expiredIds)], String(TagManager.tagOf(UpsertItems)));
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /** the first world load: 911, 771, 416, 1324, 116 @param {string} sn */
    async pushWorldLoad1Async(sn) {
        const BestDressHallOfFame = TagManager.BestDressHallOfFame;
        const ClientVersion = TagManager.ClientVersion;
        const NoPcCafe = TagManager.NoPcCafe;
        const SessionSettings = TagManager.SessionSettings;
        const StatHallOfFame = TagManager.StatHallOfFame;
        try {
            if (this._worldTopic.session(sn).charId === null) {
                this._logger.debug?.(`world <- world load 1 before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const rankings = StatHallOfFame.TOP_COUNTS.map((count, statType) => this._statRankings[statType].range(1, count));
            const rankedChars = await this._charRepo.selectRankedCharsAsync(rankings.flat().map(entry => entry.charId));
            const dressItems = await this._charRepo.selectDressItemsAsync();

            this._worldTopic.pushWorld(sn, [SessionSettings.serialize(this._runtime.nowUnixSeconds())], String(TagManager.tagOf(SessionSettings)));
            this._worldTopic.pushWorld(sn, [StatHallOfFame.serialize(rankings, rankedChars)], String(TagManager.tagOf(StatHallOfFame)));
            this._worldTopic.pushWorld(sn, [NoPcCafe.serialize()], String(TagManager.tagOf(NoPcCafe)));
            this._worldTopic.pushWorld(sn, [BestDressHallOfFame.serialize(dressItems, await CharHandler.dressPointsAsync(this._db3Repo))], String(TagManager.tagOf(BestDressHallOfFame)));
            this._worldTopic.pushWorld(sn, [ClientVersion.serialize()], String(TagManager.tagOf(ClientVersion)));
        } catch (error) {
            this._logger.logError(`world load 1 of sn=${sn} failed`, error);
        }
    }

    /** the second world load: no trade prices @param {string} sn */
    async pushWorldLoad2Async(sn) {
        const Tag = TagManager.NoTradePrices;
        const code = TagManager.tagOf(Tag);
        try {
            if (this._worldTopic.session(sn).charId === null) {
                this._logger.debug?.(`world <- world load 2 before a character is picked -> no answer (sn=${sn})`);
                return;
            }

            this._worldTopic.pushWorld(sn, [Tag.serialize()], String(code));
        } catch (error) {
            this._logger.logError(`world load 2 of sn=${sn} failed`, error);
        }
    }

    /** the char's own dress record (1320): 1319 @param {string} sn */
    async pushOwnDressRecordAsync(sn) {
        const Tag = TagManager.OwnDressRecord;
        const GuildConnectComplete = TagManager.GuildConnectComplete;
        const code = TagManager.tagOf(Tag);
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- own dress record before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const [char] = await this._charRepo.selectRankedCharsAsync([charId]);
            const itemClasses = (await this._charRepo.selectOwnDressItemClassesAsync(charId)).map(row => row.item_class_key);
            const guild = await this._charRepo.selectGuildOfCharAsync(charId);

            this._worldTopic.pushWorld(sn, [Tag.serialize(char, itemClasses, await CharHandler.dressPointsAsync(this._db3Repo))], String(code));
            if (guild !== null) this._worldTopic.pushWorld(sn, [GuildConnectComplete.serialize()], String(TagManager.tagOf(GuildConnectComplete)));
        } catch (error) {
            this._logger.logError(`own dress record of sn=${sn} failed`, error);
        }
    }

    /**
     * the level potion used: the potion used up and the char at LevelPotion.TARGET_LEVEL, then the char record, the skills, the
     * potion used, the quest records and the storylines; a char at or above the level, or no such item = no answer
     * @param {string} sn @param {bigint} itemId
     */
    async pushLevelPotionUseAsync(sn, itemId) {
        const { LevelPotionUsed } = TagManager;
        try {
            const charId = await this._pickedCharIdAsync(sn, "level potion use");
            if (charId === null) return;
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const now = this._runtime.nowUnixMs();
            const use = await ItemHandler.planItemUseAsync(this._charRepo, this._itemRepo, this._db3Repo, charId, { kind: ItemUse.KIND.LEVEL_POTION, itemId, now: BigInt(now) });
            if (use.refusal !== undefined || char.char_level >= LevelPotion.TARGET_LEVEL) {
                this._logger.log(`world <- level potion ${itemId} refused (${use.refusal ?? `level ${char.char_level}`}) -> no answer (sn=${sn})`);
                return;
            }
            const trans = await this._db.beginAsync();
            try {
                await ItemHandler.writeItemUseAsync(trans, this._charRepo, this._itemRepo, use, BigInt(now));
                await GmHandler.updateCharNameLevelExpApAsync(trans, this._charRepo, char, { charName: char.char_name, charLevel: LevelPotion.TARGET_LEVEL, exp: char.exp, ap: char.ap });
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._worldTopic.session(sn).levelPotion = { itemId, applyCount: 0 };
            const { leveled, questAndStorylines } = await this._levelJumpFramesAsync(charId, now);
            for (const { frame, tag } of leveled) this._worldTopic.pushWorld(sn, [frame], tag);
            this._worldTopic.pushWorld(sn, [LevelPotionUsed.serialize(itemId)], String(TagManager.tagOf(LevelPotionUsed)));
            for (const { frame, tag } of questAndStorylines) this._worldTopic.pushWorld(sn, [frame], tag);
        } catch (error) {
            this._logger.logError(`level potion use of sn=${sn} failed`, error);
        }
    }

    /**
     * the answers of a level jump the char took (the level potion, the main-story pick): the char record and the skills at the new level
     * (before the potion's used row), then the quest records and the storylines
     * @param {bigint} charId @param {number} now unix ms
     * @returns {Promise<{ leveled: { frame: Buffer, tag: string }[], questAndStorylines: { frame: Buffer, tag: string }[] }>}
     */
    async _levelJumpFramesAsync(charId, now) {
        const { CharRecord, CharSkills } = TagManager;
        const record = await CharHandler.charRecordAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, CharRecord.NO_REQUEST, now, 0);
        const leveled = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
        const { skills } = CharSkillsModel.charSkillsOf(await this._charRepo.selectCharSkillsAsync(charId), leveled.char_level,
            new SkillTables({ skillRanks: await this._db3Repo.selectSkillRanksAsync(), vocationSkillRanks: await this._db3Repo.selectVocationSkillRanksAsync() }));
        const skillList = CharSkills.serialize(leveled.ap, Object.entries(skills), await this._skillEnhancesBySkillAsync(charId));
        return {
            leveled: [{ frame: record, tag: String(TagManager.tagOf(CharRecord)) }, { frame: skillList, tag: String(TagManager.tagOf(CharSkills)) }],
            questAndStorylines: await this._levelPotionQuestFramesAsync(charId, now),
        };
    }

    // the level jump of the main-story pick: the level jump's answers without a potion
    async _pushLevelJumpAsync(sn, charId, now) {
        const { leveled, questAndStorylines } = await this._levelJumpFramesAsync(charId, now);
        for (const { frame, tag } of [...leveled, ...questAndStorylines]) this._worldTopic.pushWorld(sn, [frame], tag);
    }

    /**
     * a level potion apply after its use, answered by its wave (LevelPotion.waveOf): the char's standing records in the wave's order, the
     * first three each with the potion's used notice, the closing fourth with the chain's end and the potion leaving the bag; another potion or
     * a later apply = no answer
     * @param {string} sn @param {bigint} itemId
     */
    async pushLevelPotionApplyAsync(sn, itemId) {
        try {
            const charId = await this._pickedCharIdAsync(sn, "level potion apply");
            if (charId === null) return;
            const session = this._worldTopic.session(sn);
            if (session.levelPotion === null || session.levelPotion.itemId !== itemId) {
                this._logger.log(`world <- level potion apply of ${itemId} without its use -> no answer (sn=${sn})`);
                return;
            }
            const applyNo = session.levelPotion.applyCount + 1;
            session.levelPotion.applyCount = applyNo;
            const wave = LevelPotion.waveOf(applyNo);
            if (wave === null) {
                this._logger.log(`world <- level potion apply ${applyNo} -> no answer (sn=${sn})`);
                return;
            }
            if (wave === LevelPotion.WAVE_FOUR) this._logger.log(`open: the closing apply sends each grant once from the char's state, not the per-level steps of the jump (the growing skill lists, the repeated quest flags, storylines, signboards and records) (sn=${sn})`);
            const frames = await this._levelPotionWaveFramesAsync(sn, charId, itemId, this._runtime.nowUnixMs(), new Set(wave));
            for (const member of wave) {
                for (const { frame, tag } of [frames[member]].flat()) this._worldTopic.pushWorld(sn, [frame], tag);
            }
        } catch (error) {
            this._logger.logError(`level potion apply of sn=${sn} failed`, error);
        }
    }

    // the frames of a level potion wave's members (one frame, or a list): the char's records as the world load builds them,
    // and the wave's own records from LevelPotion
    async _levelPotionWaveFramesAsync(sn, charId, itemId, now, members) {
        const M = LevelPotion.MEMBER;
        const T = TagManager;
        const entry = (Message, frame) => ({ frame, tag: String(TagManager.tagOf(Message)) });
        const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
        const { user_id: userId } = await this._userRepo.selectUserCharAsync(charId);
        const frames = {};
        if (members.has(M.SIGNBOARDS)) frames[M.SIGNBOARDS] = entry(T.TownSignboards, await this._signboardsFrameAsync(this._worldTopic.session(sn), charId));
        if (members.has(M.STAT_ROWS)) frames[M.STAT_ROWS] = entry(T.LevelPotionStatRows, T.LevelPotionStatRows.serialize());
        if (members.has(M.FLAG)) frames[M.FLAG] = entry(T.LevelPotionFlag, T.LevelPotionFlag.serialize());
        if (members.has(M.USED)) frames[M.USED] = entry(T.LevelPotionUsed, T.LevelPotionUsed.serialize(itemId));
        if (members.has(M.AVATAR_SYNTHESIS)) frames[M.AVATAR_SYNTHESIS] = entry(T.AvatarSynthesis, T.AvatarSynthesis.serialize());
        if (members.has(M.RECORD)) {
            frames[M.RECORD] = entry(T.CharRecord, await CharHandler.charRecordAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, T.CharRecord.NO_REQUEST, now, 0));
        }
        if (members.has(M.COMPANIONS)) frames[M.COMPANIONS] = entry(T.CharCompanions, T.CharCompanions.serialize(char.class_id, charId, now));
        if (members.has(M.BUFFS_BLESS) || members.has(M.BUFFS_EXPEDITION) || members.has(M.BUFFS_FATIGUE)) {
            const timedEffects = await this._charRepo.selectTimedEffectsAsync(charId, BigInt(now));
            const expeditionBuffLevel = await CharHandler.expeditionBuffLevelAsync(this._charRepo, this._db3Repo, charId);
            const buffs = async permanent => entry(T.CharBuffs, await this._charBuffsAsync(charId, char.char_name, permanent, timedEffects, now, expeditionBuffLevel));
            frames[M.BUFFS_BLESS] = await buffs(T.CharBuffs.EXPEDITION_BLESS_BUFF);
            frames[M.BUFFS_EXPEDITION] = await buffs(T.CharBuffs.EXPEDITION_BUFF);
            frames[M.BUFFS_FATIGUE] = await buffs(T.CharBuffs.FATIGUE_BONUS);
        }
        if (members.has(M.TITLE_PROGRESS)) frames[M.TITLE_PROGRESS] = entry(T.CharTitleProgress, T.CharTitleProgress.serialLevelJump(TagManager.tagOf(T.CharTitleProgress)));
        for (const [member, completes] of Object.entries(LevelPotion.GROWTH_COMPLETES)) {
            if (members.has(member)) frames[member] = completes.map(([missionGroup, missionId]) => entry(T.GrowthMissionCompleted, T.GrowthMissionCompleted.serialize(missionGroup, missionId)));
        }
        for (const [member, seq] of Object.entries(LevelPotion.POTION_SEQS)) {
            if (members.has(member)) frames[member] = entry(T.UpsertItems, T.UpsertItems.serialLevelPotionProgress(TagManager.tagOf(T.UpsertItems), itemId, LevelPotion.TARGET_LEVEL, seq));
        }
        if (members.has(M.DAILY_MAIL_MESSAGE)) {
            frames[M.DAILY_MAIL_MESSAGE] = entry(T.SystemMessage, T.SystemMessage.serialize(LevelPotion.DAILY_MAIL_MESSAGE_KEY, [...LevelPotion.DAILY_MAIL_MESSAGE_ARGS], T.SystemMessage.CHAT_KIND));
        }
        if (members.has(M.PLAYGUIDE_REWARD)) frames[M.PLAYGUIDE_REWARD] = entry(T.NoticeBoardEntry, T.NoticeBoardEntry.serialPlayGuideReward(TagManager.tagOf(T.NoticeBoardEntry)));
        if (members.has(M.STAMP_ITEMS)) frames[M.STAMP_ITEMS] = await this._levelPotionStampItemsAsync(sn, charId, char.class_id, now);
        const charTitles = members.has(M.ALL_TITLES) || members.has(M.STAT_RANK_SCORE) ? await this._charRepo.selectCharTitlesAsync(charId) : null;
        if (members.has(M.STAT_BONUSES) || members.has(M.STAT_RANK_SCORE) || members.has(M.STATS)) {
            const charStats = await CharHandler.charStatsAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, charId);
            const computed = charStats.compute(await this._countedStatusEffectsAsync(charId, BigInt(now)));
            frames[M.STAT_BONUSES] = entry(T.StatBonuses, T.StatBonuses.serialize(computed.bonus));
            frames[M.STATS] = entry(T.CharStats, T.CharStats.serialize(computed));
            if (members.has(M.STAT_RANK_SCORE)) frames[M.STAT_RANK_SCORE] = entry(T.StatRankScore, T.StatRankScore.serialize(charStats.statRankScore(charTitles)));
        }
        if (members.has(M.GROWTH_MISSIONS)) {
            frames[M.GROWTH_MISSIONS] = entry(T.GrowthMissions, T.GrowthMissions.serialize(await this._db3Repo.selectGrowthMissionsAsync(), await this._charRepo.selectGrowthMissionsAsync(charId)));
        }
        if (members.has(M.EQUIP_TABS)) frames[M.EQUIP_TABS] = entry(T.EquipTabs, T.EquipTabs.serialize(await this._charRepo.selectEquipTabsAsync(charId)));
        if (members.has(M.ACCOUNT_EXPEDITION)) {
            const [expedition] = await this._accountExpeditionFramesAsync(userId, now);
            frames[M.ACCOUNT_EXPEDITION] = expedition;
        }
        if (members.has(M.ALL_TITLES)) {
            frames[M.ALL_TITLES] = entry(T.AllTitles, T.AllTitles.serialize(await this._userRepo.selectUserTitlesAsync(userId), charTitles, await CharHandler.titleGoalsAsync(this._db3Repo)));
        }
        if (members.has(M.QUEST_RECORDS) || members.has(M.STORYLINES)) {
            const [questRecords, storylines] = await this._levelPotionQuestFramesAsync(charId, now);
            frames[M.QUEST_RECORDS] = questRecords;
            frames[M.STORYLINES] = storylines;
        }
        if (members.has(M.TUTORIAL_GUIDES)) {
            const tutorialGuides = TutorialGuideBoard.of(await this._db3Repo.selectGuideTypeIdsAsync(), await this._charRepo.selectTutorialGuidesAsync(charId));
            frames[M.TUTORIAL_GUIDES] = entry(T.TutorialGuides, T.TutorialGuides.serialize(tutorialGuides));
        }
        if (members.has(M.MISSION_GUIDE)) {
            frames[M.MISSION_GUIDE] = entry(T.CharMissionGuide, T.CharMissionGuide.serialize(await DialogHandler.missionGuideMissionsAsync(this._charRepo, this._db3Repo, charId), await this._charRepo.selectMissionGuideGroupsAsync(charId)));
        }
        if (members.has(M.MAILS)) frames[M.MAILS] = entry(T.CharMails, T.CharMails.serialize(await MailHandler.charMailsAsync(this._charRepo, this._itemRepo, charId), char.char_name, now));
        if (members.has(M.EQUAL_QUEST_FLAGS)) frames[M.EQUAL_QUEST_FLAGS] = entry(T.EqualQuestFlags, await CharHandler.equalQuestFlagsFrameAsync(this._db3Repo));
        if (members.has(M.CHAIN_END)) frames[M.CHAIN_END] = entry(T.LevelPotionChainEnd, T.LevelPotionChainEnd.serialize());
        if (members.has(M.TOWN_GUIDE_TARGET)) frames[M.TOWN_GUIDE_TARGET] = entry(T.TownGuideTarget, T.TownGuideTarget.serialize(char.class_id));
        if (members.has(M.ACTION_POINTS)) frames[M.ACTION_POINTS] = entry(T.ActionPoints, T.ActionPoints.serialize(char.ap, TagManager.ActionPoints.FIXED_MEDITATION_TIME));
        if (members.has(M.SKILLS)) {
            const { skills } = CharSkillsModel.charSkillsOf(await this._charRepo.selectCharSkillsAsync(charId), char.char_level,
                new SkillTables({ skillRanks: await this._db3Repo.selectSkillRanksAsync(), vocationSkillRanks: await this._db3Repo.selectVocationSkillRanksAsync() }));
            frames[M.SKILLS] = entry(T.CharSkills, T.CharSkills.serialize(char.ap, Object.entries(skills), await this._skillEnhancesBySkillAsync(charId)));
        }
        if (members.has(M.POTION_REMOVED)) frames[M.POTION_REMOVED] = entry(T.UpsertItems, T.UpsertItems.serialize([], this._runtime.nowDotNetTicksText(), [itemId]));
        return frames;
    }

    // the third wave's stamp items granted to the char: their item rows, none when the inventory refuses them
    async _levelPotionStampItemsAsync(sn, charId, classId, now) {
        const UpsertItems = TagManager.UpsertItems;
        const grants = GainedItems.grantsOf(LevelPotion.STAMP_ITEMS.map(([itemClass, quantity]) => GainedItems.plain({ itemClass, quantity, isBound: LevelPotion.STAMP_ITEMS_BOUND })),
            await this._db3Repo.selectItemClassesAsync(), await this._db3Repo.selectEquipItemsAsync());
        const added = await ItemHandler.addCharItemsAsync(this._itemRepo, { charId, classId, now: BigInt(now), heldAfter: null }, grants);
        if (added.refusal !== null) {
            this._logger.log(`world <- level potion stamp items refused (${added.refusal}) -> not sent (sn=${sn})`);
            return [];
        }
        let addedRows;
        const trans = await this._db.beginAsync();
        try {
            addedRows = await added.writeAsync(trans);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        return { frame: UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, addedRows), this._runtime.nowDotNetTicksText(), []), tag: String(TagManager.tagOf(UpsertItems)) };
    }

    /**
     * a kill report in a Hero's Path season battle: the season's next "kill" step is reached, one step per burst of reports; any other
     * kill report (another battle, the season's last boss, a report of the same burst) answers nothing here
     * @param {string} sn
     */
    async pushHeroPathKillAsync(sn) {
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null || session.expedition === null) return;
            const charId = tableCharId(session.charId);
            const now = this._runtime.nowUnixMs();
            const progresses = await this._db3Repo.selectHeroPathProgressesAsync();
            const heroPath = await this._heroPathOfBattleAsync(session, charId, progresses);
            if (heroPath === null) return;
            if (HeroPathTick.isSameBurst(heroPath.lastStepAt, now)) {
                this._logger.debug?.(`world <- hero path kill report of the same burst -> no step (sn=${sn})`);
                return;
            }
            const row = HeroPathTick.nextRowOf(progresses, heroPath.season, heroPath.reachedIndex);
            if (row === null || !HeroPathTick.isKillStep(row)) {
                this._logger.debug?.(`world <- hero path kill report past the season's kill steps -> no step (sn=${sn})`);
                return;
            }
            await this._pushHeroPathStepAsync(sn, session, charId, heroPath, row, progresses, now);
        } catch (error) {
            this._logger.logError(`hero path kill report of sn=${sn} failed`, error);
        }
    }

    /**
     * the won battle of a Hero's Path season quest, after its exit's quest records and record reloads: the season's ClearQuestgroup
     * step is reached; another battle or a season already cleared answers nothing here
     * @param {string} sn
     */
    async pushHeroPathSeasonClearAsync(sn) {
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null || session.expedition === null) return;
            const charId = tableCharId(session.charId);
            const now = this._runtime.nowUnixMs();
            const progresses = await this._db3Repo.selectHeroPathProgressesAsync();
            const heroPath = await this._heroPathOfBattleAsync(session, charId, progresses);
            if (heroPath === null) return;
            const clear = HeroPathTick.clearRowOf(progresses, heroPath.season);
            if (clear === null || (heroPath.reachedIndex !== null && heroPath.reachedIndex >= clear.progress_index)) return;
            await this._pushHeroPathStepAsync(sn, session, charId, heroPath, clear, progresses, now);
        } catch (error) {
            this._logger.logError(`hero path season clear of sn=${sn} failed`, error);
        }
    }

    // the battle's Hero's Path state: kept on the expedition; a battle's first look starts it from the last step the char's level
    // reached (null = not a season battle)
    async _heroPathOfBattleAsync(session, charId, progresses) {
        if (session.expedition.heroPath !== undefined) return session.expedition.heroPath;
        const season = HeroPathTick.seasonOfQuest(session.expedition.questKey, progresses, await this._db3Repo.selectQuestGroupComponentsAsync());
        let heroPath = null;
        if (season !== null) {
            const { char_level: level } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const reached = HeroPathTick.reachedRowOf(progresses, season, level);
            heroPath = { season, reachedIndex: reached === null ? null : reached.progress_index, departureLevel: level, lastStepAt: null };
        }
        session.heroPathReached(heroPath);
        return heroPath;
    }

    /**
     * a Hero's Path step reached: the char's level set to the row's and the step's growth missions written (no story skips: a step releases no story) (no skills: the hero path gives none),
     * then the step's records in their order (a kill step and the season clear step each in their own); the status effects of the step
     * before it until the last list, the step's own after it. The season clear step ends with its refresh tail. The left-hand step
     * (DialogHandler.isHeroPathLeftHandStep) also gives and wears the next left-hand tier of the char's chain in the step's transaction,
     * its items, worn items and look answered before the step's records
     */
    async _pushHeroPathStepAsync(sn, session, charId, heroPath, row, progresses, now) {
        const M = LevelPotion.MEMBER;
        const T = TagManager;
        const isSeasonClear = HeroPathTick.isClearStep(row);
        const issues = [];
        const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
        const effectsBefore = [...await DialogHandler.heroPathStepEffectsAsync(this._db3Repo, char.class_id, heroPath.reachedIndex, issues), ...CharHandler.growthBlessStatusEffectsOf(char.char_level)];
        const effectsAfter = [...await DialogHandler.heroPathStepEffectsAsync(this._db3Repo, char.class_id, row.progress_index, issues), ...CharHandler.growthBlessStatusEffectsOf(row.char_level)];
        const heroPathEffectsAfter = effectsAfter.filter(effect => effect.type !== CharHandler.GROWTH_BLESS_STATUS_EFFECT);
        const plan = await DialogHandler.planHeroPathStepAsync({ charRepo: this._charRepo, itemRepo: this._itemRepo, db3Repo: this._db3Repo }, charId, char, row, heroPath.season, issues);
        if (plan === null) {
            session.heroPathReached(null);
            this._logger.log(`world <- hero path step of a char not walking the path (no open HeroPath_V1) -> no step, the battle's hero path state ended (sn=${sn})`);
            return;
        }
        const titlesBefore = await this._charRepo.selectCharTitlesAsync(charId);
        const leftHand = DialogHandler.isHeroPathLeftHandStep(row, plan) ? await this._heroPathLeftHandGrantAsync(charId, char.class_id, now, "world <- hero path step left-hand tier", `sn=${sn}`) : null;
        if (leftHand !== null) EquipmentSetState.inStep2(session, leftHand.wornBefore, leftHand.setItemsBefore);
        let leftHandWritten = null;
        const trans = await this._db.beginAsync();
        try {
            await GmHandler.updateCharNameLevelExpApAsync(trans, this._charRepo, char, { charName: char.char_name, charLevel: row.char_level, exp: char.exp, ap: char.ap });
            await DialogHandler.writeHeroPathStepAsync(trans, this._charRepo, charId, plan, now);
            if (leftHand !== null) leftHandWritten = await this._writeHeroPathLeftHandAsync(trans, charId, leftHand);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        session.heroPathReached({ ...heroPath, reachedIndex: row.progress_index, lastStepAt: now });
        const members = await this._levelPotionWaveFramesAsync(sn, charId, null, now, new Set([M.FLAG, M.COMPANIONS, M.EQUIP_TABS, M.ACCOUNT_EXPEDITION, M.SIGNBOARDS,
            M.AVATAR_SYNTHESIS, M.MISSION_GUIDE]));
        const computed = await this._heroPathStatAnswersAsync(charId, heroPathEffectsAfter, now, await this._charRepo.selectCharSkillsAsync(charId));
        const timedEffects = await this._charRepo.selectTimedEffectsAsync(charId, BigInt(now));
        const expeditionBuffLevel = await CharHandler.expeditionBuffLevelAsync(this._charRepo, this._db3Repo, charId);
        const permanent = T.CharBuffs.EXPEDITION_STORMWIND;
        const buffs = effects => T.CharBuffs.serialLeveled(TagManager.tagOf(T.CharBuffs), char.char_name, permanent, effects, timedEffects, now, expeditionBuffLevel);
        const mirror = T.ExpeditionEffects.serialBuffMirror(TagManager.tagOf(T.ExpeditionEffects), char.char_name, T.CharBuffs.rows(permanent, effectsAfter, timedEffects, now, expeditionBuffLevel));
        const statRows = T.LevelPotionStatRows.serialLevel(TagManager.tagOf(T.LevelPotionStatRows), row.char_level);
        const gauges = Array.from({ length: CharService.HERO_PATH_STEP_GAUGE_COUNT }, () => T.TransformGauge.serialize());
        const seasonProgress = HeroPathSeasonProgress.serialRouted(HeroPathTick.seasonProgressesOf(progresses, heroPath.season, row.progress_index));
        const dossier = await this._heroPathDossierAsync(session, charId, heroPath.departureLevel, computed.stats.total, now, issues);
        const frameOf = member => members[member].frame;
        const titlesAfter = await this._charRepo.selectCharTitlesAsync(charId);
        const levelRecord = await this._heroPathRecordAsync(charId, isSeasonClear ? titlesAfter : titlesBefore, row.char_level, now);
        const story = DialogHandler.heroPathStepStoryFrames(plan, now);
        const grantFrames = story.titleGrant === null ? [] : [story.titleGrant, await this._heroPathRecordAsync(charId, titlesAfter, row.char_level, now)];
        const skillFrames = await this._heroPathSkillFramesAsync(charId, char.ap, row.char_level, plan.skillsBefore);
        const { growth, equalQuests, storyline, playGuide } = story;
        const questRecords = await this._heroPathQuestRecordsAsync(charId, now, null);
        const statFrames = [T.StatRankScore.serialize(computed.score), T.CharStats.serialize(computed.stats), frameOf(M.AVATAR_SYNTHESIS), ...playGuide, frameOf(M.MISSION_GUIDE)];
        const middle = [
            buffs(effectsBefore), T.StatBonuses.serialize(computed.stats.bonus), buffs(effectsBefore), ...growth.level, frameOf(M.EQUIP_TABS), frameOf(M.ACCOUNT_EXPEDITION),
            buffs(effectsBefore), buffs(effectsAfter), ...growth.clearStory, ...equalQuests, questRecords, ...grantFrames, storyline, frameOf(M.SIGNBOARDS), seasonProgress,
        ];
        const frames = isSeasonClear
            ? [
                skillFrames.first, statRows, levelRecord, frameOf(M.FLAG), ...dossier, frameOf(M.COMPANIONS),
                T.QuickSlotRefresh.serialize(await CharHandler.barAsync(this._charRepo, charId)), mirror, ...gauges, mirror,
                ...middle, questRecords, ...statFrames, ...await this._heroPathSeasonTailAsync(session, charId, plan, computed.stats, now, issues),
            ]
            : [levelRecord, skillFrames.first, statRows, frameOf(M.FLAG), frameOf(M.COMPANIONS), ...gauges, ...middle, ...statFrames, ...dossier, mirror];
        if (leftHand !== null) await this._pushHeroPathLeftHandAsync(sn, session, charId, leftHandWritten, leftHand.displacedIds);
        this._worldTopic.pushWorld(sn, frames);
        this._logger.log(`open: the hero path step's stat rows are the level potion's rows at the step's level ${row.char_level} (the per-class gains are not traced) (sn=${sn})`);
        this._logger.log(`open: the hero path step's transform gauges start full: the gauge is not kept, so a gauge spent before the step is not followed (sn=${sn})`);
        if (plan.equalQuests !== null) this._logger.log(`open: the equal quest list is sent once on a step that grants no title below level ${plan.equalQuestOpenLevel}: its trigger is not known, and one known step sent it twice (sn=${sn})`);
        this._logger.log(`open: the hero path step's dossier carries unknown60 by the idle expedition member rule (its name not known) (sn=${sn})`);
        for (const issue of issues) this._logger.log(`open: ${issue} (sn=${sn})`);
    }

    // a step's skill list at its level: the char's skills as they are (the hero path gives no skills, so a step sends no rank-up list)
    async _heroPathSkillFramesAsync(charId, ap, level, charSkills) {
        const T = TagManager;
        const tables = new SkillTables({ skillRanks: await this._db3Repo.selectSkillRanksAsync(), vocationSkillRanks: await this._db3Repo.selectVocationSkillRanksAsync() });
        const enhances = await this._skillEnhancesBySkillAsync(charId);
        return { first: T.CharSkills.serialize(ap, Object.entries(CharSkillsModel.charSkillsOf(charSkills, level, tables).skills), enhances) };
    }

    // the char's record at the step's level, its title count the titles counted that the level reached
    async _heroPathRecordAsync(charId, ownTitles, level, now) {
        const CharRecord = TagManager.CharRecord;
        const { char, items, weaponEffectBasis, pet, mate } = await CharHandler.recordTablesAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, CharRecord, charId, now);
        const titleCount = titleCountAtLevel(ownTitles, await CharHandler.accountTitlesAsync(this._charRepo, this._db3Repo, charId), await this._db3Repo.selectTitlesAsync(), level);
        return CharRecord.serialize(CharRecord.NO_REQUEST, char, items, weaponEffectBasis, titleCount, pet, mate, now);
    }

    // the step's quest records: each record's percent by the step's rule; the played quest (null = none) at the season clear's play count
    async _heroPathQuestRecordsAsync(charId, now, playedQuestKey) {
        const QuestRecords = TagManager.QuestRecords;
        const percentOf = HeroPathTick.stepPercentOf(await this._db3Repo.selectQuestGoalsAsync());
        const quests = (await PartyHandler.questRecordsAsync(this._charRepo, this._activityRepo, this._db3Repo, charId, now)).map(quest => ({
            ...quest, percent: percentOf(quest.quest_key, quest.clear_count), play_count: quest.quest_key === playedQuestKey ? HeroPathTick.SEASON_CLEAR_PLAY_COUNT : quest.play_count,
        }));
        return QuestRecords.serialize(quests, await this._charRepo.selectQuestDifficultiesAsync(charId), await this._charRepo.selectQuestCountersAsync(charId),
            CoreQuests.todayQuestKeys(await this._db3Repo.selectQuestsAsync(), now), now, QuestRecords.COUNT_NEWBIE_BUFFS, await this._charRepo.selectCharQuestGoalsAsync(charId));
    }

    /**
     * the season clear's tail, nothing granted: [the season's forced item taken off to the bag with its item, the worn items, the look, the
     * quick slot bar and the look]; the season quest played at the departure; the quest records, the char's preset items, the worn items
     * with the preset items, the look, the stats and the synthesis
     */
    async _heroPathSeasonTailAsync(session, charId, plan, stats, now, issues) {
        const { AvatarSynthesis, CharLook, CharStats, QuickSlotBar, UpsertItems, WornItems } = TagManager;
        const frames = [];
        const lookAsync = async () => {
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAppearanceAsync(charId));
            return CharLook.serialize(char, ItemRows.fromRows(await this._itemRepo.selectItemsAsync(CharLookModel.itemIds(char))), await this._weaponEffectBasisAsync(charId), await this._crystalStateAsync(charId));
        };
        const itemRowsAsync = async itemIds => ItemHandler.withEnchantLinesAsync(this._db3Repo, ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync(itemIds)));
        const forcedClass = plan.seasonQuest.force_equip_item_class;
        const departedAt = session.expedition.heroPathBoarding?.departedAt ?? null;
        const wornBefore = await this._itemRepo.selectWornPartsAsync(charId);
        const wornItems = ItemRows.fromRows(await this._itemRepo.selectItemsAsync(wornBefore.map(worn => worn.item_id)));
        const forced = forcedClass === null ? null : wornItems.find(item => item.val.item_class_key === forcedClass) ?? null;
        const forcedPart = forced === null ? null : wornBefore.find(worn => worn.item_id === forced.id).part;
        if (forcedClass !== null && forced === null) issues.push(`the season's forced item ${forcedClass} is not worn: nothing taken off`);
        if (departedAt === null) issues.push(`the season battle has no departure time: ${plan.seasonQuest.quest_key} keeps its last played time`);
        const wearState = forced === null ? null : await this._readWearStateAsync(charId);
        const trans = await this._db.beginAsync();
        try {
            if (forced !== null) await wearItemAsync(trans, this._charRepo, charId, forcedPart, null, wearState);
            if (departedAt !== null) await this._charRepo.updateCharQuestLastPlayedAtAsync(trans, charId, plan.seasonQuest.quest_key, BigInt(departedAt));
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        if (forced !== null) {
            const look = await lookAsync();
            const { quick_slots: quickSlots } = CharacterRows.fromRow(await this._charRepo.selectQuickSlotsAsync(charId));
            frames.push(UpsertItems.serialize(await itemRowsAsync([forced.id]), this._runtime.nowDotNetTicksText(), []));
            frames.push(WornItems.serialize(await this._itemRepo.selectWornPartsAsync(charId), []));
            frames.push(look, QuickSlotBar.serialize(QuickSlots.bar(quickSlots)), look);
        }
        const presetItems = ItemRows.fromRows(await this._itemRepo.selectHeldItemsOfClassesAsync(charId, plan.presetItemClasses));
        frames.push(await this._heroPathQuestRecordsAsync(charId, now, plan.seasonQuest.quest_key));
        frames.push(UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, presetItems), this._runtime.nowDotNetTicksText(), []));
        frames.push(WornItems.serialize(await this._itemRepo.selectWornPartsAsync(charId), presetItems.map(item => ({ item_id: item.id, equipped_tab: HeroPathTick.PRESET_ITEM_MARK }))));
        frames.push(await lookAsync(), CharStats.serialize(stats), AvatarSynthesis.serialize());
        issues.push("the season clear's preset items go with their kept durability: battle durability loss is not kept");
        return frames;
    }

    // the step's dossier of the char in its battle: the dossier of its departure (the level then) with the step's stats, the pet record of
    // the battle's summon and the idle expedition member mark; none when the battle has no boarding key
    async _heroPathDossierAsync(session, charId, departureLevel, stats, now, issues) {
        const T = TagManager;
        const boarding = this._heroPathBoardingOf(session);
        if (boarding === null) {
            issues.push("the char's battle has no boarding key: the step goes without its dossier");
            return [];
        }
        const [char, ...rest] = await CharHandler.battleDossierTablesAsync({ charRepo: this._charRepo, itemRepo: this._itemRepo, shareRepo: this._shareRepo, db3Repo: this._db3Repo }, charId, now);
        const tables = [{ ...char, char_level: departureLevel }, ...rest];
        tables[4] = stats;
        const pet = tables[11];
        const petSummon = session.expedition.petSummon ?? null;
        const isSummonedInBattle = pet !== null && petSummon !== null && String(petSummon.petId) === String(pet.id);
        if (pet !== null && !isSummonedInBattle) issues.push("the dossier's pet was not summoned in the battle: its record carries the dossier's time");
        const { user_id: userId } = await this._userRepo.selectUserCharAsync(charId);
        const own = (await this._charRepo.selectAccountExpeditionRosterAsync(userId)).find(member => String(member.char_id) === String(charId));
        const isIdleMember = own !== undefined && T.AccountExpedition.isIdleMember(own);
        issues.push("the step's dossier carries the dossier's own effects list and quest attack, not the step's effects list and attack");
        return [T.MemberDossier.serialize(boarding.slot, T.LaunchShip.dossierOfStep({ slot: boarding.slot, key: boarding.key }, ...tables, isIdleMember, isSummonedInBattle ? petSummon.summonedAt : now))];
    }

    // the boarding of the char's battle: the Hero's Path ship's, else its party's (null = none)
    _heroPathBoardingOf(session) {
        if (session.expedition.heroPathBoarding !== undefined) return session.expedition.heroPathBoarding;
        const party = this._partyTopic.partyOf(session.charId);
        const member = party === null ? undefined : party.members.find(candidate => candidate.charId === session.charId);
        return member === undefined || !party.keys.has(member.charId) ? null : { slot: member.slot, key: party.keys.get(member.charId) };
    }

    // the quest records and the storylines, as the world load builds them
    async _levelPotionQuestFramesAsync(charId, now) {
        const { CharStorylines, QuestRecords } = TagManager;
        const quests = await PartyHandler.questRecordsAsync(this._charRepo, this._activityRepo, this._db3Repo, charId, now);
        const questGoals = await this._charRepo.selectCharQuestGoalsAsync(charId);
        const difficulties = await this._charRepo.selectQuestDifficultiesAsync(charId);
        const counters = await this._charRepo.selectQuestCountersAsync(charId);
        const questRecords = QuestRecords.serialize(quests, difficulties, counters, CoreQuests.todayQuestKeys(await this._db3Repo.selectQuestsAsync(), now), now, QuestRecords.COUNT_NEWBIE_BUFFS, questGoals);
        const storylines = ShortcutStorylines.withShortcutsFinished(await this._charRepo.selectCharStorylinesAsync(charId), await this._db3Repo.selectShortcutStorylinesAsync());
        return [{ frame: questRecords, tag: String(TagManager.tagOf(QuestRecords)) }, { frame: CharStorylines.serialize(storylines), tag: String(TagManager.tagOf(CharStorylines)) }];
    }

    // the account expedition with every char of the account
    async _accountExpeditionFramesAsync(userId, now) {
        const AccountExpedition = TagManager.AccountExpedition;
        const user = await this._userRepo.selectUserByIdAsync(userId);
        const roster = await this._charRepo.selectAccountExpeditionRosterAsync(userId);
        const missions = await this._openedExpeditionMissionsAsync(userId, roster);
        const shown = { ...user, ...ExpeditionBonus.shownLevelOf(user) };
        return [{ frame: AccountExpedition.serialize(shown, missions, roster, now), tag: String(TagManager.tagOf(AccountExpedition)) }];
    }

    // the account's mission slots, a slot opened first for each qualified char without one
    async _openedExpeditionMissionsAsync(userId, roster) {
        const missions = await this._userRepo.selectUserExpeditionMissionsAsync(userId);
        const missing = ExpeditionSlots.missingOf(userId, missions, TagManager.AccountExpedition.qualifiedCountOf(roster));
        if (missing.length === 0) return missions;
        const trans = await this._db.beginAsync();
        try {
            for (const mission of missing) await this._userRepo.insertUserExpeditionMissionAsync(trans, mission);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        return await this._userRepo.selectUserExpeditionMissionsAsync(userId);
    }

    /**
     * a guildless char applies to a guild: the guild result, the applied guild state, the join requested notice, the guild invites,
     * the crescent guild quest, the guild invites; in a guild already or no such guild = no answer
     * @param {string} sn @param {bigint} guildId
     */
    async pushGuildApplyAsync(sn, guildId, message) {
        const CrescentGuildQuest = TagManager.CrescentGuildQuest;
        const GuildState = TagManager.GuildState;
        const NoGuildInvites = TagManager.NoGuildInvites;
        const NoGuildResult = TagManager.NoGuildResult;
        const NoticeBoardEntry = TagManager.NoticeBoardEntry;
        try {
            const session = this._worldTopic.session(sn);
            if (session?.charId == null) {
                this._logger.debug?.(`world <- guild apply before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const guild = await this._charRepo.selectGuildAsync(guildId);
            if (guild === null || (await this._charRepo.selectGuildOfCharAsync(charId)) !== null) {
                this._logger.log(`world <- guild apply to guild ${guildId}: ${guild === null ? "no such guild" : "in a guild already"} -> no answer (sn=${sn})`);
                return;
            }
            if (await this._charRepo.selectGuildApplicantAsync(guildId, charId) === null) {
                const trans = await this._db.beginAsync();
                try {
                    await this._charRepo.insertGuildApplicantAsync(trans, { guild_id: guildId, char_id: charId, applied_at: BigInt(this._runtime.nowUnixMs()), message });
                    await trans.commitAsync();
                } catch (error) {
                    await trans.rollbackAsync();
                    throw error;
                }
            }
            const crescentQuest = await PartyHandler.questUpdateAsync(this._charRepo, this._activityRepo, this._db3Repo, charId, CrescentGuildQuest.QUEST_KEY, this._runtime.nowUnixMs());
            const difficulties = await this._charRepo.selectQuestDifficultiesAsync(charId);
            const counters = await this._charRepo.selectQuestCountersAsync(charId);
            this._worldTopic.pushWorld(sn, [NoGuildResult.serialize()], String(TagManager.tagOf(NoGuildResult)));
            this._worldTopic.pushWorld(sn, [GuildState.serialApplied(TagManager.tagOf(GuildState), guild)], String(TagManager.tagOf(GuildState)));
            this._worldTopic.pushWorld(sn, [NoticeBoardEntry.serialJoinRequested(TagManager.tagOf(NoticeBoardEntry))], String(TagManager.tagOf(NoticeBoardEntry)));
            this._worldTopic.pushWorld(sn, [NoGuildInvites.serialize()], String(TagManager.tagOf(NoGuildInvites)));
            this._worldTopic.pushWorld(sn, [CrescentGuildQuest.serialize(crescentQuest, difficulties, counters)], String(TagManager.tagOf(CrescentGuildQuest)));
            this._worldTopic.pushWorld(sn, [NoGuildInvites.serialize()], String(TagManager.tagOf(NoGuildInvites)));
        } catch (error) {
            this._logger.logError(`guild apply of sn=${sn} failed`, error);
        }
    }

    /**
     * a member leaves its guild: the disband result, the guild result, the guildless state, the char record, the guild missions,
     * the pet preschool, the guild invites, the crescent guild quest; outside a guild = no answer
     * @param {string} sn
     */
    async pushGuildDisbandAsync(sn) {
        const CharRecord = TagManager.CharRecord;
        const CrescentGuildQuest = TagManager.CrescentGuildQuest;
        const GuildState = TagManager.GuildState;
        const NoGuildInvites = TagManager.NoGuildInvites;
        const GuildMissions = TagManager.GuildMissions;
        const NoGuildResult = TagManager.NoGuildResult;
        const PetManager = TagManager.PetManager;
        try {
            const session = this._worldTopic.session(sn);
            if (session?.charId == null) {
                this._logger.debug?.(`world <- guild disband before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const guild = await this._charRepo.selectGuildOfCharAsync(charId);
            if (guild === null) {
                this._logger.log(`world <- guild disband outside a guild -> no answer (sn=${sn})`);
                return;
            }
            const crescentQuest = await PartyHandler.questUpdateAsync(this._charRepo, this._activityRepo, this._db3Repo, charId, CrescentGuildQuest.QUEST_KEY, this._runtime.nowUnixMs());
            const difficulties = await this._charRepo.selectQuestDifficultiesAsync(charId);
            const counters = await this._charRepo.selectQuestCountersAsync(charId);
            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.deleteGuildMemberAsync(trans, charId);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const now = this._runtime.nowUnixMs();
            const record = await CharHandler.charRecordAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, CharRecord.NO_REQUEST, now, 0);
            this._worldTopic.pushWorld(sn, [NoGuildResult.serialDisbanded(TagManager.tagOf(NoGuildResult))], String(TagManager.tagOf(NoGuildResult)));
            this._worldTopic.pushWorld(sn, [NoGuildResult.serialize()], String(TagManager.tagOf(NoGuildResult)));
            this._worldTopic.pushWorld(sn, [GuildState.serialNoGuild(TagManager.tagOf(GuildState))], String(TagManager.tagOf(GuildState)));
            this._worldTopic.pushWorld(sn, [record], String(TagManager.tagOf(CharRecord)));
            this._worldTopic.pushWorld(sn, [GuildMissions.serialNoGuild(TagManager.tagOf(GuildMissions))], String(TagManager.tagOf(GuildMissions)));
            this._worldTopic.pushWorld(sn, [await CharHandler.petManagerFrameAsync(this._charRepo, charId, this._runtime.nowUnixMs())], String(TagManager.tagOf(PetManager)));
            this._worldTopic.pushWorld(sn, [NoGuildInvites.serialize()], String(TagManager.tagOf(NoGuildInvites)));
            this._worldTopic.pushWorld(sn, [CrescentGuildQuest.serialize(crescentQuest, difficulties, counters)], String(TagManager.tagOf(CrescentGuildQuest)));
        } catch (error) {
            this._logger.logError(`guild disband of sn=${sn} failed`, error);
        }
    }

    /** the third world load: the guild, friends, items, equipment, dress room, events, missions, settings @param {string} sn */
    async pushWorldLoad3Async(sn) {
        const AttendanceRace = TagManager.AttendanceRace;
        const CharBuffs = TagManager.CharBuffs;
        const CharFriends = TagManager.CharFriends;
        const CharMails = TagManager.CharMails;
        const CharLook = TagManager.CharLook;
        const CharVendingProgress = TagManager.CharVendingProgress;
        const CombineParts = TagManager.CombineParts;
        const ConsoleVariables = TagManager.ConsoleVariables;
        const DressCategories = TagManager.DressCategories;
        const DressSkills = TagManager.DressSkills;
        const DyeColorSlots = TagManager.DyeColorSlots;
        const EquipTabs = TagManager.EquipTabs;
        const FilterPresets = TagManager.FilterPresets;
        const GrowthMissions = TagManager.GrowthMissions;
        const InteractionMission = TagManager.InteractionMission;
        const KeyBindings = TagManager.KeyBindings;
        const LookRules = TagManager.LookRules;
        const NoBattlePassState = TagManager.NoBattlePassState;
        const NoDressCooldown = TagManager.NoDressCooldown;
        const NoEqualQuestRanking = TagManager.NoEqualQuestRanking;
        const NoEquipTransfer = TagManager.NoEquipTransfer;
        const NoGuildResult = TagManager.NoGuildResult;
        const GuildState = TagManager.GuildState;
        const NoLaunchEmotions = TagManager.NoLaunchEmotions;
        const OutfitSlotList = TagManager.OutfitSlotList;
        const NoSelectGacha = TagManager.NoSelectGacha;
        const NoticeBoardOptions = TagManager.NoticeBoardOptions;
        const MallStorageItems = TagManager.MallStorageItems;
        const OwnedEmotions = TagManager.OwnedEmotions;
        const PeriodicMissions = TagManager.PeriodicMissions;
        const PhotoPresets = TagManager.PhotoPresets;
        const QuickSlotBar = TagManager.QuickSlotBar;
        const ReceivedInvites = TagManager.ReceivedInvites;
        const RelationshipAchievements = TagManager.RelationshipAchievements;
        const SentInvites = TagManager.SentInvites;
        const SkillSlots = TagManager.SkillSlots;
        const TodayMissions = TagManager.TodayMissions;
        const TutorialGuides = TagManager.TutorialGuides;
        const UpsertItems = TagManager.UpsertItems;
        const VendingHud = TagManager.VendingHud;
        const VendingLimits = TagManager.VendingLimits;
        const VendingMissions = TagManager.VendingMissions;
        const WornItems = TagManager.WornItems;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- world load 3 before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const now = this._runtime.nowUnixMs();
            this._evQueue.enqueue(new CharLoggedInEv({ charId: session.charId, occurredAt: now }));
            const settings = CharSettingsModel.fromRow(await this._charRepo.selectCharSettingsAsync(charId));
            const friends = await this._charRepo.selectFriendsAsync(charId);
            const sentInvites = await this._charRepo.selectSentInvitesAsync(charId);
            const receivedInvites = await this._charRepo.selectReceivedInvitesAsync(charId);
            const charMails = await MailHandler.charMailsAsync(this._charRepo, this._itemRepo, charId);
            const charRecord = await CharHandler.charRecordAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, TagManager.CharRecord.NO_REQUEST, now, 0);
            const charRow = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const worn = await this._itemRepo.selectWornPartsAsync(charId);
            const setItems = await this._itemRepo.selectSetItemsAsync(charId);
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAppearanceAsync(charId));
            const lookItems = ItemRows.fromRows(await this._itemRepo.selectItemsAsync(CharLookModel.itemIds(char)));
            const { quick_slots: quickSlots } = CharacterRows.fromRow(await this._charRepo.selectQuickSlotsAsync(charId));
            const timedEffects = await this._charRepo.selectTimedEffectsAsync(charId, BigInt(now));
            const emotionActItemClasses = (await this._charRepo.selectEmotionActsAsync(charId)).map(row => row.item_class_key);
            const furnitureItemClasses = (await this._charRepo.selectFurnitureItemClassesAsync(charId, ItemTab.charTab105.no)).map(row => row.item_class_key);
            const tabs = await this._charRepo.selectEquipTabsAsync(charId);
            const accountCharIds = (await this._charRepo.selectAccountCharIdsAsync(charId)).map(row => row.id);
            const { user_id: userId } = await this._userRepo.selectUserCharAsync(charId);

            const dressOwners = await this._userRepo.selectUserDressOwnersAsync(userId);
            const mallItems = await this._itemRepo.selectMallItemsAsync(userId);

            const dressItems = await this._charRepo.selectAccountDressItemsAsync(charId);
            const todayMissions = await this._charRepo.selectTodayMissionsAsync(charId);
            const growthMissions = await this._charRepo.selectGrowthMissionsAsync(charId);
            const tutorialGuides = TutorialGuideBoard.of(await this._db3Repo.selectGuideTypeIdsAsync(), await this._charRepo.selectTutorialGuidesAsync(charId));
            const periodDeps = { logger: this._logger, eventRepo: this._eventRepo };
            const vendingPeriod = await ActivityPeriodHandler.runningPeriodAsync(periodDeps, VendingBattleActivity.KEY, now);
            const racePeriod = await ActivityPeriodHandler.runningPeriodAsync(periodDeps, AttendanceRaceBattleActivity.KEY, now);
            const race = racePeriod === null ? null : await EventHandler.attendanceRaceAsync({ logger: this._logger, eventRepo: this._eventRepo, activityRepo: this._activityRepo, db3Repo: this._db3Repo }, charId, racePeriod, now);
            const periodicMissions = await this._charRepo.selectPeriodicMissionsAsync(charId);
            const achievements = await this._charRepo.selectRelationshipAchievementsAsync(charId);
            const dressPoints = await CharHandler.dressPointsAsync(this._db3Repo);
            const cfgPeriodicMissions = await this._db3Repo.selectPeriodicMissionsAsync();
            const vendingMissions = await this._db3Repo.selectVendingMissionsAsync();
            const outfitSlots = await this._outfitSlotsAsync(charId);
            const look = CharLook.serialize(char, lookItems, await this._weaponEffectBasisAsync(charId), await this._crystalStateAsync(charId));
            const equipTabs = EquipTabs.serialize(tabs);
            const guild = await this._charRepo.selectGuildOfCharAsync(charId);
            const guildMembers = guild === null ? [] : await GuildHandler.memberViewsAsync({ charRepo: this._charRepo, worldTopic: this._worldTopic }, guild.id, this._runtime.nowUnixMs());
            const guildHouseObjects = guild === null ? [] : await this._charRepo.selectGuildHouseObjectsAsync(guild.id);
            const guildFarmPlots = guild === null ? [] : await this._charRepo.selectGuildFarmPlotsAsync(guild.id);
            const guildHistories = guild === null ? [] : await this._charRepo.selectGuildHistoriesAsync(guild.id, TagManager.GuildHistory.HISTORY_MAX);
            EquipmentSetState.inStep2(session, worn, setItems);

            if (guild === null) {
                this._worldTopic.pushWorld(sn, [GuildState.serialNoGuild(TagManager.tagOf(GuildState))], String(TagManager.tagOf(GuildState)));
                this._worldTopic.pushWorld(sn, [NoGuildResult.serialize()], String(TagManager.tagOf(NoGuildResult)));
            } else {
                GuildHandler.pushGuildSnapshot(this._worldTopic, sn, { guild, members: guildMembers, houseObjects: guildHouseObjects, histories: guildHistories, farmPlots: guildFarmPlots, charId, nowMs: this._runtime.nowUnixMs() });
            }
            this._worldTopic.pushWorld(sn, [SkillSlots.serialize(charRow.sp_skill_slots)], String(TagManager.tagOf(SkillSlots)));
            this._worldTopic.pushWorld(sn, [TagManager.NoticeBoardEntry.serialize()], String(TagManager.tagOf(TagManager.NoticeBoardEntry)));
            this._worldTopic.pushWorld(sn, [NoEqualQuestRanking.serialize()], String(TagManager.tagOf(NoEqualQuestRanking)));
            this._worldTopic.pushWorld(sn, [WornItems.serialize(worn, [])], String(TagManager.tagOf(WornItems)));
            this._worldTopic.pushWorld(sn, [CharFriends.serialize(friends, settings?.friend_option ?? null)], String(TagManager.tagOf(CharFriends)));
            this._worldTopic.pushWorld(sn, [look], String(TagManager.tagOf(CharLook)));
            this._worldTopic.pushWorld(sn, [SentInvites.serialize(sentInvites)], String(TagManager.tagOf(SentInvites)));
            this._worldTopic.pushWorld(sn, [ReceivedInvites.serialize(receivedInvites)], String(TagManager.tagOf(ReceivedInvites)));
            this._worldTopic.pushWorld(sn, [TagManager.FriendsLoadFlag.serialize()], String(TagManager.tagOf(TagManager.FriendsLoadFlag)));
            this._worldTopic.pushWorld(sn, [QuickSlotBar.serialize(QuickSlots.bar(quickSlots))], String(TagManager.tagOf(QuickSlotBar)));
            this._worldTopic.pushWorld(sn, [await this._charBuffsAsync(charId, char.char_name, CharBuffs.FATIGUE_BONUS, timedEffects, now, await CharHandler.expeditionBuffLevelAsync(this._charRepo, this._db3Repo, charId))], String(TagManager.tagOf(CharBuffs)));
            this._worldTopic.pushWorld(sn, [TagManager.QuickSlotLoadFlagA.serialize()], String(TagManager.tagOf(TagManager.QuickSlotLoadFlagA)));
            this._worldTopic.pushWorld(sn, [TagManager.QuickSlotLoadFlagB.serialize()], String(TagManager.tagOf(TagManager.QuickSlotLoadFlagB)));
            const colorSlotCount = DressSkillReward.colorSlotCountOf(await this._db3Repo.selectDressSkillRewardsAsync(), dressOwners);
            this._worldTopic.pushWorld(sn, [DyeColorSlots.serialize(colorSlotCount)], String(TagManager.tagOf(DyeColorSlots)));
            this._worldTopic.pushWorld(sn, [NoLaunchEmotions.serialize()], String(TagManager.tagOf(NoLaunchEmotions)));
            this._worldTopic.pushWorld(sn, [OwnedEmotions.serialize(char.class_id, emotionActItemClasses, furnitureItemClasses, await this._db3Repo.selectEmotionsAsync(), null)], String(TagManager.tagOf(OwnedEmotions)));
            this._worldTopic.pushWorld(sn, [MallStorageItems.serialize(mallItems)], String(TagManager.tagOf(MallStorageItems)));
            this._worldTopic.pushWorld(sn, [equipTabs], String(TagManager.tagOf(EquipTabs)));
            this._worldTopic.pushWorld(sn, [DressCategories.serialize(charId, accountCharIds, dressItems, dressPoints)], String(TagManager.tagOf(DressCategories)));
            this._worldTopic.pushWorld(sn, [DressSkills.serialize(await this._db3Repo.selectDressSkillsAsync(), dressOwners)], String(TagManager.tagOf(DressSkills)));
            this._worldTopic.pushWorld(sn, [NoSelectGacha.serialize()], String(TagManager.tagOf(NoSelectGacha)));
            // a part's stat: its max from cfg_combine_part_stats, its min from the part's db3 row (a part db3 does not have is left out)
            const combinePartByClass = new Map((await this._db3Repo.selectCombinePartsAsync()).map(part => [part.item_class_key, part]));
            const combinePartStats = (await this._shareRepo.selectCombinePartStatsAsync()).filter(row => combinePartByClass.has(row.item_class_key))
                .map(row => ({ ...row, stat_min: combinePartByClass.get(row.item_class_key).stats[row.stat_key] }));
            this._worldTopic.pushWorld(sn, [CombineParts.serialize(combinePartStats)], String(TagManager.tagOf(CombineParts)));
            if (vendingPeriod === null) {
                this._logger.log(`rule: ${VendingBattleActivity.KEY} has no running period, its world load frames are not sent (sn=${sn})`);
            } else {
                this._worldTopic.pushWorld(sn, [VendingHud.serialize(vendingPeriod.db3_id, now)], String(TagManager.tagOf(VendingHud)));
                this._worldTopic.pushWorld(sn, [VendingMissions.serialize(vendingMissions, vendingPeriod.db3_id)], String(TagManager.tagOf(VendingMissions)));
                this._worldTopic.pushWorld(sn, [CharVendingProgress.serialize(await vendingProgressesAsync(this._eventRepo, this._db3Repo, charId, vendingPeriod.db3_id))], String(TagManager.tagOf(CharVendingProgress)));
                this._worldTopic.pushWorld(sn, [VendingLimits.serialize()], String(TagManager.tagOf(VendingLimits)));
            }
            this._worldTopic.pushWorld(sn, [NoDressCooldown.serialize()], String(TagManager.tagOf(NoDressCooldown)));
            this._worldTopic.pushWorld(sn, [OutfitSlotList.serialize(outfitSlots)], String(TagManager.tagOf(OutfitSlotList)));
            this._worldTopic.pushWorld(sn, [LookRules.serialize(settings?.battle_look_rule ?? null)], String(TagManager.tagOf(LookRules)));
            this._worldTopic.pushWorld(sn, [NoEquipTransfer.serialize()], String(TagManager.tagOf(NoEquipTransfer)));
            this._worldTopic.pushWorld(sn, [NoBattlePassState.serialize()], String(TagManager.tagOf(NoBattlePassState)));
            this._worldTopic.pushWorld(sn, [InteractionMission.serialize(charRow, await this._db3Repo.selectInteractionsAsync(), now, InteractionMission.FORM.SESSION_INIT)], String(TagManager.tagOf(InteractionMission)));
            if (racePeriod === null) this._logger.log(`rule: ${AttendanceRaceBattleActivity.KEY} has no running period, its world load frame is not sent (sn=${sn})`);
            else this._worldTopic.pushWorld(sn, [AttendanceRace.serialize(race, await this._db3Repo.selectAttendanceRaceVersionsAsync())], String(TagManager.tagOf(AttendanceRace)));
            this._worldTopic.pushWorld(sn, [TutorialGuides.serialize(tutorialGuides)], String(TagManager.tagOf(TutorialGuides)));
            this._worldTopic.pushWorld(sn, [GrowthMissions.serialize(await this._db3Repo.selectGrowthMissionsAsync(), growthMissions)], String(TagManager.tagOf(GrowthMissions)));
            this._worldTopic.pushWorld(sn, [TodayMissions.serialize(await this._db3Repo.selectTodayMissionsAsync(), todayMissions, now)], String(TagManager.tagOf(TodayMissions)));
            this._worldTopic.pushWorld(sn, [NoticeBoardOptions.serialize(settings?.notice_board_option ?? null)], String(TagManager.tagOf(NoticeBoardOptions)));
            this._worldTopic.pushWorld(sn, [PeriodicMissions.serialize(PeriodicMissions.MONTHLY, cfgPeriodicMissions, periodicMissions, now)], String(TagManager.tagOf(PeriodicMissions)));
            this._worldTopic.pushWorld(sn, [PeriodicMissions.serialize(PeriodicMissions.WEEKLY, cfgPeriodicMissions, periodicMissions, now)], String(TagManager.tagOf(PeriodicMissions)));
            this._worldTopic.pushWorld(sn, [RelationshipAchievements.serialize(achievements)], String(TagManager.tagOf(RelationshipAchievements)));
            this._worldTopic.pushWorld(sn, [PhotoPresets.serialize(settings?.photo_mode_preset ?? null)], String(TagManager.tagOf(PhotoPresets)));
            this._worldTopic.pushWorld(sn, [FilterPresets.serialize(settings?.post_processing_preset ?? null)], String(TagManager.tagOf(FilterPresets)));
            this._worldTopic.pushWorld(sn, [CharMails.serialize(charMails, char.char_name, now)], String(TagManager.tagOf(CharMails)));
            this._worldTopic.pushWorld(sn, [KeyBindings.serialize(settings?.key_binding ?? null)], String(TagManager.tagOf(KeyBindings)));
            this._worldTopic.pushWorld(sn, [ConsoleVariables.serialize(settings?.console_variable ?? null)], String(TagManager.tagOf(ConsoleVariables)));
            this._worldTopic.pushWorld(sn, [charRecord], String(TagManager.tagOf(TagManager.CharRecord)));
            if (guild !== null) await GuildHandler.pushMemberStateAsync({ charRepo: this._charRepo, worldTopic: this._worldTopic }, charId, { isOnline: GuildHandler.IS_ONLINE, isInHouse: GuildHandler.IS_OUT_OF_HOUSE, isOwnRecordSent: false, isOnlineNoticeSent: true });
        } catch (error) {
            this._logger.logError(`world load 3 of sn=${sn} failed`, error);
        }
    }


    /**
     * the fourth world load: the char's records, what it owns, the events, its mailboxes and the crescent guild quest; the account's
     * expedition only once a char of the account reaches its level
     * @param {string} sn
     */
    async pushWorldLoad4Async(sn) {
        const AccountExpedition = TagManager.AccountExpedition;
        const AccountFund = TagManager.AccountFund;
        const AccountUiLayout = TagManager.AccountUiLayout;
        const ActionPoints = TagManager.ActionPoints;
        const AllTitles = TagManager.AllTitles;
        const AvatarSynthesis = TagManager.AvatarSynthesis;
        const BaseTalkKeywords = TagManager.BaseTalkKeywords;
        const BattlePass = TagManager.BattlePass;
        const CharBuffs = TagManager.CharBuffs;
        const CharChatTabs = TagManager.CharChatTabs;
        const CharCompanions = TagManager.CharCompanions;
        const CharLook = TagManager.CharLook;
        const CharMails = TagManager.CharMails;
        const CharManufactures = TagManager.CharManufactures;
        const CharMates = TagManager.CharMates;
        const CharMissionGuide = TagManager.CharMissionGuide;
        const CharPatterns = TagManager.CharPatterns;
        const CharPets = TagManager.CharPets;
        const CharRecord = TagManager.CharRecord;
        const CharSkills = TagManager.CharSkills;
        const CharStats = TagManager.CharStats;
        const CharStorylines = TagManager.CharStorylines;
        const CharWallet = TagManager.CharWallet;
        const ConsumableClasses = TagManager.ConsumableClasses;
        const CoreBoostCounts = TagManager.CoreBoostCounts;
        const CrescentGuildQuest = TagManager.CrescentGuildQuest;
        const CoreBoostQuests = TagManager.CoreBoostQuests;
        const CoreStacks = TagManager.CoreStacks;
        const DoublingScroll = TagManager.DoublingScroll;
        const EnhancePoints = TagManager.EnhancePoints;
        const EqualQuestFlags = TagManager.EqualQuestFlags;
        const EqualQuestMedals = TagManager.EqualQuestMedals;
        const EqualQuestTitles = TagManager.EqualQuestTitles;
        const EventCountdowns = TagManager.EventCountdowns;
        const EventNotifyClock = TagManager.EventNotifyClock;
        const FavoritePatternSlots = TagManager.FavoritePatternSlots;
        const FeedingEvent = TagManager.FeedingEvent;
        const HeroJumpResult = TagManager.HeroJumpResult;
        const HeroPathPick = TagManager.HeroPathPick;
        const HitMarkEvents = TagManager.HitMarkEvents;
        const Inventory = TagManager.Inventory;
        const NoBeadSlots = TagManager.NoBeadSlots;
        const NoBondSkills = TagManager.NoBondSkills;
        const NoChainingPresets = TagManager.NoChainingPresets;
        const NoCostumeFilter = TagManager.NoCostumeFilter;
        const NoEngineList = TagManager.NoEngineList;
        const TitleColourEcho = TagManager.TitleColourEcho;
        const NoEquipRental = TagManager.NoEquipRental;
        const NoEventNotifies = TagManager.NoEventNotifies;
        const NoEventNotifies2 = TagManager.NoEventNotifies2;
        const NoFish = TagManager.NoFish;
        const NoGuildInvites = TagManager.NoGuildInvites;
        const NoHeroBooks = TagManager.NoHeroBooks;
        const NoMateShare = TagManager.NoMateShare;
        const NoOptionValues = TagManager.NoOptionValues;
        const NoPatternGroups = TagManager.NoPatternGroups;
        const NoPetFoods = TagManager.NoPetFoods;
        const NoQuickQuests = TagManager.NoQuickQuests;
        const NoSearchKeywords = TagManager.NoSearchKeywords;
        const NoSharingRewards = TagManager.NoSharingRewards;
        const WornPattern = TagManager.WornPattern;
        const NoWalletPosts = TagManager.NoWalletPosts;
        const OnTimeCommand = TagManager.OnTimeCommand;
        const OnTimeEvent = TagManager.OnTimeEvent;
        const OnTimeRewards = TagManager.OnTimeRewards;
        const PetBookCounts = TagManager.PetBookCounts;
        const PetBookLevels = TagManager.PetBookLevels;
        const PetManager = TagManager.PetManager;
        const QuestRecords = TagManager.QuestRecords;
        const QuickQuestFilter = TagManager.QuickQuestFilter;
        const QuickSlotBar = TagManager.QuickSlotBar;

        const RelationshipTime = TagManager.RelationshipTime;
        const SearchHistory = TagManager.SearchHistory;
        const SharedInventory = TagManager.SharedInventory;
        const SkillRefresh = TagManager.SkillRefresh;
        const StatRankScore = TagManager.StatRankScore;
        const SuicideSquadSteps = TagManager.SuicideSquadSteps;
        const TalkKeywords = TagManager.TalkKeywords;
        const TownGuideTarget = TagManager.TownGuideTarget;
        const TownSignboards = TagManager.TownSignboards;
        const TrainingPoints = TagManager.TrainingPoints;
        const TransformGauge = TagManager.TransformGauge;
        const UpsertItems = TagManager.UpsertItems;
        const UserMails = TagManager.UserMails;
        const VocationRanks = TagManager.VocationRanks;
        const WeaponBalance = TagManager.WeaponBalance;
        const WeeklyMissions = TagManager.WeeklyMissions;
        const WornItems = TagManager.WornItems;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- world load 4 before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const now = this._runtime.nowUnixMs();
            const nowTicks = this._runtime.nowDotNetTicksText();
            const { user_id: userId } = await this._userRepo.selectUserCharAsync(charId);
            const user = await this._userRepo.selectUserAsync(userId);
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAppearanceAsync(charId));
            const charRow = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const accountChars = await this._charRepo.selectAccountCharLevelsAsync(userId);
            const settings = CharSettingsModel.fromRow(await this._charRepo.selectCharSettingsAsync(charId));
            const uiLayout = (await this._userRepo.selectUserUiLayoutAsync(userId))?.ui_layout ?? null;
            const lookItems = ItemRows.fromRows(await this._itemRepo.selectItemsAsync(CharLookModel.itemIds(char)));
            const timedEffects = await this._charRepo.selectTimedEffectsAsync(charId, BigInt(now));
            const effects = await this._countedStatusEffectsAsync(charId, BigInt(now));
            const userMails = await MailHandler.userMailsAsync(this._userRepo, this._itemRepo, userId);
            const guideMissions = await DialogHandler.missionGuideMissionsAsync(this._charRepo, this._db3Repo, charId);
            const guideGroups = await this._charRepo.selectMissionGuideGroupsAsync(charId);
            const userTitles = await this._userRepo.selectUserTitlesAsync(userId);
            const charTitles = await this._charRepo.selectCharTitlesAsync(charId);
            const skillRows = await this._charRepo.selectCharSkillsAsync(charId);
            const { quick_slots: quickSlots } = CharacterRows.fromRow(await this._charRepo.selectQuickSlotsAsync(charId));
            const mates = await CharHandler.ownedMatesAsync(this._charRepo, this._db3Repo, charId);
            const wallet = await this._userRepo.selectUserWalletAsync(charId);
            const talkTopics = await this._charRepo.selectTalkTopicsAsync(charId);
            const talkGoals = await this._charRepo.selectTalkTopicGoalsAsync(charId);
            const patterns = await this._charRepo.selectCharPatternsAsync(charId);
            const medals = await this._charRepo.selectEqualQuestMedalsAsync(charId);
            const difficultyQuestKeys = new Set((await this._db3Repo.selectEqualQuestDifficultyQuestsAsync()).map(row => row.quest_key));
            const equalQuests = (await this._db3Repo.selectEqualQuestsAsync()).filter(equalQuest => difficultyQuestKeys.has(equalQuest.quest_key));
            const equalQuestProgress = new Map((await this._charRepo.selectEqualQuestTitlesAsync(charId)).map(row => [row.title_id, row.progress]));
            const suicideSquadSteps = await suicideSquadStepsAsync(this._charRepo, this._db3Repo, charId);
            const coreStacks = await this._charRepo.selectCoreStacksAsync(charId);
            const coreBoostKeys = (await this._charRepo.selectCoreBoostKeysAsync(charId)).map(row => row.quest_key);
            const charItems = await this._itemRepo.selectCharItemsAsync(charId);
            const rows = ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync(charItems.map(row => row.item_id)));
            const worn = await this._itemRepo.selectWornPartsAsync(charId);
            const setItems = await this._itemRepo.selectSetItemsAsync(charId);
            const itemTabs = await this._itemRepo.selectCharItemTabsAsync(charId);
            const stats = await CharHandler.charStatsAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, charId);
            const quests = await PartyHandler.questRecordsAsync(this._charRepo, this._activityRepo, this._db3Repo, charId, now);
            const questGoals = await this._charRepo.selectCharQuestGoalsAsync(charId);
            const difficulties = await this._charRepo.selectQuestDifficultiesAsync(charId);
            const counters = await this._charRepo.selectQuestCountersAsync(charId);
            const openStorylines = await this._charRepo.selectCharStorylinesAsync(charId);
            const storylines = ShortcutStorylines.withShortcutsFinished(openStorylines, await this._db3Repo.selectShortcutStorylinesAsync());
            const signboards = await this._signboardsFrameAsync(this._worldTopic.session(sn), charId);
            const pets = OwnedPets.ofAll(await this._charRepo.selectOwnerPetsAsync(charId), await this._db3Repo.selectPetsAsync(), await this._db3Repo.selectPetLevelsAsync());
            const petBookPicks = await this._charRepo.selectPetBookPicksAsync(charId);
            const periodDeps = { logger: this._logger, eventRepo: this._eventRepo };
            const feedingPeriod = await ActivityPeriodHandler.runningPeriodAsync(periodDeps, FeedingBattleActivity.KEY, now);
            const feeding = feedingPeriod === null ? null : await EventHandler.feedingAsync({ logger: this._logger, eventRepo: this._eventRepo, db3Repo: this._db3Repo }, userId, feedingPeriod.db3_id);
            const manufactureGrades = await this._db3Repo.selectManufactureGradesAsync();
            const sharedTabs = await this._itemRepo.selectUserItemTabsAsync(userId);
            const sharedRows = (ItemRows.fromRows(await this._itemRepo.selectSharedItemsAsync(userId))).map(item => InventoryRows.ofNew(item, char.class_id));
            const searchTexts = (await this._charRepo.selectMarketSearchTextsAsync(charId)).map(row => row.search_text);
            const passPeriod = await ActivityPeriodHandler.runningPeriodAsync(periodDeps, BattlePassBattleActivity.KEY, now);
            const pass = passPeriod === null ? null : await PartyHandler.battlePassAsync({ logger: this._logger, eventRepo: this._eventRepo, db3Repo: this._db3Repo }, charId, passPeriod, now);
            const onTimePeriod = await ActivityPeriodHandler.runningPeriodAsync(periodDeps, ActivityManager.ON_TIME_EVENT_KEY, now);
            const eventNotifySlots = await EventHandler.eventNotifySlotsAsync({ activityRepo: this._activityRepo, db3Repo: this._db3Repo }, charId, now);
            const onTimeConfig = onTimePeriod === null ? null : OnTimeEvents.configOf(onTimePeriod.db3_id);
            const onlineStat = onTimeConfig === null ? null : await this._activityRepo.selectUserOnlineStatOfCharAsync(charId);
            // online seconds today = floor(online ms / 1000)
            const onTimeOnlineSeconds = onlineStat === null ? OnTimeEvents.NO_ONLINE_SECONDS : Math.floor(Number(onlineStat.online_ms) / 1000);
            const crescentQuest = await PartyHandler.questUpdateAsync(this._charRepo, this._activityRepo, this._db3Repo, charId, CrescentGuildQuest.QUEST_KEY, now);
            const { skills, vocationSkills } = CharSkillsModel.charSkillsOf(skillRows, char.char_level, new SkillTables({ skillRanks: await this._db3Repo.selectSkillRanksAsync(), vocationSkillRanks: await this._db3Repo.selectVocationSkillRanksAsync() }));
            const skillEntries = Object.entries(skills);
            const noRecord = await CharHandler.charRecordAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, CharRecord.NO_REQUEST, now, 0);
            const keyedRecord = await CharHandler.charRecordAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, BigInt(nowTicks), now, 0);
            const expeditionBuffLevel = await CharHandler.expeditionBuffLevelAsync(this._charRepo, this._db3Repo, charId);
            const fatigueBuffs = await this._charBuffsAsync(charId, char.char_name, CharBuffs.FATIGUE_BONUS, timedEffects, now, expeditionBuffLevel);
            const stormwindBuffs = await this._charBuffsAsync(charId, char.char_name, CharBuffs.EXPEDITION_STORMWIND, timedEffects, now, expeditionBuffLevel);
            const companions = CharCompanions.serialize(char.class_id, charId, now);
            const computed = stats.compute(effects);
            const charStats = CharStats.serialize(computed);
            const skillList = CharSkills.serialize(charRow.ap, skillEntries, await this._skillEnhancesBySkillAsync(charId));
            const questRecords = QuestRecords.serialize(quests, difficulties, counters, CoreQuests.todayQuestKeys(await this._db3Repo.selectQuestsAsync(), now), now, QuestRecords.COUNT_NEWBIE_BUFFS, questGoals);
            const bar = QuickSlots.bar(quickSlots);
            const synthesis = AvatarSynthesis.serialize();
            const dialogues = await this._db3Repo.selectFeedingDialoguesAsync();
            const petBuffs = await this._db3Repo.selectPetBookBuffsAsync();
            const usedConditions = new Set(petBuffs.map(row => row.pet_book_condition_id));
            const petConditions = (await this._db3Repo.selectPetBookConditionsAsync()).filter(row => usedConditions.has(row.pet_book_condition_id));
            EquipmentSetState.inStep2(session, worn, setItems);
            const listedSetItems = session.equipmentSetState.listed2(setItems);

            // the world load 4 order (one block per send burst)
            this._worldTopic.pushWorld(sn, [WeaponBalance.serialize(WeaponBalance.CLASSES)], String(TagManager.tagOf(WeaponBalance)));
            this._worldTopic.pushWorld(sn, [NoEventNotifies2.serialize()], String(TagManager.tagOf(NoEventNotifies2)));
            this._worldTopic.pushWorld(sn, [EventNotifyClock.serialize(TimeUtil.msSince0001(now))], String(TagManager.tagOf(EventNotifyClock)));
            this._worldTopic.pushWorld(sn, [NoEventNotifies.serialize()], String(TagManager.tagOf(NoEventNotifies)));
            this._worldTopic.pushWorld(sn, [HitMarkEvents.serialize(EventNotifyBoard.hitMarkEventIdsOf(await this._db3Repo.selectEventNotifiesAsync(), now))], String(TagManager.tagOf(HitMarkEvents)));
            this._worldTopic.pushWorld(sn, [EventCountdowns.serialize(eventNotifySlots)], String(TagManager.tagOf(EventCountdowns)));
            this._worldTopic.pushWorld(sn, [NoEquipRental.serialize()], String(TagManager.tagOf(NoEquipRental)));
            this._worldTopic.pushWorld(sn, [fatigueBuffs], String(TagManager.tagOf(CharBuffs)));
            this._worldTopic.pushWorld(sn, [fatigueBuffs], String(TagManager.tagOf(CharBuffs)));
            this._worldTopic.pushWorld(sn, [CharMissionGuide.serialize(guideMissions, guideGroups)], String(TagManager.tagOf(CharMissionGuide)));
            this._worldTopic.pushWorld(sn, [TagManager.MissionGuideLoadFlag.serialize()], String(TagManager.tagOf(TagManager.MissionGuideLoadFlag)));
            this._worldTopic.pushWorld(sn, [AccountFund.serialize(user.wallet_gold)], String(TagManager.tagOf(AccountFund)));
            this._worldTopic.pushWorld(sn, [NoWalletPosts.serialize()], String(TagManager.tagOf(NoWalletPosts)));
            const heroPathWalking = await DialogHandler.heroPathWalkingStateAsync(this._charRepo, this._db3Repo, charId);
            const heroPathFrame = heroPathWalking === null ? TagManager.HeroPath.serialize()
                : TagManager.HeroPath.serialWalking(TagManager.tagOf(TagManager.HeroPath), heroPathWalking.passedTabIds, heroPathWalking.finishedSeasons);
            this._worldTopic.pushWorld(sn, [heroPathFrame], String(TagManager.tagOf(TagManager.HeroPath)));
            this._worldTopic.pushWorld(sn, [HeroJumpResult.serialize(char.char_level)], String(TagManager.tagOf(HeroJumpResult)));
            this._worldTopic.pushWorld(sn, [WeeklyMissions.serialize(await this._db3Repo.selectWeeklyAchievementsAsync())], String(TagManager.tagOf(WeeklyMissions)));
            this._worldTopic.pushWorld(sn, [NoEngineList.serialize()], String(TagManager.tagOf(NoEngineList)));
            this._worldTopic.pushWorld(sn, [TitleColourEcho.serialize(TitleColourEcho.NO_VALUE)], String(TagManager.tagOf(TitleColourEcho)));
            this._worldTopic.pushWorld(sn, [skillList], String(TagManager.tagOf(CharSkills)));
            this._worldTopic.pushWorld(sn, [AllTitles.serialize(userTitles, charTitles, await CharHandler.titleGoalsAsync(this._db3Repo))], String(TagManager.tagOf(AllTitles)));
            this._worldTopic.pushWorld(sn, [SkillRefresh.serialize()], String(TagManager.tagOf(SkillRefresh)));
            this._worldTopic.pushWorld(sn, [TransformGauge.serialize()], String(TagManager.tagOf(TransformGauge)));
            this._worldTopic.pushWorld(sn, [TrainingPoints.serialize(charRow.vocation_tp, skillRows, await this._db3Repo.selectVocationSkillRanksAsync())], String(TagManager.tagOf(TrainingPoints)));
            this._worldTopic.pushWorld(sn, [noRecord], String(TagManager.tagOf(CharRecord)));
            this._worldTopic.pushWorld(sn, [VocationRanks.serialize(Object.entries(vocationSkills))], String(TagManager.tagOf(VocationRanks)));
            this._worldTopic.pushWorld(sn, [QuickSlotBar.serialize(bar)], String(TagManager.tagOf(QuickSlotBar)));
            const mateTag = String(TagManager.tagOf(CharMates));
            if (mates.length > 0) this._worldTopic.pushWorld(sn, [CharMates.serialize(mates, computed.mainAttack, computed.total.Critical)], mateTag);
            this._worldTopic.pushWorld(sn, [NoMateShare.serialize()], String(TagManager.tagOf(NoMateShare)));
            const roster = await this._charRepo.selectAccountExpeditionRosterAsync(userId);
            const missions = await this._openedExpeditionMissionsAsync(userId, roster);
            const shownExpedition = { ...user, ...ExpeditionBonus.shownLevelOf(user) };
            this._worldTopic.pushWorld(sn, [AccountExpedition.serialize(shownExpedition, missions, roster, now)], String(TagManager.tagOf(AccountExpedition)));
            this._worldTopic.pushWorld(sn, [await this._charBuffsAsync(charId, char.char_name, CharBuffs.EXPEDITION_BUFF, timedEffects, now, expeditionBuffLevel)], String(TagManager.tagOf(CharBuffs)));
            this._worldTopic.pushWorld(sn, [noRecord], String(TagManager.tagOf(CharRecord)));
            this._worldTopic.pushWorld(sn, [companions], String(TagManager.tagOf(CharCompanions)));
            this._worldTopic.pushWorld(sn, [companions], String(TagManager.tagOf(CharCompanions)));
            this._worldTopic.pushWorld(sn, [BaseTalkKeywords.serialize(await this._db3Repo.selectTalkTopicsAsync())], String(TagManager.tagOf(BaseTalkKeywords)));
            this._worldTopic.pushWorld(sn, [TalkKeywords.serialize(talkTopics, talkGoals)], String(TagManager.tagOf(TalkKeywords)));
            this._worldTopic.pushWorld(sn, [NoCostumeFilter.serialize()], String(TagManager.tagOf(NoCostumeFilter)));
            this._worldTopic.pushWorld(sn, [QuickQuestFilter.serialize(settings?.quick_quest_setting ?? null)], String(TagManager.tagOf(QuickQuestFilter)));
            this._worldTopic.pushWorld(sn, [NoQuickQuests.serialize()], String(TagManager.tagOf(NoQuickQuests)));
            this._worldTopic.pushWorld(sn, [RelationshipTime.serialize()], String(TagManager.tagOf(RelationshipTime)));
            this._worldTopic.pushWorld(sn, [NoBondSkills.serialize()], String(TagManager.tagOf(NoBondSkills)));
            this._worldTopic.pushWorld(sn, [FavoritePatternSlots.serialize(patterns)], String(TagManager.tagOf(FavoritePatternSlots)));
            this._worldTopic.pushWorld(sn, [CharPatterns.serialize(patterns)], String(TagManager.tagOf(CharPatterns)));
            this._worldTopic.pushWorld(sn, [WornPattern.serialize(WornPattern.NO_USE, WornPattern.NO_USE)], String(TagManager.tagOf(WornPattern)));
            this._worldTopic.pushWorld(sn, [NoOptionValues.serialize()], String(TagManager.tagOf(NoOptionValues)));
            this._worldTopic.pushWorld(sn, [CharChatTabs.serialize(settings?.chat_tab ?? null)], String(TagManager.tagOf(CharChatTabs)));
            this._worldTopic.pushWorld(sn, [stormwindBuffs], String(TagManager.tagOf(CharBuffs)));
            this._worldTopic.pushWorld(sn, [NoPatternGroups.serialize()], String(TagManager.tagOf(NoPatternGroups)));
            this._worldTopic.pushWorld(sn, [stormwindBuffs], String(TagManager.tagOf(CharBuffs)));
            this._worldTopic.pushWorld(sn, [CharWallet.serialize(wallet)], String(TagManager.tagOf(CharWallet)));
            this._worldTopic.pushWorld(sn, [ConsumableClasses.serialize()], String(TagManager.tagOf(ConsumableClasses)));
            this._worldTopic.pushWorld(sn, [EqualQuestTitles.serialize((await this._db3Repo.selectEqualQuestTitlesAsync()).map(title => ({ ...title, progress: equalQuestProgress.get(title.title_id) ?? null })))], String(TagManager.tagOf(EqualQuestTitles)));
            this._worldTopic.pushWorld(sn, [EqualQuestMedals.serialize(medals)], String(TagManager.tagOf(EqualQuestMedals)));
            this._worldTopic.pushWorld(sn, [EqualQuestFlags.serialize(equalQuests)], String(TagManager.tagOf(EqualQuestFlags)));
            this._worldTopic.pushWorld(sn, [CoreStacks.serialize(await this._db3Repo.selectGuaranteedDropQuestsAsync(), coreStacks)], String(TagManager.tagOf(CoreStacks)));
            this._worldTopic.pushWorld(sn, [NoChainingPresets.serialize()], String(TagManager.tagOf(NoChainingPresets)));
            this._worldTopic.pushWorld(sn, [SuicideSquadSteps.serialize(suicideSquadSteps)], String(TagManager.tagOf(SuicideSquadSteps)));
            this._worldTopic.pushWorld(sn, [NoSharingRewards.serialize()], String(TagManager.tagOf(NoSharingRewards)));
            this._worldTopic.pushWorld(sn, [DoublingScroll.serialize(TimeUtil.utc8Text(now))], String(TagManager.tagOf(DoublingScroll)));
            this._worldTopic.pushWorld(sn, [CoreBoostCounts.serialize(await CharHandler.coreBoostRemainingCountsAsync(this._activityRepo, this._db3Repo, charId))], String(TagManager.tagOf(CoreBoostCounts)));
            this._worldTopic.pushWorld(sn, [CoreBoostQuests.serialize(await this._db3Repo.selectCoreBoostQuestsAsync(), coreBoostKeys)], String(TagManager.tagOf(CoreBoostQuests)));
            this._worldTopic.pushWorld(sn, [stormwindBuffs], String(TagManager.tagOf(CharBuffs)));
            this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, rows), nowTicks, [])], String(TagManager.tagOf(UpsertItems)));
            this._worldTopic.pushWorld(sn, [synthesis], String(TagManager.tagOf(AvatarSynthesis)));
            this._worldTopic.pushWorld(sn, [CharLook.serialize(char, lookItems, await this._weaponEffectBasisAsync(charId), await this._crystalStateAsync(charId))], String(TagManager.tagOf(CharLook)));
            this._worldTopic.pushWorld(sn, [WornItems.serialize(worn, listedSetItems)], String(TagManager.tagOf(WornItems)));
            this._worldTopic.pushWorld(sn, [charStats], String(TagManager.tagOf(CharStats)));
            this._worldTopic.pushWorld(sn, [NoBeadSlots.serialize()], String(TagManager.tagOf(NoBeadSlots)));
            // the account's UI layout as uploaded; an account that never uploaded one gets none
            if (uiLayout !== null) this._worldTopic.pushWorld(sn, [AccountUiLayout.serialize(uiLayout)], String(TagManager.tagOf(AccountUiLayout)));
            if (this._isHeroPathPickEnabled && HeroPathModel.isPickOffered(openStorylines, await this._charRepo.selectCompletedCharStorylinesAsync(charId), charRow.char_level)) this._worldTopic.pushWorld(sn, [HeroPathPick.serialize()], String(TagManager.tagOf(HeroPathPick)));
            this._worldTopic.pushWorld(sn, [ActionPoints.serialize(charRow.ap, TagManager.ActionPoints.FIXED_MEDITATION_TIME)], String(TagManager.tagOf(ActionPoints)));
            this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, rows), nowTicks, [])], String(TagManager.tagOf(UpsertItems)));
            this._worldTopic.pushWorld(sn, [EnhancePoints.serialize(charRow.skill_enhance_points)], String(TagManager.tagOf(EnhancePoints)));
            this._worldTopic.pushWorld(sn, [noRecord], String(TagManager.tagOf(CharRecord)));
            this._worldTopic.pushWorld(sn, [questRecords], String(TagManager.tagOf(QuestRecords)));
            this._worldTopic.pushWorld(sn, [charStats], String(TagManager.tagOf(CharStats)));
            this._worldTopic.pushWorld(sn, [CharStorylines.serialize(storylines)], String(TagManager.tagOf(CharStorylines)));
            this._worldTopic.pushWorld(sn, [StatRankScore.serialize(stats.statRankScore(charTitles))], String(TagManager.tagOf(StatRankScore)));
            this._worldTopic.pushWorld(sn, [CharPets.serialize(pets, char.summoned_pet_id, nowTicks, CharPets.TAIL_WORLD_LOAD, CharPets.NO_SUMMON_COUNT, await CharHandler.preschoolPetIdAsync(this._charRepo, charId))], String(TagManager.tagOf(CharPets)));
            this._worldTopic.pushWorld(sn, [NoFish.serialize()], String(TagManager.tagOf(NoFish)));
            this._worldTopic.pushWorld(sn, [Inventory.serialize(itemTabs, await ItemHandler.withEnchantLinesAsync(this._db3Repo, rows), worn, bar, nowTicks, listedSetItems)], String(TagManager.tagOf(Inventory)));
            this._worldTopic.pushWorld(sn, [signboards], String(TagManager.tagOf(TownSignboards)));
            this._worldTopic.pushWorld(sn, [skillList], String(TagManager.tagOf(CharSkills)));
            this._worldTopic.pushWorld(sn, [TownGuideTarget.serialize(char.class_id)], String(TagManager.tagOf(TownGuideTarget)));
            this._worldTopic.pushWorld(sn, [NoHeroBooks.serialize()], String(TagManager.tagOf(NoHeroBooks)));
            this._worldTopic.pushWorld(sn, [PetBookCounts.serialize(petConditions, pets)], String(TagManager.tagOf(PetBookCounts)));
            this._worldTopic.pushWorld(sn, [SharedInventory.serialize(sharedTabs, await ItemHandler.withEnchantLinesAsync(this._db3Repo, sharedRows), nowTicks)], String(TagManager.tagOf(SharedInventory)));
            this._worldTopic.pushWorld(sn, [NoPetFoods.serialize()], String(TagManager.tagOf(NoPetFoods)));
            this._worldTopic.pushWorld(sn, [await CharHandler.petManagerFrameAsync(this._charRepo, charId, this._runtime.nowUnixMs())], String(TagManager.tagOf(PetManager)));
            this._worldTopic.pushWorld(sn, [PetBookLevels.serialize(petBookPicks, petBuffs, petConditions, pets)], String(TagManager.tagOf(PetBookLevels)));
            this._worldTopic.pushWorld(sn, [stormwindBuffs], String(TagManager.tagOf(CharBuffs)));
            this._worldTopic.pushWorld(sn, [stormwindBuffs], String(TagManager.tagOf(CharBuffs)));
            this._worldTopic.pushWorld(sn, [stormwindBuffs], String(TagManager.tagOf(CharBuffs)));
            this._worldTopic.pushWorld(sn, [questRecords], String(TagManager.tagOf(QuestRecords)));
            if (feedingPeriod === null) this._logger.log(`rule: ${FeedingBattleActivity.KEY} has no running period, its world load frame is not sent (sn=${sn})`);
            else this._worldTopic.pushWorld(sn, [FeedingEvent.serialize(feedingPeriod.db3_id, feeding, (await this._db3Repo.selectFeedingEventsAsync()).find(row => row.event_id === feedingPeriod.db3_id) ?? null, dialogues, now)], String(TagManager.tagOf(FeedingEvent)));
            this._worldTopic.pushWorld(sn, [NoSearchKeywords.serialize()], String(TagManager.tagOf(NoSearchKeywords)));
            this._worldTopic.pushWorld(sn, [UserMails.serialize(userMails, now)], String(TagManager.tagOf(UserMails)));
            this._worldTopic.pushWorld(sn, [SearchHistory.serialize(searchTexts)], String(TagManager.tagOf(SearchHistory)));
            this._worldTopic.pushWorld(sn, [OnTimeCommand.serialize()], String(TagManager.tagOf(OnTimeCommand)));
            if (onTimePeriod === null) {
                this._logger.log(`rule: ${ActivityManager.ON_TIME_EVENT_KEY} has no running period, its world load frames are not sent (sn=${sn})`);
            } else if (onTimeConfig === null) {
                this._logger.log(`unchecked: ${ActivityManager.ON_TIME_EVENT_KEY} ${onTimePeriod.db3_id} has no event config, its world load frames are not sent (sn=${sn})`);
            } else {
                this._logger.log(`guessed: ${ActivityManager.ON_TIME_EVENT_KEY} ${onTimePeriod.db3_id} accumItemCnt = the account's own grants before this one (the counter's pool is not known), no reward granted (sn=${sn})`);
                this._worldTopic.pushWorld(sn, [OnTimeEvent.serialize(onTimePeriod, OnTimeEvents.stateOf(onTimeConfig, onTimeOnlineSeconds))], String(TagManager.tagOf(OnTimeEvent)));
                this._worldTopic.pushWorld(sn, [OnTimeRewards.serialize(onTimePeriod.db3_id, onTimeConfig)], String(TagManager.tagOf(OnTimeRewards)));
            }
            this._worldTopic.pushWorld(sn, [CharManufactures.serialize(ManufactureLevels.charSchoolExpsOf(manufactureGrades))], String(TagManager.tagOf(CharManufactures)));
            this._worldTopic.pushWorld(sn, [CharManufactures.serialShared(TagManager.tagOf(CharManufactures), ManufactureLevels.sharedSchoolExpsOf(manufactureGrades))], String(TagManager.tagOf(CharManufactures)));
            this._worldTopic.pushWorld(sn, [NoGuildInvites.serialize()], String(TagManager.tagOf(NoGuildInvites)));
            this._worldTopic.pushWorld(sn, [CrescentGuildQuest.serialize(crescentQuest, difficulties, counters)], String(TagManager.tagOf(CrescentGuildQuest)));
            this._worldTopic.pushWorld(sn, [keyedRecord], String(TagManager.tagOf(CharRecord)));
            if (pass === null) this._logger.log(`rule: ${BattlePassBattleActivity.KEY} has no running period, its world load frame is not sent (sn=${sn})`);
            else this._worldTopic.pushWorld(sn, [BattlePass.serialize(pass)], String(TagManager.tagOf(BattlePass)));
        } catch (error) {
            this._logger.logError(`world load 4 of sn=${sn} failed`, error);
        }
    }

    /** the full-progress grants of the main-story pick: the vocation with its max skills, the level, the full quests @param {bigint} charId */
    async _grantMainStoryProgressAsync(charId) {
        const newCharacterData = await GmHandler.grantNewCharacterOnlyDataAsync(this._db3Repo);
        const commonCharacterData = await GmHandler.grantCommonCharacterDataAsync(this._db3Repo);
        const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
        const { user_id: userId } = await this._userRepo.selectUserCharAsync(charId);
        const trans = await this._db.beginAsync();
        try {
            const { leveled } = await GmHandler.grantFullProgressCharacterAsync(trans, this._charRepo, char, commonCharacterData);
            await GmHandler.grantNewCharacterOnlyAsync(trans, this._charRepo, leveled, newCharacterData);
            await GmHandler.grantAllTitlesAsync(trans, { charRepo: this._charRepo, userRepo: this._userRepo }, [{ id: charId, class_id: leveled.class_id, char_level: leveled.char_level, user_id: userId }], commonCharacterData.titles);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
    }

    /** the char's town signboards by the signboard rules, the signed-board order kept in the session @param {object} session @param {bigint} charId @returns {Promise<Buffer>} */
    async _signboardsFrameAsync(session, charId) {
        const frames = await DialogHandler.storylineFramesAsync({ db3Repo: this._db3Repo, charRepo: this._charRepo, itemRepo: this._itemRepo }, charId, session.npcTalk.signedOrderByBuilding);
        session.npcTalk.signedOrderByBuilding = frames.signedOrderByBuilding;
        for (const issue of frames.issues) this._logger.log(`guessed: ${issue} (char ${charId})`);
        return frames.signboards;
    }

    /**
     * the path picked after the prologue (DialogHandler quest entry, HERO_PATH_PICK): the plan's answers in order. The main story:
     * the full-progress grants written (the vocation with its max skills, the level, the titles at the level, the full quests), then the
     * char's storyline list and the pick, then the level jump's answers. The hero path gives no skills: everything read first (the stats
     * with the char's skills, before the gear), then one write of the storyline, the quick slot bar, the preset items and the bar's items
     * given and the equipment among them worn (an item worn before on such a part goes back to the bag and is answered with them). A
     * held plan, no bag room for the given items = no answer
     * @param {string} sn
     * @param {number} path
     * @param {number} weapon the hero path's weapon type, HeroPathModel.NO_WEAPON for the main story
     */
    async pushPathPickAsync(sn, path, weapon) {
        const { AvatarSynthesis, CharBuffs, CharLook, CharSkills, CharStats, CharStorylines, HeroPathPicked, QuickSlotBar, QuickSlotRefresh, StatRankScore, UpsertItems, WornItems } = TagManager;
        const ANSWER = DialogHandler.ANSWER;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- path pick before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            if (this._isHeroPathPickEnabled) {
                const charId = tableCharId(session.charId);
                const now = this._runtime.nowUnixMs();
                const quest = { trigger: DialogHandler.QUEST_TRIGGER.HERO_PATH_PICK, now, todayMissionId: null, questKey: null, heroPathPick: { path, weapon } };
                const plan = await DialogHandler.planQuestAsync(charId, quest, { db3Repo: this._db3Repo, charRepo: this._charRepo, itemRepo: this._itemRepo });
                for (const issue of plan.issues) this._logger.log(`guessed: ${issue} (sn=${sn})`);
                if (plan.hold !== null) {
                    this._logger.log(`world <- path pick ${path} weapon ${weapon} held (${plan.hold}) -> no answer (sn=${sn})`);
                    return;
                }
                if (path === HeroPathModel.MAIN_STORY) {
                    await this._grantMainStoryProgressAsync(charId);
                    this._logger.log(`guessed: the main-story pick gives the vocation with its max skills, the level, the titles at the level and the full quests, then the level jump's answers (sn=${sn})`);
                    const storylines = await DialogHandler.storylinesFrameAsync(this._charRepo, this._db3Repo, charId);
                    const mainStoryFrames = plan.answers.map(entry => {
                        if (entry.answer === ANSWER.STORYLINES) return [CharStorylines, storylines];
                        if (entry.answer === ANSWER.HERO_PATH_PICKED) return [HeroPathPicked, HeroPathPicked.serialize(entry.path, entry.weapon, entry.progresses)];
                        throw new Error(`main-story pick answer ${entry.answer} is not known`);
                    });

                    for (const [Tag, frame] of mainStoryFrames) this._worldTopic.pushWorld(sn, [frame], String(TagManager.tagOf(Tag)));
                    await this._pushLevelJumpAsync(sn, charId, now);
                    return;
                }
                const gear = plan.answers.find(entry => entry.answer === ANSWER.HERO_PATH_GEAR);
                const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
                const grants = DialogHandler.heroPathGearGrants(gear, await this._db3Repo.selectItemClassesAsync(), await this._db3Repo.selectEquipItemsAsync());
                const grant = await ItemHandler.addCharItemsAsync(this._itemRepo, { charId, classId: char.class_id, now: BigInt(now), heldAfter: null }, grants);
                if (grant.refusal !== null) {
                    this._logger.log(`world <- path pick ${path} weapon ${weapon} refused (${grant.refusal}) -> no answer (sn=${sn})`);
                    return;
                }
                const wornBefore = await this._itemRepo.selectWornPartsAsync(charId);
                EquipmentSetState.inStep2(session, wornBefore, await this._itemRepo.selectSetItemsAsync(charId));
                const wornParts = new Set(gear.wear.map(entry => entry.equipPart));
                const displacedIds = wornBefore.filter(row => wornParts.has(row.part) && row.item_id !== null).map(row => row.item_id);
                const timedEffects = await this._charRepo.selectTimedEffectsAsync(charId, BigInt(now));
                const expeditionBuffLevel = await CharHandler.expeditionBuffLevelAsync(this._charRepo, this._db3Repo, charId);
                const skillTables = new SkillTables({ skillRanks: await this._db3Repo.selectSkillRanksAsync(), vocationSkillRanks: await this._db3Repo.selectVocationSkillRanksAsync() });
                const enhancesBySkill = await this._skillEnhancesBySkillAsync(charId);
                const statusEffects = plan.answers.find(entry => entry.answer === ANSWER.HERO_PATH_BUFFS).statusEffects;
                const charSkills = plan.answers.findLast(entry => entry.answer === ANSWER.SKILLS).skills;
                const afterSkills = await this._heroPathStatAnswersAsync(charId, statusEffects, now, charSkills.map(row => ({ char_id: charId, ...row })));

                const trans = await this._db.beginAsync();
                let written;
                try {
                    await plan.writeAsync(trans);
                    written = await grant.writeAsync(trans);
                    const newRows = written.slice(grant.stackRows.length);
                    for (const { itemClass, equipPart } of gear.wear) {
                        const index = newRows.findIndex(row => row.val.item_class_key === itemClass);
                        if (index === -1) throw new Error(`preset item ${itemClass} was not given`);
                        const [item] = newRows.splice(index, 1);
                        // P2-07: the reads stay in the transaction: plan.writeAsync above rewrites the set's quick_slots, so the equip set is read after it
                        await wearItemAsync(trans, this._charRepo, charId, equipPart, item);
                    }
                    await trans.commitAsync();
                } catch (error) {
                    await trans.rollbackAsync();
                    throw error;
                }
                const afterGear = await this._heroPathStatAnswersAsync(charId, statusEffects, now, await this._charRepo.selectCharSkillsAsync(charId));
                const growthBless = await CharHandler.growthBlessStatusEffectsAsync(this._charRepo, charId);
                this._statRankings[StatRanking.statTypeOf(afterGear.classId)].update(charId, afterGear.score);
                const changedIds = [...written.map(row => row.id), ...displacedIds];
                const changedRows = ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync(changedIds));
                const itemRows = await ItemHandler.withEnchantLinesAsync(this._db3Repo, changedIds.map(id => changedRows.find(row => String(row.id) === String(id))));
                const worn = await this._itemRepo.selectWornPartsAsync(charId);
                const setItems = await this._itemRepo.selectSetItemsAsync(charId);
                session.equipmentSetState.syncDictionary2(setItems);
                const appearance = CharacterRows.fromRow(await this._charRepo.selectCharAppearanceAsync(charId));
                const lookItems = ItemRows.fromRows(await this._itemRepo.selectItemsAsync(CharLookModel.itemIds(appearance)));
                const look = CharLook.serialize(appearance, lookItems, await this._weaponEffectBasisAsync(charId), await this._crystalStateAsync(charId));
                const { quick_slots: quickSlots } = CharacterRows.fromRow(await this._charRepo.selectQuickSlotsAsync(charId));
                const skillList = skills => Object.entries(CharSkillsModel.charSkillsOf(skills.map(row => ({ char_id: charId, ...row })), char.char_level, skillTables).skills);
                let stage = afterSkills;
                const frames = [];
                for (const entry of plan.answers) {
                    if (entry.answer === ANSWER.HERO_PATH_BUFFS) {
                        const permanent = [...CharBuffs.EXPEDITION_STORMWIND, ...entry.statusEffects.map(effect => effect.type)];
                        frames.push([CharBuffs, CharBuffs.serialLeveled(TagManager.tagOf(CharBuffs), char.char_name, permanent, growthBless, timedEffects, now, expeditionBuffLevel)]);
                    } else if (entry.answer === ANSWER.SKILLS) {
                        const frame = entry.isRefresh ? CharSkills.serialRefresh(TagManager.tagOf(CharSkills), char.ap, skillList(entry.skills), enhancesBySkill)
                            : CharSkills.serialize(char.ap, skillList(entry.skills), enhancesBySkill);
                        frames.push([CharSkills, frame]);
                    } else if (entry.answer === ANSWER.STORYLINE_RECORDS) {
                        frames.push([CharStorylines, CharStorylines.serialize(entry.storylines)]);
                    } else if (entry.answer === ANSWER.HERO_PATH_PICKED) {
                        frames.push([HeroPathPicked, HeroPathPicked.serialize(entry.path, entry.weapon, entry.progresses)]);
                    } else if (entry.answer === ANSWER.STAT_RANK) {
                        frames.push([StatRankScore, StatRankScore.serialize(stage.score)]);
                    } else if (entry.answer === ANSWER.STATS) {
                        frames.push([CharStats, CharStats.serialize(stage.stats)]);
                    } else if (entry.answer === ANSWER.SYNTHESIS) {
                        frames.push([AvatarSynthesis, AvatarSynthesis.serialize()]);
                    } else if (entry.answer === ANSWER.HERO_PATH_GEAR) {
                        frames.push([UpsertItems, UpsertItems.serialize(itemRows, this._runtime.nowDotNetTicksText(), [])]);
                        stage = afterGear;
                    } else if (entry.answer === ANSWER.WORN_ITEMS) {
                        frames.push([WornItems, WornItems.serialize(worn, session.equipmentSetState.listed2(setItems))]);
                    } else if (entry.answer === ANSWER.LOOK) {
                        frames.push([CharLook, look]);
                    } else if (entry.answer === ANSWER.QUICK_SLOT_BAR) {
                        frames.push([QuickSlotBar, QuickSlotBar.serialize(QuickSlots.bar(quickSlots))]);
                    } else if (entry.answer === ANSWER.QUICK_SLOT_REFRESH) {
                        frames.push([QuickSlotRefresh, QuickSlotRefresh.serialize(QuickSlots.bar(quickSlots))]);
                    } else {
                        throw new Error(`path pick answer ${entry.answer} is not known`);
                    }
                }

                for (const [Tag, frame] of frames) this._worldTopic.pushWorld(sn, [frame], String(TagManager.tagOf(Tag)));
            }
        } catch (error) {
            this._logger.logError(`path pick of sn=${sn} failed`, error);
        }
    }

    /**
     * a character's record rows asked: the rows of the suicide squad group of the char's current battle quest (its goals in order), the
     * asked name echoed; no battle, or a quest of no group (or of a group with no known values) = no answer
     * @param {string} sn @param {string} charName
     */
    async pushCharRecordPageAsync(sn, charName) {
        const { CharRecordPage } = TagManager;
        try {
            const session = this._worldTopic.session(sn);
            const questKey = session.expedition === null ? null : session.expedition.questKey;
            const squad = questKey === null ? undefined : (await this._db3Repo.selectSuicideSquadsAsync()).find(row => row.quest_key === questKey);
            if (squad === undefined || !CharRecordPage.GROUP_VALUES.has(squad.group_id)) {
                this._logger.log(`world <- record rows of ${charName}: battle quest ${questKey} has no suicide squad group with known values -> no answer (sn=${sn})`);
                return;
            }
            const goalIds = (await this._db3Repo.selectSuicideSquadGoalsAsync()).filter(row => row.group_id === squad.group_id).map(row => row.goal_id);
            this._worldTopic.pushWorld(sn, [CharRecordPage.serialize(charName, squad.group_id, goalIds)], String(TagManager.tagOf(CharRecordPage)));
        } catch (error) {
            this._logger.logError(`record rows of sn=${sn} failed`, error);
        }
    }

    /** a hero path tab's list asked: the list as sent for the group (the nearest group's when the group has none) @param {string} sn @param {number} group */
    pushHeroPathTabList(sn, group) {
        const { HeroPathTabList } = TagManager;
        const { listBody, listGroup } = DialogHandler.heroPathTabListOf(group);
        if (listGroup !== group) this._logger.log(`guessed: hero path tab group ${group} has no list of its own: the list of group ${listGroup} is sent (sn=${sn})`);
        this._worldTopic.pushWorld(sn, [HeroPathTabList.serialize(listBody)], String(TagManager.tagOf(HeroPathTabList)));
    }

    /**
     * the hero path's completion claimed (DialogHandler HERO_PATH_CLAIM): HeroPath_V1 completed in one transaction, then the plan's
     * answers in order, then the hero path end (endHeroPathAsync: its writes and pushes; the gear stays); held = no answer
     * @param {string} sn
     */
    async pushHeroPathClaimAsync(sn) {
        const { AvatarSynthesis, CharBuffs, CharLook, CharStats, CharStorylines, HeroPathStateNotify, QuickSlotBar, QuickSlotRefresh, StatRankScore, SystemMessage, UpsertItems, WornItems } = TagManager;
        const ANSWER = DialogHandler.ANSWER;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- hero path claim before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const now = this._runtime.nowUnixMs();
            const quest = { trigger: DialogHandler.QUEST_TRIGGER.HERO_PATH_CLAIM, now, todayMissionId: null, questKey: null, heroPathPick: null };
            const plan = await DialogHandler.planQuestAsync(charId, quest, { db3Repo: this._db3Repo, charRepo: this._charRepo, itemRepo: this._itemRepo });
            for (const issue of plan.issues) this._logger.log(`guessed: ${issue} (sn=${sn})`);
            if (plan.hold !== null) {
                this._logger.log(`world <- hero path claim held (${plan.hold}) -> no answer (sn=${sn})`);
                return;
            }
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const timedEffects = await this._charRepo.selectTimedEffectsAsync(charId, BigInt(now));
            const expeditionBuffLevel = await CharHandler.expeditionBuffLevelAsync(this._charRepo, this._db3Repo, charId);
            const packEntry = plan.answers.find(entry => entry.answer === ANSWER.ITEMS_GIVEN);
            const pack = packEntry === undefined ? null : await this._heroPathPackFittingAsync(sn, charId, char.class_id, packEntry.gained, now);
            let packRows = [];
            const trans = await this._db.beginAsync();
            try {
                await plan.writeAsync(trans);
                if (pack !== null) packRows = await pack.writeAsync(trans);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const stage = await this._heroPathStatAnswersAsync(charId, [], now, await this._charRepo.selectCharSkillsAsync(charId));
            this._statRankings[StatRanking.statTypeOf(stage.classId)].update(charId, stage.score);
            const { packet: appearance } = await CharHandler.charAppearanceAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, now);
            const worn = await this._itemRepo.selectWornPartsAsync(charId);
            const setItems = await this._itemRepo.selectSetItemsAsync(charId);
            EquipmentSetState.inStep2(session, worn, setItems);
            const lookAppearance = CharacterRows.fromRow(await this._charRepo.selectCharAppearanceAsync(charId));
            const lookItems = ItemRows.fromRows(await this._itemRepo.selectItemsAsync(CharLookModel.itemIds(lookAppearance)));
            const look = CharLook.serialize(lookAppearance, lookItems, await this._weaponEffectBasisAsync(charId), await this._crystalStateAsync(charId));
            const bar = QuickSlots.bar(CharacterRows.fromRow(await this._charRepo.selectQuickSlotsAsync(charId)).quick_slots);
            const frames = [];
            for (const entry of plan.answers) {
                if (entry.answer === ANSWER.HERO_PATH_COMPLETE_NOTICE) {
                    frames.push([SystemMessage, SystemMessage.serialRouted(SystemMessage.HERO_PATH_COMPLETE_GET_ITEM, SystemMessage.NO_ARGS, SystemMessage.CHAT_KIND)]);
                } else if (entry.answer === ANSWER.BUFFS) {
                    frames.push([CharBuffs, CharBuffs.serialize(char.char_name, CharBuffs.EXPEDITION_STORMWIND, timedEffects, now, expeditionBuffLevel)]);
                } else if (entry.answer === ANSWER.QUICK_SLOT_REFRESH) {
                    frames.push([QuickSlotRefresh, QuickSlotRefresh.serialize(bar)]);
                } else if (entry.answer === ANSWER.STORYLINE_LIST) {
                    frames.push([CharStorylines, await DialogHandler.storylinesFrameAsync(this._charRepo, this._db3Repo, charId)]);
                } else if (entry.answer === ANSWER.APPEARANCE) {
                    frames.push([TagManager.CharAppearance, appearance]);
                } else if (entry.answer === ANSWER.HERO_PATH_STATE) {
                    frames.push([HeroPathStateNotify, HeroPathStateNotify.serialize(HeroPathStateNotify.COMPLETED, HeroPathStateNotify.SAILING_REFRESH_STATE)]);
                } else if (entry.answer === ANSWER.ITEMS_GIVEN) {
                    if (pack !== null) frames.push([UpsertItems, UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, packRows), this._runtime.nowDotNetTicksText(), [])]);
                } else if (entry.answer === ANSWER.WORN_ITEMS) {
                    frames.push([WornItems, WornItems.serialize(worn, session.equipmentSetState.listed2(setItems))]);
                } else if (entry.answer === ANSWER.LOOK) {
                    frames.push([CharLook, look]);
                } else if (entry.answer === ANSWER.QUICK_SLOT_BAR) {
                    frames.push([QuickSlotBar, QuickSlotBar.serialize(bar)]);
                } else if (entry.answer === ANSWER.STAT_RANK) {
                    frames.push([StatRankScore, StatRankScore.serialize(stage.score)]);
                } else if (entry.answer === ANSWER.STATS) {
                    frames.push([CharStats, CharStats.serialize(stage.stats)]);
                } else if (entry.answer === ANSWER.SYNTHESIS) {
                    frames.push([AvatarSynthesis, AvatarSynthesis.serialize()]);
                } else {
                    throw new Error(`hero path claim answer ${entry.answer} is not known`);
                }
            }
            for (const [Tag, frame] of frames) this._worldTopic.pushWorld(sn, [frame], String(TagManager.tagOf(Tag)));
            await this.endHeroPathAsync(charId);
        } catch (error) {
            this._logger.logError(`hero path claim of sn=${sn} failed`, error);
        }
    }

    /**
     * the completion pack placed as far as the bag takes it (no overflow mail for it): each item in pack order kept when it still fits
     * with the ones kept before it, the rest logged and not given; nothing fits = null
     * @param {string} sn @param {bigint} charId @param {number} classId @param {GainedItem[]} gained @param {number} now unix ms
     */
    async _heroPathPackFittingAsync(sn, charId, classId, gained, now) {
        const itemClasses = await this._db3Repo.selectItemClassesAsync();
        const equipItems = await this._db3Repo.selectEquipItemsAsync();
        const owner = { charId, classId, now: BigInt(now), heldAfter: null };
        const kept = [];
        let added = null;
        for (const item of gained) {
            const tried = await ItemHandler.addCharItemsAsync(this._itemRepo, owner, GainedItems.grantsOf([...kept, item], itemClasses, equipItems));
            if (tried.refusal !== null) {
                this._logger.log(`world <- hero path claim: no room for the completion pack's ${item.itemKey} x${item.quantity}, not given (sn=${sn})`);
                continue;
            }
            kept.push(item);
            added = tried;
        }
        return added;
    }

    /**
     * the hero path end, from the GM grant "Complete quests and tips" or after the S3 claim's answers. One transaction:
     * the Hero's Path clearing (DialogHandler.writeHeroPathEndAsync: HeroPath_V1 completed, its status effects end with it, the gear
     * stays), then the full progress: the level GmHandler.CHARACTER_LEVEL and every quest and storyline completed
     * (GmHandler.grantFullProgressCharacterAsync; the three season quests have a quest set, so they are among the cleared quests), the
     * char's vocation (HERO_PATH_END_VOCATION_CLASS for a char with none, VocationSwitch.NO_VOCATION) with the max class and vocation skills, the titles up to the level, the next left-hand tier
     * of the char's chain given and worn (DialogHandler.heroPathNextLeftHandAsync; none for a char without a chain item). Whatever season the
     * char is in, every season ends with it: no open HeroPath_V1 leaves no status effect, no season departure and no step. An online
     * char: its battle's hero path state ended, the left-hand tier's items, worn items and look, then the level jump's answers (record,
     * skills, quest records, storylines), its buffs (no hero path status effect), and its stat ranking entry
     * @param {bigint} charId
     * @returns {Promise<{ vocation: number, charLevel: number, questRowsFilled: number, skillRowsWritten: number, titlesGranted: number }>}
     */
    async endHeroPathAsync(charId) {
        const now = this._runtime.nowUnixMs();
        const { classSkills, skillRanks, vocationSkillRanks } = await GmHandler.grantNewCharacterOnlyDataAsync(this._db3Repo);
        const commonCharacterData = await GmHandler.grantCommonCharacterDataAsync(this._db3Repo);
        const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
        const vocation = char.vocation === VocationSwitch.NO_VOCATION ? await this._heroPathEndVocationAsync() : char.vocation;
        const { user_id: userId } = await this._userRepo.selectUserCharAsync(charId);
        const leftHand = await this._heroPathLeftHandGrantAsync(charId, char.class_id, now, "hero path end left-hand tier", `char ${charId}`);
        const snBefore = this._worldTopic.snOfChar(characterIdHex(charId));
        if (leftHand !== null && snBefore !== null) EquipmentSetState.inStep2(this._worldTopic.session(snBefore), leftHand.wornBefore, leftHand.setItemsBefore);
        let written;
        let leftHandWritten = null;
        const trans = await this._db.beginAsync();
        try {
            await DialogHandler.writeHeroPathEndAsync(trans, this._charRepo, charId, now);
            const { leveled, questRowsFilled } = await GmHandler.grantFullProgressCharacterAsync(trans, this._charRepo, char, commonCharacterData);
            const vocationed = await GmHandler.grantVocationAsync(trans, this._charRepo, leveled, vocation);
            const skillRowsWritten = await GmHandler.grantMaxClassAndVocationSkillsAsync(trans, this._charRepo, [{ id: charId, class_id: vocationed.class_id, vocation: vocationed.vocation }], classSkills, skillRanks, vocationSkillRanks);
            const titlesGranted = await GmHandler.grantAllTitlesAsync(trans, { charRepo: this._charRepo, userRepo: this._userRepo }, [{ id: charId, class_id: vocationed.class_id, char_level: vocationed.char_level, user_id: userId }], commonCharacterData.titles);
            if (leftHand !== null) leftHandWritten = await this._writeHeroPathLeftHandAsync(trans, charId, leftHand);
            await trans.commitAsync();
            written = { vocation, charLevel: vocationed.char_level, questRowsFilled, skillRowsWritten, titlesGranted };
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        const sn = this._worldTopic.snOfChar(characterIdHex(charId));
        if (sn !== null) await this._pushHeroPathEndAsync(sn, charId, now, leftHand === null ? null : { written: leftHandWritten, displacedIds: leftHand.displacedIds });
        return written;
    }

    /**
     * the char's next Hero's Path left-hand tier, read before the write's transaction (DialogHandler.heroPathNextLeftHandAsync): its bag
     * place, the worn items and set items before it, the item it displaces from its part; null = none given, logged as a line (no chain
     * item held, the chain's last tier held, or no bag room)
     * @param {bigint} charId @param {number} classId @param {number} now unix ms @param {string} label the log line's head @param {string} who the log line's tail
     */
    async _heroPathLeftHandGrantAsync(charId, classId, now, label, who) {
        const { next, line } = await DialogHandler.heroPathNextLeftHandAsync({ itemRepo: this._itemRepo }, charId);
        if (next === null) {
            this._logger.log(`${label}: ${line} -> none given (${who})`);
            return null;
        }
        const grants = GainedItems.grantsOf([next.gained], await this._db3Repo.selectItemClassesAsync(), await this._db3Repo.selectEquipItemsAsync());
        const grant = await ItemHandler.addCharItemsAsync(this._itemRepo, { charId, classId, now: BigInt(now), heldAfter: null }, grants);
        if (grant.refusal !== null) {
            this._logger.log(`${label}: ${line}, refused (${grant.refusal}) -> none given (${who})`);
            return null;
        }
        this._logger.log(`${label}: ${line} (${who})`);
        const wornBefore = await this._itemRepo.selectWornPartsAsync(charId);
        const setItemsBefore = await this._itemRepo.selectSetItemsAsync(charId);
        const displacedIds = wornBefore.filter(worn => worn.part === next.equipPart && worn.item_id !== null).map(worn => worn.item_id);
        return { next, grant, wornBefore, setItemsBefore, displacedIds };
    }

    // the left-hand tier written in the caller's transaction: the item given, then worn on its part; the item worn there before stays in
    // the bag. Returns the written item rows
    async _writeHeroPathLeftHandAsync(trans, charId, leftHand) {
        const written = await leftHand.grant.writeAsync(trans);
        const item = written.slice(leftHand.grant.stackRows.length).find(row => row.val.item_class_key === leftHand.next.itemClass);
        if (item === undefined) throw new Error(`hero path left-hand item ${leftHand.next.itemClass} was not given`);
        // P2-07: the reads stay in the transaction: the callers write the chars row (level/exp/ap, vocation, titles) before this wear
        await wearItemAsync(trans, this._charRepo, charId, leftHand.next.equipPart, item);
        return written;
    }

    // the left-hand tier's answers, as the pick answers its gear: the given item and the displaced item, the worn items, the look
    async _pushHeroPathLeftHandAsync(sn, session, charId, written, displacedIds) {
        const { CharLook, UpsertItems, WornItems } = TagManager;
        const changedIds = [...written.map(row => row.id), ...displacedIds];
        const changedRows = ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync(changedIds));
        const itemRows = await ItemHandler.withEnchantLinesAsync(this._db3Repo, changedIds.map(id => changedRows.find(row => String(row.id) === String(id))));
        const worn = await this._itemRepo.selectWornPartsAsync(charId);
        const setItems = await this._itemRepo.selectSetItemsAsync(charId);
        EquipmentSetState.inStep2(session, worn, setItems);
        const appearance = CharacterRows.fromRow(await this._charRepo.selectCharAppearanceAsync(charId));
        const lookItems = ItemRows.fromRows(await this._itemRepo.selectItemsAsync(CharLookModel.itemIds(appearance)));
        const look = CharLook.serialize(appearance, lookItems, await this._weaponEffectBasisAsync(charId), await this._crystalStateAsync(charId));
        this._worldTopic.pushWorld(sn, [UpsertItems.serialize(itemRows, this._runtime.nowDotNetTicksText(), [])], String(TagManager.tagOf(UpsertItems)));
        this._worldTopic.pushWorld(sn, [WornItems.serialize(worn, session.equipmentSetState.listed2(setItems))], String(TagManager.tagOf(WornItems)));
        this._worldTopic.pushWorld(sn, [look], String(TagManager.tagOf(CharLook)));
    }

    // the vocation number of db3's HERO_PATH_END_VOCATION_CLASS: the number whose vocation skill prefix every VocationSkillInfo skill of
    // that class carries
    async _heroPathEndVocationAsync() {
        const vocationClass = CharService.HERO_PATH_END_VOCATION_CLASS;
        const skills = (await this._db3Repo.selectVocationSkillsAsync()).filter(row => row.vocation_class === vocationClass);
        const match = [...VocationSwitch.SKILL_PREFIX_BY_VOCATION].find(([, prefix]) => skills.length > 0 && skills.every(row => row.skill_key.startsWith(prefix)));
        if (match === undefined) throw new Error(`db3 VocationSkillInfo ${vocationClass} skills carry no known vocation skill prefix`);
        return match[0];
    }

    // what an online char needs after the hero path end: its battle's hero path state ended, the left-hand tier's answers when one was
    // given (leftHand null = none), the level jump's answers (as the main-story pick after its grants), its buffs without the hero path's
    // status effects, its stat ranking entry
    async _pushHeroPathEndAsync(sn, charId, now, leftHand) {
        const CharBuffs = TagManager.CharBuffs;
        const session = this._worldTopic.session(sn);
        if (session.expedition !== null) session.heroPathReached(null);
        if (leftHand !== null) await this._pushHeroPathLeftHandAsync(sn, session, charId, leftHand.written, leftHand.displacedIds);
        await this._pushLevelJumpAsync(sn, charId, now);
        const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
        const timedEffects = await this._charRepo.selectTimedEffectsAsync(charId, BigInt(now));
        const expeditionBuffLevel = await CharHandler.expeditionBuffLevelAsync(this._charRepo, this._db3Repo, charId);
        const buffs = await this._charBuffsAsync(charId, char.char_name, CharBuffs.EXPEDITION_STORMWIND, timedEffects, now, expeditionBuffLevel);
        this._worldTopic.pushWorld(sn, [buffs], String(TagManager.tagOf(CharBuffs)));
        const stage = await this._heroPathStatAnswersAsync(charId, [], now, await this._charRepo.selectCharSkillsAsync(charId));
        this._statRankings[StatRanking.statTypeOf(stage.classId)].update(charId, stage.score);
    }

    /**
     * the stats and stat rank score of the char with its active status effects, the hero path's status effects (answered, not kept) and
     * the growth blessing of its level, with these skills
     * @param {bigint} charId @param {{ type: string, level: number }[]} heroPathEffects @param {number} now unix ms
     * @param {{ char_id: bigint, skill_key: string, skill_rank: number }[]} skills
     */
    async _heroPathStatAnswersAsync(charId, heroPathEffects, now, skills) {
        const charStats = await CharHandler.charStatsWithSkillsAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, charId, skills);
        const titles = await this._charRepo.selectCharTitlesAsync(charId);
        const effects = await this._charRepo.selectActiveEffectsAsync(charId, BigInt(now));
        const growthBless = await CharHandler.growthBlessStatusEffectsAsync(this._charRepo, charId);
        return { classId: charStats.classId, stats: charStats.compute([...effects, ...heroPathEffects, ...growthBless]), score: charStats.statRankScore(titles) };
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
     * the char's buffs list: the permanent effects named, then the derived status effects (Hero's Path, growth blessing) the permanent
     * ones do not already name, then the timed effects
     * @param {bigint} charId @param {string} charName @param {string[]} permanent @param {object[]} timedEffects @param {number} now unix ms
     * @param {number | null} expeditionBuffLevel @returns {Promise<Buffer>}
     */
    async _charBuffsAsync(charId, charName, permanent, timedEffects, now, expeditionBuffLevel) {
        const CharBuffs = TagManager.CharBuffs;
        const derived = (await this._heroPathStatusEffectsAsync(charId)).filter(effect => !permanent.includes(effect.type));
        return CharBuffs.serialLeveled(TagManager.tagOf(CharBuffs), charName, permanent, derived, timedEffects, now, expeditionBuffLevel);
    }

    /** the town guide asked (983): 1066 of the char's class @param {string} sn */
    async pushTownGuideAsync(sn) {
        const Tag = TagManager.TownGuideTarget;
        const code = TagManager.tagOf(Tag);
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- town guide before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, tableCharId(session.charId)));

            this._worldTopic.pushWorld(sn, [Tag.serialize(char.class_id)], String(code));
        } catch (error) {
            this._logger.logError(`town guide of sn=${sn} failed`, error);
        }
    }

    /**
     * a UI tutorial finished (the dialog's start_ui_tuto N; npcTargetId = N): the char's tutorial-guide slot N set done (DialogHandler
     * dialog entry), the char's tutorial-guide board; the next storyline dialog advances inside the storyline window carry the board
     * again (DialogHandler.TUTORIAL_RESEND_COUNTS)
     * @param {string} sn @param {{ npcTargetId: number }} request
     */
    async pushNpcLookAsync(sn, { npcTargetId }) {
        const TutorialGuides = TagManager.TutorialGuides;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- npc look before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const dialog = { ask: DialogHandler.DIALOG_ASK.UI_TUTORIAL_DONE, now: this._runtime.nowUnixMs(), storylineKey: null, npc: null, cursor: null, pick: null, guideId: npcTargetId };
            const plan = await DialogHandler.planDialogAsync(charId, dialog, { db3Repo: this._db3Repo, charRepo: this._charRepo, itemRepo: this._itemRepo });
            for (const issue of plan.issues) this._logger.log(`guessed: ${issue} (sn=${sn})`);
            const trans = await this._db.beginAsync();
            try {
                await plan.writeAsync(trans);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const storylineKey = session.npcTalk.tutorialStoryline;
            session.npcTalk.tutorialResend = storylineKey === null ? null : { storylineKey, remaining: plan.resendCount };
            const board = await DialogHandler.tutorialGuidesFrameAsync(this._charRepo, this._db3Repo, charId);

            this._worldTopic.pushWorld(sn, [board], String(TagManager.tagOf(TutorialGuides)));
        } catch (error) {
            this._logger.logError(`npc look ${npcTargetId} of sn=${sn} failed`, error);
        }
    }

    /**
     * the hero path panel's progress notify: HeroPath_V1's record alone while the char walks the path (after an abandoned season battle it
     * is at the season's start phase, since no step writes its phase); without an open HeroPath_V1, the char's storyline list
     * @param {string} sn @param {{ code: number }} request
     */
    async pushQuestProgressStorylinesAsync(sn, { code }) {
        const CharStorylines = TagManager.CharStorylines;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- quest progress notify before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const heroStoryline = await DialogHandler.openHeroStorylineAsync(this._charRepo, charId);
            if (heroStoryline === null) this._logger.log(`open: a quest progress notify without an open HeroPath_V1 answers the char's storyline list (that answer is not traced) (sn=${sn})`);
            const storylines = heroStoryline === null ? await DialogHandler.storylinesFrameAsync(this._charRepo, this._db3Repo, charId) : CharStorylines.serialize([heroStoryline]);

            this._worldTopic.pushWorld(sn, [storylines], String(TagManager.tagOf(CharStorylines)));
        } catch (error) {
            this._logger.logError(`quest progress notify ${code} of sn=${sn} failed`, error);
        }
    }

    /**
     * a mission guide stage reward claimed: the mission set done and its reward mailed, then SystemMessage the notice, CharMissionGuide the mission
     * guide, CharMails the mailbox with the reward mail. A mission the char has not started or has done = no answer
     * @param {string} sn
     * @param {{ groupId: number, missionId: number }} stage
     */
    async pushMissionGuideRewardClaimAsync(sn, stage) {
        const CharMails = TagManager.CharMails;
        const CharMissionGuide = TagManager.CharMissionGuide;
        const SystemMessage = TagManager.SystemMessage;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- mission guide reward claim before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const refusal = DialogHandler.missionGuideClaimRefusal(await this._charRepo.selectMissionGuideMissionsAsync(charId), stage);
            if (refusal !== null) {
                this._logger.log(`world <- mission guide reward claim ${stage.groupId}/${stage.missionId} refused (${refusal}) -> no answer (sn=${sn})`);
                return;
            }
            const now = this._runtime.nowUnixMs();
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const { mail, items } = await DialogHandler.missionGuideRewardMailAsync(this._db3Repo, stage, now);
            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.updateMissionGuideMissionDoneAsync(trans, charId, stage);
                await UserHandler.sendMailAsync(trans, this._charRepo, this._itemRepo, charId, mail, items);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const guide = await DialogHandler.missionGuideFrameAsync(this._charRepo, this._db3Repo, charId);
            const mails = await MailHandler.charMailsAsync(this._charRepo, this._itemRepo, charId);

            this._worldTopic.pushWorld(sn, [SystemMessage.serialize(DialogHandler.MISSION_GUIDE_REWARD_NOTICE_KEY, DialogHandler.MISSION_GUIDE_REWARD_NOTICE_ARGS, SystemMessage.CHAT_KIND)], String(TagManager.tagOf(SystemMessage)));
            this._worldTopic.pushWorld(sn, [guide], String(TagManager.tagOf(CharMissionGuide)));
            this._worldTopic.pushWorld(sn, [CharMails.serialize(mails, char.char_name, now)], String(TagManager.tagOf(CharMails)));
        } catch (error) {
            this._logger.logError(`mission guide reward claim of sn=${sn} failed`, error);
        }
    }

    /**
     * a growth mission reward claimed: the mission set rewarded, then for a mission of RECORD_FIRST_GROWTH_MISSION_TYPE CharRecord the
     * char's record, GrowthMissionRewards the mission's rewards, GrowthMissions the growth missions. A mission the char has not completed
     * or was rewarded = no answer
     * @param {string} sn
     * @param {{ missionType: number, missionNo: number }} mission
     */
    async pushGrowthMissionRewardClaimAsync(sn, mission) {
        const CharRecord = TagManager.CharRecord;
        const GrowthMissionRewards = TagManager.GrowthMissionRewards;
        const GrowthMissions = TagManager.GrowthMissions;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- growth mission reward claim before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const refusal = DialogHandler.growthMissionClaimRefusal(await this._charRepo.selectGrowthMissionsAsync(charId), mission);
            if (refusal !== null) {
                this._logger.log(`world <- growth mission reward claim ${mission.missionType}/${mission.missionNo} refused (${refusal}) -> no answer (sn=${sn})`);
                return;
            }
            const rewards = await DialogHandler.growthMissionRewardsAsync(this._db3Repo, mission);
            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.updateGrowthMissionRewardedAsync(trans, charId, mission);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._logger.log(`not wired: growth mission ${mission.missionType}/${mission.missionNo} rewards [${rewards.map(reward => `${reward.item_class_key} x${reward.count}`).join(", ")}] are listed to the char, not given (how the exp and the items reach the char is not known) (sn=${sn})`);
            const isRecordFirst = mission.missionType === CharService.RECORD_FIRST_GROWTH_MISSION_TYPE;
            const record = isRecordFirst
                ? await CharHandler.charRecordAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, CharRecord.NO_REQUEST, this._runtime.nowUnixMs(), 0)
                : null;
            const missions = await DialogHandler.growthMissionsFrameAsync(this._charRepo, this._db3Repo, charId);
            if (!isRecordFirst) this._logger.log(`not wired: growth mission type ${mission.missionType} answers its item rows (UpsertItems) last; no item is given, so none is sent (sn=${sn})`);

            if (record !== null) this._worldTopic.pushWorld(sn, [record], String(TagManager.tagOf(CharRecord)));
            this._worldTopic.pushWorld(sn, [GrowthMissionRewards.serialize(rewards)], String(TagManager.tagOf(GrowthMissionRewards)));
            this._worldTopic.pushWorld(sn, [missions], String(TagManager.tagOf(GrowthMissions)));
        } catch (error) {
            this._logger.logError(`growth mission reward claim of sn=${sn} failed`, error);
        }
    }

    /**
     * the meditation claim: MEDITATION_CLAIM_AP more AP, answered with ActionPoints (the server keeps no meditation countdown)
     * @param {string} sn
     */
    async pushMeditationClaimAsync(sn) {
        const ActionPoints = TagManager.ActionPoints;
        try {
            const charId = await this._pickedCharIdAsync(sn, "meditation claim");
            if (charId === null) return;
            const { ap } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            // ap after = ap before + MEDITATION_CLAIM_AP
            const apAfter = ap + CharService.MEDITATION_CLAIM_AP;
            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.updateCharApAsync(trans, charId, apAfter);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._worldTopic.pushWorld(sn, [ActionPoints.serialize(apAfter, ActionPoints.FIXED_MEDITATION_TIME)], String(TagManager.tagOf(ActionPoints)));
        } catch (error) {
            this._logger.logError(`meditation claim of sn=${sn} failed`, error);
        }
    }

    /** after a pick: every world load at once; the client's own world load requests then get nothing @param {string} sn */
    async pushWorldLoadsAsync(sn) {
        try {
            const session = this._worldTopic.session(sn);
            session.isWaitingToSendChannelAfterPick = true;
            await this._pushWorldLoadStepAsync(sn, "pushWorldLoad1Async");
            await this._pushWorldLoadStepAsync(sn, "pushWorldLoad2Async");
            await this._pushWorldLoadStepAsync(sn, "pushWorldLoad3Async");
            await this._pushWorldLoadStepAsync(sn, "pushWorldLoad4Async");
            for (const step of CharService.WORLD_LOAD_STEPS) session.answeredOnce.add(step);
            this._runtime.after(CharService.NOT_A_BUG_INTENTIONAL_WAIT_FOR_CLIENT_FAVORITE_CHANNEL_MS, () => this.pushPreferredChannelAsync(sn));
        } catch (error) {
            this._logger.logError(`world loads of sn=${sn} failed`, error);
        }
    }

    // P2-05: one world load step runs in its own read batch scope (Db.withReadBatchAsync): a read (same SQL, same params)
    // awaited again inside the same step is sent once and its result reused, so the repeated stats / records / titles
    // reads cost one query per step. Each step is a separate scope (nothing is shared across steps or requests), and the
    // calls, their order and their results stay what they were; a db without the scope runs the step unchanged.
    async _pushWorldLoadStepAsync(sn, method) {
        const run = () => this[method](sn);
        if (typeof this._db.withReadBatchAsync !== "function") return await run();
        return await this._db.withReadBatchAsync(run);
    }

    /**
     * Not a bug: the wait after a pick ends here. The client's favorite channel when it asked for one, otherwise the default channel
     * @param {string} sn
     */
    async pushPreferredChannelAsync(sn) {
        const Tag = TagManager.VillageEndpoint;
        const code = TagManager.tagOf(Tag);
        try {
            const session = this._worldTopic.session(sn);
            if (session === null) return;
            session.isWaitingToSendChannelAfterPick = false;
            const channel = this._worldTopic.hasFavoriteChannel(sn) ? this._worldTopic.favoriteChannel(sn) : Tag.DEFAULT_CHANNEL;
            this._villageTopic.enterChannel(sn, channel, this._runtime.randomInt(1, Tag.CREDENTIAL_LIMIT), 0, 0, this._villageTopic.placeOfSn(sn).pose);
            session.startVillageEntry();
            const place = this._villageTopic.placeOfSn(sn);

            this._worldTopic.pushWorld(sn, [Tag.serialize(place.channel, this._runtime.bootHost(), Tag.PORT, place.credential)], String(code));
        } catch (error) {
            this._logger.logError(`preferred channel of sn=${sn} failed`, error);
        }
    }

    /**
     * a search: 542 of the one name asked when it is a live char, else 543 of the names asked
     * @param {string} sn
     * @param {string[]} names
     */
    async pushCharSearchAsync(sn, names) {
        const CharNotFound = TagManager.CharNotFound;
        const FoundChar = TagManager.FoundChar;
        try {
            const char = names.length === 1 ? await this._charRepo.selectCharOfNameAsync(names[0]) : null;
            if (char === null) {
                this._worldTopic.pushWorld(sn, [CharNotFound.serialize(names)], String(TagManager.tagOf(CharNotFound)));
                return;
            }
            const isOnline = this._worldTopic.snOfChar(characterIdHex(char.id)) !== null;

            this._worldTopic.pushWorld(sn, [FoundChar.serialize(char, isOnline, this._runtime.nowUnixMs())], String(TagManager.tagOf(FoundChar)));
        } catch (error) {
            this._logger.logError(`char search of sn=${sn} failed`, error);
        }
    }

    /**
     * a page of a stat ranking: 418; a category without a ranking gets an empty page
     * @param {string} sn
     * @param {number} category the stat type
     * @param {number} page
     * @param {number} rowCount rows per page
     */
    async pushRankingPageAsync(sn, category, page, rowCount) {
        const Tag = TagManager.StatRankPage;
        const code = TagManager.tagOf(Tag);
        try {
            const ranking = this._statRankings[category];
            const entries = ranking?.page(page, rowCount) ?? [];
            const chars = await this._charRepo.selectRankedCharsAsync(entries.map(entry => entry.charId));

            this._worldTopic.pushWorld(sn, [Tag.serialize(category, page, ranking?.size ?? 0, entries, chars)], String(code));
        } catch (error) {
            this._logger.logError(`ranking page of sn=${sn} failed`, error);
        }
    }

    /**
     * the quest ranking subscribe: 1274 echoes the category and server; before a pick, no answer
     * @param {string} sn @param {number} category @param {string | null} serverName
     */
    async pushRankingSubscribedAsync(sn, category, serverName) {
        const Tag = TagManager.RankingSubscribed;
        const code = TagManager.tagOf(Tag);
        try {
            if (this._worldTopic.session(sn).charId === null) {
                this._logger.debug?.(`world <- ranking subscribe before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            this._worldTopic.pushWorld(sn, [Tag.serialize(category, serverName)], String(code));
        } catch (error) {
            this._logger.logError(`ranking subscribe of sn=${sn} failed`, error);
        }
    }

    /**
     * the quest ranking rows: 1280 echoes the request with no ranked rows (other players' rows are not built) and the char's own
     * row unranked; before a pick, no answer
     * @param {string} sn @param {number} unknownA @param {number} category @param {string | null} serverName
     */
    async pushRankingRowsAsync(sn, unknownA, category, serverName) {
        const Tag = TagManager.RankingRows;
        const code = TagManager.tagOf(Tag);
        try {
            if (this._worldTopic.session(sn).charId === null) {
                this._logger.debug?.(`world <- ranking rows before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            this._worldTopic.pushWorld(sn, [Tag.serialize(unknownA, category, serverName)], String(code));
        } catch (error) {
            this._logger.logError(`ranking rows of sn=${sn} failed`, error);
        }
    }

    /**
     * a name clicked in the ranking: 359 of its live char, absent without one
     * @param {string} sn
     * @param {string} name
     */
    async pushMemberEquipmentAsync(sn, name) {
        const Tag = TagManager.CharEquipment;
        const code = TagManager.tagOf(Tag);
        try {
            const char = await this._charRepo.selectCharOfNameAsync(name);
            if (char === null) {
                this._worldTopic.pushWorld(sn, [Tag.serialAbsent(TagManager.tagOf(Tag), )], String(code));
                return;
            }
            const worn = ItemRows.fromRows(await this._itemRepo.selectWornItemsAsync(char.id));
            const { quick_slots: quickSlots } = CharacterRows.fromRow(await this._charRepo.selectQuickSlotsAsync(char.id));

            this._worldTopic.pushWorld(sn, [Tag.serialize(char, worn, quickSlots)], String(code));
        } catch (error) {
            this._logger.logError(`member equipment of sn=${sn} failed`, error);
        }
    }

    /**
     * the craft commission menu of a town crafter: 73 with the recipes it takes; a char that is not crafting in town = no answer
     * @param {string} sn
     * @param {bigint} crafterCharId
     */
    async pushCraftCommissionMenuAsync(sn, crafterCharId) {
        const townCraft = CharHandler.townCraftByCharId.get(crafterCharId);
        if (townCraft === undefined) {
            this._logger.log(`world <- craft commission menu of ${crafterCharId}, which is not crafting in town -> no answer (sn=${sn})`);
            return;
        }
        const code = TagManager.tagOfGuid(CraftCommissionMenu.GUID);
        this._worldTopic.pushWorld(sn, [CraftCommissionMenu.serial(code, crafterCharId, townCraft.recipeKeys)], String(code));
    }

    /**
     * a craft commission order: checked as its collect will pay it (_planCraftCommissionAsync) after a crafter crafting in town and a
     * recipe it takes, then a commission opened and CraftCommissionWaitingCount (the crafter's commissions still crafting ahead of it),
     * CraftCommissionOrderResult (success, the commission id). The crafter crafts its commissions one after another, each
     * CRAFT_COMMISSION_CRAFT_MS; when this one finishes, CraftCommissionFinished goes to the orderer. Nothing is paid or made before the
     * collect. A failed check = no answer
     * @param {string} sn
     * @param {{ crafterCharId: bigint, recipeKey: string, materials: { uid: bigint, pieces: number }[], extraItems: { uid: bigint, pieces: number }[] }} order
     */
    async pushCraftCommissionOrderAsync(sn, { crafterCharId, recipeKey, materials, extraItems }) {
        const { CraftCommissionOrderResult, CraftCommissionWaitingCount } = TagManager;
        const label = `craft commission order ${recipeKey} from ${crafterCharId}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const townCraft = CharHandler.townCraftByCharId.get(crafterCharId);
            if (townCraft === undefined || !townCraft.recipeKeys.includes(recipeKey)) {
                this._logger.log(`world <- ${label}: ${townCraft === undefined ? "not crafting in town" : "recipe not taken"} -> no answer (sn=${sn})`);
                return;
            }
            const plan = await this._planCraftCommissionAsync(sn, label, charId, { recipeKey, materials, extraItems });
            if (plan === null) return;
            const now = this._runtime.nowUnixMs();
            const crafting = [...CharHandler.craftCommissionById.values()].filter(commission => commission.crafterCharId === crafterCharId && !commission.isFinished);
            // finishes at = the crafter's last commission still crafting finishes (now when none) + one craft
            const finishesAtMs = crafting.reduce((latest, commission) => Math.max(latest, commission.finishesAtMs), now) + CharService.CRAFT_COMMISSION_CRAFT_MS;
            const commissionId = CharHandler.nextCraftCommissionId;
            CharHandler.nextCraftCommissionId += 1n;
            CharHandler.craftCommissionById.set(commissionId, Object.freeze({ ordererCharId: charId, crafterCharId, recipeKey, materials, extraItems, finishesAtMs, isFinished: false }));
            this._logger.log(`world <- ${label}: commission ${commissionId} opened, ${crafting.length} ahead of it (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [
                CraftCommissionWaitingCount.serialize(crafting.length),
                CraftCommissionOrderResult.serialize(CraftCommissionOrderResult.SUCCESS, commissionId, CraftCommissionOrderResult.RESULT_SUCCESS),
            ]);
            this._runtime.after(finishesAtMs - now, () => this._finishCraftCommission(sn, commissionId));
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * a commission's craft finished: it can be collected; CraftCommissionFinished to the orderer while the orderer's char is online
     * on that sn
     * @param {string} sn the orderer's
     * @param {bigint} commissionId
     */
    _finishCraftCommission(sn, commissionId) {
        const { CraftCommissionFinished } = TagManager;
        try {
            const commission = CharHandler.craftCommissionById.get(commissionId);
            if (commission === undefined) return;
            CharHandler.craftCommissionById.set(commissionId, Object.freeze({ ...commission, isFinished: true }));
            const session = this._worldTopic.session(sn);
            if (session === null || session.charId === null || tableCharId(session.charId) !== commission.ordererCharId) {
                this._logger.log(`world -> craft commission ${commissionId} finished while its orderer is away -> nothing pushed (sn=${sn})`);
                return;
            }
            this._worldTopic.pushWorld(sn, [CraftCommissionFinished.serialize(commissionId)]);
        } catch (error) {
            this._logger.logError(`craft commission ${commissionId} finish of sn=${sn} failed`, error);
        }
    }

    /**
     * a craft commission collect: the commission paid and made (the listed held stacks pay their pieces, the recipe's item is given:
     * db3 ManufactureMaterialInfo Type 0 row, bound when the recipe's InheritBind is on and a paid material stack is bound), then
     * CharManufactures (the shared board when the recipe's manufacture is a shared one, else the char's board),
     * CraftCommissionCollectResult (success, the commission id), UpsertItems (each paid stack, then the made item). No commission of
     * that id ordered by this char from that crafter, its craft not finished, or a failed check of _planCraftCommissionAsync = no
     * answer, the commission kept
     * @param {string} sn
     * @param {{ crafterCharId: bigint, commissionId: bigint }} collect
     */
    async pushCraftCommissionCollectAsync(sn, { crafterCharId, commissionId }) {
        const { CharManufactures, CraftCommissionCollectResult } = TagManager;
        const label = `craft commission collect ${commissionId} from ${crafterCharId}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const commission = CharHandler.craftCommissionById.get(commissionId);
            if (commission === undefined || commission.ordererCharId !== charId || commission.crafterCharId !== crafterCharId || !commission.isFinished) {
                this._logger.log(`world <- ${label}: ${commission === undefined || commission.ordererCharId !== charId || commission.crafterCharId !== crafterCharId ? "no such commission" : "craft not finished"} -> no answer (sn=${sn})`);
                return;
            }
            const plan = await this._planCraftCommissionAsync(sn, label, charId, commission);
            if (plan === null) return;
            const grades = await this._db3Repo.selectManufactureGradesAsync();
            const board = ManufactureLevels.isShared(plan.made.manufacture_key)
                ? CharManufactures.serialShared(TagManager.tagOf(CharManufactures), ManufactureLevels.sharedSchoolExpsOf(grades))
                : CharManufactures.serialize(ManufactureLevels.charSchoolExpsOf(grades));
            const granted = await this._commitCraftAsync(charId, plan);
            CharHandler.craftCommissionById.delete(commissionId);
            this._logger.log(`world <- ${label}: ${plan.made.item_class_key} x${plan.made.count} made (sn=${sn})`);
            const items = await this._craftItemsAnswerAsync(plan.uses, granted);
            this._worldTopic.pushWorld(sn, [
                board,
                CraftCommissionCollectResult.serialize(CraftCommissionCollectResult.SUCCESS, commissionId, CraftCommissionCollectResult.RESULT_SUCCESS),
                items,
            ]);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * what a craft commission pays and makes, read before any write: the listed stacks (materials, then the extra items, paid like
     * the materials) each held with its pieces, the recipe's item (db3 ManufactureMaterialInfo Type 0 row; bound when the recipe's
     * InheritBind is on and a paid material stack is bound) and room for it. A listed item not held or held short, a uid listed twice,
     * a recipe that makes no item or no room = null, logged
     * @param {string} sn @param {string} label @param {bigint} charId
     * @param {{ recipeKey: string, materials: { uid: bigint, pieces: number }[], extraItems: { uid: bigint, pieces: number }[] }} order
     * @returns {Promise<{ uses: [object, number][], grant: object, made: object } | null>}
     */
    async _planCraftCommissionAsync(sn, label, charId, { recipeKey, materials, extraItems }) {
        const held = ItemRows.fromRows(await this._itemRepo.selectHeldItemsAsync(charId));
        const paidItems = [...materials, ...extraItems];
        const usesOf = listed => listed.map(({ uid, pieces }) => [held.find(item => item.id === uid) ?? null, pieces]);
        const materialUses = usesOf(materials);
        const uses = usesOf(paidItems);
        const isPaid = new Set(paidItems.map(({ uid }) => uid)).size === paidItems.length
            && uses.every(([item, pieces]) => item !== null && pieces > 0 && item.val.quantity >= pieces);
        if (!isPaid) {
            this._logger.log(`world <- ${label}: items ${paidItems.map(({ uid, pieces }) => `${uid}x${pieces}`).join(",")} not held as listed -> no answer (sn=${sn})`);
            return null;
        }
        const made = (await this._db3Repo.selectRecipeMadeItemsAsync()).find(row => row.recipe_key === recipeKey) ?? null;
        if (made === null) {
            this._logger.log(`world <- ${label}: the recipe makes no item -> no answer (sn=${sn})`);
            return null;
        }
        const isBound = made.inherits_bind && materialUses.some(([item]) => item.val.is_bound === true);
        const itemClasses = await this._db3Repo.selectItemClassesAsync();
        const { category } = itemClasses.find(row => row.item_class_key === made.item_class_key);
        const madeItem = { itemKey: made.item_class_key, quantity: made.count, isBound, colours: GivenEquipmentColours.ofCraftedOrTraded(category), expiresAt: null };
        const equipItems = await this._db3Repo.selectEquipItemsAsync();
        const val = CraftedWeaponAbility.valOf(GainedItems.grantOf(madeItem, itemClasses, equipItems).val, made.item_class_key, equipItems);
        const grant = await this._planItemGrantAsync(charId, { itemClass: made.item_class_key, quantity: made.count, isBound, val }, this._runtime.nowUnixMs());
        if (grant === null) {
            this._logger.log(`world <- ${label}: no room for ${made.item_class_key} -> no answer (sn=${sn})`);
            return null;
        }
        return { uses, grant, made };
    }

    /**
     * a manufacture craft (cooking, jewelry, ...): the listed stacks pay the recipe's pieces (ManufactureMaterialInfo Type 1) times the
     * crafted units, the recipe's item (Type 0) is made that many times, carrying QUALITY with the crafter's name; then CharManufactures
     * (the shared board when the recipe's manufacture is a shared one, else the char's board), the craft-complete SystemMessage toast, UpsertItems (each paid stack, then the made item). The
     * school exp gain is held at 0, so no GetExperience notice rides. A recipe that makes no item, stacks not held as listed, pieces that
     * are not the recipe's or no room = no answer
     * @param {string} sn
     * @param {{ recipeKey: string, crafts: { uid: bigint, pieces: number }[][] }} craft
     */
    async pushManufactureCraftAsync(sn, { recipeKey, crafts }) {
        const { CharManufactures, SystemMessage } = TagManager;
        const label = `manufacture craft ${recipeKey} x${crafts.length}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const made = (await this._db3Repo.selectRecipeMadeItemsAsync()).find(row => row.recipe_key === recipeKey) ?? null;
            if (made === null) {
                this._logger.log(`world <- ${label}: the recipe makes no item -> no answer (sn=${sn})`);
                return;
            }
            const unitMaterials = (await this._db3Repo.selectRecipeMaterialsAsync()).filter(row => row.recipe_key === recipeKey);
            const { char_name: crafterName } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const quality = { grade: CharService.MANUFACTURE_QUALITY_GRADE, crafterName };
            const product = { itemClass: made.item_class_key, count: made.count, inheritsBind: made.inherits_bind, quality };
            const plan = await this._planCraftAsync(sn, label, charId, { crafts, craftCount: crafts.length, unitMaterials, product });
            if (plan === null) return;
            const grades = await this._db3Repo.selectManufactureGradesAsync();
            const board = ManufactureLevels.isShared(made.manufacture_key)
                ? CharManufactures.serialShared(TagManager.tagOf(CharManufactures), ManufactureLevels.sharedSchoolExpsOf(grades))
                : CharManufactures.serialize(ManufactureLevels.charSchoolExpsOf(grades));
            const granted = await this._commitCraftAsync(charId, plan);
            this._logger.log(`held: the craft's school exp gain is held at ${CharService.CRAFT_EXP_GAIN_HELD} by the owner's ruling: no exp is added and no GetExperience notice rides (sn=${sn})`);
            this._logger.log(`world <- ${label}: ${made.item_class_key} x${plan.quantity} made (sn=${sn})`);
            const items = await this._craftItemsAnswerAsync(plan.uses, granted);
            this._worldTopic.pushWorld(sn, [
                board,
                SystemMessage.serialize(SystemMessage.CRAFT_COMPLETE, [made.item_class_key, String(plan.quantity)], SystemMessage.CRAFT_TOAST_KIND),
                items,
            ]);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * a craft shop craft (an NPC's craft list): the recipe at recipeOrder of the shop's list (CraftShopInfo), its pieces
     * (RecipeMaterialInfo Type 1) times craftCount paid by the listed stacks, its item (Type 0) made craftCount times; then the
     * craft-complete SystemMessage toast, UpsertItems (each paid stack, then the made item). No recipe at that order, a recipe that makes no
     * item, stacks not held as listed, pieces that are not the recipe's or no room = no answer
     * @param {string} sn
     * @param {{ craftShopKey: string, recipeOrder: number, craftCount: number, crafts: { uid: bigint, pieces: number }[][] }} craft
     */
    async pushCraftShopCraftAsync(sn, { craftShopKey, recipeOrder, craftCount, crafts }) {
        const SystemMessage = TagManager.SystemMessage;
        const label = `craft shop craft ${craftShopKey} order ${recipeOrder} x${craftCount}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const shopRecipe = (await this._db3Repo.selectCraftShopRecipesAsync()).find(row => row.shop_key === craftShopKey && row.recipe_order === recipeOrder) ?? null;
            if (shopRecipe === null) {
                this._logger.log(`world <- ${label}: no recipe at that order -> no answer (sn=${sn})`);
                return;
            }
            const recipeKey = shopRecipe.recipe_key;
            const made = (await this._db3Repo.selectCraftShopProductsAsync()).find(row => row.recipe_key === recipeKey) ?? null;
            if (made === null) {
                this._logger.log(`world <- ${label}: ${recipeKey} makes no item -> no answer (sn=${sn})`);
                return;
            }
            const unitMaterials = (await this._db3Repo.selectCraftShopMaterialsAsync()).filter(row => row.recipe_key === recipeKey);
            const product = { itemClass: made.item_class_key, count: made.count, inheritsBind: made.inherits_material_bind, quality: null };
            const plan = await this._planCraftAsync(sn, label, charId, { crafts, craftCount, unitMaterials, product });
            if (plan === null) return;
            const granted = await this._commitCraftAsync(charId, plan);
            this._logger.log(`held: ${label} answers SystemMessage and UpsertItems; when the last answer InteractionMission rides is not given (sn=${sn})`);
            this._logger.log(`world <- ${label}: ${recipeKey} made ${made.item_class_key} x${plan.quantity} (sn=${sn})`);
            const items = await this._craftItemsAnswerAsync(plan.uses, granted);
            this._worldTopic.pushWorld(sn, [
                SystemMessage.serialize(SystemMessage.CRAFT_COMPLETE, [made.item_class_key, String(plan.quantity)], SystemMessage.CRAFT_TOAST_KIND),
                items,
            ]);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * a craft read before its write: the paid stacks (CraftPayment) and the made item planned; null with a log = no answer
     * @param {string} sn @param {string} label @param {bigint} charId
     * @param {{ crafts: { uid: bigint, pieces: number }[][], craftCount: number, unitMaterials: object[], product: { itemClass: string, count: number, inheritsBind: boolean, quality: { grade: number, crafterName: string } | null } }} craft
     * @returns {Promise<{ uses: [object, number][], grant: object, quantity: number } | null>}
     */
    async _planCraftAsync(sn, label, charId, { crafts, craftCount, unitMaterials, product }) {
        const held = ItemRows.fromRows(await this._itemRepo.selectHeldItemsAsync(charId));
        const paidStacks = CraftPayment.paidStacksOf(crafts);
        const uses = CraftPayment.usesOf(paidStacks, held);
        if (!CraftPayment.isHeld(uses)) {
            this._logger.log(`world <- ${label}: stacks ${paidStacks.map(({ uid, pieces }) => `${uid}x${pieces}`).join(",")} not held as listed -> no answer (sn=${sn})`);
            return null;
        }
        if (!CraftPayment.matchesRecipe(uses, unitMaterials, craftCount)) {
            this._logger.log(`world <- ${label}: the paid pieces are not the recipe's ${unitMaterials.map(row => `${row.item_class_key}x${row.count}`).join(",")} x${craftCount} -> no answer (sn=${sn})`);
            return null;
        }
        const itemClasses = await this._db3Repo.selectItemClassesAsync();
        const classRow = itemClasses.find(row => row.item_class_key === product.itemClass) ?? null;
        if (classRow === null) {
            this._logger.log(`world <- ${label}: ${product.itemClass} is not an item class -> no answer (sn=${sn})`);
            return null;
        }
        const isBound = product.inheritsBind && uses.some(([item]) => item.val.is_bound === true);
        // made = Num of one craft x crafts
        const quantity = product.count * craftCount;
        const madeItem = { itemKey: product.itemClass, quantity, isBound, colours: GivenEquipmentColours.ofCraftedOrTraded(classRow.category), expiresAt: null };
        const equipItems = await this._db3Repo.selectEquipItemsAsync();
        const granted = GainedItems.grantOf(madeItem, itemClasses, equipItems);
        const madeVal = CraftedWeaponAbility.valOf(granted.val, product.itemClass, equipItems);
        const val = product.quality === null ? madeVal : { ...madeVal, quality: product.quality.grade, crafter_name: product.quality.crafterName };
        const grant = await this._planItemGrantAsync(charId, { itemClass: product.itemClass, quantity, isBound, val }, this._runtime.nowUnixMs());
        if (grant === null) {
            this._logger.log(`world <- ${label}: no room for ${product.itemClass} x${quantity} -> no answer (sn=${sn})`);
            return null;
        }
        return { uses, grant, quantity };
    }

    /** a planned craft written in one transaction: the paid stacks consumed, the made item given @returns {Promise<object[]>} the rows the grant wrote */
    async _commitCraftAsync(charId, { uses, grant }) {
        const trans = await this._db.beginAsync();
        try {
            for (const [item, pieces] of uses) await this._itemRepo.updateConsumedItemAsync(trans, item.id, pieces);
            const granted = await this._writeItemGrantAsync(trans, charId, grant);
            await trans.commitAsync();
            return granted;
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
    }

    /** the UpsertItems of a written craft: each paid stack in paid order (its row left, or used up), then the rows the grant wrote @returns {Promise<Buffer>} */
    async _craftItemsAnswerAsync(uses, granted) {
        const left = await this._rowsAfterUseAsync(uses);
        const leftRows = await ItemHandler.withEnchantLinesAsync(this._db3Repo, left.rows);
        const madeRows = await ItemHandler.withEnchantLinesAsync(this._db3Repo, granted);
        return TagManager.UpsertItems.serialEntries(TagManager.tagOf(TagManager.UpsertItems), CraftPayment.answerEntriesOf(uses, leftRows, madeRows), this._runtime.nowDotNetTicksText());
    }

    /**
     * a dossier view: 1044 of the live char of that name; no such char = no answer
     * @param {string} sn
     * @param {string} name
     */
    async pushDossierAsync(sn, name) {
        const Tag = TagManager.CharDossier;
        const code = TagManager.tagOf(Tag);
        try {
            const char = await this._charRepo.selectCharOfNameAsync(name);
            if (char === null) {
                this._logger.log(`world <- dossier of a name with no live char -> no answer (sn=${sn})`);
                return;
            }
            const now = this._runtime.nowUnixMs();
            const { char: record } = await CharHandler.recordTablesAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, Tag, char.id, now);
            const stats = await CharHandler.charStatsAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, char.id);
            const effects = await this._countedStatusEffectsAsync(char.id, BigInt(now));
            const titles = await this._charRepo.selectCharTitlesAsync(char.id);
            const { quick_slots: quickSlots } = CharacterRows.fromRow(await this._charRepo.selectQuickSlotsAsync(char.id));
            const computed = stats.compute(effects);
            const packet = await this._inspectDossierAsync(record, stats, computed, titles, quickSlots);

            this._worldTopic.pushWorld(sn, [packet], String(code));
        } catch (error) {
            this._logger.logError(`dossier of sn=${sn} failed`, error);
        }
    }

    /** the inspect sheet of a char: the identity tail, the char's own stats and bar @returns {Buffer} */
    async _inspectDossierAsync(record, stats, computed, titles, quickSlots) {
        const rank = this._statRankings[StatRanking.statTypeOf(record.class_id)].rankOf(record.id);
        const mateRecord = record.selected_mate_id === null ? null : await this._mateDossierRecordAsync(record.id, record.selected_mate_id);
        const totalUsedAp = await this._totalUsedApAsync(record.id);
        const { STAT_ORDER, NOT_COMPUTED } = CharStats;
        const worn = stats.wornItems;
        const dressPointsOfChars = DressPoints.ofChars(await this._charRepo.selectAccountDressItemsAsync(record.id), await CharHandler.dressPointsAsync(this._db3Repo));
        const dressPointsByCategory = dressPointsOfChars.get(record.id) ?? new Map();
        return TagManager.CharDossier.serialInspect(TagManager.tagOf(TagManager.CharDossier), {
            uid: record.id,
            userWord: record.user_id,
            name: record.char_name,
            createdAt: Number(record.created_at / 1000n),
            classId: record.class_id,
            level: record.char_level,
        }, TagManager.CharDossier.identityTail(record, mateRecord, totalUsedAp), STAT_ORDER.map(stat => [stat, computed.total[stat] ?? NOT_COMPUTED[stat]]), TagManager.CharDossier.skillBlock(QuickSlots.bar(quickSlots)),
            worn.map(row => ({ slot: row.part, key: ItemAttributes.text(row.val, row.category, record.class_id), dyeColourSlots: ItemAttributes.coloursInUse(row.val) })),
            worn.map(row => ({ slot: row.part, iconType: TagManager.CharDossier.iconTypeOfSlot(row.part), value2: TagManager.CharDossier.ECHO_VALUE2 })),
            TagManager.CharDossier.dressPointRows(dressPointsByCategory), {
                rank: rank === -1 ? TagManager.CharDossier.NOT_RANKED : rank,
                score: stats.statRankScore(titles),
                bonus: Object.entries(computed.bonus).filter(([, value]) => value !== 0),
            });
    }

    /** the selected mate's dossier record for the inspect sheet, from the mate tables @param {bigint} charId @param {number} mateId @returns {Promise<Buffer | null>} */
    async _mateDossierRecordAsync(charId, mateId) {
        const SHARED_MATE_SKILL_GROUP = "1000";
        const mate = (await this._db3Repo.selectMatesAsync()).find(row => row.mate_id === mateId) ?? null;
        if (mate === null) return null;
        const groups = mate.skill_group_ids.map(String);
        const skills = (await this._db3Repo.selectMateSkillsAsync())
            .filter(row => groups.includes(String(row.skill_group_id)) || String(row.skill_group_id) === SHARED_MATE_SKILL_GROUP)
            .toSorted((a, b) => (a.sort_order - b.sort_order) || (a.mate_skill_id - b.mate_skill_id));
        const ranks = await this._db3Repo.selectMateSkillRanksAsync();
        const owned = new Map((await this._charRepo.selectCharMateSkillsAsync(charId)).map(row => [row.mate_skill_id, row.skill_rank]));
        const rankOf = new Map();
        for (const skill of skills) {
            const rank = owned.get(skill.mate_skill_id) ?? 0;
            const row = ranks.find(r => r.mate_skill_id === skill.mate_skill_id && r.skill_rank === rank) ?? { skill_rank: rank, balance: 0, crit_factor: 0 };
            rankOf.set(skill.mate_skill_id, row);
        }
        const bodyGroups = (await this._charRepo.selectCharMatesAsync(charId)).find(row => row.mate_id === mateId);
        if (bodyGroups === undefined) return null;
        return TagManager.CharDossier.mateRecord(charId, mate, skills, rankOf, bodyGroups);
    }

    /** lifetime AP spent: the RequiredAP of every owned rank, skills and mate skills @param {bigint} charId @returns {Promise<number>} */
    async _totalUsedApAsync(charId) {
        const skillRanks = new Map((await this._db3Repo.selectSkillRanksAsync()).map(row => [`${row.skill_key}:${row.skill_rank}`, row]));
        let total = 0;
        for (const skill of await this._charRepo.selectCharSkillsAsync(charId)) {
            for (let rank = 1; rank <= skill.skill_rank; rank++) total += skillRanks.get(`${skill.skill_key}:${rank}`)?.required_ap ?? 0;
        }
        const mateSkillRanks = new Map((await this._db3Repo.selectMateSkillRanksAsync()).map(row => [row.mate_skill_id * 100 + row.skill_rank, row]));
        for (const skill of await this._charRepo.selectCharMateSkillsAsync(charId)) {
            for (let rank = 1; rank <= skill.skill_rank; rank++) total += mateSkillRanks.get(skill.mate_skill_id * 100 + rank)?.required_ap ?? 0;
        }
        return total;
    }

    /** the stat rankings (memory only) from the score of every live char, once at start */
    async rebuildStatRankings2Async() {
        const entries = [];
        for (const { id: charId, class_id: classId } of await this._charRepo.selectLiveCharClassesAsync()) {
            const stats = await CharHandler.charStatsAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, charId);
            const titles = await this._charRepo.selectCharTitlesAsync(charId);
            entries.push({ charId, classId, score: stats.statRankScore(titles) });
        }
        for (const statType of Object.values(StatRanking.STAT_TYPE)) {
            this._statRankings[statType].rebuild(entries.filter(entry => StatRanking.statTypeOf(entry.classId) === statType));
        }
        this._logger.log(`stat rankings built from ${entries.length} char(s)`);
    }

    /** the expedition assign ask: the slot's mission starts under the member; the answer @param {string} sn @param {{slot: number, memberUid: bigint}} request */
    async pushExpeditionAssignAsync(sn, { slot, memberUid }) {
        const AccountExpedition = TagManager.AccountExpedition;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- expedition assign before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const { user_id: userId } = await this._userRepo.selectUserCharAsync(charId);
            const now = this._runtime.nowUnixMs();
            const mission = await this._userRepo.selectUserExpeditionMissionAsync(userId, slot);
            if (mission === null || mission.mission_state !== AccountExpedition.IDLE) {
                this._logger.log(`world <- expedition assign slot ${slot} not idle -> no answer (sn=${sn})`);
                return;
            }
            const member = (await this._charRepo.selectAccountExpeditionRosterAsync(userId)).find(char => BigInt(char.char_id) === memberUid) ?? null;
            if (member === null || !AccountExpedition.isQualified(member) || member.expedition_slot_no !== null) {
                this._logger.log(`world <- expedition assign of ${memberUid} refused, not a free char of the account at the required level -> no answer (sn=${sn})`);
                return;
            }
            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.updateCharExpeditionSlotAsync(trans, memberUid, slot);
                await this._userRepo.updateStartedExpeditionMissionAsync(trans, userId, slot, now, CharService.EXPEDITION_MISSION_SECONDS, CharService.EXPEDITION_STARTED_POINTS);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            await this._pushAccountExpeditionAsync(sn, userId, now);
        } catch (error) {
            this._logger.logError(`expedition assign of sn=${sn} failed`, error);
        }
    }

    /** the expedition collect ask: the reward message, the account expedition, the reward items @param {string} sn @param {number} slot */
    async pushExpeditionCollectAsync(sn, slot) {
        const SystemMessage = TagManager.SystemMessage;
        const UpsertItems = TagManager.UpsertItems;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- expedition collect before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const { user_id: userId } = await this._userRepo.selectUserCharAsync(charId);
            const now = this._runtime.nowUnixMs();
            const done = await this._userRepo.selectUserExpeditionMissionAsync(userId, slot);
            if (done === null || (done.mission_state !== 3 && !(done.mission_state === 1 && done.ends_at !== null && Number(done.ends_at) <= now))) {
                this._logger.debug?.(`world <- expedition collect slot ${slot} not finished -> no answer (sn=${sn})`);
                return;
            }
            const user = await this._userRepo.selectUserByIdAsync(userId);
            // exp after = exp before + the collect's exp; relic points (and today's) after = before + the collect's points
            const rewardedUser = {
                ...user,
                expedition_exp: BigInt(user.expedition_exp) + CharService.EXPEDITION_COLLECT_EXP,
                relic_points: user.relic_points + CharService.EXPEDITION_COLLECT_RELIC_POINTS,
                relic_points_today: user.relic_points_today + CharService.EXPEDITION_COLLECT_RELIC_POINTS,
            };
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const grants = GainedItems.grantsOf([GainedItems.plain({ itemClass: CharService.EXPEDITION_REWARD_ITEM_CLASS, quantity: CharService.EXPEDITION_REWARD_COUNT, isBound: CharService.EXPEDITION_REWARD_IS_BOUND })],
                await this._db3Repo.selectItemClassesAsync(), await this._db3Repo.selectEquipItemsAsync());
            const added = await ItemHandler.addCharItemsAsync(this._itemRepo, { charId, classId: char.class_id, now: BigInt(now), heldAfter: null }, grants);
            if (added.refusal !== null) {
                this._logger.log(`world <- expedition collect slot ${slot} refused (${added.refusal}) -> no answer (sn=${sn})`);
                return;
            }
            let addedRows;
            // P2-07: the account's char ids are read before the transaction (users_has_chars is not written by it; only a char's creation or deletion changes those rows)
            const memberIds = await this._userRepo.selectUserCharIdsAsync(this._db, userId);
            const trans = await this._db.beginAsync();
            try {
                await this._userRepo.updateCollectedExpeditionMissionAsync(trans, userId, done.slot_no, done.mission_key);
                await this._userRepo.updateUserAsync(trans, rewardedUser);
                await this._charRepo.updateCollectedExpeditionMembersAsync(trans, memberIds, done.slot_no);
                addedRows = await added.writeAsync(trans);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const rewardArgs = [CharService.EXPEDITION_REWARD_ITEM_CLASS, String(CharService.EXPEDITION_REWARD_COUNT)];
            this._worldTopic.pushWorld(sn, [SystemMessage.serialize(CharService.EXPEDITION_REWARD_KEY, rewardArgs, SystemMessage.CHAT_KIND)], String(TagManager.tagOf(SystemMessage)));
            await this._pushAccountExpeditionAsync(sn, userId, now);
            this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, addedRows), this._runtime.nowDotNetTicksText(), [])], String(TagManager.tagOf(UpsertItems)));
        } catch (error) {
            this._logger.logError(`expedition collect of sn=${sn} failed`, error);
        }
    }

    /** the select gacha window opened (no answer): the next voucher list ask gets the voucher states first @param {string} sn */
    pushSelectGachaOpen(sn) {
        const session = this._worldTopic.session(sn);
        if (session === null || session.charId === null) {
            this._logger.debug?.(`world <- select gacha open before a character is picked -> no answer (sn=${sn})`);
            return;
        }
        session.isSelectGachaStatesDue = true;
    }

    /**
     * the select gacha voucher list ask: the first after the window opened = 1501 the voucher states, any other = 336 the held
     * vouchers (SelectGachaVouchers)
     * @param {string} sn
     */
    async pushSelectGachaListAsync(sn) {
        const { SelectGachaVoucherStates, SelectGachaVouchers } = TagManager;
        try {
            const charId = await this._pickedCharIdAsync(sn, "select gacha list");
            if (charId === null) return;
            const session = this._worldTopic.session(sn);
            if (session.isSelectGachaStatesDue) {
                session.isSelectGachaStatesDue = false;
                this._worldTopic.pushWorld(sn, [SelectGachaVoucherStates.serialize()], String(TagManager.tagOf(SelectGachaVoucherStates)));
                return;
            }
            this._worldTopic.pushWorld(sn, [SelectGachaVouchers.serialize(await this._selectGachaVouchersAsync(charId))], String(TagManager.tagOf(SelectGachaVouchers)));
        } catch (error) {
            this._logger.logError(`select gacha list of sn=${sn} failed`, error);
        }
    }

    /**
     * count select gacha draws: count vouchers of one held stack (a SelectGacha ItemClass) used, each draw one of the voucher's
     * products of the char's class picked uniformly (Runtime.randomPick) with its alternative (SelectGachaTable.choices), each draw
     * kept in gacha_draws until taken. Then 335 the draw list (every draw of the char not taken yet: per draw its product, slot 1, and
     * its alternative, slot 2), 1065 the voucher's row. No stack holding count vouchers, no product for the class or a bonus coupon
     * that is no item class = no answer
     * @param {string} sn @param {{ voucherKey: string, count: number }} request
     */
    async pushSelectGachaDrawAsync(sn, { voucherKey, count }) {
        const { NoSelectGacha, UpsertItems } = TagManager;
        const label = `select gacha draw ${voucherKey} x${count}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const now = this._runtime.nowUnixMs();
            const gacha = (await this._db3Repo.selectSelectGachasAsync()).get(voucherKey) ?? null;
            const used = count * SelectGachaDraw.VOUCHERS_PER_DRAW;
            const voucher = gacha === null ? null : ItemRows.fromRows(await this._itemRepo.selectHeldItemsOfClassesAsync(charId, [voucherKey])).find(item => item.val.quantity >= used) ?? null;
            const { class_id: classId } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const choices = gacha === null ? [] : gacha.choices.filter(choice => GainedItems.isForClass(choice.product, classId));
            const itemClasses = await this._db3Repo.selectItemClassesAsync();
            const gainedOf = row => GainedItems.ofRecipeRows([row], { classId, now, pickOne: list => list[0], itemClasses })[0];
            const refusal = gacha === null ? "not a select gacha voucher" : voucher === null ? `no stack of ${used} vouchers held`
                : choices.length === 0 ? "no product for the class" : null;
            if (refusal !== null) {
                this._logger.log(`world <- ${label} refused, ${refusal} -> no answer (sn=${sn})`);
                return;
            }
            const drawn = Array.from({ length: count }, () => {
                const choice = this._runtime.randomPick(choices);
                return { sourceKey: voucherKey, product: gainedOf(choice.product), alternative: gainedOf(choice.alternative) };
            });
            const trans = await this._db.beginAsync();
            try {
                await this._itemRepo.updateConsumedItemAsync(trans, voucher.id, used);
                for (const { sourceKey, product, alternative } of drawn) {
                    await this._charRepo.upsertGachaDrawAsync(trans, charId, JSON.stringify({ source_key: sourceKey, product, alternative }), now);
                }
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const draws = await CharHandler.gachaDrawsAsync(this._charRepo, charId);
            const usedRows = await this._rowsAfterUseAsync([[voucher, used]]);
            this._logger.log(`world <- ${label} -> ${drawn.map(draw => `${draw.product.itemKey} or ${draw.alternative.itemKey} x${draw.alternative.quantity}`).join(", ")} (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [NoSelectGacha.serialDraws(TagManager.tagOf(NoSelectGacha), SelectGachaDraw.listRowsOf(draws))], String(TagManager.tagOf(NoSelectGacha)));
            this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, usedRows.rows), this._runtime.nowDotNetTicksText(), usedRows.usedUp)], String(TagManager.tagOf(UpsertItems)));
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * the take of the char's gacha draws named by the picked rows (draw number, slot, item as the draw list gave them): per pick the
     * product or the alternative, with its voucher's bonus coupon, given (ItemHandler.addCharItemsAsync), the draw marked taken; then
     * 1055 GetItem per item, 337 the prizes (the picked one gained, the bonus coupon not), 336 the vouchers left, 335 the draws left
     * (none = the empty list), 1065 the given rows. No draw, a pick no draw holds or no room = no answer (the draws stay)
     * @param {string} sn @param {{ picks: { drawNo: number, slotNo: number, itemKey: string }[] }} request
     */
    async pushSelectGachaTakeAsync(sn, { picks }) {
        const { GachaRollResult, NoSelectGacha, SelectGachaVouchers, SystemMessage, UpsertItems } = TagManager;
        const label = `select gacha take ${picks.map(pick => `${pick.drawNo}/${pick.slotNo} ${pick.itemKey}`).join(", ")}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const held = await CharHandler.gachaDrawsAsync(this._charRepo, charId);
            const taken = held.length === 0 ? null : SelectGachaDraw.takenOf(held, picks);
            if (taken === null) {
                this._logger.log(`world <- ${label} refused, ${held.length === 0 ? "no draw" : "a pick no draw holds"} -> no answer (sn=${sn})`);
                return;
            }
            const now = this._runtime.nowUnixMs();
            const itemClassKeys = new Set((await this._db3Repo.selectItemClassesAsync()).map(row => row.item_class_key));
            const isItemClass = itemKey => itemClassKeys.has(ItemKey.parse(itemKey).itemClass);
            const gainedOfPick = ({ draw, slotNo }) => [
                slotNo === SelectGachaDraw.PRODUCT_SLOT ? draw.product : draw.alternative,
                SelectGachaDraw.bonusCouponOf(draw, isItemClass),
            ];
            const gained = taken.flatMap(gainedOfPick);
            const added = await this._addCharItemsAsync(charId, GainedItems.grantsOf(gained, await this._db3Repo.selectItemClassesAsync(), await this._db3Repo.selectEquipItemsAsync()), now);
            if (added.refusal !== null) {
                this._logger.log(`world <- ${label} refused, no room -> no answer (sn=${sn})`);
                return;
            }
            let rows;
            const trans = await this._db.beginAsync();
            try {
                rows = await added.writeAsync(trans);
                for (const { draw } of taken) await this._charRepo.takeGachaDrawAsync(trans, draw.id);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const left = await CharHandler.gachaDrawsAsync(this._charRepo, charId);
            const prizes = taken.flatMap(pick => gainedOfPick(pick).map((item, at) => ({
                voucherKey: pick.draw.sourceKey, itemKey: item.itemKey, drawNo: pick.draw.drawNo, gained: at === 0 ? GachaRollResult.MAIN_PRIZE_WORD : GachaRollResult.SUB_PRIZE_WORD,
            })));
            this._logger.log(`world <- ${label} -> ${gained.map(item => item.itemKey).join(", ")} given (sn=${sn})`);
            const noticeItems = await this._db3Repo.selectItemClassesAsync();
            const noticeEquipItems = await this._db3Repo.selectEquipItemsAsync();
            this._worldTopic.pushWorld(sn, [
                ...gained.map(item => SystemMessage.serialize(SystemMessage.RANDOM_ITEM_GET, [GainedItems.noticeTextOf(item, noticeItems, noticeEquipItems), String(item.quantity)], SystemMessage.CHAT_KIND)),
                GachaRollResult.serialize(prizes),
                SelectGachaVouchers.serialize(await this._selectGachaVouchersAsync(charId)),
                left.length === 0 ? NoSelectGacha.serialize() : NoSelectGacha.serialDraws(TagManager.tagOf(NoSelectGacha), SelectGachaDraw.listRowsOf(left)),
                UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, rows), this._runtime.nowDotNetTicksText(), []),
            ]);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    // the char's held select gacha vouchers, one per class in held order, with the voucher's MovieClip
    async _selectGachaVouchersAsync(charId) {
        const gachas = await this._db3Repo.selectSelectGachasAsync();
        const held = ItemRows.fromRows(await this._itemRepo.selectHeldItemsAsync(charId)).filter(item => gachas.has(item.val.item_class_key) && item.val.quantity > 0);
        const voucherKeys = [...new Set(held.map(item => item.val.item_class_key))];
        return voucherKeys.map(voucherKey => ({ voucherKey, movieClip: gachas.get(voucherKey).movie_clip }));
    }

    /**
     * the grants placed for a char (ItemHandler.addCharItemsAsync on what it holds now), read before the caller's transaction
     * @param {bigint} charId @param {ItemGrant[]} grants @param {number} now unix ms
     */
    async _addCharItemsAsync(charId, grants, now) {
        const { class_id: classId } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
        return await ItemHandler.addCharItemsAsync(this._itemRepo, { charId, classId, now: BigInt(now), heldAfter: null }, grants);
    }

    /**
     * one item class gained by a char (_addCharItemsAsync), read before the write; null = no room
     * @param {bigint} charId @param {{ itemClass: string, quantity: number, isBound: boolean, val: object | null }} gain val = the new item's
     *   whole val, null = made from the class (GainedItems.grantOf)
     * @param {number} now unix ms
     */
    async _planItemGrantAsync(charId, { itemClass, quantity, isBound, val }, now) {
        const [made] = GainedItems.grantsOf([GainedItems.plain({ itemClass, quantity, isBound })], await this._db3Repo.selectItemClassesAsync(), await this._db3Repo.selectEquipItemsAsync());
        const added = await this._addCharItemsAsync(charId, [val === null ? made : { ...made, val }], now);
        return added.refusal === null ? added : null;
    }

    /** the planned gain written; the bag rows it changed and added @param {Trans} trans @param {bigint} charId @param {object} plan _planItemGrantAsync */
    async _writeItemGrantAsync(trans, charId, plan) {
        return await plan.writeAsync(trans);
    }

    /**
     * the dress-room grant ask: a dress skill assigned to a char of the account. The asker pays the assignee's AP
     * (DressSkillAssignInfo), the target gets the reward (DressSkillRewardInfo: an item, object fatigue, appearance slots; the
     * others are derived from the assignments), then [ActionPoints when AP was paid] and the reward type's answers
     * (DressSkillReward.answerPlan). A target of another account, a char already assigned, no 4th assignee, too little AP or no bag
     * room = no answer
     * @param {string} sn @param {{catalogId: number, targetUid: bigint}} request
     */
    async pushDressItemGrantAsync(sn, { catalogId, targetUid }) {
        const { AvatarSynthesis, CharStats, DressSkills, DyeColorSlots, OutfitSlotList, QuickSlotRefresh, SystemMessage, UpsertItems } = TagManager;
        const ANSWER = DressSkillReward.ANSWER;
        const label = `dress grant ${catalogId} to ${targetUid}`;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- dress grant before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const { user_id: userId } = await this._userRepo.selectUserCharAsync(charId);
            const target = await this._userRepo.selectUserCharAsync(targetUid);
            const rewards = await this._db3Repo.selectDressSkillRewardsAsync();
            const reward = rewards.find(row => row.dress_skill_id === catalogId) ?? null;
            const assign = (await this._db3Repo.selectDressSkillAssignsAsync()).find(row => row.dress_skill_id === catalogId) ?? null;
            const assignees = (await this._userRepo.selectUserDressOwnersAsync(userId)).get(catalogId) ?? [];
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const apCost = assign === null ? null : DressSkillReward.apCostOf(assign, assignees.length);
            const refusal = target === null || target.user_id !== userId ? "the target is no char of the account"
                : reward === null || assign === null ? "no such dress skill"
                    : assignees.includes(targetUid) ? "the target is already assigned"
                        : apCost === null ? "no more assignees"
                            : char.ap < apCost ? `${char.ap} AP, ${apCost} needed` : null;
            if (refusal !== null) {
                this._logger.log(`world <- ${label} refused, ${refusal} -> no answer (sn=${sn})`);
                return;
            }
            const now = this._runtime.nowUnixMs();
            const isTargetAsker = targetUid === charId;
            const plan = DressSkillReward.answerPlan(reward, isTargetAsker);
            const itemGrant = DressSkillReward.itemGrantOf(reward);
            const grantPlan = itemGrant === null ? null : await this._planItemGrantAsync(targetUid, { ...itemGrant, isBound: DressSkillReward.REWARD_ITEM_IS_BOUND, val: null }, now);
            if (itemGrant !== null && grantPlan === null) {
                this._logger.log(`world <- ${label} refused, no room for ${itemGrant.itemClass} -> no answer (sn=${sn})`);
                return;
            }
            const slotNos = (await this._outfitSlotsAsync(targetUid)).map(slot => slot.slot);
            const newSlotNos = Array.from({ length: DressSkillReward.appearanceSlotsOf(reward) }, (_, index) => Math.max(0, ...slotNos) + 1 + index);
            const trans = await this._db.beginAsync();
            let grantedRows = [];
            try {
                if (apCost > 0) await this._charRepo.updateCharApAsync(trans, charId, char.ap - apCost);
                await this._userRepo.insertDressItemAsync(trans, userId, catalogId, targetUid, now);
                if (grantPlan !== null) grantedRows = await this._writeItemGrantAsync(trans, targetUid, grantPlan);
                for (const slotNo of newSlotNos) await this._charRepo.insertOutfitSlotIfMissingAsync(trans, targetUid, slotNo, OrderedOutfitSlots.UNNAMED, now);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const owners = await this._userRepo.selectUserDressOwnersAsync(userId);
            if (apCost > 0) await this._pushActionPointsAsync(sn, charId);
            for (const answer of plan) {
                if (answer === ANSWER.SLOT_TABLE) this._worldTopic.pushWorld(sn, [OutfitSlotList.serialize(await this._outfitSlotsAsync(charId))], String(TagManager.tagOf(OutfitSlotList)));
                if (answer === ANSWER.COLOR_SLOTS) this._worldTopic.pushWorld(sn, [DyeColorSlots.serialize(DressSkillReward.colorSlotCountOf(rewards, owners))], String(TagManager.tagOf(DyeColorSlots)));
                if (answer === ANSWER.TOAST) this._worldTopic.pushWorld(sn, [SystemMessage.serialize(reward.message_key, [], SystemMessage.NOTICE_KIND)], String(TagManager.tagOf(SystemMessage)));
                if (answer === ANSWER.DRESS_SKILLS) this._worldTopic.pushWorld(sn, [DressSkills.serialize(await this._db3Repo.selectDressSkillsAsync(), owners)], String(TagManager.tagOf(DressSkills)));
                if (answer === ANSWER.ITEMS) this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, grantedRows), this._runtime.nowDotNetTicksText(), [])], String(TagManager.tagOf(UpsertItems)));
                if (answer === ANSWER.STATS) this._worldTopic.pushWorld(sn, [CharStats.serialize((await this._statAnswers2Async(charId)).stats)], String(TagManager.tagOf(CharStats)));
                if (answer === ANSWER.SYNTHESIS) this._worldTopic.pushWorld(sn, [AvatarSynthesis.serialize()], String(TagManager.tagOf(AvatarSynthesis)));
                if (answer === ANSWER.QUICK_SLOTS) {
                    const { quick_slots: quickSlots } = CharacterRows.fromRow(await this._charRepo.selectQuickSlotsAsync(charId));
                    this._worldTopic.pushWorld(sn, [QuickSlotRefresh.serialize(QuickSlots.bar(quickSlots))], String(TagManager.tagOf(QuickSlotRefresh)));
                }
            }
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    async pushOutfitRulesAsync(sn, rule) {
        try {
            const charId = await this._pickedCharIdAsync(sn, "outfit rules");
            if (charId === null) return;
            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.insertCharBattleLookRuleAsync(trans, charId, CharSettingsModel.toJson(rule));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const LookRules = TagManager.LookRules;
            this._worldTopic.pushWorld(sn, [LookRules.serialize(rule)], String(TagManager.tagOf(LookRules)));
        } catch (error) {
            this._logger.logError(`outfit rules of sn=${sn} failed`, error);
        }
    }

    /** the outfit save-name ask (a name write): the name stored, the slot moved to the end of the slot list, then the slot list @param {string} sn @param {{slot: number, name: string}} request */
    async pushOutfitSaveNameAsync(sn, { slot, name }) {
        try {
            const charId = await this._pickedCharIdAsync(sn, "outfit save name");
            if (charId === null) return;
            await this._writeOutfitSlotAsync(async trans => {
                await this._charRepo.insertOutfitSlotNameAsync(trans, charId, slot, name, this._runtime.nowUnixMs());
            });
            await this._pushOutfitSlotTableAsync(sn, charId);
        } catch (error) {
            this._logger.logError(`outfit save name of sn=${sn} failed`, error);
        }
    }

    /**
     * the outfit save-all ask (a name write): the name stored, the slot's parts replaced by the ask's (each with the item val fields
     * wearing the outfit writes back: its colour slot), then the slot list
     * @param {string} sn @param {{slot: number, name: string, parts: {partId: number, itemUid: bigint, colorSlotIndex: number}[]}} request
     */
    async pushOutfitSaveAllAsync(sn, { slot, name, parts }) {
        try {
            const charId = await this._pickedCharIdAsync(sn, "outfit save all");
            if (charId === null) return;
            await this._writeOutfitSlotAsync(async trans => {
                await this._charRepo.insertOutfitSlotNameAsync(trans, charId, slot, name, this._runtime.nowUnixMs());
                await this._charRepo.deleteOutfitSlotPartsAsync(trans, charId, slot);
                for (const { partId, itemUid, colorSlotIndex } of parts) {
                    const itemValJson = JSON.stringify(OutfitPartItemVal.of(OrderedOutfitSlots.itemIdOf(itemUid), colorSlotIndex));
                    await this._charRepo.insertOutfitSlotPartAsync(trans, charId, slot, partId, OrderedOutfitSlots.storedItemId(itemUid), itemValJson);
                }
            });
            await this._pushOutfitSlotTableAsync(sn, charId);
        } catch (error) {
            this._logger.logError(`outfit save all of sn=${sn} failed`, error);
        }
    }

    /**
     * the outfit select-save ask (a part-only write): the ask's parts written into the slot, its other parts, name and place kept;
     * nothing worn (each part keeps the item val fields wearing the outfit writes back: its colour slot). Then the slot list with the
     * ask's kind and slot
     * @param {string} sn @param {{slot: number, parts: {partId: number, itemUid: bigint, colorSlotIndex: number}[]}} request
     */
    async pushOutfitApplyAsync(sn, { slot, parts }) {
        const OutfitApplied = TagManager.OutfitApplied;
        try {
            const charId = await this._pickedCharIdAsync(sn, "outfit select-save");
            if (charId === null) return;
            await this._writeOutfitSlotAsync(async trans => {
                await this._charRepo.insertOutfitSlotIfMissingAsync(trans, charId, slot, OrderedOutfitSlots.UNNAMED, this._runtime.nowUnixMs());
                for (const { partId, itemUid, colorSlotIndex } of parts) {
                    const itemValJson = JSON.stringify(OutfitPartItemVal.of(OrderedOutfitSlots.itemIdOf(itemUid), colorSlotIndex));
                    await this._charRepo.upsertOutfitSlotPartAsync(trans, charId, slot, partId, OrderedOutfitSlots.storedItemId(itemUid), itemValJson);
                }
            });
            const slots = await this._outfitSlotsAsync(charId);
            this._worldTopic.pushWorld(sn, [OutfitApplied.serialize(slots, OutfitRequests.APPLY_SUB, slot)], String(TagManager.tagOf(OutfitApplied)));
        } catch (error) {
            this._logger.logError(`outfit select-save of sn=${sn} failed`, error);
        }
    }

    /**
     * a saved outfit slot worn from the dress room: only the slot's stored parts change (a stored none takes the part off; a part the
     * char no longer holds is left as it is), then the toast and the item / look / stat chain; inside the db3 cooldown since the last
     * select, or a slot the char does not have = no answer
     * @param {string} sn @param {{ slot: number }} request
     */
    async pushOutfitSlotSelectAsync(sn, { slot }) {
        const SystemMessage = TagManager.SystemMessage;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- outfit slot select before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const now = this._runtime.nowUnixMs();
            const cooldownMs = OutfitSlotSelect.cooldownMsOf(await this._db3Repo.selectFeaturesAsync());
            if (OutfitSlotSelect.isCoolingDown(session.outfitSelectedAtMs, now, cooldownMs)) {
                this._logger.log(`world <- outfit slot select ${slot} inside the cooldown -> no answer (sn=${sn})`);
                return;
            }
            const outfit = (await this._outfitSlotsAsync(charId)).find(row => row.slot === slot) ?? null;
            if (outfit === null) {
                this._logger.log(`world <- outfit slot select of a slot the char does not have ${slot} -> no answer (sn=${sn})`);
                return;
            }
            const changes = [];
            for (const { partId, itemUid, itemVal } of outfit.parts) {
                if (EquipPart.nameOf(partId) === undefined) {
                    this._logger.log(`world <- outfit slot select ${slot}: part ${partId} is no equip part, left out (sn=${sn})`);
                    continue;
                }
                const item = itemUid === null ? null : ItemRows.fromRow(await this._itemRepo.selectHeldItemAsync(charId, itemUid));
                if (itemUid !== null && item === null) {
                    this._logger.log(`world <- outfit slot select ${slot}: item ${itemUid} of part ${partId} is not held, left out (sn=${sn})`);
                    continue;
                }
                const isRewritten = item !== null && OutfitPartItemVal.changes(item.val, itemVal);
                const newSet = isRewritten ? ItemDye.newSetOf(await this._customizeDefaultColoursAsync(item.val.item_class_key)) : null;
                changes.push({ equipPart: partId, item: isRewritten ? { ...item, val: OutfitPartItemVal.writtenOver(item.val, itemVal, newSet) } : item, isRewritten });
            }
            session.outfitSelectedAtMs = now;
            const chain = await this._wearOutfitAsync(session, charId, changes);
            const message = SystemMessage.serialize(OutfitSlotSelect.SELECTED_MESSAGE_KEY, OutfitSlotSelect.messageArgs(outfit), SystemMessage.CHAT_KIND);
            this._worldTopic.pushWorld(sn, [message, ...chain], "outfit slot select");
        } catch (error) {
            this._logger.logError(`outfit slot select of sn=${sn} failed`, error);
        }
    }

    /** the char and its equip set wearItemAsync reads: read before beginAsync (P2-07, consistent under the P2-08 per-char write queue) @param {bigint} charId */
    async _readWearStateAsync(charId) {
        const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
        const equipSet = CharacterRows.fromRow(await this._charRepo.selectEquipSetAsync(null, char.equip_set_id));
        return { char, equipSet };
    }

    /** wearItemAsync through the transaction @param {Trans} trans @param {bigint} charId @param {number} equipPart @param {{ id: bigint, val: object } | null} item @param {{ char: object, equipSet: object } | null} [state] _readWearStateAsync, null = read through the Trans */
    async _wearItemAsync(trans, charId, equipPart, item, state = null) {
        await wearItemAsync(trans, this._charRepo, charId, equipPart, item, state);
    }

    /**
     * the parts worn in one transaction (an item whose val the outfit writes back written first), the char's stat ranking entry and
     * village look updated; the item / look / stat chain (OutfitSlotSelect.answerFrames), its 1065 with every rewritten item too
     * @param {object} session @param {bigint} charId
     * @param {{ equipPart: number, item: { id: bigint, val: object } | null, isRewritten: boolean }[]} changes
     * @returns {Promise<Buffer[]>}
     */
    async _wearOutfitAsync(session, charId, changes) {
        const { AvatarSynthesis, CharLook, CharStats, QuickSlotRefresh, UpsertItems, WornItems } = TagManager;
        const wornBefore = await this._itemRepo.selectWornPartsAsync(charId);
        EquipmentSetState.inStep2(session, wornBefore, await this._itemRepo.selectSetItemsAsync(charId));
        const wearState = changes.length === 0 ? null : await this._readWearStateAsync(charId);
        const trans = await this._db.beginAsync();
        try {
            for (const { item, isRewritten } of changes) if (isRewritten) await this._itemRepo.updateItemAsync(trans, ItemRows.toRow(item));
            for (const { equipPart, item } of changes) await this._wearItemAsync(trans, charId, equipPart, item, wearState);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        const worn = await this._itemRepo.selectWornPartsAsync(charId);
        const setItems = await this._itemRepo.selectSetItemsAsync(charId);
        session.equipmentSetState.syncDictionary2(setItems);
        const { changedItemIds: wornChangeIds, hasLeaving } = EquipmentSetState.setChange2(wornBefore, worn);
        const rewrittenIds = changes.filter(change => change.isRewritten && !wornChangeIds.some(id => String(id) === String(change.item.id))).map(change => change.item.id);
        const changedItemIds = [...wornChangeIds, ...rewrittenIds];
        const rows = ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync(changedItemIds));
        const char = CharacterRows.fromRow(await this._charRepo.selectCharAppearanceAsync(charId));
        const look = CharLook.serialize(char, ItemRows.fromRows(await this._itemRepo.selectItemsAsync(CharLookModel.itemIds(char))), await this._weaponEffectBasisAsync(charId), await this._crystalStateAsync(charId));
        const { quick_slots: quickSlots } = CharacterRows.fromRow(await this._charRepo.selectQuickSlotsAsync(charId));
        const after = await this._statAnswers2Async(charId);
        this._statRankings[StatRanking.statTypeOf(after.classId)].update(charId, after.score);
        await this._pushVillageLook2Async(session, charId);
        return OutfitSlotSelect.answerFrames({
            upsert: UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, changedItemIds.map(id => rows.find(row => row.id === id))), this._runtime.nowDotNetTicksText(), []),
            worn: WornItems.serialize(worn, session.equipmentSetState.listed2(setItems)),
            quickSlots: QuickSlotRefresh.serialize(QuickSlots.bar(quickSlots)),
            look,
            hasLeaving,
            stats: CharStats.serialize(after.stats),
            synthesis: AvatarSynthesis.serialize(),
        });
    }

    async _writeOutfitSlotAsync(writeAsync) {
        const trans = await this._db.beginAsync();
        try {
            await writeAsync(trans);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
    }

    async _outfitSlotsAsync(charId) {
        return OrderedOutfitSlots.of(await this._charRepo.selectOutfitSlotsAsync(charId), await this._charRepo.selectOutfitPartsAsync(charId));
    }

    async _pushOutfitSlotTableAsync(sn, charId) {
        const OutfitSlotList = TagManager.OutfitSlotList;
        const slots = await this._outfitSlotsAsync(charId);
        this._worldTopic.pushWorld(sn, [OutfitSlotList.serialize(slots)], String(TagManager.tagOf(OutfitSlotList)));
    }

    async _pushAccountExpeditionAsync(sn, userId, now) {
        for (const { frame, tag } of await this._accountExpeditionFramesAsync(userId, now)) this._worldTopic.pushWorld(sn, [frame], tag);
    }

    /**
     * a colour dye made with a chosen colour: the empty dye used, the colour dye db3 MakeColorAmpleInfo names for it given with its
     * bind type and the colour on all six channels (ItemHandler.addCharItemsAsync); 1055 the made toast, 1065 the used empty dye and
     * the new dye. An item not held, not an empty dye of the table, or no room = no answer
     * @param {string} sn @param {{ r: number, g: number, b: number, emptyDyeItemId: bigint }} request
     */
    async pushMakeColourDyeAsync(sn, { r, g, b, emptyDyeItemId }) {
        const { SystemMessage, UpsertItems } = TagManager;
        const label = `make colour dye from ${emptyDyeItemId}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const emptyDye = ItemRows.fromRow(await this._itemRepo.selectHeldItemAsync(charId, emptyDyeItemId));
            const make = emptyDye === null ? null : ColourDyeMaking.makeOf(await this._db3Repo.selectColourAmpleMakesAsync(), emptyDye.val.item_class_key);
            if (make === null) {
                this._logger.log(`world <- ${label} refused, ${emptyDye === null ? "not held" : `${emptyDye.val.item_class_key} is no empty dye`} -> no answer (sn=${sn})`);
                return;
            }
            const colourClass = make.color_ample_item_class;
            const val = ColourDyeMaking.colourDyeVal(colourClass, ColourDyeMaking.colourOf(r, g, b));
            const plan = await this._planItemGrantAsync(charId, { itemClass: colourClass, quantity: ColourDyeMaking.COLOUR_DYES_MADE, isBound: ColourDyeMaking.isBound(make), val }, this._runtime.nowUnixMs());
            if (plan === null) {
                this._logger.log(`world <- ${label} refused, no room for ${colourClass} -> no answer (sn=${sn})`);
                return;
            }
            const trans = await this._db.beginAsync();
            let granted;
            try {
                await this._itemRepo.updateConsumedItemAsync(trans, emptyDyeItemId, ColourDyeMaking.EMPTY_DYES_USED);
                granted = await this._writeItemGrantAsync(trans, charId, plan);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const usedRows = await this._rowsAfterOneUseAsync([emptyDye]);
            this._worldTopic.pushWorld(sn, [SystemMessage.serialize(ColourDyeMaking.MADE_MESSAGE_KEY, [], SystemMessage.CHAT_KIND)], String(TagManager.tagOf(SystemMessage)));
            this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, [...usedRows.rows, ...granted]), this._runtime.nowDotNetTicksText(), usedRows.usedUp)], String(TagManager.tagOf(UpsertItems)));
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * an empty dye ample coloured with one colour of the offered list (a uniform pick): the empty ample used, the coloured ample db3
     * MakeColorAmpleInfo names for it given with its bind type and the colour on all six channels; DyeAmpleColoured the colour, UpsertItems
     * the used empty ample and the new ample. An item not held, not an empty ample of the table, no colour offered or no room = no answer
     * @param {string} sn @param {{ emptyAmpleUid: bigint, colours: number[] }} request
     */
    async pushAmpleColourAsync(sn, { emptyAmpleUid, colours }) {
        const { DyeAmpleColoured, UpsertItems } = TagManager;
        const label = `ample colour of ${emptyAmpleUid}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const emptyAmple = ItemRows.fromRow(await this._itemRepo.selectHeldItemAsync(charId, emptyAmpleUid));
            const make = emptyAmple === null ? null : ColourDyeMaking.makeOf(await this._db3Repo.selectColourAmpleMakesAsync(), emptyAmple.val.item_class_key);
            const refusal = emptyAmple === null ? "not held" : make === null ? `${emptyAmple.val.item_class_key} is no empty ample` : colours.length === 0 ? "no colour offered" : null;
            if (refusal !== null) {
                this._logger.log(`world <- ${label} refused, ${refusal} -> no answer (sn=${sn})`);
                return;
            }
            const colour = colours[this._runtime.randomInt(0, colours.length)];
            this._logger.log(`open: the ample's colour is a uniform pick of the ${colours.length} offered (sn=${sn})`);
            const colourClass = make.color_ample_item_class;
            const val = ColourDyeMaking.colourDyeVal(colourClass, colour);
            const plan = await this._planItemGrantAsync(charId, { itemClass: colourClass, quantity: ColourDyeMaking.COLOUR_DYES_MADE, isBound: ColourDyeMaking.isBound(make), val }, this._runtime.nowUnixMs());
            if (plan === null) {
                this._logger.log(`world <- ${label} refused, no room for ${colourClass} -> no answer (sn=${sn})`);
                return;
            }
            const trans = await this._db.beginAsync();
            let granted;
            try {
                await this._itemRepo.updateConsumedItemAsync(trans, emptyAmpleUid, ColourDyeMaking.EMPTY_DYES_USED);
                granted = await this._writeItemGrantAsync(trans, charId, plan);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const usedRows = await this._rowsAfterOneUseAsync([emptyAmple]);
            this._worldTopic.pushWorld(sn, [DyeAmpleColoured.serialize(colour)], String(TagManager.tagOf(DyeAmpleColoured)));
            this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, [...usedRows.rows, ...granted]), this._runtime.nowDotNetTicksText(), usedRows.usedUp)], String(TagManager.tagOf(UpsertItems)));
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * a random empty dye ampoule used from the bag on no item (ItemOnItemUse.DYE_RANDOM_EMPTY, client use 2027-01-02): one piece used
     * and the coloured ample MakeColorAmpleInfo names for it given with its bind type, the colour rolled uniformly out of
     * ColourDyeMaking.CANDIDATE_COLOURS distinct candidates drawn from the db3 DressAmpleColorTable; DyeAmpleColoured the colour,
     * UpsertItems the used empty ample and the new ample, as pushAmpleColourAsync. No MakeColorAmpleInfo row, no colour table or no
     * room = no answer
     * @param {string} sn @param {bigint} charId @param {object} used the held empty ample row @param {string} label
     */
    async _pushDyeEmptyRandomAsync(sn, charId, used, label) {
        const { DyeAmpleColoured, UpsertItems } = TagManager;
        const usedClass = used.val.item_class_key;
        try {
            const make = ColourDyeMaking.makeOf(await this._db3Repo.selectColourAmpleMakesAsync(), usedClass);
            if (make === null) {
                this._logger.log(`world <- ${label}: ${usedClass} has no MakeColorAmpleInfo row -> no answer (sn=${sn})`);
                return;
            }
            const palette = await this._db3Repo.selectDressAmpleColoursAsync();
            const candidates = [];
            for (let tries = 0; candidates.length < Math.min(ColourDyeMaking.CANDIDATE_COLOURS, palette.length) && tries < 1000; tries += 1) {
                const drawn = palette[this._runtime.randomInt(0, palette.length)];
                if (!candidates.includes(drawn)) candidates.push(drawn);
            }
            if (candidates.length === 0) {
                this._logger.log(`world <- ${label}: no DressAmpleColorTable colour to roll -> no answer (sn=${sn})`);
                return;
            }
            const colour = candidates[this._runtime.randomInt(0, candidates.length)];
            this._logger.log(`open: the empty ample's colour is a uniform pick of the ${candidates.length} candidates drawn from the db3 DressAmpleColorTable (${palette.length} colours) (sn=${sn})`);
            const colourClass = make.color_ample_item_class;
            const val = ColourDyeMaking.colourDyeVal(colourClass, colour);
            const plan = await this._planItemGrantAsync(charId, { itemClass: colourClass, quantity: ColourDyeMaking.COLOUR_DYES_MADE, isBound: ColourDyeMaking.isBound(make), val }, this._runtime.nowUnixMs());
            if (plan === null) {
                this._logger.log(`world <- ${label} refused, no room for ${colourClass} -> no answer (sn=${sn})`);
                return;
            }
            const trans = await this._db.beginAsync();
            let granted;
            try {
                await this._itemRepo.updateConsumedItemAsync(trans, used.id, ColourDyeMaking.EMPTY_DYES_USED);
                granted = await this._writeItemGrantAsync(trans, charId, plan);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const usedRows = await this._rowsAfterOneUseAsync([used]);
            this._worldTopic.pushWorld(sn, [DyeAmpleColoured.serialize(colour)], String(TagManager.tagOf(DyeAmpleColoured)));
            this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, [...usedRows.rows, ...granted]), this._runtime.nowDotNetTicksText(), usedRows.usedUp)], String(TagManager.tagOf(UpsertItems)));
            this._logger.log(`world <- ${label}: ${usedClass} rolled colour ${colour} (#${colour.toString(16).padStart(6, "0")}) -> ${colourClass} (sn=${sn})`);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * the ample dialog's box selected: a held empty ample the craft takes (FeatureMatrix DressCraftAmple_SourceItemClasses) answered
     * with its uid, its colour list type and four rolled words (AmpleCraft placeholder). Another item = no answer
     * @param {string} sn @param {bigint} boxUid
     */
    async pushAmpleSelectAsync(sn, boxUid) {
        const AmpleDialogSelected = TagManager.AmpleDialogSelected;
        const label = `ample select ${boxUid}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const box = await this._heldAmpleBoxAsync(charId, boxUid, await this._db3Repo.selectFeaturesAsync());
            const colourListType = box === null ? null : AmpleCraft.colourListTypeOf(box.val.item_class_key);
            if (colourListType === null) {
                this._logger.log(`world <- ${label} refused, ${box === null ? "no source box held" : "no colour list type"} -> no answer (sn=${sn})`);
                return;
            }
            const rolledWords = Array.from({ length: AmpleCraft.ROLLED_WORD_COUNT }, () => this._runtime.randomInt(0, AmpleCraft.ROLLED_WORD_LIMIT));
            this._worldTopic.pushWorld(sn, [AmpleDialogSelected.serialize(boxUid, colourListType, rolledWords)], String(TagManager.tagOf(AmpleDialogSelected)));
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * the ample dialog's new candidate: the char's gold debited by FeatureMatrix DressCraftAmpleGoldQuick; 1325 the box echoed, 1065 the
     * gold row. No source box held or too little gold = no answer
     * @param {string} sn @param {bigint} boxUid
     */
    async pushAmpleNewCandidateAsync(sn, boxUid) {
        const { AmpleNewCandidateAck, UpsertItems } = TagManager;
        const label = `ample new candidate ${boxUid}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const features = await this._db3Repo.selectFeaturesAsync();
            const box = await this._heldAmpleBoxAsync(charId, boxUid, features);
            const price = AmpleCraft.newCandidateGoldOf(features);
            const gold = AccountGold.of(ItemRows.fromRows(await this._itemRepo.selectHeldItemsOfClassesAsync(charId, [ShopTrade.GOLD])));
            const refusal = box === null ? "no source box held" : gold.val.quantity < price ? `${gold.val.quantity} gold, ${price} needed` : null;
            if (refusal !== null) {
                this._logger.log(`world <- ${label} refused, ${refusal} -> no answer (sn=${sn})`);
                return;
            }
            const goldLeft = { ...gold, val: { ...gold.val, quantity: gold.val.quantity - price } };
            const trans = await this._db.beginAsync();
            try {
                await this._itemRepo.updateItemAsync(trans, ItemRows.toRow(goldLeft));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const goldRows = InventoryRows.withVals(ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync([goldLeft.id])), [goldLeft]);
            this._worldTopic.pushWorld(sn, [AmpleNewCandidateAck.serialize(boxUid)], String(TagManager.tagOf(AmpleNewCandidateAck)));
            this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, goldRows), this._runtime.nowDotNetTicksText(), [])], String(TagManager.tagOf(UpsertItems)));
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * an ample crafted: the box used by FeatureMatrix DressCraftConsumeAmpleQuick, the box's MakeColorAmpleInfo colour ample given with
     * its bind type and the chosen candidate as VALUE (ItemHandler.addCharItemsAsync); 1322 the colour and the made class, 1065 the box
     * and the new ample. No source box held, too few pieces, no such candidate, no table row or no room = no answer
     * @param {string} sn @param {{ boxUid: bigint, chosenIndex: number, candidates: number[] }} request
     */
    async pushAmpleCraftAsync(sn, { boxUid, chosenIndex, candidates }) {
        const { AmpleCrafted, UpsertItems } = TagManager;
        const label = `ample craft ${boxUid} candidate ${chosenIndex}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const features = await this._db3Repo.selectFeaturesAsync();
            const box = await this._heldAmpleBoxAsync(charId, boxUid, features);
            const amplesUsed = AmpleCraft.amplesUsedOf(features);
            const make = box === null ? null : ColourDyeMaking.makeOf(await this._db3Repo.selectColourAmpleMakesAsync(), box.val.item_class_key);
            const refusal = box === null ? "no source box held" : box.val.quantity < amplesUsed ? `${box.val.quantity} pieces, ${amplesUsed} needed`
                : chosenIndex >= candidates.length ? `no candidate ${chosenIndex}` : make === null ? `${box.val.item_class_key} has no colour ample` : null;
            if (refusal !== null) {
                this._logger.log(`world <- ${label} refused, ${refusal} -> no answer (sn=${sn})`);
                return;
            }
            const colour = candidates[chosenIndex];
            const colourClass = make.color_ample_item_class;
            const val = AmpleCraft.craftedVal(colourClass, colour);
            const plan = await this._planItemGrantAsync(charId, { itemClass: colourClass, quantity: AmpleCraft.CRAFTED_AMPLES, isBound: ColourDyeMaking.isBound(make), val }, this._runtime.nowUnixMs());
            if (plan === null) {
                this._logger.log(`world <- ${label} refused, no room for ${colourClass} -> no answer (sn=${sn})`);
                return;
            }
            const trans = await this._db.beginAsync();
            let granted;
            try {
                await this._itemRepo.updateConsumedItemAsync(trans, boxUid, amplesUsed);
                granted = await this._writeItemGrantAsync(trans, charId, plan);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const isBoxUsedUp = box.val.quantity <= amplesUsed;
            const boxRows = isBoxUsedUp ? [] : ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync([boxUid]));
            this._worldTopic.pushWorld(sn, [AmpleCrafted.serialize(colour, AmpleCraft.craftedClassText(colourClass, colour))], String(TagManager.tagOf(AmpleCrafted)));
            this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, [...boxRows, ...granted]), this._runtime.nowDotNetTicksText(), isBoxUsedUp ? [boxUid] : [])], String(TagManager.tagOf(UpsertItems)));
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    // the held item of the uid when it is an empty ample the dress-room craft takes, else null
    async _heldAmpleBoxAsync(charId, boxUid, features) {
        const box = ItemRows.fromRow(await this._itemRepo.selectHeldItemAsync(charId, boxUid));
        return box !== null && AmpleCraft.isSource(features, box.val.item_class_key) ? box : null;
    }

    /**
     * the vocation coupon used (owner ruling): light and dark swapped (CharHandler.setVocationAsync: the vocation skills
     * washed and the new vocation's at their top rank), then the coupon spent through the item use flow; 1065 the coupon, then
     * CharHandler.vocationSetAnswersAsync.
     * No vocation to swap or no coupon held = no answer
     * @param {string} sn @param {{ couponUid: bigint }} request
     */
    async pushVocationCouponUseAsync(sn, { couponUid }) {
        const label = `vocation coupon ${couponUid}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const newVocation = VocationSwitch.otherVocationOf(char.vocation);
            if (newVocation === null) {
                this._logger.log(`world <- ${label} refused, vocation ${char.vocation} has no other side -> no answer (sn=${sn})`);
                return;
            }
            const now = this._runtime.nowUnixMs();
            const use = await ItemHandler.planItemUseAsync(this._charRepo, this._itemRepo, this._db3Repo, charId, {
                kind: ItemUse.KIND.VOCATION_COUPON, itemId: couponUid, isUsableClass: itemClass => itemClass === VocationSwitch.COUPON_CLASS, now: BigInt(now),
            });
            if (use.refusal !== undefined) {
                this._logger.log(`world <- ${label} refused (${use.refusal}) -> no answer (sn=${sn})`);
                return;
            }
            const vocationSkillRanks = await this._db3Repo.selectVocationSkillRanksAsync();
            let written;
            const trans = await this._db.beginAsync();
            try {
                await CharHandler.setVocationAsync(trans, this._charRepo, char, newVocation, vocationSkillRanks);
                written = await ItemHandler.writeItemUseAsync(trans, this._charRepo, this._itemRepo, use, BigInt(now));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._worldTopic.pushWorld(sn, [await ItemHandler.itemUseRowsAnswerAsync(this._db3Repo, written, this._runtime.nowDotNetTicksText())], String(TagManager.tagOf(TagManager.UpsertItems)));
            const repos = { charRepo: this._charRepo, itemRepo: this._itemRepo, shareRepo: this._shareRepo, db3Repo: this._db3Repo, activityRepo: this._activityRepo };
            for (const { frames, tags } of await CharHandler.vocationSetAnswersAsync(repos, charId, now)) this._worldTopic.pushWorld(sn, frames, tags);
            this._logger.log(`world <- ${label}: vocation ${char.vocation} -> ${newVocation} (sn=${sn})`);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * a pet_create item used (owner ruling 2026-12-07): one item spent (the item use flow), a new pet of the account of
     * the item's PetInfo at the top level of its stat type with its skills (SeedPets.petOf), named as typed; the item row, the
     * pet list as the summon answers it, then the pet book counts, the pet manager and the pet book levels in the world load's order
     * @param {string} sn @param {{ itemUid: bigint, petName: string }} request
     */
    async pushPetCreateAsync(sn, { itemUid, petName }) {
        const label = `pet create ${itemUid} "${petName}"`;
        const CharPetsTag = TagManager.CharPets;
        const PetManager = TagManager.PetManager;
        const PetBookCounts = TagManager.PetBookCounts;
        const PetBookLevels = TagManager.PetBookLevels;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const petInfos = await this._db3Repo.selectPetsAsync();
            const now = this._runtime.nowUnixMs();
            const use = await ItemHandler.planItemUseAsync(this._charRepo, this._itemRepo, this._db3Repo, charId, {
                kind: ItemUse.KIND.PET_CREATE, itemId: itemUid, isUsableClass: itemClass => petInfos.some(pet => pet.item_class === itemClass), now: BigInt(now),
            });
            if (use.refusal !== undefined) {
                this._logger.log(`world <- ${label} refused (${use.refusal}) -> no answer (sn=${sn})`);
                return;
            }
            const petInfo = petInfos.find(pet => pet.item_class === use.itemClass);
            const pet = { ...SeedPets.petOf(petInfo, await this._db3Repo.selectPetLevelsAsync(), await this._db3Repo.selectPetSkillsAsync()), pet_name: petName };
            const { user_id: userId } = await this._userRepo.selectUserCharAsync(charId);
            let written;
            const trans = await this._db.beginAsync();
            try {
                written = await ItemHandler.writeItemUseAsync(trans, this._charRepo, this._itemRepo, use, BigInt(now));
                await GmHandler.insertAccountPetsAsync(trans, this._charRepo, userId, [pet]);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const pets = OwnedPets.ofAll(await this._charRepo.selectOwnerPetsAsync(charId), petInfos, await this._db3Repo.selectPetLevelsAsync());
            this._worldTopic.pushWorld(sn, [await ItemHandler.itemUseRowsAnswerAsync(this._db3Repo, written, this._runtime.nowDotNetTicksText())], String(TagManager.tagOf(TagManager.UpsertItems)));
            this._worldTopic.pushWorld(sn, [CharPetsTag.serialize(pets, char.summoned_pet_id, this._runtime.nowDotNetTicksText(), CharPetsTag.TAIL_AFTER_REQUEST, CharPetsTag.NO_SUMMON_COUNT, await CharHandler.preschoolPetIdAsync(this._charRepo, charId))], String(TagManager.tagOf(CharPetsTag)));
            const petBuffs = await this._db3Repo.selectPetBookBuffsAsync();
            const usedConditions = new Set(petBuffs.map(row => row.pet_book_condition_id));
            const petConditions = (await this._db3Repo.selectPetBookConditionsAsync()).filter(row => usedConditions.has(row.pet_book_condition_id));
            this._worldTopic.pushWorld(sn, [PetBookCounts.serialize(petConditions, pets)], String(TagManager.tagOf(PetBookCounts)));
            this._worldTopic.pushWorld(sn, [await CharHandler.petManagerFrameAsync(this._charRepo, charId, this._runtime.nowUnixMs())], String(TagManager.tagOf(PetManager)));
            this._worldTopic.pushWorld(sn, [PetBookLevels.serialize(await this._charRepo.selectPetBookPicksAsync(charId), petBuffs, petConditions, pets)], String(TagManager.tagOf(PetBookLevels)));
            this._logger.log(`world <- ${label}: pet ${petInfo.pet_info_id} lv ${pet.pet_level}, ${pet.skills.length} skills (sn=${sn})`);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /** the random dye roll: the first roll costs RANDOM_DYE_FIRST_ROLL_GOLD, a fixed grey per dyeable part dyed into the item's set in use, always two charges left; the answer, the gold and the item, the quick slots, the look, the stats, the avatar synthesis @param {string} sn @param {{isFirstRoll: boolean, itemUid: bigint}} request */
    async pushDyeRandomRollAsync(sn, { isFirstRoll, itemUid }) {
        const RandomDyeResult = TagManager.RandomDyeResult;
        const UpsertItems = TagManager.UpsertItems;
        const CharLook = TagManager.CharLook;
        const AvatarSynthesis = TagManager.AvatarSynthesis;
        const CharStats = TagManager.CharStats;
        const QuickSlotRefresh = TagManager.QuickSlotRefresh;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- dye roll before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const item = ItemRows.fromRow(await this._itemRepo.selectHeldItemAsync(charId, itemUid));
            if (item === null) {
                this._logger.log(`world <- dye roll of an unheld item ${itemUid} -> no answer (sn=${sn})`);
                return;
            }
            const gold = isFirstRoll ? AccountGold.of(ItemRows.fromRows(await this._itemRepo.selectHeldItemsOfClassesAsync(charId, [ShopTrade.GOLD]))) : null;
            if (isFirstRoll && gold.val.quantity < CharService.RANDOM_DYE_FIRST_ROLL_GOLD) {
                this._logger.log(`world <- dye roll refused, ${gold.val.quantity} gold, ${CharService.RANDOM_DYE_FIRST_ROLL_GOLD} needed -> no answer (sn=${sn})`);
                return;
            }
            const goldLeft = gold === null ? null : { ...gold, val: { ...gold.val, quantity: gold.val.quantity - CharService.RANDOM_DYE_FIRST_ROLL_GOLD } };
            const resultCode = isFirstRoll ? CharService.DYE_RESULT_FIRST_ROLL : CharService.DYE_RESULT_RETRY;
            const itemClass = item.val.item_class_key;
            const equipInfos = (await this._db3Repo.selectEquipItemInfosByClassAsync()).get(itemClass) ?? [];
            const usesExtendedColours = equipInfos.some(row => row.use_ex_color === 1);
            const dyeableParts = (await this._db3Repo.selectDyeablePartByClassAsync()).get(itemClass);
            // part k takes grey k even = RGB(25,25,25), k odd = RGB(230,230,230); a part that takes no dye stays null
            const colours = Array.from({ length: ItemDye.PRIMARY_DYE_PARTS }, (none, part) => {
                if (!ItemDye.isDyeablePart(dyeableParts, part, usesExtendedColours)) return null;
                const level = part % 2 === 0 ? CharService.DYE_EVEN_PART_LEVEL : CharService.DYE_ODD_PART_LEVEL;
                return [level, level, level];
            });
            const colorSlotIndex = item.val.color_set_idx ?? 0;
            const newSet = ItemDye.newSetOf(await this._customizeDefaultColoursAsync(itemClass));
            // rolled colour of part k dyes part k of the set in use as 0x00RRGGBB
            const dyedVal = colours.reduce((val, colour, partIndex) => (colour === null ? val : ItemDye.dyed(val, colorSlotIndex, partIndex, (colour[0] << 16) | (colour[1] << 8) | colour[2], newSet)), item.val);
            const trans = await this._db.beginAsync();
            try {
                await this._itemRepo.updateItemAsync(trans, ItemRows.toRow({ ...item, val: dyedVal }));
                if (goldLeft !== null) await this._itemRepo.updateItemAsync(trans, ItemRows.toRow(goldLeft));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._worldTopic.pushWorld(sn, [RandomDyeResult.serialize(resultCode, item.val.item_class_key, colours, CharService.RANDOM_DYE_CHARGES_LEFT)], String(TagManager.tagOf(RandomDyeResult)));
            const rowIds = goldLeft === null ? [itemUid] : [goldLeft.id, itemUid];
            const found = InventoryRows.withVals(ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync(rowIds)), goldLeft === null ? [] : [goldLeft]);
            const rows = rowIds.map(id => found.find(row => String(row.id) === String(id)));
            this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, rows), this._runtime.nowDotNetTicksText(), [])], String(TagManager.tagOf(UpsertItems)));
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAppearanceAsync(charId));
            const lookItems = ItemRows.fromRows(await this._itemRepo.selectItemsAsync(CharLookModel.itemIds(char)));
            const { quick_slots: quickSlots } = CharacterRows.fromRow(await this._charRepo.selectQuickSlotsAsync(charId));
            const { stats } = await this._statAnswers2Async(charId);
            this._worldTopic.pushWorld(sn, [QuickSlotRefresh.serialize(QuickSlots.bar(quickSlots))], String(TagManager.tagOf(QuickSlotRefresh)));
            this._worldTopic.pushWorld(sn, [CharLook.serialize(char, lookItems, await this._weaponEffectBasisAsync(charId), await this._crystalStateAsync(charId))], String(TagManager.tagOf(CharLook)));
            this._worldTopic.pushWorld(sn, [CharStats.serialize(stats)], String(TagManager.tagOf(CharStats)));
            this._worldTopic.pushWorld(sn, [AvatarSynthesis.serialize()], String(TagManager.tagOf(AvatarSynthesis)));
        } catch (error) {
            this._logger.logError(`dye roll of sn=${sn} failed`, error);
        }
    }

    /**
     * an item used on another item, by the used item's class (ItemOnItemUse.variantOf): an emotion's required item is used and the
     * emotion learned (ItemUseAnnounce, OwnedEmotions, SystemMessage, UpsertItems); a teleport scroll is used (ItemUseAnnounce,
     * UpsertItems with one piece less; the client's own zone ask comes between them on the wire); on a coloured ample the used item and the ample are used and the
     * ChangeToEmptyAmpleInfo empty ample given (ItemUseAnnounce, DyeClearNotice, UpsertItems); a buff ticket on no item grants its
     * status effect (_pushBuffTicketUseAsync); an emotion already learned is learned again (upserted). An item not held, no variant
     * or no bag room = no answer
     * @param {string} sn @param {{usedItemUid: bigint, targetUid: bigint}} request
     */
    async pushItemOnItemUseAsync(sn, { usedItemUid, targetUid }) {
        const { DyeClearNotice, ItemUseAnnounce, OwnedEmotions, SystemMessage, UpsertItems } = TagManager;
        const { VARIANT } = ItemOnItemUse;
        const label = `item ${usedItemUid} used on ${targetUid}`;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- ${label} before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const used = ItemRows.fromRow(await this._itemRepo.selectHeldItemAsync(charId, usedItemUid));
            if (used === null) {
                this._logger.log(`world <- ${label}: the used item is not held -> no answer (sn=${sn})`);
                return;
            }
            const usedClass = used.val.item_class_key;
            const food = targetUid === ItemOnItemUse.NO_TARGET ? (await this._db3Repo.selectFoodsAsync()).find(row => row.item_class_key === usedClass) ?? null : null;
            if (food !== null) {
                await this._pushFoodUseAsync(sn, charId, used, food);
                return;
            }
            const target = targetUid === ItemOnItemUse.NO_TARGET ? null : ItemRows.fromRow(await this._itemRepo.selectHeldItemAsync(charId, targetUid));
            const emptyAmple = target === null ? null : ItemOnItemUse.emptyAmpleOf(await this._db3Repo.selectEmptyAmplesAsync(), target.val.item_class_key, target.val.is_bound === true);
            const emotions = await this._db3Repo.selectEmotionsAsync();
            const variant = ItemOnItemUse.variantOf(usedClass, emotions, emptyAmple, target !== null);
            if (variant === null) {
                this._logger.log(`world <- ${label}: ${usedClass} has no use on this target -> no answer (sn=${sn})`);
                return;
            }
            if (variant === VARIANT.BUFF_TICKET) {
                await this._pushBuffTicketUseAsync(sn, charId, used, BuffTicket.of(usedClass), label);
                return;
            }
            if (variant === VARIANT.DYE_RANDOM_EMPTY) {
                await this._pushDyeEmptyRandomAsync(sn, charId, used, label);
                return;
            }
            const announce = ItemUseAnnounce.serialize(usedClass);
            if (variant === VARIANT.TELEPORT) {
                const trans = await this._db.beginAsync();
                try {
                    await this._itemRepo.updateConsumedItemAsync(trans, usedItemUid, 1);
                    await trans.commitAsync();
                } catch (error) {
                    await trans.rollbackAsync();
                    throw error;
                }
                const usedRows = await this._rowsAfterOneUseAsync([used]);
                this._worldTopic.pushWorld(sn, [announce], String(TagManager.tagOf(ItemUseAnnounce)));
                this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, usedRows.rows), this._runtime.nowDotNetTicksText(), usedRows.usedUp)], String(TagManager.tagOf(UpsertItems)));
                return;
            }
            if (variant === VARIANT.OUTFIT_SLOT) {
                const slotNos = (await this._outfitSlotsAsync(charId)).map(slot => slot.slot);
                const newSlotNos = Array.from({ length: ItemOnItemUse.OUTFIT_SLOTS_PER_TICKET }, (_, index) => Math.max(0, ...slotNos) + 1 + index);
                const now = this._runtime.nowUnixMs();
                const trans = await this._db.beginAsync();
                try {
                    await this._itemRepo.updateConsumedItemAsync(trans, usedItemUid, 1);
                    for (const slotNo of newSlotNos) await this._charRepo.insertOutfitSlotIfMissingAsync(trans, charId, slotNo, OrderedOutfitSlots.UNNAMED, now);
                    await trans.commitAsync();
                } catch (error) {
                    await trans.rollbackAsync();
                    throw error;
                }
                this._logger.log(`world <- ${label}: ${usedClass} added outfit slot(s) ${newSlotNos.join(",")} (sn=${sn})`);
                const usedRows = await this._rowsAfterOneUseAsync([used]);
                this._worldTopic.pushWorld(sn, [announce], String(TagManager.tagOf(ItemUseAnnounce)));
                await this._pushOutfitSlotTableAsync(sn, charId);
                this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, usedRows.rows), this._runtime.nowDotNetTicksText(), usedRows.usedUp)], String(TagManager.tagOf(UpsertItems)));
                return;
            }
            if (variant === VARIANT.UNBIND) {
                const unbound = { ...target, val: { ...target.val, is_bound: false } };
                const trans = await this._db.beginAsync();
                try {
                    await this._itemRepo.updateConsumedItemAsync(trans, usedItemUid, 1);
                    await this._itemRepo.updateItemAsync(trans, ItemRows.toRow(unbound));
                    await trans.commitAsync();
                } catch (error) {
                    await trans.rollbackAsync();
                    throw error;
                }
                this._logger.log(`world <- ${label}: ${usedClass} unbound ${target.val.item_class_key} (sn=${sn})`);
                const usedRows = await this._rowsAfterOneUseAsync([used]);
                const targetRows = ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync([target.id]));
                this._worldTopic.pushWorld(sn, [announce], String(TagManager.tagOf(ItemUseAnnounce)));
                this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, [...targetRows, ...usedRows.rows]), this._runtime.nowDotNetTicksText(), usedRows.usedUp)], String(TagManager.tagOf(UpsertItems)));
                return;
            }
            if (variant === VARIANT.EMOTION) {
                const trans = await this._db.beginAsync();
                try {
                    await this._itemRepo.updateConsumedItemAsync(trans, usedItemUid, 1);
                    await this._charRepo.upsertEmotionActAsync(trans, charId, usedClass);
                    await trans.commitAsync();
                } catch (error) {
                    await trans.rollbackAsync();
                    throw error;
                }
                const { class_id: classId } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
                const emotionActItemClasses = (await this._charRepo.selectEmotionActsAsync(charId)).map(row => row.item_class_key);
                const furnitureItemClasses = (await this._charRepo.selectFurnitureItemClassesAsync(charId, ItemTab.charTab105.no)).map(row => row.item_class_key);
                const usedRows = await this._rowsAfterOneUseAsync([used]);
                this._worldTopic.pushWorld(sn, [announce], String(TagManager.tagOf(ItemUseAnnounce)));
                this._worldTopic.pushWorld(sn, [OwnedEmotions.serialize(classId, emotionActItemClasses, furnitureItemClasses, emotions, usedClass)], String(TagManager.tagOf(OwnedEmotions)));
                this._worldTopic.pushWorld(sn, [SystemMessage.serialize(ItemOnItemUse.EMOTION_LEARNED_KEY, [usedClass], SystemMessage.CHAT_KIND)], String(TagManager.tagOf(SystemMessage)));
                this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, usedRows.rows), this._runtime.nowDotNetTicksText(), usedRows.usedUp)], String(TagManager.tagOf(UpsertItems)));
                return;
            }
            const extractsUsed = ItemOnItemUse.DYE_CLEAR_EXTRACTS_PER_USE;
            if (used.val.quantity < extractsUsed) {
                this._logger.log(`world <- ${label}: ${used.val.quantity} ${usedClass} held, ${extractsUsed} needed -> no answer (sn=${sn})`);
                return;
            }
            const now = this._runtime.nowUnixMs();
            const emptyClass = emptyAmple.empty_ample_item_class;
            const plan = await this._planItemGrantAsync(charId, { itemClass: emptyClass, quantity: 1, isBound: target.val.is_bound === true, val: null }, now);
            if (plan === null) {
                this._logger.log(`world <- ${label}: no room for ${emptyClass} -> no answer (sn=${sn})`);
                return;
            }
            const trans = await this._db.beginAsync();
            let granted;
            try {
                await this._itemRepo.updateConsumedItemAsync(trans, usedItemUid, extractsUsed);
                await this._itemRepo.updateConsumedItemAsync(trans, targetUid, 1);
                granted = await this._writeItemGrantAsync(trans, charId, plan);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const usedRows = await this._rowsAfterUseAsync([[used, extractsUsed], [target, 1]]);
            this._worldTopic.pushWorld(sn, [announce], String(TagManager.tagOf(ItemUseAnnounce)));
            this._worldTopic.pushWorld(sn, [DyeClearNotice.serialize(ItemOnItemUse.DYE_CLEAR_KEY, [[usedClass, extractsUsed]], [[emptyClass, 1]])], String(TagManager.tagOf(DyeClearNotice)));
            this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, [...usedRows.rows, ...granted]), this._runtime.nowDotNetTicksText(), usedRows.usedUp)], String(TagManager.tagOf(UpsertItems)));
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /** a coupon shop's purchase limits asked: CouponShopLimits of the shop, a shop db3 does not have = no answer @param {string} sn @param {number} shopVersion */
    async pushCouponShopLimitsAsync(sn, shopVersion) {
        const CouponShopLimits = TagManager.CouponShopLimits;
        try {
            const charId = await this._pickedCharIdAsync(sn, "coupon shop limits");
            if (charId === null) return;
            const rows = (await this._db3Repo.selectCouponShopItemsAsync()).get(shopVersion);
            if (rows === undefined) {
                this._logger.log(`world <- coupon shop limits of shop ${shopVersion}, not in db3 -> no answer (sn=${sn})`);
                return;
            }
            const frame = CouponShopLimits.serialize(shopVersion, CouponShop.limitsOf(rows));
            this._worldTopic.pushWorld(sn, [frame], String(TagManager.tagOf(CouponShopLimits)));
        } catch (error) {
            this._logger.logError(`coupon shop limits of sn=${sn} failed`, error);
        }
    }

    /**
     * a coupon shop row bought count times: PriceItemCount x count of its price class paid, RewardItemCount x count of its reward
     * gained; ShopBuy, the shop's limits, the paying and gained rows. No such row, short of the price or no bag room = no answer
     * @param {string} sn @param {{ shopVersion: number, order: number, count: number }} request
     */
    async pushCouponShopBuyAsync(sn, { shopVersion, order, count }) {
        const { CouponShopLimits, ShopBuy, UpsertItems } = TagManager;
        const label = `coupon shop ${shopVersion} buy of ${order} x ${count}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const now = this._runtime.nowUnixMs();
            const rows = (await this._db3Repo.selectCouponShopItemsAsync()).get(shopVersion) ?? [];
            const row = rows.find(each => each.coupon_order === order) ?? null;
            const isLimited = row !== null && CouponShop.isLimited(row);
            // price = PriceItemCount x count; gained = RewardItemCount x count
            const price = row === null ? 0 : row.price_item_count * count;
            const gainedCount = row === null ? 0 : row.reward_item_count * count;
            const wornIds = new Set((await this._itemRepo.selectWornPartsAsync(charId)).map(part => String(part.item_id)));
            const held = ItemRows.fromRows(await this._itemRepo.selectHeldItemsAsync(charId)).filter(item => !wornIds.has(String(item.id)));
            const payments = row === null ? null : ItemTuning.paymentsOf(new Map([[row.price_item_class, price]]), held, []);
            const grants = row === null ? [] : GainedItems.grantsOf([{ itemKey: row.reward_item_key, quantity: gainedCount, isBound: false, colours: null, expiresAt: null }],
                await this._db3Repo.selectItemClassesAsync(), await this._db3Repo.selectEquipItemsAsync());
            const added = row === null || count < 1 ? null : await this._addCharItemsAsync(charId, grants, now);
            const refusal = row === null ? "no such row" : count < 1 ? "no count"
                : payments === null ? `short of ${price} ${row.price_item_class}` : added.refusal !== null ? added.refusal : null;
            if (refusal !== null) {
                this._logger.log(`world <- ${label}: ${refusal} -> no answer (sn=${sn})`);
                return;
            }
            let addedRows;
            const trans = await this._db.beginAsync();
            try {
                for (const { item, pieces } of payments) await this._itemRepo.updateConsumedItemAsync(trans, item.id, pieces);
                addedRows = await added.writeAsync(trans);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const paidRows = await this._rowsAfterUseAsync(payments.map(({ item, pieces }) => [item, pieces]));
            const remaining = isLimited ? row.restrict_count : null;
            this._worldTopic.pushWorld(sn, [ShopBuy.serialize(row.reward_item_key, gainedCount, row.price_item_class, price, order, remaining)], String(TagManager.tagOf(ShopBuy)));
            this._worldTopic.pushWorld(sn, [CouponShopLimits.serialize(shopVersion, CouponShop.limitsOf(rows))], String(TagManager.tagOf(CouponShopLimits)));
            this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, [...paidRows.rows, ...addedRows]), this._runtime.nowDotNetTicksText(), paidRows.usedUp)], String(TagManager.tagOf(UpsertItems)));
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * the interaction reward claim: the char's finished interaction (InteractionReward.rewardOf) pays its reward row's item and status
     * effect (Level 1 for its StatusEffectGroupInfo Duration) and sets the row's after emotion; StatBonuses of the effect, the reward
     * notice, the buffs, the interaction state, the item gained, its bag row, the stats, the avatar synthesis.
     * No finished interaction or no bag room = no answer
     * @param {string} sn
     */
    async pushInteractionRewardAsync(sn) {
        const { AvatarSynthesis, CharBuffs, CharStats, InteractionMission, ItemAcquired, StatBonuses, SystemMessage, UpsertItems } = TagManager;
        try {
            const charId = await this._pickedCharIdAsync(sn, "interaction reward claim");
            if (charId === null) return;
            const now = this._runtime.nowUnixMs();
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const interactions = await this._db3Repo.selectInteractionsAsync();
            const reward = InteractionReward.rewardOf(char, interactions, await this._db3Repo.selectInteractionEmotionsAsync(), await this._db3Repo.selectInteractionRewardsAsync());
            if (reward === null) {
                this._logger.log(`world <- interaction reward claim with no finished interaction (${char.interaction_id}, ${char.interaction_progress}) -> no answer (sn=${sn})`);
                return;
            }
            const effectLevel = InteractionReward.REWARD_EFFECT_LEVEL;
            const duration = (await this._db3Repo.selectStatusEffectDurationsAsync()).find(row => row.status_effect_key === reward.reward_status_effect_key && row.effect_level === effectLevel);
            if (duration === undefined) throw new Error(`StatusEffectGroupInfo has no ${reward.reward_status_effect_key} level ${effectLevel}`);
            const grant = await this._planItemGrantAsync(charId, { itemClass: reward.reward_item_class, quantity: reward.reward_item_count, isBound: false, val: null }, now);
            if (grant === null) {
                this._logger.log(`world <- interaction reward claim: no bag room for ${reward.reward_item_class} -> no answer (sn=${sn})`);
                return;
            }
            // ends = now + Duration seconds
            const endsAt = BigInt(now + duration.duration_sec * 1000);
            const claimed = InteractionReward.claimed(reward);
            let addedRows;
            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.updateCharInteractionAsync(trans, charId, claimed);
                await this._charRepo.upsertStatusEffectAsync(trans, charId, reward.reward_status_effect_key, effectLevel, endsAt);
                addedRows = await this._writeItemGrantAsync(trans, charId, grant);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const effectBonus = Object.fromEntries((await this._db3Repo.selectStatusEffectStatsAsync())
                .filter(row => row.status_effect_key === reward.reward_status_effect_key && row.effect_level === effectLevel && row.stat_limit === null)
                .map(row => [row.stat_key, row.stat_value]));
            const timedEffects = await this._charRepo.selectTimedEffectsAsync(charId, BigInt(now));
            const expeditionBuffLevel = await CharHandler.expeditionBuffLevelAsync(this._charRepo, this._db3Repo, charId);
            const { stats } = await this._statAnswers2Async(charId);
            this._worldTopic.pushWorld(sn, [StatBonuses.serialize(effectBonus)], String(TagManager.tagOf(StatBonuses)));
            this._worldTopic.pushWorld(sn, [SystemMessage.serialize(SystemMessage.INTERACTION_REWARD_SUCCESS, SystemMessage.NO_ARGS, SystemMessage.CHAT_KIND)], String(TagManager.tagOf(SystemMessage)));
            this._worldTopic.pushWorld(sn, [await this._charBuffsAsync(charId, char.char_name, CharBuffs.EXPEDITION_STORMWIND, timedEffects, now, expeditionBuffLevel)], String(TagManager.tagOf(CharBuffs)));
            this._worldTopic.pushWorld(sn, [InteractionMission.serialize({ ...char, ...claimed }, interactions, now, InteractionMission.FORM.UPDATE)], String(TagManager.tagOf(InteractionMission)));
            this._worldTopic.pushWorld(sn, [ItemAcquired.serialInteractionReward(TagManager.tagOf(ItemAcquired), { itemClass: reward.reward_item_class, count: reward.reward_item_count }, char.char_name)], String(TagManager.tagOf(ItemAcquired)));
            this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, addedRows), this._runtime.nowDotNetTicksText(), [])], String(TagManager.tagOf(UpsertItems)));
            this._worldTopic.pushWorld(sn, [CharStats.serialize(stats)], String(TagManager.tagOf(CharStats)));
            this._worldTopic.pushWorld(sn, [AvatarSynthesis.serialize()], String(TagManager.tagOf(AvatarSynthesis)));
        } catch (error) {
            this._logger.logError(`interaction reward claim of sn=${sn} failed`, error);
        }
    }

    /**
     * a food (db3 FoodInfo) used on no target: one piece used and its status effect on the char for DurationSec; ItemUseAnnounce, the
     * effect's stat_adder bonuses, the buffs, the item rows, the stats, the avatar synthesis
     * @param {string} sn @param {bigint} charId @param {object} used the held food item @param {FoodTable} food
     */
    async _pushFoodUseAsync(sn, charId, used, food) {
        const { AvatarSynthesis, CharBuffs, CharStats, ItemUseAnnounce, StatBonuses, UpsertItems } = TagManager;
        const now = this._runtime.nowUnixMs();
        // ends = now + DurationSec
        const endsAt = BigInt(now + food.duration_sec * 1000);
        const trans = await this._db.beginAsync();
        try {
            await this._itemRepo.updateConsumedItemAsync(trans, used.id, 1);
            await this._charRepo.upsertStatusEffectAsync(trans, charId, food.status_effect_key, food.effect_level, endsAt);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        const effectBonus = Object.fromEntries((await this._db3Repo.selectStatusEffectStatsAsync())
            .filter(row => row.status_effect_key === food.status_effect_key && row.effect_level === food.effect_level && row.stat_limit === null)
            .map(row => [row.stat_key, row.stat_value]));
        const { char_name: charName } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
        const timedEffects = await this._charRepo.selectTimedEffectsAsync(charId, BigInt(now));
        const expeditionBuffLevel = await CharHandler.expeditionBuffLevelAsync(this._charRepo, this._db3Repo, charId);
        const usedRows = await this._rowsAfterOneUseAsync([used]);
        const { stats } = await this._statAnswers2Async(charId);
        this._worldTopic.pushWorld(sn, [ItemUseAnnounce.serialize(used.val.item_class_key)], String(TagManager.tagOf(ItemUseAnnounce)));
        this._worldTopic.pushWorld(sn, [StatBonuses.serialize(effectBonus)], String(TagManager.tagOf(StatBonuses)));
        this._worldTopic.pushWorld(sn, [await this._charBuffsAsync(charId, charName, CharBuffs.EXPEDITION_STORMWIND, timedEffects, now, expeditionBuffLevel)], String(TagManager.tagOf(CharBuffs)));
        this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, usedRows.rows), this._runtime.nowDotNetTicksText(), usedRows.usedUp)], String(TagManager.tagOf(UpsertItems)));
        this._worldTopic.pushWorld(sn, [CharStats.serialize(stats)], String(TagManager.tagOf(CharStats)));
        this._worldTopic.pushWorld(sn, [AvatarSynthesis.serialize()], String(TagManager.tagOf(AvatarSynthesis)));
    }

    /**
     * a buff ticket used (BuffTicket): one piece used and the ticket's status effect on the char until its VALUE days from now, or from
     * the running effect's end (a second ticket extends it). The answers by the ticket's wave:
     * HOME_VIP: ItemUseAnnounce, QuestRecords x2, the VIP notice, CharMates, StatBonuses of the effect, CharBuffs, QuestRecords, CharRecord,
     *   OnTimeCommand, UpsertItems, CharStats, AvatarSynthesis;
     * HOME_VVIP: ItemUseAnnounce, QuestRecords, [CharMates, StatBonuses empty, CharBuffs] before the effect, QuestRecords, the VVIP notice,
     *   [CharMates, StatBonuses of the effect, CharBuffs] after it, QuestRecords, the revive give message, CharRecord, OnTimeCommand,
     *   UpsertItems, CharStats, AvatarSynthesis;
     * PLAIN: ItemUseAnnounce, CharBuffs, UpsertItems.
     * CharMates only for a char with mates. A ticket without VALUE days = no answer
     * @param {string} sn @param {bigint} charId @param {object} used the held ticket @param {{ statusEffectKey: string, effectLevel: number, wave: string }} ticket
     * @param {string} label
     */
    async _pushBuffTicketUseAsync(sn, charId, used, ticket, label) {
        const { AvatarSynthesis, CharBuffs, CharMates, CharRecord, CharStats, ItemUseAnnounce, NoticeBoardEntry, OnTimeCommand, QuestRecords, StatBonuses, SystemMessage, UpsertItems } = TagManager;
        const { WAVE } = BuffTicket;
        const usedClass = used.val.item_class_key;
        const days = BuffTicket.daysOf(used.val);
        if (days === null) {
            this._logger.log(`world <- ${label}: ${usedClass} has no VALUE days -> no answer (sn=${sn})`);
            return;
        }
        const now = this._runtime.nowUnixMs();
        const { char_name: charName } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
        const expeditionBuffLevel = await CharHandler.expeditionBuffLevelAsync(this._charRepo, this._db3Repo, charId);
        const timedEffectsBefore = await this._charRepo.selectTimedEffectsAsync(charId, BigInt(now));
        const pausingKey = BuffTicket.pausingKeyOf(ticket.statusEffectKey);
        const pausedKey = BuffTicket.pausedKeyOf(ticket.statusEffectKey);
        const linked = await this._charRepo.selectRunningStatusEffectsAsync(charId, [ticket.statusEffectKey, pausingKey, pausedKey].filter(key => key !== null), BigInt(now));
        const runningOf = key => (key === null ? undefined : linked.find(row => row.status_effect_key === key));
        const running = runningOf(ticket.statusEffectKey);
        const pausing = runningOf(pausingKey);
        const paused = runningOf(pausedKey);
        const expiresAt = BuffTicket.expiresAtOf(BigInt(now), running === undefined ? null : BigInt(running.expires_at), days, pausing === undefined ? null : BigInt(pausing.expires_at));
        // the paused effect stops counting while this one runs: its end moves by the days added = days * DAY_MS
        const pausedExpiresAt = paused === undefined ? null : BigInt(paused.expires_at) + BigInt(days * BuffTicket.DAY_MS);
        const otherAccountChars = [];
        if (ticket.wave === WAVE.HOME_VVIP) {
            for (const { id } of await this._charRepo.selectAccountCharIdsAsync(charId)) {
                const otherCharId = BigInt(id);
                if (otherCharId === charId) continue;
                const otherPaused = pausedKey === null ? undefined : (await this._charRepo.selectRunningStatusEffectsAsync(otherCharId, [pausedKey], BigInt(now)))[0];
                // the paused effect of every char of the account stops counting while the account effect runs: its end moves by days * DAY_MS
                otherAccountChars.push({ charId: otherCharId, pausedExpiresAt: otherPaused === undefined ? null : BigInt(otherPaused.expires_at) + BigInt(days * BuffTicket.DAY_MS), pausedLevel: otherPaused?.effect_level });
            }
        }
        const before = ticket.wave === WAVE.HOME_VVIP
            ? { mates: (await this._statAnswers2Async(charId)).mates, buffs: await this._charBuffsAsync(charId, charName, CharBuffs.EXPEDITION_STORMWIND, timedEffectsBefore, now, expeditionBuffLevel) }
            : null;
        const trans = await this._db.beginAsync();
        try {
            await this._itemRepo.updateConsumedItemAsync(trans, used.id, 1);
            await this._charRepo.upsertStatusEffectAsync(trans, charId, ticket.statusEffectKey, ticket.effectLevel, expiresAt);
            if (pausedExpiresAt !== null) await this._charRepo.upsertStatusEffectAsync(trans, charId, pausedKey, paused.effect_level, pausedExpiresAt);
            for (const other of otherAccountChars) {
                await this._charRepo.upsertStatusEffectAsync(trans, other.charId, ticket.statusEffectKey, ticket.effectLevel, expiresAt);
                if (other.pausedExpiresAt !== null) await this._charRepo.upsertStatusEffectAsync(trans, other.charId, pausedKey, other.pausedLevel, other.pausedExpiresAt);
            }
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        this._logger.log(`world <- ${label}: ${usedClass} grants ${ticket.statusEffectKey} level ${ticket.effectLevel} until ${expiresAt} (${days} day(s)${running === undefined ? "" : ", extended"}) (sn=${sn})`);
        if (ticket.wave === WAVE.HOME_VVIP) this._logger.log(`rule: buff ticket ${usedClass} sets ${ticket.statusEffectKey} at level ${ticket.effectLevel} on every char of the account (${otherAccountChars.length} more), each one's ${pausedKey} paused`);
        else this._logger.log(`guessed: buff ticket ${usedClass} sets ${ticket.statusEffectKey} at level ${ticket.effectLevel} on the using char only`);
        if (pausing !== undefined) this._logger.log(`rule: ${ticket.statusEffectKey} is paused while ${pausingKey} runs: its ${days} day(s) start at ${pausing.expires_at}`);
        if (pausedExpiresAt !== null) this._logger.log(`rule: ${pausedKey} is paused while ${ticket.statusEffectKey} runs: its end moves to ${pausedExpiresAt}`);
        const usedRows = await this._rowsAfterOneUseAsync([used]);
        const timedEffects = await this._charRepo.selectTimedEffectsAsync(charId, BigInt(now));
        const buffs = await this._charBuffsAsync(charId, charName, CharBuffs.EXPEDITION_STORMWIND, timedEffects, now, expeditionBuffLevel);
        const push = (Tag, frame) => this._worldTopic.pushWorld(sn, [frame], String(TagManager.tagOf(Tag)));
        const announce = ItemUseAnnounce.serialize(usedClass);
        const upsertItems = UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, usedRows.rows), this._runtime.nowDotNetTicksText(), usedRows.usedUp);
        if (ticket.wave === WAVE.PLAIN) {
            push(ItemUseAnnounce, announce);
            push(CharBuffs, buffs);
            push(UpsertItems, upsertItems);
            return;
        }
        this._logger.log(`guessed: buff ticket ${usedClass} sends the first-activation notice on every use`);
        const effectBonus = Object.fromEntries((await this._db3Repo.selectStatusEffectStatsAsync())
            .filter(row => row.status_effect_key === ticket.statusEffectKey && row.effect_level === ticket.effectLevel && row.stat_limit === null)
            .map(row => [row.stat_key, row.stat_value]));
        const { stats, mates } = await this._statAnswers2Async(charId);
        const questRecords = await this._buffTicketQuestRecordsAsync(charId, now);
        const charRecord = await CharHandler.charRecordAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, CharRecord.NO_REQUEST, now, 0);
        push(ItemUseAnnounce, announce);
        if (ticket.wave === WAVE.HOME_VIP) {
            push(QuestRecords, questRecords);
            push(QuestRecords, questRecords);
            push(NoticeBoardEntry, NoticeBoardEntry.serialHomeCafeVipFirst(TagManager.tagOf(NoticeBoardEntry)));
            if (mates !== null) push(CharMates, mates);
            push(StatBonuses, StatBonuses.serialize(effectBonus));
            push(CharBuffs, buffs);
            push(QuestRecords, questRecords);
        } else {
            push(QuestRecords, questRecords);
            if (before.mates !== null) push(CharMates, before.mates);
            push(StatBonuses, StatBonuses.serialize(StatBonuses.NO_BONUS));
            push(CharBuffs, before.buffs);
            push(QuestRecords, questRecords);
            push(NoticeBoardEntry, NoticeBoardEntry.serialHomeCafeVvipFirst(TagManager.tagOf(NoticeBoardEntry)));
            if (mates !== null) push(CharMates, mates);
            push(StatBonuses, StatBonuses.serialize(effectBonus));
            push(CharBuffs, buffs);
            push(QuestRecords, questRecords);
            this._logger.log(`guessed: buff ticket ${usedClass} sends the revive give message (${SystemMessage.HOME_VVIP_REVIVE_GIVE_ARGS.join(",")}); the revives themselves come from the VVIP grant system`);
            push(SystemMessage, SystemMessage.serialize(SystemMessage.DAILY_ITEM_GIVE, SystemMessage.HOME_VVIP_REVIVE_GIVE_ARGS, SystemMessage.CHAT_KIND));
        }
        push(CharRecord, charRecord);
        push(OnTimeCommand, OnTimeCommand.serialize());
        push(UpsertItems, upsertItems);
        push(CharStats, CharStats.serialize(stats));
        push(AvatarSynthesis, AvatarSynthesis.serialize());
    }

    // the char's quest records, as the world load builds them
    async _buffTicketQuestRecordsAsync(charId, now) {
        const QuestRecords = TagManager.QuestRecords;
        const quests = await PartyHandler.questRecordsAsync(this._charRepo, this._activityRepo, this._db3Repo, charId, now);
        return QuestRecords.serialize(quests, await this._charRepo.selectQuestDifficultiesAsync(charId), await this._charRepo.selectQuestCountersAsync(charId),
            CoreQuests.todayQuestKeys(await this._db3Repo.selectQuestsAsync(), now), now, QuestRecords.COUNT_NEWBIE_BUFFS, await this._charRepo.selectCharQuestGoalsAsync(charId));
    }

    /**
     * a storage expansion item used, one piece, on a storage tab: the tab opened, then the item deducted (its upsert), then the
     * storage tab state of the char's tabs. A ticket the char does not hold = an error logged, no tab opened, no answer; a tab with
     * no grid = no answer
     * @param {string} sn
     * @param {{ itemId: bigint, tabNo: number }} request
     */
    async pushStorageExpansionUseAsync(sn, { itemId, tabNo }) {
        const StorageTabState = TagManager.StorageTabState;
        const UpsertItems = TagManager.UpsertItems;
        const label = `storage expansion use of item ${itemId} on tab ${tabNo}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            if (ItemTab.gridRowsOf(tabNo).length === 0) {
                this._logger.log(`world <- ${label} refused: no such storage tab -> no answer (sn=${sn})`);
                return;
            }
            const used = ItemRows.fromRow(await this._itemRepo.selectHeldItemAsync(charId, itemId));
            if (used === null) {
                this._logger.logError(`world <- ${label} refused: char ${charId} holds no such ticket -> no tab opened, no answer (sn=${sn})`);
                return;
            }
            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.insertMissingCharItemTabsAsync(trans, charId, [{ tab_no: tabNo, expires_at: null }]);
                await this._itemRepo.updateConsumedItemAsync(trans, itemId, 1);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const usedRows = await this._rowsAfterOneUseAsync([used]);
            this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, usedRows.rows), this._runtime.nowDotNetTicksText(), usedRows.usedUp)], String(TagManager.tagOf(UpsertItems)));
            const itemTabs = await this._itemRepo.selectCharItemTabsAsync(charId);
            this._worldTopic.pushWorld(sn, [StorageTabState.serialize(itemTabs)], String(TagManager.tagOf(StorageTabState)));
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * a gloss item used from the dress room: the slider value written into the base body's face or body shininess (by the item's
     * class; a worn body shape item carrying its own value takes it too), one piece used; then 878 the look, 1065 the gloss, 792
     * success. Not held, or not a gloss item = an error logged, no answer
     * @param {string} sn
     * @param {{ itemId: bigint, shininessSliderDef: number, shininessSliderValue: number }} request
     */
    async pushGlossApplyAsync(sn, { itemId, shininessSliderDef, shininessSliderValue }) {
        const CharLook = TagManager.CharLook;
        const UpsertItems = TagManager.UpsertItems;
        const ItemActionToast = TagManager.ItemActionToast;
        const label = `gloss apply of item ${itemId} slider ${shininessSliderDef}=${shininessSliderValue}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const gloss = ItemRows.fromRow(await this._itemRepo.selectHeldItemAsync(charId, itemId));
            if (gloss === null) {
                this._logger.logError(`world <- ${label} refused: char ${charId} holds no such item -> no answer (sn=${sn})`);
                return;
            }
            const shininessKey = GlossItem.shininessKeyOf(gloss.val.item_class_key);
            if (shininessKey === null) {
                this._logger.logError(`world <- ${label} refused: ${gloss.val.item_class_key} is not a gloss item -> no answer (sn=${sn})`);
                return;
            }
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAppearanceAsync(charId));
            const bodyIds = [char.base_body_item_id, char.body_item_id].filter((id, index, ids) => id !== null && ids.indexOf(id) === index);
            const bodies = ItemRows.fromRows(await this._itemRepo.selectItemsAsync(bodyIds))
                .filter(body => body.id === char.base_body_item_id || body.val[shininessKey] !== undefined);
            const trans = await this._db.beginAsync();
            try {
                for (const body of bodies) await this._itemRepo.updateItemAsync(trans, ItemRows.toRow({ ...body, val: { ...body.val, [shininessKey]: shininessSliderValue } }));
                await this._itemRepo.updateConsumedItemAsync(trans, itemId, 1);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._logger.log(`world <- ${label}: ${shininessKey} -> ${shininessSliderValue} (sn=${sn})`);
            const lookItems = ItemRows.fromRows(await this._itemRepo.selectItemsAsync(CharLookModel.itemIds(char)));
            const usedRows = await this._rowsAfterOneUseAsync([gloss]);
            this._worldTopic.pushWorld(sn, [CharLook.serialize(char, lookItems, await this._weaponEffectBasisAsync(charId), await this._crystalStateAsync(charId))], String(TagManager.tagOf(CharLook)));
            this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, usedRows.rows), this._runtime.nowDotNetTicksText(), usedRows.usedUp)], String(TagManager.tagOf(UpsertItems)));
            this._worldTopic.pushWorld(sn, [ItemActionToast.serialize(ItemActionToast.SUCCESS)], String(TagManager.tagOf(ItemActionToast)));
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * a pattern item used: its PatternInfo pattern registered to the char, one piece used; then 1246 the pattern, 1239 the
     * PatternCollectionRecipe groups it counts in, 1065 the item. Not held, not a pattern item, or a pattern the char already
     * owns = an error logged, no answer
     * @param {string} sn
     * @param {{ itemId: bigint }} request
     */
    async pushPatternItemUseAsync(sn, { itemId }) {
        const PatternRegistered = TagManager.PatternRegistered;
        const PatternCollectionGroups = TagManager.PatternCollectionGroups;
        const UpsertItems = TagManager.UpsertItems;
        const label = `pattern item use of item ${itemId}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const item = ItemRows.fromRow(await this._itemRepo.selectHeldItemAsync(charId, itemId));
            if (item === null) {
                this._logger.logError(`world <- ${label} refused: char ${charId} holds no such item -> no answer (sn=${sn})`);
                return;
            }
            const pattern = (await this._db3Repo.selectPatternItemsAsync()).find(row => row.item_class_key === item.val.item_class_key);
            if (pattern === undefined) {
                this._logger.logError(`world <- ${label} refused: ${item.val.item_class_key} is not a pattern item -> no answer (sn=${sn})`);
                return;
            }
            const owned = await this._charRepo.selectCharPatternsAsync(charId);
            if (owned.some(row => row.pattern_id === pattern.pattern_id)) {
                this._logger.logError(`world <- ${label} refused: pattern ${pattern.pattern_id} already owned -> no answer (sn=${sn})`);
                return;
            }
            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.insertMissingCharPatternsAsync(trans, charId, [{ pattern_id: pattern.pattern_id, favorite_slot_idx: null }]);
                await this._itemRepo.updateConsumedItemAsync(trans, itemId, 1);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._logger.log(`world <- ${label}: ${item.val.item_class_key} -> pattern ${pattern.pattern_id} groups [${pattern.group_ids.join(",")}] (sn=${sn})`);
            const usedRows = await this._rowsAfterOneUseAsync([item]);
            this._worldTopic.pushWorld(sn, [PatternRegistered.serialize(pattern.pattern_id)], String(TagManager.tagOf(PatternRegistered)));
            this._worldTopic.pushWorld(sn, [PatternCollectionGroups.serialize(pattern.group_ids)], String(TagManager.tagOf(PatternCollectionGroups)));
            this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, usedRows.rows), this._runtime.nowDotNetTicksText(), usedRows.usedUp)], String(TagManager.tagOf(UpsertItems)));
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * an ornament crystal worn from the character window: the char's ornament_items all unequipped, then the crystal of that
     * OrnamentAcquireInfo index equipped (an index with no row = none worn); then 815 to the village and 878 to the wearer, as a look change. A crystal
     * the char has no ornament_items row of = an error logged, nothing written, no answer
     * @param {string} sn
     * @param {{ ornamentIndex: number }} request
     */
    async pushOrnamentWearAsync(sn, { ornamentIndex }) {
        const CharLook = TagManager.CharLook;
        const label = `ornament wear ${ornamentIndex}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const ornament = (await this._db3Repo.selectOrnamentItemsAsync()).find(row => row.ornament_index === ornamentIndex);
            let itemId = null;
            if (ornament !== undefined) {
                const crystals = await this._itemRepo.selectOrnamentItemsOfClassAsync(charId, ornament.item_class_key);
                if (crystals.length === 0) {
                    this._logger.logError(`world <- ${label} refused: char ${charId} has no ${ornament.item_class_key} -> no answer (sn=${sn})`);
                    return;
                }
                itemId = crystals[0].item_id;
            }
            const trans = await this._db.beginAsync();
            try {
                await this._itemRepo.updateOrnamentItemsUnequippedAsync(trans, charId);
                if (itemId !== null) await this._itemRepo.updateOrnamentItemEquippedAsync(trans, itemId);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._logger.log(`world <- ${label}: ${ornament === undefined ? "none worn" : `${ornament.item_class_key} (item ${itemId}) worn`} (sn=${sn})`);
            await this._pushVillageLook2Async(this._worldTopic.session(sn), charId);
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAppearanceAsync(charId));
            const lookItems = ItemRows.fromRows(await this._itemRepo.selectItemsAsync(CharLookModel.itemIds(char)));
            this._worldTopic.pushWorld(sn, [CharLook.serialize(char, lookItems, await this._weaponEffectBasisAsync(charId), await this._crystalStateAsync(charId))], String(TagManager.tagOf(CharLook)));
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    // items after one piece of each was used: the rows of those left, the ids of those used up
    async _rowsAfterOneUseAsync(items) {
        return await this._rowsAfterUseAsync(items.map(item => [item, 1]));
    }

    // items after [item, pieces] were used: the rows of those left (the account gold stays at 0), the ids of those used up
    async _rowsAfterUseAsync(uses) {
        const usedUp = uses.filter(([item, pieces]) => item.val.quantity <= pieces && AccountGold.isDeletedAtZero(item)).map(([item]) => item.id);
        const leftIds = uses.filter(([item, pieces]) => item.val.quantity > pieces || !AccountGold.isDeletedAtZero(item)).map(([item]) => item.id);
        return { rows: leftIds.length === 0 ? [] : ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync(leftIds)), usedUp };
    }

    /**
     * an exchange search: the listings of what was asked (ExchangeReflect.listingsOf), kept in the session until the next search, and
     * the dyes asked without a word at the unspecified colour (DyeColourOffers); one BoardSearchResults with the request id echoed
     * (no listing = the nothing-found form)
     * @param {string} sn @param {{ categories: string[], word: string, requestId: number, mode: number, filters: {key: string, value: string}[] }} request
     */
    async pushBoardSearchAsync(sn, request) {
        const BoardSearchResults = TagManager.BoardSearchResults;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- board search before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const items = await this._db3Repo.selectItemClassesAsync();
            const dyeCategories = request.word === "" ? request.categories.filter(category => DyeColourOffers.isDyeClass(category)) : [];
            const dyeListings = DyeColourOffers.searchListingsOf({ categories: dyeCategories, items, colour: DyeColourOffers.UNSPECIFIED_COLOUR });
            const listings = ExchangeReflect.listingsOf({
                categories: request.categories.filter(category => !DyeColourOffers.isDyeClass(category)), word: request.word, items, enchants: await this._db3Repo.selectEnchantsAsync(),
                nowMs: this._runtime.nowUnixMs(), firstListingId: session.nextExchangeListingId,
                colourRules: { defaultColourByClass: await this._db3Repo.selectBaseLookColorByClassAsync(), equipInfosByClass: await this._db3Repo.selectEquipItemInfosByClassAsync(), materialClasses: await this._db3Repo.selectMaterialItemClassesAsync() },
            });
            session.exchangeListings = new Map(listings.map(listing => [String(listing.listingId), listing]));
            session.nextExchangeListingId += BigInt(listings.length);
            this._logger.log(`world <- exchange search ${request.categories.join(",")} "${request.word}" -> ${listings.length} listing(s), ${dyeListings.length} dye listing(s) (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [BoardSearchResults.serialize([...listings, ...dyeListings], request.requestId)], String(TagManager.tagOf(BoardSearchResults)));
        } catch (error) {
            this._logger.logError(`board search of sn=${sn} failed`, error);
        }
    }

    /** @param {string} sn @param {{ categories: string[], requestId: number, colour: number }} request */
    async pushDyeColourSearchAsync(sn, { categories, requestId, colour }) {
        const BoardSearchResults = TagManager.BoardSearchResults;
        const label = `dye colour search ${categories.join(",")} colour ${colour}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const listings = DyeColourOffers.searchListingsOf({ categories, items: await this._db3Repo.selectItemClassesAsync(), colour });
            this._logger.log(`world <- ${label} -> ${listings.length} listing(s) (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [BoardSearchResults.serialize(listings, requestId)], String(TagManager.tagOf(BoardSearchResults)));
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /** @param {string} sn @param {{ unknownList1: number[], colours: number[] }} request */
    async pushDyeOfferLookupAsync(sn, { colours }) {
        const DyeOfferRecords = TagManager.DyeOfferRecords;
        const label = `dye offer lookup ${colours.join(",")}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const items = await this._db3Repo.selectItemClassesAsync();
            const offers = colours.map((colour, askedSlot) => DyeColourOffers.buyWindowOfferOf(items, colour, askedSlot)).filter(offer => offer !== null);
            this._logger.log(`world <- ${label} -> ${offers.length} offer(s) (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [DyeOfferRecords.serialize(offers)], String(TagManager.tagOf(DyeOfferRecords)));
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /** @param {string} sn @param {{ listingId: bigint }} request */
    async pushDyeBuyAsync(sn, { listingId }) {
        const { DyeBuyAck, SystemMessage, TirCoinBalances, UpsertItems } = TagManager;
        const label = `dye buy ${listingId}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const items = await this._db3Repo.selectItemClassesAsync();
            const offer = DyeColourOffers.offerOf(listingId, items);
            if (offer === null) {
                this._logger.log(`world <- ${label}: no such offer -> no answer (sn=${sn})`);
                return;
            }
            const held = ItemRows.fromRows(await this._itemRepo.selectHeldItemsAsync(charId));
            const gold = ShopTrade.goldOf(held);
            if (gold.val.quantity < offer.unitPrice) {
                this._logger.log(`world <- ${label}: ${gold.val.quantity} gold, ${offer.unitPrice} needed -> no answer (sn=${sn})`);
                return;
            }
            const [made] = GainedItems.grantsOf([GainedItems.plain({ itemClass: offer.itemClass, quantity: DyeColourOffers.DYES_BOUGHT, isBound: DyeColourOffers.IS_BOUGHT_DYE_BOUND })], items, await this._db3Repo.selectEquipItemsAsync());
            const dye = { ...made, val: { ...made.val, ...DyeColourOffers.boughtDyeValOf(offer.colour) } };
            const heldAfter = held.map(item => (item.id === gold.id ? { ...item, val: { ...item.val, quantity: item.val.quantity - offer.unitPrice } } : item)).filter(item => item.val.quantity > 0 || !AccountGold.isDeletedAtZero(item));
            const { class_id: classId } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const added = await ItemHandler.addCharItemsAsync(this._itemRepo, { charId, classId, now: BigInt(this._runtime.nowUnixMs()), heldAfter }, [dye]);
            if (added.refusal !== null) {
                this._logger.log(`world <- ${label}: no bag room -> no answer (sn=${sn})`);
                return;
            }
            let given;
            const trans = await this._db.beginAsync();
            try {
                await this._itemRepo.updateConsumedItemAsync(trans, gold.id, offer.unitPrice);
                given = await added.writeAsync(trans);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const goldRows = await this._rowsAfterUseAsync([[gold, offer.unitPrice]]);
            this._logger.log(`world <- ${label}: ${offer.itemClass} colour ${offer.colour} for ${offer.unitPrice} gold (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [
                SystemMessage.serialize(ExchangeReflect.BUY_MESSAGE_KEY, [DyeColourOffers.boughtDescriptorOf(offer), String(DyeColourOffers.DYES_BOUGHT)], SystemMessage.CHAT_KIND),
                DyeBuyAck.serialize(listingId),
                TirCoinBalances.serialize(),
                UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, [...goldRows.rows, ...given]), this._runtime.nowDotNetTicksText(), goldRows.usedUp),
            ]);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * the enhance of a held or worn item one level up, read before any write: the item, its EquipItemInfo row and enhance type, whether
     * the type is an accessory's, the db3 recipe of level + 1 and what the placed stacks pay for it (ItemEnhance.materialUsesOf)
     * @param {bigint} charId @param {{ targetUid: bigint, materials: { uid: bigint, pieces: number }[] }} request
     */
    async _enhancePlanAsync(charId, { targetUid, materials }) {
        const held = ItemRows.fromRows(await this._itemRepo.selectHeldItemsAsync(charId));
        const worn = await this._itemRepo.selectWornPartsAsync(charId);
        const isWorn = worn.some(part => part.item_id === targetUid);
        const target = held.find(item => item.id === targetUid) ?? (isWorn ? ItemRows.fromRows(await this._itemRepo.selectItemsAsync([targetUid]))[0] ?? null : null);
        if (target === null) return { refusal: ItemEnhance.FAIL.INVALID_MATERIAL, held, target: null };
        const equip = (await this._db3Repo.selectEquipItemsAsync()).find(row => row.item_class_key === target.val.item_class_key) ?? null;
        const typeKey = equip?.enhance_type_key ?? null;
        if (typeKey === null) return { refusal: ItemEnhance.FAIL.NO_ENHANCE_INFO, held, target };
        const isAccessory = (await this._db3Repo.selectAccessoryEnhanceTypesAsync()).some(row => row.enhance_type === typeKey);
        const recipe = ItemEnhance.recipeOf(await this._db3Repo.selectEnhanceRecipesAsync(), typeKey, ItemEnhance.levelOf(target.val) + 1);
        const paid = ItemEnhance.materialUsesOf(recipe, await this._db3Repo.selectReplaceableMaterialsAsync(), materials, held);
        const bonusRows = recipe?.fail_bonus_type ? (await this._db3Repo.selectEnhanceFailureBonusCountsAsync()).get(recipe.fail_bonus_type) ?? 0 : 0;
        return { refusal: paid.refusal ?? null, held, target, isWorn, equip, typeKey, isAccessory, recipe, uses: paid.uses ?? [], bonusRows };
    }

    /**
     * an enhance preview of the dialog: the item's next recipe checked against the placed stacks; EnhancePreview (equipment) /
     * AccessoryEnhancePreview with the request counter echoed, or EnhanceRefusal with the fail key
     * @param {string} sn @param {{ requestSeq: number, targetUid: bigint, materials: { uid: bigint, pieces: number }[] }} request
     * @param {boolean} isAccessoryAsk true = the accessory dialog's ask
     */
    async pushEnhancePreviewAsync(sn, request, isAccessoryAsk) {
        const { AccessoryEnhancePreview, EnhancePreview, EnhanceRefusal } = TagManager;
        const label = `enhance preview ${request.requestSeq} of ${request.targetUid}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const plan = await this._enhancePlanAsync(charId, request);
            if (plan.refusal !== null) {
                this._logger.log(`world <- ${label}: ${plan.refusal} (sn=${sn})`);
                this._worldTopic.pushWorld(sn, [EnhanceRefusal.serialize(plan.refusal)]);
                return;
            }
            this._worldTopic.pushWorld(sn, [isAccessoryAsk
                ? AccessoryEnhancePreview.serialize(request.requestSeq, ItemEnhance.FAILURES, plan.bonusRows)
                : EnhancePreview.serialize(request.requestSeq, ItemEnhance.FAILURES, plan.bonusRows, ItemEnhance.SUCCESS_RATIO)]);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * an enhance commit, always a success: the recipe's materials, gold and AP taken, the item one level up (ItemEnhance.enhancedVal).
     * Equipment: UpsertItems (the paying stacks, the item), EnhanceResult. Accessory: ActionPoints when AP was taken, UpsertItems (gold, the paying stacks, the item),
     * and for a worn item the worn-gear refresh with 279 between the look and the stats (890, [321], 658, 878, 279, [423], 1067, 491).
     * A refused plan, too little gold or AP = no answer
     * @param {string} sn @param {{ targetUid: bigint, materials: { uid: bigint, pieces: number }[] }} request
     */
    async pushEnhanceAsync(sn, request) {
        const { AccessoryEnhanceResult, AvatarSynthesis, CharLook, CharStats, EnhanceResult, QuickSlotRefresh, StatRankScore, UpsertItems, WornItems } = TagManager;
        const label = `enhance of ${request.targetUid}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const session = this._worldTopic.session(sn);
            const plan = await this._enhancePlanAsync(charId, request);
            if (plan.refusal !== null) {
                this._logger.log(`world <- ${label}: ${plan.refusal} -> no answer (sn=${sn})`);
                return;
            }
            const { recipe, target } = plan;
            const gold = ShopTrade.goldOf(plan.held);
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            if (recipe.gold > gold.val.quantity || recipe.ap > char.ap) {
                this._logger.log(`world <- ${label}: ${recipe.gold} gold / ${recipe.ap} AP needed -> no answer (sn=${sn})`);
                return;
            }
            const enhanced = { ...target, val: ItemEnhance.enhancedVal(target.val, plan.equip.max_durability, plan.typeKey, await this._db3Repo.selectEnhanceStatsAsync()) };
            const keyBefore = ItemAttributes.text(target.val, target.category, char.class_id);
            const keyAfter = ItemAttributes.text(enhanced.val, enhanced.category, char.class_id);
            const goldUse = recipe.gold > 0 ? [[gold, recipe.gold]] : [];
            const before = plan.isWorn ? await this._statAnswers2Async(charId) : null;
            const trans = await this._db.beginAsync();
            try {
                for (const use of plan.uses) await this._itemRepo.updateConsumedItemAsync(trans, use.item.id, use.pieces);
                if (recipe.gold > 0) await this._itemRepo.updateConsumedItemAsync(trans, gold.id, recipe.gold);
                if (recipe.ap > 0) await this._charRepo.updateCharApAsync(trans, charId, char.ap - recipe.ap);
                await this._itemRepo.updateItemAsync(trans, ItemRows.toRow(enhanced));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._logger.log(`world <- ${label}: ${keyBefore} -> ${keyAfter} (sn=${sn})`);
            const paidRows = await this._rowsAfterUseAsync([...goldUse, ...plan.uses.map(use => [use.item, use.pieces])]);
            const targetRows = ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync([target.id]));
            const items = UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, [...paidRows.rows, ...targetRows]), this._runtime.nowDotNetTicksText(), paidRows.usedUp);
            const result = plan.isAccessory ? AccessoryEnhanceResult.serialize(target.id, keyBefore, keyAfter) : EnhanceResult.serialize(target.id, keyBefore, keyAfter);
            if (recipe.ap > 0) await this._pushActionPointsAsync(sn, charId);
            if (!plan.isWorn) {
                this._worldTopic.pushWorld(sn, [items, result]);
                return;
            }
            const worn = await this._itemRepo.selectWornPartsAsync(charId);
            const setItems = await this._itemRepo.selectSetItemsAsync(charId);
            const lookChar = CharacterRows.fromRow(await this._charRepo.selectCharAppearanceAsync(charId));
            const look = CharLook.serialize(lookChar, ItemRows.fromRows(await this._itemRepo.selectItemsAsync(CharLookModel.itemIds(lookChar))), await this._weaponEffectBasisAsync(charId), await this._crystalStateAsync(charId));
            const { quick_slots: quickSlots } = CharacterRows.fromRow(await this._charRepo.selectQuickSlotsAsync(charId));
            const after = await this._statAnswers2Async(charId);
            this._statRankings[StatRanking.statTypeOf(after.classId)].update(charId, after.score);
            this._worldTopic.pushWorld(sn, [
                items,
                WornItems.serialize(worn, session.equipmentSetState.listed2(setItems)),
                ...(after.mates !== null && !after.mates.equals(before.mates) ? [after.mates] : []),
                QuickSlotRefresh.serialize(QuickSlots.bar(quickSlots)),
                look,
                result,
                ...(after.score !== before.score ? [StatRankScore.serialize(after.score)] : []),
                CharStats.serialize(after.stats),
                AvatarSynthesis.serialize(),
            ]);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /** the target of a gear tuning, held or worn: the item, whether it is worn, the char's held rows @param {bigint} charId @param {bigint} targetUid */
    async _gearTuningTargetAsync(charId, targetUid) {
        const held = ItemRows.fromRows(await this._itemRepo.selectHeldItemsAsync(charId));
        const isWorn = (await this._itemRepo.selectWornPartsAsync(charId)).some(part => part.item_id === targetUid);
        const target = held.find(item => item.id === targetUid) ?? (isWorn ? ItemRows.fromRows(await this._itemRepo.selectItemsAsync([targetUid]))[0] ?? null : null);
        return { held, target, isWorn };
    }

    /**
     * the worn-gear refresh after a worn item changed (stats read before the change = before): 890 the worn items, 321 the mates when
     * they changed, 658 the quick slots, 878 the look, 423 the stat rank score when it changed, 1067 the stats, 491
     * @param {string} sn @param {bigint} charId @param {{ score: number, mates: Buffer | null }} before
     */
    /** the worn-gear refresh in its order: 890 [321] 658 878 [423] 1067 491 */
    async _wornGearRefreshFramesAsync(sn, charId, before) {
        const refresh = await this._wornGearRefreshAsync(sn, charId, before);
        return [refresh.wornItems, ...refresh.mates, refresh.quickSlots, refresh.look, ...refresh.rankScore, refresh.stats, refresh.synthesis];
    }

    async _wornGearRefreshAsync(sn, charId, before) {
        const { AvatarSynthesis, CharLook, CharStats, QuickSlotRefresh, StatRankScore, WornItems } = TagManager;
        const session = this._worldTopic.session(sn);
        const worn = await this._itemRepo.selectWornPartsAsync(charId);
        const setItems = await this._itemRepo.selectSetItemsAsync(charId);
        const lookChar = CharacterRows.fromRow(await this._charRepo.selectCharAppearanceAsync(charId));
        const look = CharLook.serialize(lookChar, ItemRows.fromRows(await this._itemRepo.selectItemsAsync(CharLookModel.itemIds(lookChar))), await this._weaponEffectBasisAsync(charId), await this._crystalStateAsync(charId));
        const { quick_slots: quickSlots } = CharacterRows.fromRow(await this._charRepo.selectQuickSlotsAsync(charId));
        const after = await this._statAnswers2Async(charId);
        this._statRankings[StatRanking.statTypeOf(after.classId)].update(charId, after.score);
        return {
            wornItems: WornItems.serialize(worn, session.equipmentSetState.listed2(setItems)),
            mates: after.mates !== null && !after.mates.equals(before.mates) ? [after.mates] : [],
            quickSlots: QuickSlotRefresh.serialize(QuickSlots.bar(quickSlots)),
            look,
            rankScore: after.score !== before.score ? [StatRankScore.serialize(after.score)] : [],
            stats: CharStats.serialize(after.stats),
            synthesis: AvatarSynthesis.serialize(),
        };
    }

    /**
     * an enchant commit (DoEnchant), always a success: the scroll's line (its EnchantClass as the scroll names it) written into the
     * target's prefix or suffix slot, the scroll used. 779, 1065 (the scroll, the target), for a worn target 890 [321] 658 878, then
     * 1116 1600, for a worn target [423] 1067 491. Another action (the elixir pass), a missing item, a scroll without a line or a
     * closed slot = no answer
     * @param {string} sn @param {{ targetUid: bigint, scrollUid: bigint, runeUid: bigint, action: string, slotIndex: number }} request
     */
    async pushEnchantAsync(sn, request) {
        const { EnchantResult, UpsertItems } = TagManager;
        const label = `enchant ${request.action} of ${request.targetUid} slot ${request.slotIndex} with ${request.scrollUid}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            if (request.action !== GearTuningRequests.DO_ENCHANT) {
                this._logger.log(`world <- ${label}: not a commit -> no answer (sn=${sn})`);
                return;
            }
            const { held, target, isWorn } = await this._gearTuningTargetAsync(charId, request.targetUid);
            const scroll = held.find(item => item.id === request.scrollUid) ?? null;
            const line = scroll === null ? null : ItemEnchant.lineOfScroll(scroll.val);
            const refusal = target === null ? "no such target" : scroll === null ? "no such scroll" : line === null ? "the scroll carries no line"
                : !ItemEnchant.isSlotOpen(target.val, line.side, request.slotIndex) ? "the slot is not open" : null;
            if (refusal !== null) {
                this._logger.log(`world <- ${label}: ${refusal} -> no answer (sn=${sn})`);
                return;
            }
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const enchanted = { ...target, val: ItemEnchant.enchantedVal(target.val, line.side, request.slotIndex, line.enchantClass) };
            const keyBefore = ItemAttributes.text(target.val, target.category, char.class_id);
            const keyAfter = ItemAttributes.text(enchanted.val, enchanted.category, char.class_id);
            const scrollKey = ItemAttributes.text(scroll.val, scroll.category, char.class_id);
            const before = isWorn ? await this._statAnswers2Async(charId) : null;
            const trans = await this._db.beginAsync();
            try {
                await this._itemRepo.updateConsumedItemAsync(trans, scroll.id, 1);
                await this._itemRepo.updateItemAsync(trans, ItemRows.toRow(enchanted));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._logger.log(`world <- ${label}: ${keyBefore} -> ${keyAfter}${request.runeUid === GearTuningRequests.NO_RUNE ? "" : ` (rune ${request.runeUid} kept)`} (sn=${sn})`);
            const scrollRows = await this._rowsAfterUseAsync([[scroll, 1]]);
            const targetRows = ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync([target.id]));
            const items = UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, [...scrollRows.rows, ...targetRows]), this._runtime.nowDotNetTicksText(), scrollRows.usedUp);
            const result = EnchantResult.serialize(line.enchantClass, line.side === ItemEnchant.SUFFIX, target.id, keyBefore, keyAfter, scrollKey);
            if (!isWorn) {
                this._worldTopic.pushWorld(sn, [result, items]);
                return;
            }
            const refresh = await this._wornGearRefreshAsync(sn, charId, before);
            this._worldTopic.pushWorld(sn, [
                result, items, refresh.wornItems, ...refresh.mates, refresh.quickSlots, refresh.look, ...refresh.rankScore, refresh.stats, refresh.synthesis,
            ]);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * a weapon synthesis (owner ruling): the avatar weapon takes the look source weapon's look, its look item class (the
     * class it shows: its own, or the one a lure gave it), colour sets and colour set index, the rune of the class asked is used and the look source weapon is used up. 1065 (the rune, the look source, the avatar
     * weapon), for a worn avatar weapon 890 [321] 658 878 [423] 1067 491, then the village look event. A missing item or rune = no answer
     * @param {string} sn @param {{ avatarWeaponUid: bigint, lookSourceUid: bigint, runeItemClass: string }} request
     */
    async pushWeaponSynthesisAsync(sn, { avatarWeaponUid, lookSourceUid, runeItemClass }) {
        const { UpsertItems } = TagManager;
        const label = `weapon synthesis of ${avatarWeaponUid} with the look of ${lookSourceUid} by ${runeItemClass}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const { held, target: avatarWeapon, isWorn } = await this._gearTuningTargetAsync(charId, avatarWeaponUid);
            const lookSource = held.find(item => item.id === lookSourceUid) ?? null;
            const rune = held.find(item => item.val.item_class_key === runeItemClass) ?? null;
            const refusal = avatarWeapon === null ? "no such avatar weapon" : lookSource === null ? "no such look source weapon" : rune === null ? "no such rune" : null;
            if (refusal !== null) {
                this._logger.log(`world <- ${label}: ${refusal} -> no answer (sn=${sn})`);
                return;
            }
            const synthesized = {
                ...avatarWeapon,
                val: {
                    ...avatarWeapon.val, look: lookSource.val.look, look_item_class: lookSource.val.look_item_class ?? lookSource.val.item_class_key,
                    color_sets: structuredClone(lookSource.val.color_sets), color_set_idx: lookSource.val.color_set_idx,
                },
            };
            const before = isWorn ? await this._statAnswers2Async(charId) : null;
            const trans = await this._db.beginAsync();
            try {
                await this._itemRepo.updateConsumedItemAsync(trans, rune.id, 1);
                await this._itemRepo.updateConsumedItemAsync(trans, lookSource.id, 1);
                await this._itemRepo.updateItemAsync(trans, ItemRows.toRow(synthesized));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._logger.log(`world <- ${label}: ${avatarWeapon.val.item_class_key} look ${avatarWeapon.val.look} -> ${lookSource.val.look} of ${lookSource.val.item_class_key} (sn=${sn})`);
            const usedRows = await this._rowsAfterUseAsync([[rune, 1], [lookSource, 1]]);
            const avatarRows = ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync([avatarWeapon.id]));
            const items = UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, [...usedRows.rows, ...avatarRows]), this._runtime.nowDotNetTicksText(), usedRows.usedUp);
            if (!isWorn) {
                this._worldTopic.pushWorld(sn, [items]);
                return;
            }
            const refresh = await this._wornGearRefreshAsync(sn, charId, before);
            this._worldTopic.pushWorld(sn, [
                items, refresh.wornItems, ...refresh.mates, refresh.quickSlots, refresh.look, ...refresh.rankScore, refresh.stats, refresh.synthesis,
            ]);
            await this._pushVillageLook2Async(this._worldTopic.session(sn), charId);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /** the char's awakened skills as 1036 carries them @param {bigint} charId @returns {Promise<Map<string, { enhanceGroup: number, enhanceKey: number, isActivated: boolean }>>} */
    async _skillEnhancesBySkillAsync(charId) {
        return await CharHandler.skillEnhancesBySkillAsync(this._charRepo, this._db3Repo, charId);
    }

    /**
     * the awakening dialog's skill + stone pick (638): no answer, nothing checked; the commit (642) does not carry it, so it is the
     * char's skill_awakening_picks row, not activated yet
     * @param {string} sn @param {{ skillKey: string, stoneUid: bigint }} request
     */
    async pushSkillEnhanceSelectAsync(sn, { skillKey, stoneUid }) {
        const label = `skill awakening pick of ${skillKey} with ${stoneUid}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.upsertSkillAwakeningPickAsync(trans, { char_id: charId, skill_key: skillKey, stone_item_id: stoneUid, is_activated: false });
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._logger.log(`world <- ${label} (sn=${sn})`);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * erg crystals fed to the awakening (640): the pieces are used; 1065 (the crystal), 641 the full ratio (owner ruling: every
     * awakening succeeds)
     * @param {string} sn @param {{ materialUid: bigint, quantity: number }} request
     */
    async pushSkillEnhanceFeedAsync(sn, { materialUid, quantity }) {
        const { SkillEnhanceRatio, UpsertItems } = TagManager;
        const label = `skill awakening feed of ${quantity} ${materialUid}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const material = ItemRows.fromRows(await this._itemRepo.selectHeldItemsAsync(charId)).find(item => item.id === materialUid) ?? null;
            const materialRow = material === null ? null : (await this._db3Repo.selectSkillEnhanceMaterialsAsync()).find(row => row.item_class_key === material.val.item_class_key) ?? null;
            const refusal = material === null ? "no such crystal" : materialRow === null ? "not an awakening material"
                : quantity < 1 || material.val.quantity < quantity ? `${quantity} pieces needed` : null;
            if (refusal !== null) {
                this._logger.log(`world <- ${label}: ${refusal} -> no answer (sn=${sn})`);
                return;
            }
            const trans = await this._db.beginAsync();
            try {
                await this._itemRepo.updateConsumedItemAsync(trans, material.id, quantity);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._logger.log(`world <- ${label}: ratio ${SkillAwakening.FULL_RATIO} (sn=${sn})`);
            const materialRows = await this._rowsAfterUseAsync([[material, quantity]]);
            this._worldTopic.pushWorld(sn, [
                UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, materialRows.rows), this._runtime.nowDotNetTicksText(), materialRows.usedUp),
                SkillEnhanceRatio.serialize(SkillAwakening.FULL_RATIO, SkillAwakening.FULL_RATIO),
            ]);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * the picked awakening committed (642): the char's skill_awakening_picks row not activated yet is used: its stone used, the
     * awakening written to the skill's chars_has_skill_enhances row, always a success (owner ruling), the pick activated; no such
     * pick is a protocol error, thrown and logged; 637 the awakening, 647 the points, 643 the result, 1065 (the stone), 1116, 1600
     * @param {string} sn @param {{ extraItemUids: bigint[] }} request
     */
    async pushSkillEnhanceCommitAsync(sn, { extraItemUids }) {
        const { EnhancePoints, SkillEnhanceResult, SkillEnhances, UpsertItems } = TagManager;
        const label = `skill awakening commit${extraItemUids.length === 0 ? "" : ` with ${extraItemUids.join(",")}`}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const selection = await this._charRepo.selectSkillAwakeningPickAsync(charId);
            if (selection === null || selection.is_activated) {
                throw new Error(`protocol error: commit without a pick (${selection === null ? "no pick row" : "the pick is already activated"})`);
            }
            const stone = ItemRows.fromRow(await this._itemRepo.selectHeldItemAsync(charId, BigInt(selection.stone_item_id)));
            const stoneRow = stone === null ? null : (await this._db3Repo.selectSkillEnhancesAsync()).find(row => row.item_class_key === stone.val.item_class_key) ?? null;
            const refusal = stone === null ? "no such stone" : stoneRow === null ? "not an awakening stone" : null;
            if (refusal !== null) {
                this._logger.log(`world <- ${label}: ${refusal} -> no answer (sn=${sn})`);
                return;
            }
            const charRow = await this._charRepo.selectCharAsync(null, charId);
            const isSuccess = true;
            const trans = await this._db.beginAsync();
            try {
                await this._itemRepo.updateConsumedItemAsync(trans, stone.id, 1);
                await this._charRepo.upsertCharSkillEnhanceAsync(trans, {
                    char_id: charId, skill_key: selection.skill_key, skill_enhance_key: stoneRow.item_class_key, is_activated: isSuccess, points: SkillAwakening.NEW_POINTS,
                });
                await this._charRepo.updateSkillAwakeningPickActivatedAsync(trans, charId);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._logger.log(`world <- ${label}: ${selection.skill_key} ${stoneRow.item_class_key} -> success (sn=${sn})`);
            const enhance = { enhanceGroup: stoneRow.skill_enhance_group, enhanceKey: stoneRow.skill_enhance_key, isActivated: isSuccess };
            const stoneRows = await this._rowsAfterUseAsync([[stone, 1]]);
            this._worldTopic.pushWorld(sn, [
                SkillEnhances.serialize([{ skillKey: selection.skill_key, enhanceGroup: stoneRow.skill_enhance_group, enhanceKey: stoneRow.skill_enhance_key }]),
                EnhancePoints.serialize(charRow.skill_enhance_points),
                SkillEnhanceResult.serialize(selection.skill_key, stoneRow.item_class_key, SkillAwakening.FULL_RATIO, isSuccess, enhance),
                UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, stoneRows.rows), this._runtime.nowDotNetTicksText(), stoneRows.usedUp),
            ]);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * awakening stones charged into the shared awakening points (646): the stones used, the points raised by their
     * SkillEnhanceInfo.RepairValue up to FeatureMatrix SkillEnhance_MaxPoint; 647 the points, 1065 (the stones)
     * @param {string} sn @param {{ stones: { stoneUid: bigint, quantity: number }[] }} request
     */
    async pushSkillEnhanceChargeAsync(sn, { stones }) {
        const { EnhancePoints, UpsertItems } = TagManager;
        const label = `skill awakening charge of ${stones.map(({ stoneUid, quantity }) => `${quantity} ${stoneUid}`).join(", ")}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const held = ItemRows.fromRows(await this._itemRepo.selectHeldItemsAsync(charId));
            const stoneRows = await this._db3Repo.selectSkillEnhancesAsync();
            const charges = stones.map(({ stoneUid, quantity }) => {
                const item = held.find(row => row.id === stoneUid) ?? null;
                return { item, quantity, stoneRow: item === null ? null : stoneRows.find(row => row.item_class_key === item.val.item_class_key) ?? null };
            });
            const refusal = charges.length === 0 ? "no stones" : charges.some(({ item }) => item === null) ? "no such stone"
                : charges.some(({ stoneRow }) => stoneRow === null) ? "not an awakening stone"
                : charges.some(({ item, quantity }) => quantity < 1 || item.val.quantity < quantity) ? "not enough stones" : null;
            if (refusal !== null) {
                this._logger.log(`world <- ${label}: ${refusal} -> no answer (sn=${sn})`);
                return;
            }
            const charRow = await this._charRepo.selectCharAsync(null, charId);
            const maxPoints = Number((await this._db3Repo.selectFeaturesAsync()).find(row => row.feature === SkillAwakening.MAX_POINTS_FEATURE).value);
            const points = SkillAwakening.chargedPoints(charRow.skill_enhance_points, charges.map(({ quantity, stoneRow }) => ({ quantity, repairValue: stoneRow.repair_value })), maxPoints);
            const trans = await this._db.beginAsync();
            try {
                for (const { item, quantity } of charges) await this._itemRepo.updateConsumedItemAsync(trans, item.id, quantity);
                await this._charRepo.updateCharSkillEnhancePointsAsync(trans, charId, points);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._logger.log(`world <- ${label}: points ${charRow.skill_enhance_points} -> ${points} (sn=${sn})`);
            const usedRows = await this._rowsAfterUseAsync(charges.map(({ item, quantity }) => [item, quantity]));
            this._worldTopic.pushWorld(sn, [
                EnhancePoints.serialize(points),
                UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, usedRows.rows), this._runtime.nowDotNetTicksText(), usedRows.usedUp),
            ]);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * slot 2 of a gear tuning opened: the FeatureMatrix price in gold taken, the target's val rewritten (openedVal); null (logged) when
     * it is not slot 2, the target is missing, the slot is already open or the gold is short
     * @param {string} sn @param {bigint} charId @param {string} label @param {bigint} targetUid @param {number} slotIndex
     * @param {string} priceFeature @param {(val: object) => boolean} isOpen @param {(val: object) => object} openedVal
     */
    async _openSecondSlotAsync(sn, charId, label, targetUid, slotIndex, priceFeature, isOpen, openedVal) {
        const UpsertItems = TagManager.UpsertItems;
        const { held, target, isWorn } = await this._gearTuningTargetAsync(charId, targetUid);
        const price = Number((await this._db3Repo.selectFeaturesAsync()).find(row => row.feature === priceFeature)?.value);
        const gold = ShopTrade.goldOf(held);
        const refusal = slotIndex !== SECOND_SLOT_INDEX ? "not slot 2" : target === null ? "no such target" : isOpen(target.val) ? "the slot is already open"
            : !Number.isInteger(price) ? `no ${priceFeature}` : price > gold.val.quantity ? `${price} gold needed` : null;
        if (refusal !== null) {
            this._logger.log(`world <- ${label}: ${refusal} -> no answer (sn=${sn})`);
            return null;
        }
        const opened = { ...target, val: openedVal(target.val) };
        const before = isWorn ? await this._statAnswers2Async(charId) : null;
        const trans = await this._db.beginAsync();
        try {
            if (price > 0) await this._itemRepo.updateConsumedItemAsync(trans, gold.id, price);
            await this._itemRepo.updateItemAsync(trans, ItemRows.toRow(opened));
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        this._logger.log(`world <- ${label}: ${price} gold (sn=${sn})`);
        const goldRows = await this._rowsAfterUseAsync(price > 0 ? [[gold, price]] : []);
        const targetRows = ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync([target.id]));
        const items = UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, [...goldRows.rows, ...targetRows]), this._runtime.nowDotNetTicksText(), goldRows.usedUp);
        return { target, isWorn, before, items };
    }

    /**
     * an enchant slot 2 opened: FeatureMatrix EnchantSlotUnlockPrice gold taken, the side's slot 2 set EMPTY. UpsertItems (gold, the
     * target), for a worn target the worn-gear refresh (WornItems, [CharMates], QuickSlotRefresh, CharLook, [StatRankScore], CharStats,
     * AvatarSynthesis)
     * @param {string} sn @param {{ targetUid: bigint, slotIndex: number, isPrefix: boolean }} request
     */
    async pushEnchantSlotUnlockAsync(sn, { targetUid, slotIndex, isPrefix }) {
        const side = isPrefix ? ItemEnchant.PREFIX : ItemEnchant.SUFFIX;
        const label = `enchant ${side} slot ${slotIndex} unlock of ${targetUid}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const opened = await this._openSecondSlotAsync(sn, charId, label, targetUid, slotIndex, ENCHANT_SLOT_UNLOCK_PRICE_FEATURE,
                val => ItemEnchant.isSlotOpen(val, side, ItemEnchant.SECOND_SLOT), val => ItemEnchant.secondSlotOpenedVal(val, side));
            if (opened === null) return;
            if (!opened.isWorn) {
                this._worldTopic.pushWorld(sn, [opened.items]);
                return;
            }
            const refresh = await this._wornGearRefreshAsync(sn, charId, opened.before);
            this._worldTopic.pushWorld(sn, [opened.items, refresh.wornItems, ...refresh.mates, refresh.quickSlots, refresh.look, ...refresh.rankScore, refresh.stats, refresh.synthesis]);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * a spirit injection slot 2 opened: FeatureMatrix SpiritInjectionSlotUnlockPrice gold taken, slot 2 set { EMPTY, 0 }. 143, 1065
     * (gold, the target), for a worn target 890 878 1067 658 491
     * @param {string} sn @param {{ targetUid: bigint, slotIndex: number }} request
     */
    async pushSpiritSlotUnlockAsync(sn, { targetUid, slotIndex }) {
        const SpiritSlotUnlockResult = TagManager.SpiritSlotUnlockResult;
        const label = `spirit injection slot ${slotIndex} unlock of ${targetUid}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const opened = await this._openSecondSlotAsync(sn, charId, label, targetUid, slotIndex, SPIRIT_SLOT_UNLOCK_PRICE_FEATURE,
                val => SpiritInjection.isSlotOpen(val, SpiritInjection.SECOND_SLOT), val => SpiritInjection.secondSlotOpenedVal(val));
            if (opened === null) return;
            const result = SpiritSlotUnlockResult.serialize(opened.target.id, slotIndex);
            if (!opened.isWorn) {
                this._worldTopic.pushWorld(sn, [result, opened.items]);
                return;
            }
            const refresh = await this._wornGearRefreshAsync(sn, charId, opened.before);
            this._worldTopic.pushWorld(sn, [result, opened.items, refresh.wornItems, refresh.look, refresh.stats, refresh.quickSlots, refresh.synthesis]);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * the enchant / spirit slot board submitted: each worn item's selected spirit slot (SELECT_SLOT_SI), prefix slot
     * (SELECT_SLOT_PRE) and suffix slot (SELECT_SLOT_SUF) kept on the item. 1065 (the board's worn items in board order), 890,
     * 658 when the spirit group was submitted, [321], 878, [423], 1067, 491
     * @param {string} sn
     * @param {{ spiritSlotSelections: { itemUid: bigint, selectedSlot: number }[], unknown1: number,
     *   prefixSlotSelections: { itemUid: bigint, selectedSlot: number }[], suffixSlotSelections: { itemUid: bigint, selectedSlot: number }[] }} request
     */
    async pushEnchantSlotSwitchAsync(sn, request) {
        const UpsertItems = TagManager.UpsertItems;
        const label = `enchant slot switch (${request.spiritSlotSelections.length} spirit, ${request.prefixSlotSelections.length} prefix, ${request.suffixSlotSelections.length} suffix)`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const wornIds = new Set((await this._itemRepo.selectWornPartsAsync(charId)).map(part => part.item_id));
            const boardIds = [...new Set([...request.spiritSlotSelections, ...request.prefixSlotSelections, ...request.suffixSlotSelections].map(selection => selection.itemUid))]
                .filter(itemUid => wornIds.has(itemUid));
            const spiritSlotOf = new Map(request.spiritSlotSelections.map(selection => [selection.itemUid, selection.selectedSlot]));
            const prefixSlotOf = new Map(request.prefixSlotSelections.map(selection => [selection.itemUid, selection.selectedSlot]));
            const suffixSlotOf = new Map(request.suffixSlotSelections.map(selection => [selection.itemUid, selection.selectedSlot]));
            const switched = ItemRows.fromRows(await this._itemRepo.selectItemsAsync(boardIds))
                .map(item => ({ ...item, val: GearSelectSlots.boardSelectedValOrNull(item.val, spiritSlotOf.get(item.id) ?? null, prefixSlotOf.get(item.id) ?? null, suffixSlotOf.get(item.id) ?? null) }))
                .filter(item => item.val !== null);
            const before = await this._statAnswers2Async(charId);
            if (switched.length > 0) {
                const trans = await this._db.beginAsync();
                try {
                    for (const item of switched) await this._itemRepo.updateItemAsync(trans, ItemRows.toRow(item));
                    await trans.commitAsync();
                } catch (error) {
                    await trans.rollbackAsync();
                    throw error;
                }
            }
            this._logger.log(`world <- ${label}: ${switched.length} of ${boardIds.length} worn item(s) switched (sn=${sn})`);
            const boardRows = ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync(boardIds)).sort((a, b) => boardIds.indexOf(a.id) - boardIds.indexOf(b.id));
            const items = UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, boardRows), this._runtime.nowDotNetTicksText(), []);
            const refresh = await this._wornGearRefreshAsync(sn, charId, before);
            this._worldTopic.pushWorld(sn, [
                items, refresh.wornItems, ...(request.spiritSlotSelections.length > 0 ? [refresh.quickSlots] : []), ...refresh.mates, refresh.look, ...refresh.rankScore, refresh.stats, refresh.synthesis,
            ]);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * a spirit injection, always a success: the stone's AP and gold (SpiritInjectionRequiredInfo) and the stone taken, the slot washed
     * to a rolled stat (SpiritInjection.roll). 687, 650, 1065 (gold, the stone, the target), for a worn target 890 [321] 658 878, then
     * 1116 1600, for a worn target [423] 1067 491. A missing item, a stone without a cost row, a target that is no equipment, a closed
     * slot, too little gold or AP = no answer
     * @param {string} sn @param {{ stoneUid: bigint, targetUid: bigint, protectionUid: bigint, slotIndex: number }} request
     */
    async pushSpiritInjectionAsync(sn, request) {
        const { SpiritInjectionResult, UpsertItems } = TagManager;
        const label = `spirit injection of ${request.targetUid} slot ${request.slotIndex} with ${request.stoneUid}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const { held, target, isWorn } = await this._gearTuningTargetAsync(charId, request.targetUid);
            const stone = held.find(item => item.id === request.stoneUid) ?? null;
            const cost = stone === null ? null : (await this._db3Repo.selectSpiritInjectionCostsAsync()).find(row => row.item_class_key === stone.val.item_class_key) ?? null;
            const equip = target === null ? null : (await this._db3Repo.selectEquipItemsAsync()).find(row => row.item_class_key === target.val.item_class_key) ?? null;
            const gold = ShopTrade.goldOf(held);
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const refusal = target === null ? "no such target" : stone === null ? "no such stone" : cost === null ? "the stone has no cost row"
                : equip === null ? "the target is no equipment" : !SpiritInjection.isSlotOpen(target.val, request.slotIndex) ? "the slot is not open"
                    : cost.price > gold.val.quantity ? `${cost.price} gold needed` : cost.ap > char.ap ? `${cost.ap} AP needed` : null;
            if (refusal !== null) {
                this._logger.log(`world <- ${label}: ${refusal} -> no answer (sn=${sn})`);
                return;
            }
            const rolled = SpiritInjection.roll(target.category, equip, await this._db3Repo.selectSpiritInjectionPoolAsync(), this._runtime);
            const slotBefore = SpiritInjection.slotBefore(target.val, request.slotIndex);
            const washed = { ...target, val: SpiritInjection.washedVal(target.val, request.slotIndex, rolled.stat, rolled.amount) };
            const before = isWorn ? await this._statAnswers2Async(charId) : null;
            const trans = await this._db.beginAsync();
            try {
                if (cost.price > 0) await this._itemRepo.updateConsumedItemAsync(trans, gold.id, cost.price);
                await this._itemRepo.updateConsumedItemAsync(trans, stone.id, 1);
                if (cost.ap > 0) await this._charRepo.updateCharApAsync(trans, charId, char.ap - cost.ap);
                await this._itemRepo.updateItemAsync(trans, ItemRows.toRow(washed));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._logger.log(`world <- ${label}: ${slotBefore.stat || "-"} ${slotBefore.amount} -> ${rolled.stat} ${rolled.amount}, ${cost.price} gold, ${cost.ap} AP (sn=${sn})`);
            await this._pushActionPointsAsync(sn, charId);
            const paidRows = await this._rowsAfterUseAsync([...(cost.price > 0 ? [[gold, cost.price]] : []), [stone, 1]]);
            const targetRows = ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync([target.id]));
            const items = UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, [...paidRows.rows, ...targetRows]), this._runtime.nowDotNetTicksText(), paidRows.usedUp);
            const result = SpiritInjectionResult.serialize(rolled.stat, rolled.amount, slotBefore.stat, slotBefore.amount, target.id);
            if (!isWorn) {
                this._worldTopic.pushWorld(sn, [result, items]);
                return;
            }
            const refresh = await this._wornGearRefreshAsync(sn, charId, before);
            this._worldTopic.pushWorld(sn, [
                result, items, refresh.quickSlots, refresh.wornItems, ...refresh.mates, refresh.look, ...refresh.rankScore, refresh.stats, refresh.synthesis,
            ]);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * a bracelet gem combined (an empty socket) or changed (a seated one), always a success: the gem seated at its maximum
     * (BraceletGems.topStatsOf), the gem used, the bracelet bound; a change keeps the replaced gem in the session for a rollback.
     * 1550, 1065 (the gem, the bracelet), for a worn bracelet the worn-gear refresh 890 [321] 658 878 [423] 1067 491. A missing item, a target that is no bracelet, an item that is no gem or a socket that does
     * not take the gem = no answer
     * @param {string} sn @param {{ braceletUid: bigint, gemUid: bigint, socketIndex: number, isChanging: boolean }} request
     */
    async pushGemCombineAsync(sn, request) {
        const { GemCombineResult, UpsertItems } = TagManager;
        const label = `gem ${request.isChanging ? "change" : "combine"} of ${request.braceletUid} socket ${request.socketIndex} with ${request.gemUid}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const { held, target: bracelet, isWorn } = await this._gearTuningTargetAsync(charId, request.braceletUid);
            const gem = held.find(item => item.id === request.gemUid) ?? null;
            const gemstone = gem === null ? null : (await this._db3Repo.selectGemstonesAsync()).find(row => row.item_class_key === gem.val.item_class_key) ?? null;
            const refusal = bracelet === null ? "no such bracelet" : bracelet.category !== BraceletGems.BRACELET_CATEGORY ? "the target is no bracelet"
                : gem === null ? "no such gem" : gemstone === null ? "the item is no gem"
                    : !BraceletGems.socketFits(bracelet.val, request.socketIndex, gemstone, request.isChanging) ? "the socket does not take the gem" : null;
            if (refusal !== null) {
                this._logger.log(`world <- ${label}: ${refusal} -> no answer (sn=${sn})`);
                return;
            }
            const topRow = (await this._db3Repo.selectGemstoneTopRowsAsync()).find(row => row.gemstone_id === gemstone.gemstone_id);
            const stats = BraceletGems.topStatsOf(gemstone, topRow);
            const replaced = BraceletGems.seatedOf(bracelet.val, request.socketIndex);
            const seated = { ...bracelet, val: BraceletGems.withGem(bracelet.val, request.socketIndex, gemstone, stats) };
            const before = isWorn ? await this._statAnswers2Async(charId) : null;
            const trans = await this._db.beginAsync();
            try {
                await this._itemRepo.updateConsumedItemAsync(trans, gem.id, 1);
                await this._itemRepo.updateItemAsync(trans, ItemRows.toRow(seated));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const session = this._worldTopic.session(sn);
            if (request.isChanging) session.gemRollbacks.set(String(bracelet.id), replaced);
            else session.gemRollbacks.delete(String(bracelet.id));
            this._logger.log(`world <- ${label}: ${gemstone.item_class_key} ${stats.map(entry => `${entry.stat} ${entry.amount}`).join(" / ")} (sn=${sn})`);
            const gemRows = await this._rowsAfterUseAsync([[gem, 1]]);
            const braceletRows = ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync([bracelet.id]));
            const items = UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, [...gemRows.rows, ...braceletRows]), this._runtime.nowDotNetTicksText(), gemRows.usedUp);
            const kind = request.isChanging ? GemCombineResult.CHANGED : GemCombineResult.COMBINED;
            const result = GemCombineResult.serialize(bracelet.id, gem.id, kind, request.isChanging ? replaced.stats : [], stats);
            this._worldTopic.pushWorld(sn, [result, items, ...(isWorn ? await this._wornGearRefreshFramesAsync(sn, charId, before) : [])]);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * a gem change rolled back: the gem the change replaced (kept in the session) seated again; nothing is refunded. 1550, 1065 (the
     * bracelet), for a worn bracelet the worn-gear refresh 890 [321] 658 878 [423] 1067 491. No change kept for the bracelet or a missing bracelet = no answer
     * @param {string} sn @param {{ braceletUid: bigint }} request
     */
    async pushGemRollbackAsync(sn, { braceletUid }) {
        const { GemCombineResult, UpsertItems } = TagManager;
        const label = `gem rollback of ${braceletUid}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const session = this._worldTopic.session(sn);
            const kept = session.gemRollbacks.get(String(braceletUid)) ?? null;
            const { target: bracelet, isWorn } = await this._gearTuningTargetAsync(charId, braceletUid);
            const refusal = kept === null ? "no change kept this login" : bracelet === null ? "no such bracelet" : null;
            if (refusal !== null) {
                this._logger.log(`world <- ${label}: ${refusal} -> no answer (sn=${sn})`);
                return;
            }
            const restored = { ...bracelet, val: BraceletGems.withSeated(bracelet.val, kept) };
            const before = isWorn ? await this._statAnswers2Async(charId) : null;
            const trans = await this._db.beginAsync();
            try {
                await this._itemRepo.updateItemAsync(trans, ItemRows.toRow(restored));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            session.gemRollbacks.delete(String(braceletUid));
            this._logger.log(`world <- ${label}: socket ${kept.socket_idx} back to gem ${kept.gemstone_info_id} (sn=${sn})`);
            const braceletRows = ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync([bracelet.id]));
            const items = UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, braceletRows), this._runtime.nowDotNetTicksText(), []);
            const result = GemCombineResult.serialize(bracelet.id, GemCombineResult.NO_GEM, GemCombineResult.ROLLED_BACK, [], []);
            this._worldTopic.pushWorld(sn, [result, items, ...(isWorn ? await this._wornGearRefreshFramesAsync(sn, charId, before) : [])]);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * an item tuning session opened on a held or worn item of a tuning group (ItemTuningGroupInfo); nothing is taken. 7. A missing
     * item or one without a group = no answer
     * @param {string} sn @param {{ targetUid: bigint }} request
     */
    async pushItemTuningOpenAsync(sn, { targetUid }) {
        const ItemTuningOpened = TagManager.ItemTuningOpened;
        const label = `item tuning open of ${targetUid}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const { target } = await this._gearTuningTargetAsync(charId, targetUid);
            const equip = target === null ? null : (await this._db3Repo.selectEquipItemsAsync()).find(row => row.item_class_key === target.val.item_class_key) ?? null;
            if (target === null || equip?.tuning_group_key == null) {
                this._logger.log(`world <- ${label}: ${target === null ? "no such item" : "no tuning group"} -> no answer (sn=${sn})`);
                return;
            }
            const session = this._worldTopic.session(sn);
            session.itemTuning = { sessionUid: BigInt(this._runtime.nowUnixMs()), targetUid: target.id };
            this._logger.log(`world <- ${label}: group ${equip.tuning_group_key}, session ${session.itemTuning.sessionUid} (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [ItemTuningOpened.serialize(session.itemTuning.sessionUid, target.id)]);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * an item tuning, every try a basic success (ItemTuning.planOf): the lines raised, their materials taken. 1065 (the paying
     * stacks, the item), for a worn item 890 [321] 658 878, then 1116 1600, 5 (the ask's session echoed), for a worn item [423] 1067
     * 491. An item without a tuning group or a material short = no answer
     * @param {string} sn @param {{ sessionUid: bigint, targetUid: bigint, lines: { tuningId: number, count: number }[], materials: { uid: bigint, count: number }[] }} request
     */
    async pushItemTuningAsync(sn, request) {
        const { ItemTuningResult, UpsertItems } = TagManager;
        const isAbilityChange = request.abilityChoice !== ItemTuningRequests.NO_ABILITY_CHANGE;
        const label = `item tuning ${isAbilityChange ? `ability ${request.abilityChoice}` : request.lines.map(line => `${line.tuningId}x${line.count}`).join(",")} of ${request.targetUid}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const { held, target, isWorn } = await this._gearTuningTargetAsync(charId, request.targetUid);
            const equip = target === null ? null : (await this._db3Repo.selectEquipItemsAsync()).find(row => row.item_class_key === target.val.item_class_key) ?? null;
            const plan = target === null || equip?.tuning_group_key == null ? null
                : isAbilityChange ? ItemTuning.abilityChangePlanOf(target.val, equip.tuning_group_key, request.abilityChoice, await this._db3Repo.selectAbilityChangesAsync(), await this._db3Repo.selectItemTuningMaterialsAsync())
                    : ItemTuning.planOf(target.val, equip.tuning_group_key, request.lines, await this._db3Repo.selectItemTuningLinesAsync(), await this._db3Repo.selectItemTuningMaterialsAsync());
            const wornIds = new Set((await this._itemRepo.selectWornPartsAsync(charId)).map(part => String(part.item_id)));
            const payments = plan === null || plan.refusal !== null ? null
                : ItemTuning.paymentsOf(plan.costs, held.filter(item => !wornIds.has(String(item.id))), request.materials.map(material => material.uid));
            const refusal = target === null ? "no such item" : plan === null ? "no tuning group"
                : plan.refusal !== null ? plan.refusal : payments === null ? `materials short (${[...plan.costs].map(([key, count]) => `${key} ${count}`).join(", ")})` : null;
            if (refusal !== null) {
                this._logger.log(`world <- ${label}: ${refusal} -> no answer (sn=${sn})`);
                return;
            }
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const tuned = { ...target, val: plan.val };
            const before = isWorn ? await this._statAnswers2Async(charId) : null;
            const trans = await this._db.beginAsync();
            try {
                for (const { item, pieces } of payments) await this._itemRepo.updateConsumedItemAsync(trans, item.id, pieces);
                await this._itemRepo.updateItemAsync(trans, ItemRows.toRow(tuned));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._logger.log(`world <- ${label}: ${ItemAttributes.text(target.val, target.category, char.class_id)} -> ${ItemAttributes.text(tuned.val, tuned.category, char.class_id)} (sn=${sn})`);
            const paidRows = await this._rowsAfterUseAsync(payments.map(({ item, pieces }) => [item, pieces]));
            const targetRows = ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync([target.id]));
            const items = UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, [...targetRows, ...paidRows.rows]), this._runtime.nowDotNetTicksText(), paidRows.usedUp);
            const result = ItemTuningResult.serialize(request.sessionUid, plan.outcomes);
            const missionGuide = [
                TagManager.NoticeBoardEntry.serialItemTuningPlayGuideReward(TagManager.tagOf(TagManager.NoticeBoardEntry)),
                await DialogHandler.missionGuideFrameAsync(this._charRepo, this._db3Repo, charId),
            ];
            this._logger.log(`open: the mission guide reward notice after the tuning goes with its one known argument, the guide as held (sn=${sn})`);
            if (!isWorn) {
                this._worldTopic.pushWorld(sn, [items, ...missionGuide, result]);
                return;
            }
            const refresh = await this._wornGearRefreshAsync(sn, charId, before);
            this._worldTopic.pushWorld(sn, [
                items, refresh.wornItems, ...refresh.mates, refresh.quickSlots, refresh.look, ...missionGuide, result, ...refresh.rankScore, refresh.stats, refresh.synthesis,
            ]);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * an item rarity up (owner ruling 2026-12-07; ItemRarityUp.planOf): the item raised to the row's result class, the
     * row's materials taken; answered as an enhance success (owner ruling): 1065 (the item, the paying stacks), 781 (the item's key
     * before and after), for a worn item 1065 890 [321] 658 878 781 [423] 1067 491. A target not held, a row not raising its class
     * or a material short = no answer
     * @param {string} sn @param {{ targetUid: bigint, rarityUpId: number, materials: { uid: bigint, count: number }[] }} request
     */
    async pushItemRarityUpAsync(sn, request) {
        const { EnhanceResult, UpsertItems } = TagManager;
        const label = `item rarity up ${request.rarityUpId} of ${request.targetUid}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const { held, target, isWorn } = await this._gearTuningTargetAsync(charId, request.targetUid);
            const plan = target === null ? null : ItemRarityUp.planOf(target.val, request.rarityUpId, await this._db3Repo.selectItemRarityUpsAsync(), await this._db3Repo.selectItemRarityUpMaterialsAsync());
            const wornIds = new Set((await this._itemRepo.selectWornPartsAsync(charId)).map(part => String(part.item_id)));
            const payments = plan === null || plan.refusal !== null ? null
                : ItemTuning.paymentsOf(plan.costs, held.filter(item => !wornIds.has(String(item.id))), request.materials.map(material => material.uid));
            const refusal = target === null ? "no such item" : plan.refusal !== null ? plan.refusal
                : payments === null ? `materials short (${[...plan.costs].map(([key, count]) => `${key} ${count}`).join(", ")})` : null;
            if (refusal !== null) {
                this._logger.log(`world <- ${label}: ${refusal} -> no answer (sn=${sn})`);
                return;
            }
            const raised = { ...target, val: plan.val };
            const before = isWorn ? await this._statAnswers2Async(charId) : null;
            const trans = await this._db.beginAsync();
            try {
                for (const { item, pieces } of payments) await this._itemRepo.updateConsumedItemAsync(trans, item.id, pieces);
                await this._itemRepo.updateItemAsync(trans, ItemRows.toRow(raised));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const keyBefore = ItemAttributes.text(target.val, target.category, char.class_id);
            const keyAfter = ItemAttributes.text(raised.val, raised.category, char.class_id);
            this._logger.log(`world <- ${label}: ${keyBefore} -> ${keyAfter} (sn=${sn})`);
            const paidRows = await this._rowsAfterUseAsync(payments.map(({ item, pieces }) => [item, pieces]));
            const targetRows = ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync([target.id]));
            const items = UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, [...targetRows, ...paidRows.rows]), this._runtime.nowDotNetTicksText(), paidRows.usedUp);
            const result = EnhanceResult.serialize(target.id, keyBefore, keyAfter);
            if (!isWorn) {
                this._worldTopic.pushWorld(sn, [items, result]);
                return;
            }
            const refresh = await this._wornGearRefreshAsync(sn, charId, before);
            this._worldTopic.pushWorld(sn, [items, refresh.wornItems, ...refresh.mates, refresh.quickSlots, refresh.look, result, ...refresh.rankScore, refresh.stats, refresh.synthesis]);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * the item tuning session closed, its uid echoed. 3
     * @param {string} sn @param {{ sessionUid: bigint }} request
     */
    async pushItemTuningCloseAsync(sn, { sessionUid }) {
        const ItemTuningClosed = TagManager.ItemTuningClosed;
        const label = `item tuning close of session ${sessionUid}`;
        try {
            this._worldTopic.session(sn).itemTuning = null;
            this._worldTopic.pushWorld(sn, [ItemTuningClosed.serialize(sessionUid)]);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * an exchange buy of a listing of the session's last search: pieces x unit price gold taken, the listing's item x pieces given
     * (with its ExpireIn expiry). Then 1055 the bought message, 1563, 1065 the gold row and the given rows, 742 the pieces left. A
     * listing not found, a count beyond the listing, too little gold or no bag room = no answer
     * @param {string} sn @param {{ listingId: bigint, pieces: number, requestId: number }} request
     */
    async pushExchangeBuyAsync(sn, { listingId, pieces, requestId }) {
        const { ExchangeBuyResult, SystemMessage, TirCoinBalances, UpsertItems } = TagManager;
        const label = `exchange buy ${listingId} x${pieces}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const session = this._worldTopic.session(sn);
            const listing = session.exchangeListings.get(String(listingId)) ?? null;
            if (listing === null) {
                const items = await this._db3Repo.selectItemClassesAsync();
                const dyeOffer = DyeColourOffers.offerOf(listingId, items);
                if (dyeOffer !== null) {
                    await this._pushExchangeDyeBuyAsync(sn, charId, { dyeOffer, items, pieces, requestId, label });
                    return;
                }
            }
            if (listing === null || !ExchangeReflect.isBuyable(listing, pieces)) {
                this._logger.log(`world <- ${label}: ${listing === null ? "no such listing" : `${listing.quantity} on the listing`} -> no answer (sn=${sn})`);
                return;
            }
            // price = unit price x pieces
            const price = listing.unitPrice * pieces;
            const held = ItemRows.fromRows(await this._itemRepo.selectHeldItemsAsync(charId));
            const gold = ShopTrade.goldOf(held);
            if (gold.val.quantity < price) {
                this._logger.log(`world <- ${label}: ${gold.val.quantity} gold, ${price} needed -> no answer (sn=${sn})`);
                return;
            }
            const now = this._runtime.nowUnixMs();
            // expiry = now + ExpireIn seconds
            const expiresAt = listing.expireInSeconds === null ? null : now + listing.expireInSeconds * ExchangeReflect.MS_PER_SECOND;
            const grants = GainedItems.grantsOf([{ itemKey: listing.itemKey, quantity: pieces, isBound: false, colours: ExchangeReflect.boughtColoursOf(listing.colours), expiresAt }], await this._db3Repo.selectItemClassesAsync(), await this._db3Repo.selectEquipItemsAsync())
                .map(grant => (expiresAt === null ? grant : { ...grant, val: { ...grant.val, is_expiry_countdown: true } }));
            const heldAfter = held.map(item => (item.id === gold.id ? { ...item, val: { ...item.val, quantity: item.val.quantity - price } } : item)).filter(item => item.val.quantity > 0 || !AccountGold.isDeletedAtZero(item));
            const { class_id: classId } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const added = await ItemHandler.addCharItemsAsync(this._itemRepo, { charId, classId, now: BigInt(now), heldAfter }, grants);
            if (added.refusal !== null) {
                this._logger.log(`world <- ${label}: no bag room -> no answer (sn=${sn})`);
                return;
            }
            let given;
            const trans = await this._db.beginAsync();
            try {
                await this._itemRepo.updateConsumedItemAsync(trans, gold.id, price);
                given = await added.writeAsync(trans);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            listing.quantity -= pieces;
            const goldRows = await this._rowsAfterUseAsync([[gold, price]]);
            this._logger.log(`world <- ${label}: ${listing.itemKey} for ${price} gold (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [
                SystemMessage.serialize(ExchangeReflect.BUY_MESSAGE_KEY, [listing.itemKey, String(pieces)], SystemMessage.CHAT_KIND),
                TirCoinBalances.serialize(),
                UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, [...goldRows.rows, ...given]), this._runtime.nowDotNetTicksText(), goldRows.usedUp),
                ExchangeBuyResult.serialize(requestId, ExchangeReflect.BUY_RESULT_OK, listing.quantity),
            ]);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * an exchange buy of a dye the colour search offered: pieces x unit price gold taken, the pieces of the dye at its colour given, then
     * the exchange buy's answers (1055 the bought message, 1563, 1065 the gold row and the dye, 742 the pieces left). A count beyond
     * the offered stack, too little gold or no bag room = no answer
     * @param {string} sn @param {bigint} charId
     * @param {{ dyeOffer: { listingId: bigint, itemClass: string, unitPrice: number, colour: number }, items: object[], pieces: number, requestId: number, label: string }} buy
     */
    async _pushExchangeDyeBuyAsync(sn, charId, { dyeOffer, items, pieces, requestId, label }) {
        const { ExchangeBuyResult, SystemMessage, TirCoinBalances, UpsertItems } = TagManager;
        const offeredPieces = items.find(row => row.item_class_key === dyeOffer.itemClass).max_stack;
        if (!ExchangeReflect.isBuyable({ quantity: offeredPieces }, pieces)) {
            this._logger.log(`world <- ${label}: ${offeredPieces} on the dye listing -> no answer (sn=${sn})`);
            return;
        }
        // price = unit price x pieces
        const price = dyeOffer.unitPrice * pieces;
        const held = ItemRows.fromRows(await this._itemRepo.selectHeldItemsAsync(charId));
        const gold = ShopTrade.goldOf(held);
        if (gold.val.quantity < price) {
            this._logger.log(`world <- ${label}: ${gold.val.quantity} gold, ${price} needed -> no answer (sn=${sn})`);
            return;
        }
        const [made] = GainedItems.grantsOf([GainedItems.plain({ itemClass: dyeOffer.itemClass, quantity: pieces, isBound: DyeColourOffers.IS_BOUGHT_DYE_BOUND })], items, await this._db3Repo.selectEquipItemsAsync());
        const dye = { ...made, val: { ...made.val, ...DyeColourOffers.boughtDyeValOf(dyeOffer.colour) } };
        const heldAfter = held.map(item => (item.id === gold.id ? { ...item, val: { ...item.val, quantity: item.val.quantity - price } } : item)).filter(item => item.val.quantity > 0 || !AccountGold.isDeletedAtZero(item));
        const { class_id: classId } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
        const added = await ItemHandler.addCharItemsAsync(this._itemRepo, { charId, classId, now: BigInt(this._runtime.nowUnixMs()), heldAfter }, [dye]);
        if (added.refusal !== null) {
            this._logger.log(`world <- ${label}: no bag room -> no answer (sn=${sn})`);
            return;
        }
        let given;
        const trans = await this._db.beginAsync();
        try {
            await this._itemRepo.updateConsumedItemAsync(trans, gold.id, price);
            given = await added.writeAsync(trans);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        const goldRows = await this._rowsAfterUseAsync([[gold, price]]);
        this._logger.log(`world <- ${label}: ${dyeOffer.itemClass} colour ${dyeOffer.colour} for ${price} gold (sn=${sn})`);
        this._worldTopic.pushWorld(sn, [
            SystemMessage.serialize(ExchangeReflect.BUY_MESSAGE_KEY, [DyeColourOffers.boughtDescriptorOf(dyeOffer), String(pieces)], SystemMessage.CHAT_KIND),
            TirCoinBalances.serialize(),
            UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, [...goldRows.rows, ...given]), this._runtime.nowDotNetTicksText(), goldRows.usedUp),
            ExchangeBuyResult.serialize(requestId, ExchangeReflect.BUY_RESULT_OK, offeredPieces - pieces),
        ]);
    }

    /** the trade board category page: the asked page echoed back empty (the board is kept empty) @param {string} sn @param {{ category: string, subCategory: string, page: number }} request */
    async pushTradeBoardCategoryAsync(sn, request) {
        const CategoryPage = TagManager.SearchItemResult;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- trade board category page before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            this._worldTopic.pushWorld(sn, [CategoryPage.serialEmptyPage(TagManager.tagOf(CategoryPage), request.page)], String(TagManager.tagOf(CategoryPage)));
        } catch (error) {
            this._logger.logError(`trade board category page of sn=${sn} failed`, error);
        }
    }

    /**
     * the trade board category page asked with colour filters: the dye classes of the board's category at the searched colour
     * (DyeColourOffers.categoryPageRowsOf), the first page size of them, with the asked page echoed
     * @param {string} sn @param {{ category: string, subCategory: string, pageSize: number, page: number, colour: number }} request
     */
    async pushTradeBoardDyeColourPageAsync(sn, { category, subCategory, pageSize, page, colour }) {
        const CategoryPage = TagManager.SearchItemResult;
        const label = `trade board dye page ${category}/${subCategory} colour ${colour}`;
        try {
            const charId = await this._pickedCharIdAsync(sn, label);
            if (charId === null) return;
            const rows = DyeColourOffers.categoryPageRowsOf({ board: category, category: subCategory, tradeItems: await this._db3Repo.selectTradeBoardItemClassesAsync(), colour }).slice(0, pageSize);
            this._logger.log(`world <- ${label} -> ${rows.length} row(s) (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [CategoryPage.serialPage(TagManager.tagOf(CategoryPage), rows, page)], String(TagManager.tagOf(CategoryPage)));
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }
}

export const SUICIDE_SQUAD_ACTIVE_GROUP = 4;
export const SUICIDE_SQUAD_REVIVE_COUNT = 0;

/**
 * the char's progress per mission group of a vending event (db3 groups only)
 * @param {EventRepo} eventRepo @param {Db3Repo} db3Repo @param {bigint} charId @param {number} eventId the vending period's db3_id
 * @returns {Promise<{ mission_group_id: number, vending_event_id: number, progress: number }[]>} by group
 */
async function vendingProgressesAsync(eventRepo, db3Repo, charId, eventId) {
    const missionByGroup = await CharHandler.vendingMissionByGroupAsync(db3Repo);
    return (await eventRepo.selectVendingStatsAsync(charId, eventId)).filter(mission => missionByGroup.has(mission.mission_group_id)).map(mission => ({
        mission_group_id: mission.mission_group_id, vending_event_id: mission.event_id, progress: mission.progress,
    }));
}


/**
 * the char's suicide squad groups:
 * clearCount = Σ clearCount over the group's quests (SuicideSquadInfo);
 * points = min(Σ clearCount × SuicideSquadInfo.ClearPoint, max GoalCount of the group's passive goals);
 * a passive goal (SuicideSquadGoalInfo IsPassive 1) is done when GoalCount <= points;
 * the clear goal (IsPassive 0) is done when GoalCount <= clearCount;
 * revive_count = the revives left, sent as all spent (SUICIDE_SQUAD_REVIVE_COUNT)
 * @param {CharRepo} charRepo @param {Db3Repo} db3Repo @param {bigint} charId @returns {Promise<SuicideSquadStep[]>} by group
 */
export async function suicideSquadStepsAsync(charRepo, db3Repo, charId) {
    const goals = await db3Repo.selectSuicideSquadGoalsAsync();
    const quests = await db3Repo.selectSuicideSquadQuestsAsync();
    const clears = await charRepo.selectSuicideSquadClearsAsync(charId);
    return (await db3Repo.selectSuicideSquadGroupsAsync()).map(group => {
        const cleared = quests.filter(quest => quest.group_id === group.group_id).flatMap(quest => {
            const clear = clears.find(row => row.quest_key === quest.quest_key);
            return clear === undefined ? [] : [{ count: clear.clear_count, points: clear.clear_count * quest.clear_points }];
        });
        const groupGoals = goals.filter(goal => goal.group_id === group.group_id);
        const maxPoints = Math.max(0, ...groupGoals.filter(goal => goal.is_passive).map(goal => goal.goal_count));
        const points = Math.min(cleared.reduce((sum, row) => sum + row.points, 0), maxPoints);
        const clearCount = cleared.reduce((sum, row) => sum + row.count, 0);
        return {
            group_id: group.group_id,
            is_active: group.group_id === SUICIDE_SQUAD_ACTIVE_GROUP,
            clear_count: clearCount,
            revive_count: SUICIDE_SQUAD_REVIVE_COUNT,
            points,
            goals: groupGoals.map(goal => ({ goal_id: goal.goal_id, is_done: goal.goal_count <= (goal.is_passive ? points : clearCount) })),
        };
    });
}

/**
 * @param {Db3Repo} db3Repo @param {object} use planItemUseAsync @param {{ itemId: bigint, targetItemId: bigint, count: number }} request
 * @param {object} written writeItemUseAsync @param {string} nowTicks
 * @returns {Promise<Buffer[]>}
 */
async function useBagItemAnswersAsync(db3Repo, { used, gained }, request, written, nowTicks) {
    const ItemUseAnnounce = TagManager.ItemUseAnnounce;
    const RandomItemAcquire = TagManager.RandomItemAcquire;
    const SystemMessage = TagManager.SystemMessage;
    const UseItemResult = TagManager.UseItemResult;
    const items = await db3Repo.selectItemClassesAsync();
    const equipItems = await db3Repo.selectEquipItemsAsync();
    return [
        ItemUseAnnounce.serialize(used.val.item_class_key),
        SystemMessage.serialize(SystemMessage.RANDOM_ITEM_USE, [ItemAttributes.classWithExpiry(used.val)], SystemMessage.CHAT_KIND),
        ...gained.map(item => SystemMessage.serialize(SystemMessage.RANDOM_ITEM_GET, [GainedItems.noticeTextOf(item, items, equipItems), String(item.quantity)], SystemMessage.CHAT_KIND)),
        RandomItemAcquire.serialize(gained.map(item => ({ itemClass: item.itemKey, count: item.quantity, colours: item.colours }))),
        UseItemResult.serialize(request, UseItemResult.SUCCESS, UseItemResult.NEXT),
        await ItemHandler.itemUseRowsAnswerAsync(db3Repo, written, nowTicks),
    ];
}

/**
 * @param {{ itemId: bigint, targetItemId: bigint, count: number }} request @param {string} refusal ItemUse.REFUSAL
 * @returns {Buffer}
 */
function useBagItemRefusalAnswer(request, refusal) {
    const Tag = TagManager.UseItemResult;
    return Tag.serialize(request, ItemUse.FAILURE_KEYS[refusal], Tag.STOP);
}

/**
 * an item takes (tab, slot), an item already there takes its old place; the char's stats and titles are read before the write
 * @param {ItemRepo} itemRepo @param {bigint} charId
 * @param {bigint} itemId @param {number} tabNo @param {number} slotIdx
 * @returns {Promise<{ itemId: bigint, tabNo: number, slotIdx: number, moved: object, other: object | undefined, rows: InventoryRowTable[] } | null>}
 *   rows in their new places, null = not the char's item
 */
async function planMoveItemAsync(itemRepo, charId, itemId, tabNo, slotIdx) {
    const places = await itemRepo.selectItemPlacesAsync(charId, itemId, tabNo, slotIdx);
    const moved = places.find(place => place.item_id === itemId);
    if (moved === undefined) return null;
    const other = places.find(place => place.item_id !== itemId);
    const rows = ItemRows.fromRows(await itemRepo.selectInventoryRowsAsync(other === undefined ? [itemId] : [itemId, other.item_id]));
    const placed = rows.map(row => (row.id === itemId ? { ...row, tab_no: tabNo, slot_idx: slotIdx } : { ...row, tab_no: moved.tab_no, slot_idx: moved.slot_idx }));
    return { itemId, tabNo, slotIdx, moved, other, rows: placed };
}

/** @param {Trans} trans @param {ItemRepo} itemRepo @param {object} move planMoveItemAsync */
async function writeMoveItemAsync(trans, itemRepo, { itemId, tabNo, slotIdx, moved, other }) {
    await itemRepo.updateItemPlaceAsync(trans, itemId, tabNo, slotIdx);
    if (other !== undefined) await itemRepo.updateItemPlaceAsync(trans, other.item_id, moved.tab_no, moved.slot_idx);
}

/**
 * the item goes on the part, null takes off what is there; an item worn on another part leaves that part. A set part is
 * written into the set in use with the item's slots, any other part into its chars column; read and written through the Trans.
 * state = _readWearStateAsync read before the transaction (P2-07): the reads leave the transaction, the writes stay; a later wear in
 * the same transaction gets the state as the written rows read back; null = read through the Trans as before
 * @param {Trans} trans @param {CharRepo} charRepo @param {bigint} charId @param {number} equipPart @param {{ id: bigint, val: object } | null} item @param {{ char: object, equipSet: object } | null} [state]
 */
async function wearItemAsync(trans, charRepo, charId, equipPart, item, state = null) {
    const partName = EquipPart.nameOf(equipPart);
    const char = state === null ? CharacterRows.fromRow(await charRepo.selectCharAsync(trans, charId)) : state.char;
    const isSetPart = EquipPart.setNames.includes(partName);
    if (!isSetPart && !(`${partName}_item_id` in char)) throw new Error(`equip part ${equipPart} has no column`);
    const equipSet = state === null ? CharacterRows.fromRow(await charRepo.selectEquipSetAsync(trans, char.equip_set_id)) : state.equipSet;
    const itemId = item === null ? null : item.id;
    const setParts = Object.fromEntries(EquipPart.setNames.map(name => [name, itemId !== null && String(equipSet[name]?.item_id) === String(itemId) ? null : equipSet[name]]));
    const charParts = Object.fromEntries(Object.entries(char).map(([column, value]) =>
        [column, itemId !== null && column.endsWith("_item_id") && !column.startsWith("base_") && value === itemId ? null : value]));
    if (isSetPart) {
        setParts[partName] = item === null ? null : { item_id: item.id, prefix_idx: item.val.prefix_idx ?? null, suffix_idx: item.val.suffix_idx ?? null, spirit_idx: item.val.spirit_idx ?? null };
    } else {
        charParts[`${partName}_item_id`] = itemId;
    }
    await charRepo.updateEquipSetAsync(trans, CharacterRows.toEquipSetRow({ ...equipSet, ...setParts }));
    await charRepo.updateCharAsync(trans, CharacterRows.toCharRow(charParts));
    if (state !== null) {
        state.char = CharacterRows.fromRow(CharacterRows.toCharRow(charParts));
        state.equipSet = CharacterRows.fromRow(CharacterRows.toEquipSetRow({ ...equipSet, ...setParts }));
    }
}
