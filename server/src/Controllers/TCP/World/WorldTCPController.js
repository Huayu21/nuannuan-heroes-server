import { WorldSecondPasswordSubmitRequest } from "../../../Models/Tags/Requests/WorldSecondPasswordSubmitRequest.js";
import { TCPController } from "../TCPController.js";
import { WorldWire } from "../../../Models/Wires/WorldWire.js";
import { VillageWire } from "../../../Models/Wires/VillageWire.js";
import { VillageEnterRequests } from "../../../Models/Village/VillageEnterRequests.js";
import { NpcWire } from "../../../Models/Wires/NpcWire.js";
import { ShopRequests } from "../../../Models/Shop/ShopRequests.js";
import { ItemRequests } from "../../../Models/Item/ItemRequests.js";
import { MailRequests } from "../../../Models/Mail/MailRequests.js";
import { WalletRequests } from "../../../Models/Wallet/WalletRequests.js";
import { GoldMarketRequests } from "../../../Models/Wallet/GoldMarketRequests.js";
import { MallRequests } from "../../../Models/Shop/MallRequests.js";
import { TradeBoardRequests } from "../../../Models/Shop/TradeBoardRequests.js";
import { DyeOfferRequests } from "../../../Models/Shop/DyeOfferRequests.js";
import { DyeColourOffers } from "../../../Models/Shop/DyeColourOffers.js";
import { SocialRequests } from "../../../Models/Social/SocialRequests.js";
import { GuildRequests } from "../../../Models/Guild/GuildRequests.js";
import { EquipmentRequests } from "../../../Models/Equipment/EquipmentRequests.js";
import { MateRequests } from "../../../Models/Mates/MateRequests.js";
import { SkillRequests } from "../../../Models/Char/SkillRequests.js";
import { VocationSwitch } from "../../../Models/Char/VocationSwitch.js";
import { PetRequests } from "../../../Models/Pets/PetRequests.js";
import { EXPEDITION_STAGE } from "../../../Models/Expedition/ExpeditionStage.js";
import { PartyRequests } from "../../../Models/Party/PartyRequests.js";
import { UserDsRequests } from "../../../Models/Party/UserDsRequests.js";
import { PvpRequests } from "../../../Models/Pvp/PvpRequests.js";
import { CharCreateRequests } from "../../../Models/Char/CharCreateRequests.js";
import { SecondPasswordRequests } from "../../../Models/User/SecondPasswordRequests.js";
import { SettingsRequests } from "../../../Models/Settings/SettingsRequests.js";
import { HeroPathQuestStartRequest } from "../../../Models/Tags/Requests/HeroPathQuestStartRequest.js";
import { HeroPathClaimRequest } from "../../../Models/Tags/Requests/HeroPathClaimRequest.js";
import { QuestPanelNotifyRequest } from "../../../Models/Tags/Requests/QuestPanelNotifyRequest.js";
import { InteractionRewardRequest } from "../../../Models/Tags/Requests/InteractionRewardRequest.js";
import { CouponShopLimitsQuery } from "../../../Models/Tags/Requests/CouponShopLimitsQuery.js";
import { CouponShopBuyRequest } from "../../../Models/Tags/Requests/CouponShopBuyRequest.js";
import { HeroPathTabQueryRequest } from "../../../Models/Tags/Requests/HeroPathTabQueryRequest.js";
import { BattlePassClaimAllRequest } from "../../../Models/Tags/Requests/BattlePassClaimAllRequest.js";
import { TowerFloorProbeRequest } from "../../../Models/Tags/Requests/TowerFloorProbeRequest.js";
import { ReviveServiceSelectRequest } from "../../../Models/Tags/Requests/ReviveServiceSelectRequest.js";
import { CharRecordPageRequest } from "../../../Models/Tags/Requests/CharRecordPageRequest.js";
import { BattleAnimationReportRequest } from "../../../Models/Tags/Requests/BattleAnimationReportRequest.js";
import { BOND_TALK_SCRIPTS } from "../../../Models/Village/BondTalkScripts.js";
import { MercRoomTalks } from "../../../Models/Village/MercRoomTalks.js";
import { VillageSupportAcceptRequest } from "../../../Models/Tags/Requests/VillageSupportAcceptRequest.js";
import { StoryRequests } from "../../../Models/Story/StoryRequests.js";
import { MissionRequests } from "../../../Models/Missions/MissionRequests.js";
import { RankingRequests } from "../../../Models/Ranking/RankingRequests.js";
import { LookRequests } from "../../../Models/Char/LookRequests.js";
import { CustomizeRequests } from "../../../Models/Char/CustomizeRequests.js";
import { DressCartRequests } from "../../../Models/Char/DressCartRequests.js";
import { FavoriteColoursRequests } from "../../../Models/Char/FavoriteColoursRequests.js";
import { DyeRequests } from "../../../Models/Dye/DyeRequests.js";
import { DyeSlotRequests } from "../../../Models/Dye/DyeSlotRequests.js";
import { AccountExpeditionRequests } from "../../../Models/Expedition/AccountExpeditionRequests.js";
import { GachaRequests } from "../../../Models/Item/GachaRequests.js";
import { DressItemRequests } from "../../../Models/Dress/DressItemRequests.js";
import { OutfitRequests } from "../../../Models/Dress/OutfitRequests.js";
import { DyeFamilyRequests } from "../../../Models/Dye/DyeFamilyRequests.js";
import { ExchangeRequests } from "../../../Models/Shop/ExchangeRequests.js";
import { EnhanceRequests } from "../../../Models/Item/EnhanceRequests.js";
import { GearTuningRequests } from "../../../Models/Item/GearTuningRequests.js";
import { ItemTuningRequests } from "../../../Models/Item/ItemTuningRequests.js";
import { ItemRarityUp } from "../../../Models/Item/ItemRarityUp.js";
import { AmpleCraftRequests } from "../../../Models/Dress/AmpleCraftRequests.js";
import { HotSpringRequests } from "../../../Models/Village/HotSpringRequests.js";
import { BurnGauge } from "../../../Models/Tags/BurnGauge.js";
import { NGuardBlackCipherAttestationUpload } from "../../../Models/Tags/Requests/NGuardBlackCipherAttestationUpload.js";
import { PartyReloadArrivalRequest } from "../../../Models/Tags/Requests/PartyReloadArrivalRequest.js";
import { LevelPotionUseRequest } from "../../../Models/Tags/Requests/LevelPotionUseRequest.js";
import { LevelPotionApplyRequest } from "../../../Models/Tags/Requests/LevelPotionApplyRequest.js";
import { WorldShopWindowRefreshRequest } from "../../../Models/Tags/Requests/WorldShopWindowRefreshRequest.js";
import { WorldWorldLoad2RegionRequest } from "../../../Models/Tags/Requests/WorldWorldLoad2RegionRequest.js";
import { ZoneChangeNotification } from "../../../Models/Tags/Requests/ZoneChangeNotification.js";
import { TownMoveRequest } from "../../../Models/Tags/Requests/TownMoveRequest.js";
import { PetActionRequest } from "../../../Models/Tags/Requests/PetActionRequest.js";
import { AssignmentSlotQueryRequest } from "../../../Models/Tags/Requests/AssignmentSlotQueryRequest.js";
import { TimeShopSlotOpenRequest } from "../../../Models/Tags/Requests/TimeShopSlotOpenRequest.js";
import { ManufactureCraftRequest } from "../../../Models/Tags/Requests/ManufactureCraftRequest.js";
import { CraftShopCraftRequest } from "../../../Models/Tags/Requests/CraftShopCraftRequest.js";
import { CraftCommissionCollectRequest } from "../../../Models/Tags/Requests/CraftCommissionCollectRequest.js";
import { CraftCommissionRefreshRequest } from "../../../Models/Tags/Requests/CraftCommissionRefreshRequest.js";
import { CraftCommissionIdRequest } from "../../../Models/Tags/Requests/CraftCommissionIdRequest.js";
import { TimeShopFreeRewardClaimRequest } from "../../../Models/Tags/Requests/TimeShopFreeRewardClaimRequest.js";
import { PostProcessingPresetSaveRequest } from "../../../Models/Tags/Requests/PostProcessingPresetSaveRequest.js";
import { PartyFeatherUseRequest } from "../../../Models/Tags/Requests/PartyFeatherUseRequest.js";
import { InBattleUnnamedExchange } from "../../../Models/Tags/InBattleUnnamedExchange.js";
import { CharMotionStateReport } from "../../../Models/Tags/Requests/CharMotionStateReport.js";
import { DeathNotify } from "../../../Models/Tags/DeathNotify.js";
import { WorldReviveRequest } from "../../../Models/Tags/Requests/WorldReviveRequest.js";

class WorldConnection {
    constructor(cipher) {
        this.cipher = cipher;
        this.plain = Buffer.alloc(0);
        this.sn = null;
        this.chain = Promise.resolve();
        this.seqC2s = 0;
        this.seqS2c = 0;
        // the connection was closed because the same sn logged in on a newer socket (not a client exit)
        this.replaced = false;
    }
}

export class WorldTCPController extends TCPController {
    static REQUEST_HANDLERS = new Map([
        [WorldWire.TOKEN.DIALOGUE_END, "_onDialogueEndAsync"],
        [CharRecordPageRequest.GUID, "_onCharRecordPageAsync"],
        [WorldWire.TOKEN.BACK_TO_CHARACTER_SELECT, "_onBackToCharacterSelectAsync"],
        [WorldWire.TOKEN.WORLD_LOAD_REQUEST, "_onWorldLoadRequestAsync"],
        [WorldWire.TOKEN.DOSSIER_VIEW, "_onDossierViewAsync"],
        [WorldWire.TOKEN.CRAFT_COMMISSION_MENU, "_onCraftCommissionMenuAsync"],
        [WorldWire.TOKEN.CRAFT_COMMISSION_ORDER, "_onCraftCommissionOrderAsync"],
        [CraftCommissionCollectRequest.GUID, "_onCraftCommissionCollectAsync"],
        [CraftCommissionRefreshRequest.GUID, "_noAnswer"],
        [CraftCommissionIdRequest.GUID, "_noAnswer"],
        [ManufactureCraftRequest.GUID, "_onManufactureCraftAsync"],
        [PartyFeatherUseRequest.GUID, "_onPartyFeatherUseAsync"],
        [CharMotionStateReport.GUID, "_onCharMotionStateReport"],
        [DeathNotify.GUID, "_onDeathNotify"],
        [CraftShopCraftRequest.GUID, "_onCraftShopCraftAsync"],
        [WorldWire.TOKEN.CHARACTER_SEARCH, "_onCharacterSearchAsync"],
        [WorldWire.TOKEN.RANKING_PAGE, "_onRankingPageAsync"],
        [WorldWire.TOKEN.RANKING_MEMBER_EQUIPMENT, "_onRankingMemberEquipmentAsync"],
        [WorldWire.TOKEN.EXPEDITION_JOIN, "_onExpeditionJoinAsync"],
        [WorldWire.TOKEN.EXPEDITION_REJOIN, "_onExpeditionRejoinAsync"],
        [EquipmentRequests.TOKEN.EQUIP_ITEM, "_onEquipItemAsync"],
        [EquipmentRequests.TOKEN.MOVE_ITEM, "_onMoveItemAsync"],
        [EquipmentRequests.TOKEN.SORT_ITEMS, "_onSortItemsAsync"],
        [MateRequests.TOKEN.SELECT, "_onMateSelectAsync"],
        [MateRequests.TOKEN.TRAIT_UP, "_onMateTraitUpAsync"],
        [MateRequests.TOKEN.BODY, "_onMateBodyAsync"],
        [SkillRequests.TOKEN.TRAIN, "_onSkillTrainAsync"],
        [SkillRequests.TOKEN.LEARN, "_onSkillLearnAsync"],
        [VocationSwitch.TOKEN.COUPON_USE, "_onVocationCouponUseAsync"],
        [PetRequests.TOKEN.SUMMON, "_onPetSummonAsync"],
        [PetRequests.TOKEN.CREATE, "_onPetCreateAsync"],
        [PetRequests.TOKEN.BATTLE_REPORT, "_onPetBattleReport"],
        [PetRequests.TOKEN.PRESCHOOL_OPEN, "_onPetPreschoolOpenAsync"],
        [PetRequests.TOKEN.PRESCHOOL_DEPOSIT, "_onPetPreschoolDepositAsync"],
        [PetRequests.TOKEN.PRESCHOOL_RECALL, "_onPetPreschoolRecallAsync"],
        [EquipmentRequests.TOKEN.SELECT_EQUIPMENT_SET, "_onSelectEquipmentSetAsync"],
        [EquipmentRequests.TOKEN.SET_QUICK_SLOT, "_onSetQuickSlotAsync"],
        [EquipmentRequests.TOKEN.RENAME_EQUIPMENT_SET, "_onRenameEquipmentSetAsync"],
        [NpcWire.TOKEN.QUERY_NPC_TALK, "_onQueryNpcTalkAsync"],
        [NpcWire.TOKEN.EXECUTE_NPC_SERVER_COMMAND, "_onExecuteNpcServerCommandAsync"],
        [NpcWire.TOKEN.SELECT_BUTTON, "_onNpcSelectButtonAsync"],
        [ShopRequests.TOKEN.OPEN_SHOP, "_onOpenShopAsync"],
        [ShopRequests.TOKEN.BUY, "_onShopBuyAsync"],
        [ShopRequests.TOKEN.SELL, "_onShopSellAsync"],
        [ShopRequests.TOKEN.OPEN_BOX, "_onOpenBox"],
        [ItemRequests.TOKEN.USE_ITEM, "_onUseItemAsync"],
        [ItemRequests.TOKEN.QUICK_BULK_USE, "_onQuickBulkUseAsync"],
        [ItemRequests.TOKEN.DISCARD, "_onItemDiscardAsync"],
        [ItemRequests.TOKEN.STORAGE_EXPANSION_USE, "_onStorageExpansionUseAsync"],
        [ItemRequests.TOKEN.SELECT_PACKAGE_CHOICE, "_onSelectPackageChoiceAsync"],
        [ItemRequests.TOKEN.SELECT_PACKAGE_PICK, "_onSelectPackagePickAsync"],
        [ItemRequests.TOKEN.REMOVE_EXPIRED, "_onRemoveExpiredItemsAsync"],
        [ItemRequests.TOKEN.GLOSS_APPLY, "_onGlossApplyAsync"],
        [ItemRequests.TOKEN.PATTERN_ITEM_USE, "_onPatternItemUseAsync"],
        [ItemRequests.TOKEN.ORNAMENT_WEAR, "_onOrnamentWearAsync"],
        [DressCartRequests.TOKEN.STATE, "_onDressCartStateAsync"],
        [DressCartRequests.TOKEN.ADD, "_onDressCartAddAsync"],
        [DressCartRequests.TOKEN.REMOVE, "_onDressCartRemoveAsync"],
        [FavoriteColoursRequests.TOKEN.QUERY, "_onFavoriteColoursQueryAsync"],
        [FavoriteColoursRequests.TOKEN.SAVE, "_onFavoriteColoursSaveAsync"],
        [DressCartRequests.TOKEN.PRICE_QUERY, "_onDressCartPriceQueryAsync"],
        [CustomizeRequests.TOKEN.PURCHASE, "_onCustomizePurchaseAsync"],
        [DyeSlotRequests.TOKEN.COLOR_SLOT_SELECT, "_onDyeColorSlotSelectAsync"],
        [DyeSlotRequests.TOKEN.DYE_CASH, "_onDyeCashAsync"],
        [MailRequests.TOKEN.TAKE_ACCOUNT_MAIL, "_onTakeAccountMailAsync"],
        [MailRequests.TOKEN.TAKE_CHAR_MAIL, "_onTakeCharMailAsync"],
        [MailRequests.TOKEN.OPEN, "_onMailOpenAsync"],
        [MailRequests.TOKEN.DETAIL, "_onMailDetailAsync"],
        [MailRequests.TOKEN.RECIPIENT_QUERY, "_onMailRecipientQueryAsync"],
        [MailRequests.TOKEN.SEND, "_onMailSendAsync"],
        [MailRequests.TOKEN.SEND_COMPLETED, "_onMailSendCompletedAsync"],
        [WalletRequests.TOKEN.DEPOSIT, "_onWalletDepositAsync"],
        [WalletRequests.TOKEN.WITHDRAW, "_onWalletWithdrawAsync"],
        [GoldMarketRequests.TOKEN.OPEN, "_onGoldMarketOpenAsync"],
        [GoldMarketRequests.TOKEN.BUY, "_onGoldMarketBuyAsync"],
        [GoldMarketRequests.TOKEN.SELL, "_onGoldMarketSellAsync"],
        [GoldMarketRequests.TOKEN.MY_SELL_ORDERS, "_onGoldMarketMySellOrdersAsync"],
        [MallRequests.TOKEN.STORAGE_LIST, "_onMallStorageListAsync"],
        [MallRequests.TOKEN.STORAGE_TAKE, "_onMallStorageTakeAsync"],
        [MallRequests.TOKEN.WISH_LIST, "_onMallWishListAsync"],
        [TradeBoardRequests.TOKEN.CATEGORY_PAGE, "_onTradeBoardCategoryPageAsync"],
        [SocialRequests.TOKEN.OBJECT_REQUEST, "_onObjectRequestAsync"],
        [GuildRequests.TOKEN.DIALOG_LIST, "_onGuildDialogListAsync"],
        [GuildRequests.TOKEN.CHAT, "_onGuildChatAsync"],
        [LevelPotionUseRequest.GUID, "_onLevelPotionUseAsync"],
        [LevelPotionApplyRequest.GUID, "_onLevelPotionApplyAsync"],
        [GuildRequests.TOKEN.CONNECT, "_onGuildConnectAsync"],
        [GuildRequests.TOKEN.BOARD, "_onGuildBoardAsync"],
        [GuildRequests.TOKEN.PROFILE, "_onGuildProfileAsync"],
        [GuildRequests.TOKEN.APPLY, "_onGuildApplyAsync"],
        [GuildRequests.TOKEN.DISBAND, "_onGuildDisbandAsync"],
        [GuildRequests.TOKEN.RANKING_VIEW, "_onGuildRankingViewAsync"],
        [GuildRequests.TOKEN.HOUSE_ENTER, "_onGuildHouseEnterAsync"],
        [GuildRequests.TOKEN.HOUSE_LEAVE, "_onGuildHouseLeaveAsync"],
        [GuildRequests.TOKEN.FARM_HARVEST, "_onGuildFarmHarvestAsync"],
        [GuildRequests.TOKEN.FARM_WATER, "_onGuildFarmWaterAsync"],
        [GuildRequests.TOKEN.HOUSE_DISPENSE, "_onGuildHouseDispenseAsync"],
        [GuildRequests.TOKEN.HOUSE_OBJECT, "_onGuildHouseObjectAsync"],
        [GuildRequests.TOKEN.SUPPER_USE, "_onGuildSupperUseAsync"],
        [GuildRequests.TOKEN.SUPPER_BUFF, "_onGuildSupperBuffAsync"],
        [GuildRequests.TOKEN.DIALOG_PRESENCE, "_onGuildDialogPresenceAsync"],
        [GuildRequests.TOKEN.NAME_CHECK, "_onGuildNameCheckAsync"],
        [GuildRequests.TOKEN.CREATE, "_onGuildCreateAsync"],
        [GuildRequests.TOKEN.MISSION_PANEL, "_onGuildMissionPanelAsync"],
        [GuildRequests.TOKEN.GP_SHOP_BUY, "_onGuildGpShopBuyAsync"],
        [GuildRequests.TOKEN.NOTICE_WRITE, "_onGuildNoticeWriteAsync"],
        [GuildRequests.TOKEN.INTRODUCTION_WRITE, "_onGuildIntroductionWriteAsync"],
        [SocialRequests.TOKEN.WHISPER, "_onWhisperAsync"],
        [SocialRequests.TOKEN.MEGAPHONE, "_onMegaphoneAsync"],
        [LookRequests.TOKEN.WEAPON_EFFECT, "_onWeaponEffectAsync"],
        [LookRequests.TOKEN.HIDE_WEAPON, "_onHideWeaponAsync"],
        [LookRequests.TOKEN.HIDE_PART, "_onHidePartAsync"],
        [DyeRequests.TOKEN.SUBMIT, "_onDyeSubmitAsync"],
        [AccountExpeditionRequests.TOKEN.ASSIGN_MEMBER, "_onAccountExpeditionAssignMemberAsync"],
        [AccountExpeditionRequests.TOKEN.COLLECT_REWARD, "_onAccountExpeditionCollectRewardAsync"],
        [GachaRequests.TOKEN.SELECT_GACHA_OPEN, "_onSelectGachaOpen"],
        [GachaRequests.TOKEN.SELECT_GACHA_LIST, "_onSelectGachaListAsync"],
        [GachaRequests.TOKEN.SELECT_GACHA_DRAW, "_onSelectGachaDrawAsync"],
        [GachaRequests.TOKEN.ROLL_POOL, "_onGachaRollPoolAsync"],
        [DressItemRequests.TOKEN.GRANT_ITEM, "_onDressItemGrantAsync"],
        [DressItemRequests.TOKEN.AMPLE_COLOUR_SAVE, "_onDressAmpleColourSaveAsync"],
        [OutfitRequests.TOKEN.SAVE_NAME, "_onOutfitSaveNameAsync"],
        [OutfitRequests.TOKEN.SAVE_ALL, "_onOutfitSaveAllAsync"],
        [OutfitRequests.TOKEN.APPLY, "_onOutfitApplyAsync"],
        [OutfitRequests.TOKEN.SAVE_RULES, "_onOutfitSaveRulesAsync"],
        [OutfitRequests.TOKEN.SELECT_SLOT, "_onOutfitSelectSlotAsync"],
        [DyeFamilyRequests.TOKEN.MAKE_COLOUR_DYE, "_onMakeColourDyeAsync"],
        [DyeFamilyRequests.TOKEN.AMPLE_COLOUR, "_onAmpleColourAsync"],
        [DyeFamilyRequests.TOKEN.DYE_RANDOM_ROLL, "_onDyeRandomRollAsync"],
        [DyeFamilyRequests.TOKEN.DYE_EXTRACTION_USE, "_onDyeExtractionUseAsync"],
        [DyeFamilyRequests.TOKEN.BOARD_SEARCH, "_onBoardSearchAsync"],
        [ExchangeRequests.TOKEN.BUY, "_onExchangeBuyAsync"],
        [DyeOfferRequests.TOKEN.OFFER_LOOKUP, "_onDyeOfferLookupAsync"],
        [DyeOfferRequests.TOKEN.BUY, "_onDyeOfferBuyAsync"],
        [EnhanceRequests.TOKEN.PREVIEW, "_onEnhancePreviewAsync"],
        [EnhanceRequests.TOKEN.ACCESSORY_PREVIEW, "_onAccessoryEnhancePreviewAsync"],
        [EnhanceRequests.TOKEN.COMMIT, "_onEnhanceCommitAsync"],
        [EnhanceRequests.TOKEN.ACCESSORY_COMMIT, "_onAccessoryEnhanceCommitAsync"],
        [SkillRequests.TOKEN.ENHANCE_SELECT, "_onSkillEnhanceSelectAsync"],
        [SkillRequests.TOKEN.ENHANCE_FEED, "_onSkillEnhanceFeedAsync"],
        [SkillRequests.TOKEN.ENHANCE_COMMIT, "_onSkillEnhanceCommitAsync"],
        [SkillRequests.TOKEN.ENHANCE_CHARGE, "_onSkillEnhanceChargeAsync"],
        [GearTuningRequests.TOKEN.ENCHANT, "_onEnchantAsync"],
        [GearTuningRequests.TOKEN.ENCHANT_SLOT_UNLOCK, "_onEnchantSlotUnlockAsync"],
        [GearTuningRequests.TOKEN.ENCHANT_SLOT_SWITCH, "_onEnchantSlotSwitchAsync"],
        [GearTuningRequests.TOKEN.SPIRIT_INJECTION, "_onSpiritInjectionAsync"],
        [GearTuningRequests.TOKEN.SPIRIT_SLOT_UNLOCK, "_onSpiritSlotUnlockAsync"],
        [GearTuningRequests.TOKEN.GEM_COMBINE, "_onGemCombineAsync"],
        [GearTuningRequests.TOKEN.GEM_ROLLBACK, "_onGemRollbackAsync"],
        [GearTuningRequests.TOKEN.WEAPON_SYNTHESIS, "_onWeaponSynthesisAsync"],
        [ItemTuningRequests.TOKEN.OPEN, "_onItemTuningOpenAsync"],
        [ItemTuningRequests.TOKEN.PROCESS, "_onItemTuningProcessAsync"],
        [ItemTuningRequests.TOKEN.CLOSE, "_onItemTuningCloseAsync"],
        [ItemRarityUp.TOKEN.RARITY_UP, "_onItemRarityUpAsync"],
        [AmpleCraftRequests.TOKEN.SELECT_BOX, "_onAmpleSelectBoxAsync"],
        [AmpleCraftRequests.TOKEN.NEW_CANDIDATE, "_onAmpleNewCandidateAsync"],
        [AmpleCraftRequests.TOKEN.CRAFT, "_onAmpleCraftAsync"],
        [HotSpringRequests.TOKEN.ADD_POTION, "_onHotSpringAddPotionAsync"],
        [HotSpringRequests.TOKEN.BATHE, "_onHotSpringBatheAsync"],
        [ZoneChangeNotification.GUID, "_onZoneChangeNotification"],
        [TownMoveRequest.GUID, "_onTownMoveAsync"],
        [PetActionRequest.GUID, "_onPetActionAsync"],
        [MissionRequests.TOKEN.NPC_LOOK, "_onNpcLookAsync"],
        [MissionRequests.TOKEN.QUEST_PROGRESS_NOTIFY, "_onQuestProgressNotifyAsync"],
        [MissionRequests.TOKEN.MISSION_GUIDE_REWARD_CLAIM, "_onMissionGuideRewardClaimAsync"],
        [MissionRequests.TOKEN.GROWTH_MISSION_REWARD_CLAIM, "_onGrowthMissionRewardClaimAsync"],
        [MissionRequests.TOKEN.TODAY_MISSION_REWARD_CLAIM, "_onTodayMissionRewardClaimAsync"],
    ]);

    static PVP_REQUEST_HANDLERS = new Map([
        [PvpRequests.TOKEN.QUERY_CHANNEL_LIST, "_onPvpQueryChannelListAsync"],
        [PvpRequests.TOKEN.QUERY_STATE, "_onPvpQueryStateAsync"],
        [PvpRequests.TOKEN.REGISTER, "_onPvpRegisterAsync"],
        [PvpRequests.TOKEN.UNREGISTER, "_onPvpUnregisterAsync"],
        [PvpRequests.TOKEN.REGISTER_GAME_WAITING_QUEUE, "_onPvpRegisterGameWaitingQueueAsync"],
        [PvpRequests.TOKEN.UNREGISTER_GAME_WAITING_QUEUE, "_onPvpUnregisterGameWaitingQueueAsync"],
    ]);

    static PARTY_REQUEST_HANDLERS = new Map([
        [PartyRequests.TOKEN.CREATE_PARTY, "_onPartyCreatePartyAsync"],
        [PartyRequests.TOKEN.OPEN_SHIP, "_onPartyOpenShipAsync"],
        [PartyRequests.TOKEN.REGISTER_SERVER, "_onPartyRegisterServerAsync"],
        [PartyRequests.TOKEN.INVITE, "_onPartyInviteAsync"],
        [PartyRequests.TOKEN.ACCEPT, "_onPartyAcceptAsync"],
        [PartyRequests.TOKEN.REJECT, "_onPartyRejectAsync"],
        [PartyRequests.TOKEN.JOIN_SHIP, "_onPartyJoinShipAsync"],
        [PartyRequests.TOKEN.READY, "_onPartyReadyAsync"],
        [PartyRequests.TOKEN.CORE_BOOST_USE, "_onPartyCoreBoostUseAsync"],
        [PartyRequests.TOKEN.LEAVE, "_onPartyLeaveAsync"],
        [PartyRequests.TOKEN.LEAVE_WITH_HOST, "_onPartyLeaveWithHostAsync"],
        [PartyRequests.TOKEN.START_GAME, "_onPartyStartGameAsync"],
        [PartyRequests.TOKEN.QUEST_LOADED, "_onPartyQuestLoadedAsync"],
        [PartyRequests.TOKEN.PARTY_CHAT, "_onPartyChatAsync"],
        [PartyRequests.TOKEN.USE_REVIVE_ITEM, "_onPartyUseReviveItemAsync"],
        [PartyRequests.TOKEN.EXPEDITION_CHOICE, "_onPartyExpeditionChoiceAsync"],
        [PartyRequests.TOKEN.SHIP_LIST, "_onPartyShipListAsync"],
        [PartyRequests.TOKEN.BATTLE_SET_QUICK_SLOT, "_onPartyBattleSetQuickSlotAsync"],
        [PartyRequests.TOKEN.RELOAD_INVENTORY, "_onPartyReloadInventoryAsync"],
        [PartyRequests.TOKEN.RELOAD_RECORD, "_onPartyReloadRecordAsync"],
        [PartyRequests.TOKEN.RELOAD_QUEST_RECORDS, "_onPartyReloadQuestRecordsAsync"],
        [PartyRequests.TOKEN.RELOAD_ARRIVAL, "_onPartyReloadArrivalAsync"],
        [PartyRequests.TOKEN.RETRY_VOTE, "_onPartyRetryVoteAsync"],
        [PartyRequests.TOKEN.BLESS_STONE_PLACE, "_onPartyBlessStonePlaceAsync"],
        [PartyRequests.TOKEN.PROMOTE, "_onPartyPromoteAsync"],
        [PartyRequests.TOKEN.PARTY_INFO, "_onPartyInfoAsync"],
    ]);

    static QUEST_FLOW_REQUEST_HANDLERS = new Map([
        [WorldWire.TOKEN.FIGHT_LOAD, "_onQuestFlowFightLoad"],
        [WorldWire.TOKEN.FIGHT_LOAD_2, "_onQuestFlowFightLoad2"],
        [WorldWire.TOKEN.OWN_NAME_QUERY, "_onQuestFlowOwnNameQuery"],
        [WorldWire.TOKEN.PET_LIST, "_onQuestFlowPetList"],
        [WorldWire.TOKEN.TITLE_PROGRESS, "_onQuestFlowTitleProgress"],
        [BattleAnimationReportRequest.GUID, "_onQuestFlowAnimationReport"],
        [WorldWire.TOKEN.BATTLE_RESULT, "_onQuestFlowBattleResult"],
        [WorldWire.TOKEN.BASKET_UPDATE, "_onQuestFlowBasketUpdate"],
        [PartyRequests.TOKEN.RELOAD_INVENTORY, "_onQuestFlowReloadInventory"],
        [WorldWire.TOKEN.SETTLEMENT_ACK, "_onQuestFlowSettlementAck"],
        [WorldWire.TOKEN.WORLD_LOAD_3_QUEST_RECORDS, "_onQuestFlowWorldLoad3QuestRecords"],
        [WorldWire.TOKEN.SETTLEMENT_UPLOAD, "_onQuestFlowSettlementUpload"],
        [WorldWire.TOKEN.EXPEDITION_CHOICE, "_onQuestFlowExpeditionChoice"],
        [WorldWire.TOKEN.VILLAGE_ARRIVAL, "_onQuestFlowVillageArrival"],
        [WorldWire.TOKEN.CLIENT_EVENT_REPORT, "_onQuestFlowClientEventReport"],
        [WorldWire.TOKEN.GODDESS_PROMPT, "_onQuestFlowGoddessPrompt"],
        [WorldWire.TOKEN.REVIVE, "_onQuestFlowRevive"],
        [WorldWire.TOKEN.ABANDON, "_onQuestFlowAbandon"],
        [WorldWire.TOKEN.REPAIR_COST_QUERY, "_onQuestFlowRepairCostQuery"],
        [WorldWire.TOKEN.REPAIR_ITEMS, "_onQuestFlowRepairItems"],
        [WorldWire.TOKEN.STATUS_EFFECTS_QUERY, "_onQuestFlowStatusEffectsQuery"],
        [InBattleUnnamedExchange.GUID, "_onQuestFlowInBattleUnnamedExchange"],
    ]);

    static OUTSIDE_QUEST_FLOW_REQUEST_HANDLERS = new Map([
        [WorldWire.TOKEN.SHOP_CATALOG, "_onShopCatalogAsync"],
        [WorldWire.TOKEN.CASH_SHOP_CATALOG, "_onCashShopCatalogAsync"],
        [WorldWire.TOKEN.BACK_TO_CHAR_SELECT, "_noAnswer"],
        [WorldWire.TOKEN.TITLE_EQUIP, "_onTitleEquipAsync"],
        [WorldWire.TOKEN.TITLE_COLOUR, "_onTitleColourAsync"],
        [WorldWire.TOKEN.PATTERN_WEAR, "_onPatternWearAsync"],
        [WorldWire.TOKEN.PATTERN_FAVORITES, "_onPatternFavoritesAsync"],
        [WorldWire.TOKEN.PHOTO_PRESET_SAVE, "_onPhotoPresetSaveAsync"],
        [PostProcessingPresetSaveRequest.GUID, "_onPostProcessingPresetSaveAsync"],
        [WorldWire.TOKEN.TRANSFORM, "_onTransformAsync"],
        [WorldWire.TOKEN.TRANSFORM_END, "_onTransformEndAsync"],
        [WorldWire.TOKEN.MALL_WINDOW_OPEN, "_onMallWindowOpenAsync"],
        [WorldShopWindowRefreshRequest.GUID, "_onShopWindowRefreshAsync"],
        [WorldWire.TOKEN.QUEST_BOARD, "_onQuestBoardAsync"],
        [WorldWire.TOKEN.WORLD_LOAD_1, "_onWorldLoad1Async"],
        [WorldWorldLoad2RegionRequest.GUID, "_onWorldLoad2RegionAsync"],
        [WorldWire.TOKEN.WORLD_LOAD_3_QUEST_RECORDS, "_onWorldLoad3QuestRecordsAsync"],
        [PartyRequests.TOKEN.RELOAD_INVENTORY, "_onReloadInventoryAsync"],
        [WorldWire.TOKEN.SETTLEMENT_ACK, "_onReloadQuestRecordsAsync"],
        [WorldWire.TOKEN.WORLD_LOAD_4, "_onWorldLoad4Async"],
        [WorldWire.TOKEN.WORLD_LOAD_5, "_onWorldLoad5Async"],
        [WorldWire.TOKEN.QUICK_QUEST_LIST, "_onQuickQuestListAsync"],
        [WorldWire.TOKEN.IDLE_ACK, "_onIdleAckAsync"],
        [WorldWire.TOKEN.QUEST_JOURNAL, "_onQuestJournalAsync"],
        [WorldWire.TOKEN.LEAVE_INN, "_onLeaveInnAsync"],
        [WorldWire.TOKEN.VILLAGE_ENTER, "_onVillageEnterAsync"],
        [WorldWire.TOKEN.QUICK_SLOT_REFRESH, "_onQuickSlotRefreshAsync"],
        [WorldWire.TOKEN.QUICK_SLOT_BIND, "_onQuickSlotBindAsync"],
        [WorldWire.TOKEN.QUICK_SLOT_MOVE, "_onQuickSlotMoveAsync"],
        [WorldWire.TOKEN.VILLAGE_ENTRY, "_onVillageEntryAsync"],
        [WorldWire.TOKEN.VILLAGE_ENTRY_ACK, "_onVillageEntryAckAsync"],
        [WorldWire.TOKEN.UI_OP, "_onUiOpAsync"],
        [VillageEnterRequests.TOKEN.HOT_SPRING_POWDERS, "_onHotSpringPowdersAsync"],
        [VillageEnterRequests.TOKEN.PRODUCT_LIST, "_onProductListAsync"],
        [VillageEnterRequests.TOKEN.EVENT_NOTIFY_IDS, "_onEventNotifyIdsAsync"],
        [VillageEnterRequests.TOKEN.HERO_LEAP_CHECK, "_onHeroLeapCheckAsync"],
        [WorldWire.TOKEN.QUICK_SLOT_USE, "_onQuickSlotUseAsync"],
        [WorldWire.TOKEN.ACTION_POINTS_QUERY, "_onActionPointsQueryAsync"],
        [StoryRequests.TOKEN.PATH_PICK, "_onPathPickAsync"],
        [StoryRequests.TOKEN.TOWN_GUIDE_QUERY, "_onTownGuideQueryAsync"],
        [StoryRequests.TOKEN.HERO_PATH_QUEST_START, "_onHeroPathQuestStartAsync"],
        [StoryRequests.TOKEN.HERO_PATH_CLAIM, "_onHeroPathClaimAsync"],
        [QuestPanelNotifyRequest.GUID, "_onQuestPanelNotifyAsync"],
        [InteractionRewardRequest.GUID, "_onInteractionRewardAsync"],
        [CouponShopLimitsQuery.GUID, "_onCouponShopLimitsAsync"],
        [CouponShopBuyRequest.GUID, "_onCouponShopBuyAsync"],
        [HeroPathTabQueryRequest.GUID, "_onHeroPathTabQuery"],
        [BattlePassClaimAllRequest.GUID, "_onBattlePassClaimAllAsync"],
        [TowerFloorProbeRequest.GUID, "_onTowerFloorProbeAsync"],
        [ReviveServiceSelectRequest.GUID, "_onReviveServiceSelectAsync"],
        [VillageSupportAcceptRequest.GUID, "_onVillageSupportAcceptAsync"],
        [RankingRequests.TOKEN.SUBSCRIBE, "_onRankingSubscribeAsync"],
        [RankingRequests.TOKEN.LIST, "_onRankingListAsync"],
        [CharCreateRequests.TOKEN.OPEN_EDIT, "_onCharEditOpen"],
        [CharCreateRequests.TOKEN.CHECK_NAME, "_onCharNameCheckAsync"],
        [CharCreateRequests.TOKEN.CREATE, "_onCharCreateAsync"],
        [CharCreateRequests.TOKEN.DELETE_CHAR, "_onCharDeleteAsync"],
        [CharCreateRequests.TOKEN.CANCEL_DELETE, "_onCharDeleteCancelAsync"],
        [SettingsRequests.TOKEN.KEY_BINDING, "_onKeyBindingAsync"],
        [SettingsRequests.TOKEN.CONSOLE_VARIABLE, "_onConsoleVariableAsync"],
        [SettingsRequests.TOKEN.CHAT_TAB, "_onChatTabAsync"],
        [SettingsRequests.TOKEN.UI_OPTION, "_onUiOptionAsync"],
        [SettingsRequests.TOKEN.UI_LAYOUT, "_onUiLayoutAsync"],
        [SettingsRequests.TOKEN.UI_LAYOUT_QUERY, "_onUiLayoutQueryAsync"],
        [AssignmentSlotQueryRequest.GUID, "_onAssignmentSlotQueryAsync"],
        [TimeShopSlotOpenRequest.GUID, "_onTimeShopSlotOpenAsync"],
        [TimeShopFreeRewardClaimRequest.GUID, "_onTimeShopFreeRewardClaimAsync"],
    ]);

    constructor({ logger, runtime, worldTopic, userService, worldService, battleService, charService, pvpService, onWorldAttached = null, onClientGone = null }) {
        super({ logger });
        this._charService = charService;
        this._pvpService = pvpService;
        this._battleService = battleService;
        this._runtime = runtime;
        this._worldTopic = worldTopic;
        this._userService = userService;
        this._worldService = worldService;
        this._onWorldAttached = onWorldAttached;
        this._onClientGone = onClientGone;
        this._connections = new Map();
        this._pendingOfflineBySn = new Map();
        // every chain promise handed out by _enqueue until it settles (a closed socket drops its _connections entry first)
        this._chainPromises = new Set();
    }

    onConnect(socket) {
        super.onConnect(socket);
        const connection = new WorldConnection(WorldWire.serverCipher(this._runtime.randomBytes(4).readUInt32BE(0)));
        this._connections.set(socket, connection);
        socket.write(connection.cipher.keying);
        this._logger.recordTcpOutput?.("frame world s2c keying", connection.cipher.keying);
        this._logger.log(`world <- connect -> keying ${connection.cipher.keying.length}B`);
        this.keepOnClose(socket, () => {
            this._worldTopic.closeWorld(socket);
            this._connections.delete(socket);
            // a socket closed by the client (or the client process dying) without a logout: the shutdown logic decides
            if (connection.sn !== null && !connection.replaced) this._onClientGone?.(connection.sn);
        });
        this._enqueue(socket, () => this._userService.pushConnectAsync((frames) => this._send(socket, frames)));
    }

    onData(socket, data) {
        super.onData(socket, data);
        const connection = this._connections.get(socket);
        if (connection === undefined) return;
        try {
            connection.plain = Buffer.concat([connection.plain, connection.cipher.decrypt(data)]);
            this._takeQuestions(socket, connection);
        } catch (error) {
            this._logger.logError("world c2s decode failed", error, connection.plain);
        }
    }

    _takeQuestions(socket, connection) {
        while (connection.plain.length > 0) {
            if (connection.sn === null) {
                const blob = WorldWire.parseLoginBlob(connection.plain, 0);
                if (blob === null) return;
                if (blob.nexonSn === null) throw new Error(`login blob passport unmapped: ${blob.passport}`);
                const raw = connection.plain.subarray(0, blob.end);
                connection.plain = connection.plain.subarray(blob.end);
                connection.sn = blob.nexonSn;
                this._replaceOlderConnection(blob.nexonSn, socket, connection);
                this._worldTopic.attachWorld(blob.nexonSn, socket).keep(() => this._goOffline(blob.nexonSn));
                this._worldTopic.bindWorldWriter(blob.nexonSn, socket, (frames) => this._send(socket, frames));
                this._onWorldAttached?.(blob.nexonSn);
                this._waitForPendingOffline(blob.nexonSn, connection);
                this._logger.log(`world <- login blob ${blob.total}B sn=${blob.nexonSn}`);
                this._enqueue(socket, () => this._userService.pushLoginAsync(blob.nexonSn), "login", raw);
                continue;
            }
            const frame = WorldWire.peekClientTagFrame(connection.plain, 0);
            if (frame === null) return;
            connection.plain = connection.plain.subarray(frame.frameLen);
            const sn = connection.sn;
            const token = WorldWire.requestToken(frame.body);
            this._enqueue(socket, () => this._dispatchAsync(sn, frame.body), `tag=${frame.tag} guid=${token}`, frame.body);
        }
    }

    // one world connection per sn: the older one goes offline and closes, the new one waits for what it still runs
    _replaceOlderConnection(sn, socket, connection) {
        const worldSocket = this._worldTopic.session(sn)?.worldSocket ?? null;
        if (worldSocket === null || worldSocket === socket) return;
        const older = this._connections.get(worldSocket);
        if (older !== undefined) older.replaced = true;
        connection.chain = older?.chain ?? connection.chain;
        this.closeConnection(worldSocket);
        worldSocket.destroy();
    }

    async _dispatchAsync(sn, body) {
        const session = this._worldTopic.session(sn);
        if (session === null) return this._logger.log(`world <- request after the logout of sn=${sn} -> no answer`);
        const token = WorldWire.requestToken(body);
        const followsArrivalRequest = session.previousWorldRequestWasArrival;
        session.previousWorldRequestWasArrival = token === PartyReloadArrivalRequest.GUID && body.length === 17 && body[16] === 1;
        if (token === GuildRequests.TOKEN.DIALOG_LIST) session.isTownArrivalAsked = true;
        if (token === WorldWire.TOKEN.VILLAGE_ENTER) session.isTownArrivalAsked = false;
        if (token === NGuardBlackCipherAttestationUpload.GUID) return this._doNothingNGuardBlackCipher(body);
        if (token === SecondPasswordRequests.TOKEN.SET_UP) return await this._userService.pushSecondPasswordSetUpAsync(sn, SecondPasswordRequests.pin2(body));
        
        if (token === WorldSecondPasswordSubmitRequest.GUID) return await this._userService.pushSecondPasswordAsync(sn, WorldWire.secwinPinFromBody(body));
        if (!session.secwinPassed && WorldWire.isSecwinSubmitBody(body)) return await this._userService.pushSecondPasswordAsync(sn, WorldWire.secwinPinFromBody(body));
        if (this._battleService.takes(sn, token, PartyRequests.isPartyExpeditionChoice(body), PartyRequests.isRetry(body))) return await this._partyAsync(sn, body);
        if (PvpRequests.isPvpToken(token)) return await this._pvpAsync(sn, body);
        const handlerName = WorldTCPController.REQUEST_HANDLERS.get(token);
        if (handlerName !== undefined) return await this[handlerName].call(this, sn, body, session, followsArrivalRequest);
        const inQuestFlow = session.expedition !== null && await this._battleService.hasBattleAsync(session.expedition.questKey);
        const expeditionPush = inQuestFlow ? this._expeditionPush(sn, session, body) : null;
        return expeditionPush !== null ? await expeditionPush() : await this._worldAsync(sn, session, body);
    }

    // channel change / leave the character's partition before the answer
    async _onDialogueEndAsync(sn, body) {
        await this._worldService.pushLeaveAsync(sn);
        if (body.length !== 81) return this._noAnswer(sn, body);
        const { channel, partitionId, cell, pose } = VillageWire.channelEnter2(body);
        return await this._worldService.pushChannelEnterAsync(sn, channel, partitionId, cell, pose);
    }

    async _onBackToCharacterSelectAsync(sn, body) {
        await this._worldService.pushLeaveAsync(sn);
        this._pvpService.handleCharacterSelectReturn2(sn);
        if (body.length !== 17) return this._noAnswer(sn, body);
        await this._worldService.pushGuildMemberOfflineAsync(sn);
        return await this._userService.pushBackToCharSelectAsync(sn);
    }

    async _onWorldLoadRequestAsync(sn, body) {
        const isPicked = await this._userService.pickCharAsync(sn, WorldWire.worldLoadRosterIndex(body));
        return isPicked ? await this._charService.pushWorldLoadsAsync(sn) : undefined;
    }

    async _onDossierViewAsync(sn, body) {
        return await this._charService.pushDossierAsync(sn, WorldWire.dossierTargetName(body));
    }

    async _onCraftCommissionMenuAsync(sn, body) {
        return await this._charService.pushCraftCommissionMenuAsync(sn, WorldWire.craftCommissionCrafterCharId(body));
    }

    async _onCraftCommissionOrderAsync(sn, body) {
        const order = WorldWire.craftCommissionOrder(body);
        return order !== null ? await this._charService.pushCraftCommissionOrderAsync(sn, order) : this._noAnswer(sn, body);
    }

    async _onCraftCommissionCollectAsync(sn, body) {
        const collect = CraftCommissionCollectRequest.read(body);
        return collect !== null ? await this._charService.pushCraftCommissionCollectAsync(sn, collect) : this._noAnswer(sn, body);
    }

    async _onPartyFeatherUseAsync(sn, body) {
        const use = PartyFeatherUseRequest.read(body);
        return use !== null ? await this._battleService.pushPartyFeatherUseAsync(sn, use) : this._noAnswer(sn, body);
    }

    // a report: no answer
    _onCharMotionStateReport(sn, body) {
        const report = CharMotionStateReport.read(body);
        if (report === null) {
            this._logger.log(`world <- motion report of ${body.length}B outside its layout -> ignored (sn=${sn})`);
            return;
        }
        this._battleService.handleMotionStateReport(sn, report);
        this._doNothing(sn, body);
    }

    // the death dialog's return-to-village click: no answer
    _onDeathNotify(sn, body) {
        this._battleService.markDownOnDeathAsk(sn, "the death notify");
        this._noAnswer(sn, body);
    }

    async _onManufactureCraftAsync(sn, body) {
        const craft = ManufactureCraftRequest.read(body);
        return craft !== null ? await this._charService.pushManufactureCraftAsync(sn, craft) : this._noAnswer(sn, body);
    }

    async _onCraftShopCraftAsync(sn, body) {
        const craft = CraftShopCraftRequest.read(body);
        return craft !== null ? await this._charService.pushCraftShopCraftAsync(sn, craft) : this._noAnswer(sn, body);
    }

    async _onCharacterSearchAsync(sn, body) {
        return await this._charService.pushCharSearchAsync(sn, WorldWire.characterSearchNames(body));
    }

    async _onRankingPageAsync(sn, body) {
        const { category, page, rowCount } = WorldWire.rankingPageRequest(body);
        return await this._charService.pushRankingPageAsync(sn, category, page, rowCount);
    }

    async _onRankingMemberEquipmentAsync(sn, body) {
        return await this._charService.pushMemberEquipmentAsync(sn, WorldWire.rankingMemberName(body));
    }

    async _onExpeditionJoinAsync(sn, body) {
        return await this._battleService.pushJoinAsync(sn, WorldWire.expeditionQuestKey(body), WorldWire.expeditionJoinTitle(body), WorldWire.expeditionJoinDifficulty(body), WorldWire.expeditionJoinFlags(body));
    }

    async _onExpeditionRejoinAsync(sn, body) {
        return await this._battleService.pushRejoinAsync(sn, WorldWire.expeditionQuestKey(body));
    }

    async _onEquipItemAsync(sn, body) {
        const { equipPart, itemId } = EquipmentRequests.equipItem2(body);
        return await this._charService.pushEquipItemAsync(sn, equipPart, itemId);
    }

    async _onMoveItemAsync(sn, body) {
        const { itemId, tabNo, slotIdx } = EquipmentRequests.moveItem2(body);
        return await this._charService.pushMoveItemAsync(sn, itemId, tabNo, slotIdx);
    }

    async _onSortItemsAsync(sn, body) {
        const { tabNo } = EquipmentRequests.sortItems2(body);
        return await this._charService.pushSortItemsAsync(sn, tabNo);
    }

    // the same 29-B body with the uid and id all ff is the dismiss: no answer
    async _onMateSelectAsync(sn, body) {
        const { mateUid, mateId } = MateRequests.select2(body);
        return await this._charService.pushMateSelectAsync(sn, mateUid, mateId);
    }

    async _onMateTraitUpAsync(sn, body) {
        const { mateUid, mateId, traitId } = MateRequests.traitUp2(body);
        return await this._charService.pushMateTraitUpAsync(sn, mateUid, mateId, traitId);
    }

    async _onMateBodyAsync(sn, body) {
        const { mateUid, mateId, groupNo, value } = MateRequests.body2(body);
        return await this._charService.pushMateBodyAsync(sn, mateUid, mateId, groupNo, value);
    }

    async _onSkillTrainAsync(sn, body) {
        const { skillKey, requestAp } = SkillRequests.train2(body);
        return await this._charService.pushTrainSkillAsync(sn, skillKey, requestAp);
    }

    async _onSkillLearnAsync(sn, body) {
        const { skillKey } = SkillRequests.learn2(body);
        return await this._charService.pushTrainSkillAsync(sn, skillKey, null);
    }

    async _onPetPreschoolOpenAsync(sn, body) {
        PetRequests.bare2(body);
        return await this._charService.pushPetPreschoolOpenAsync(sn);
    }

    async _onPetPreschoolDepositAsync(sn, body) {
        return await this._charService.pushPetPreschoolDepositAsync(sn, PetRequests.preschoolDeposit2(body));
    }

    async _onPetPreschoolRecallAsync(sn, body) {
        PetRequests.bare2(body);
        return await this._charService.pushPetPreschoolRecallAsync(sn);
    }

    async _onPetSummonAsync(sn, body) {
        return await this._charService.pushPetSummonAsync(sn, PetRequests.summon2(body));
    }

    async _onPetCreateAsync(sn, body) {
        return await this._charService.pushPetCreateAsync(sn, PetRequests.readCreate(body));
    }

    _onPetBattleReport(sn, body) {
        return this._logger.debug(`world <- pet battle report ${body.length}B -> accepted, no answer (sn=${sn})`);
    }

    async _onSelectEquipmentSetAsync(sn, body) {
        return await this._charService.pushSelectEquipSetAsync(sn, EquipmentRequests.selectEquipSet2(body));
    }

    async _onSetQuickSlotAsync(sn, body) {
        const { shortcut, slotIndex } = EquipmentRequests.setQuickSlot2(body);
        return await this._charService.pushSetQuickSlotAsync(sn, slotIndex, shortcut);
    }

    async _onRenameEquipmentSetAsync(sn, body) {
        const { setTab, name } = EquipmentRequests.renameEquipSet2(body);
        return await this._charService.pushRenameEquipSetAsync(sn, setTab, name);
    }

    async _onQueryNpcTalkAsync(sn, body) {
        const { placeId, npcId, storyLine, command, keywordId } = NpcWire.queryTalk2(body);
        if (storyLine !== "") return await this._worldService.pushStorylineTalkAsync(sn, npcId, storyLine, command);
        if (Object.hasOwn(BOND_TALK_SCRIPTS.places, placeId) || Object.hasOwn(MercRoomTalks.PLACES, placeId)) return await this._worldService.pushBondTalkAsync(sn, placeId, command, keywordId);
        return await this._worldService.pushQueryTalkAsync(sn, npcId, command);
    }

    async _onExecuteNpcServerCommandAsync(sn, body) {
        return await this._worldService.pushServerCommandAsync(sn, NpcWire.serverCommand2(body));
    }

    async _onNpcSelectButtonAsync(sn, body) {
        return await this._worldService.pushSelectButtonAsync(sn, NpcWire.selectButton2(body));
    }

    async _onNpcLookAsync(sn, body) {
        return await this._charService.pushNpcLookAsync(sn, MissionRequests.npcLook2(body));
    }

    async _onQuestProgressNotifyAsync(sn, body) {
        return await this._charService.pushQuestProgressStorylinesAsync(sn, MissionRequests.questProgressNotify2(body));
    }

    async _onMissionGuideRewardClaimAsync(sn, body) {
        return await this._charService.pushMissionGuideRewardClaimAsync(sn, MissionRequests.missionGuideRewardClaim2(body));
    }

    async _onGrowthMissionRewardClaimAsync(sn, body) {
        return await this._charService.pushGrowthMissionRewardClaimAsync(sn, MissionRequests.growthMissionRewardClaim2(body));
    }

    async _onTodayMissionRewardClaimAsync(sn, body) {
        return await this._worldService.pushTodayMissionClaimAsync(sn, MissionRequests.todayMissionRewardClaim2(body));
    }

    async _onOpenShopAsync(sn, body) {
        return await this._worldService.pushShopOpenAsync(sn, ShopRequests.openShop2(body));
    }

    async _onShopBuyAsync(sn, body) {
        const { shop, entryIndex, count } = ShopRequests.buy2(body);
        return await this._worldService.pushBuyAsync(sn, shop, entryIndex, count);
    }

    async _onShopSellAsync(sn, body) {
        const { itemId, count } = ShopRequests.sell2(body);
        return await this._worldService.pushSellAsync(sn, itemId, count);
    }

    _onOpenBox(sn, body) {
        return this._logger.debug(`world <- open box (not served) (sn=${sn})`);
    }

    async _onUseItemAsync(sn, body) {
        const request = ItemRequests.useItem2(body);
        this._logger.debug(`world <- use item itemId=${request.itemId} targetItemId=${request.targetItemId} count=${request.count} text=${JSON.stringify(request.text)} (sn=${sn})`);
        return await this._charService.pushUseItemAsync(sn, request);
    }

    async _onQuickBulkUseAsync(sn, body) {
        const request = ItemRequests.quickBulkUse2(body);
        this._logger.debug(`world <- quick bulk use itemId=${request.itemId} count=${request.count} (sn=${sn})`);
        return await this._charService.pushQuickBulkUseAsync(sn, request);
    }

    async _onItemDiscardAsync(sn, body) {
        return await this._charService.pushItemDiscardAsync(sn, ItemRequests.discard2(body));
    }

    async _onStorageExpansionUseAsync(sn, body) {
        return await this._charService.pushStorageExpansionUseAsync(sn, ItemRequests.storageExpansionUse2(body));
    }

    async _onSelectPackageChoiceAsync(sn, body) {
        return await this._charService.pushSelectPackageChoiceAsync(sn, ItemRequests.selectPackageChoice2(body));
    }

    async _onSelectPackagePickAsync(sn, body) {
        return await this._charService.pushSelectPackageChoiceAsync(sn, ItemRequests.selectPackagePick2(body));
    }

    async _onRemoveExpiredItemsAsync(sn, body) {
        ItemRequests.removeExpired2(body);
        return await this._charService.pushRemoveExpiredItemsAsync(sn);
    }

    async _onGlossApplyAsync(sn, body) {
        return await this._charService.pushGlossApplyAsync(sn, ItemRequests.glossApply2(body));
    }

    async _onPatternItemUseAsync(sn, body) {
        return await this._charService.pushPatternItemUseAsync(sn, ItemRequests.patternItemUse2(body));
    }

    async _onOrnamentWearAsync(sn, body) {
        return await this._charService.pushOrnamentWearAsync(sn, ItemRequests.ornamentWear2(body));
    }

    async _onDressCartStateAsync(sn, body) {
        DressCartRequests.state2(body);
        return await this._charService.pushDressCartStateAsync(sn);
    }

    async _onDressCartAddAsync(sn, body) {
        return await this._charService.pushDressCartAddAsync(sn, DressCartRequests.add2(body));
    }

    async _onDressCartRemoveAsync(sn, body) {
        return await this._charService.pushDressCartRemoveAsync(sn, DressCartRequests.remove2(body));
    }

    async _onFavoriteColoursQueryAsync(sn, body) {
        FavoriteColoursRequests.query2(body);
        return await this._charService.pushFavoriteColoursAsync(sn);
    }

    async _onFavoriteColoursSaveAsync(sn, body) {
        return await this._charService.pushFavoriteColoursSaveAsync(sn, FavoriteColoursRequests.save2(body));
    }

    async _onDressCartPriceQueryAsync(sn, body) {
        return await this._charService.pushDressCartPricesAsync(sn, DressCartRequests.priceQuery2(body));
    }

    async _onCustomizePurchaseAsync(sn, body) {
        return await this._charService.pushCustomizePurchaseAsync(sn, CustomizeRequests.purchase2(body));
    }

    async _onDyeColorSlotSelectAsync(sn, body) {
        return await this._charService.pushDyeColorSlotSelectAsync(sn, DyeSlotRequests.colorSlotSelect2(body));
    }

    async _onDyeCashAsync(sn, body) {
        return await this._charService.pushDyeCashAsync(sn, DyeSlotRequests.dyeCash2(body));
    }

    async _onTakeAccountMailAsync(sn, body) {
        return await this._worldService.pushTakeUserMailAsync(sn, MailRequests.takeUserMail2(body));
    }

    async _onTakeCharMailAsync(sn, body) {
        return await this._worldService.pushTakeCharMailAsync(sn, MailRequests.takeCharMail2(body));
    }

    async _onMailOpenAsync(sn, body) {
        return await this._worldService.pushMailOpenAsync(sn, MailRequests.open2(body));
    }

    async _onMailDetailAsync(sn, body) {
        return await this._worldService.pushMailDetailAsync(sn, MailRequests.detail2(body));
    }

    async _onMailRecipientQueryAsync(sn, body) {
        return await this._worldService.pushMailRecipientAsync(sn, MailRequests.recipientQuery2(body));
    }

    async _onMailSendAsync(sn, body) {
        return await this._worldService.pushMailSendAsync(sn, MailRequests.send2(body));
    }

    async _onMailSendCompletedAsync(sn, body) {
        MailRequests.sendCompleted2(body);
        return await this._worldService.pushMailSendCompletedAsync(sn);
    }

    async _onWalletDepositAsync(sn, body) {
        return await this._worldService.pushWalletDepositAsync(sn, WalletRequests.amount2(body));
    }

    async _onWalletWithdrawAsync(sn, body) {
        return await this._worldService.pushWalletWithdrawAsync(sn, WalletRequests.amount2(body));
    }

    async _onGoldMarketOpenAsync(sn, body) {
        GoldMarketRequests.open2(body);
        return await this._worldService.pushGoldMarketOpenAsync(sn);
    }

    async _onGoldMarketBuyAsync(sn, body) {
        return await this._worldService.pushGoldMarketBuyAsync(sn, GoldMarketRequests.buy2(body));
    }

    async _onGoldMarketSellAsync(sn, body) {
        return await this._worldService.pushGoldMarketSellAsync(sn, GoldMarketRequests.sell2(body));
    }

    async _onGoldMarketMySellOrdersAsync(sn, body) {
        GoldMarketRequests.mySellOrders2(body);
        return await this._worldService.pushGoldMarketMySellOrdersAsync(sn);
    }

    async _onMallStorageListAsync(sn, body) {
        MallRequests.storageList2(body);
        return await this._worldService.pushMallStorageAsync(sn);
    }

    async _onMallStorageTakeAsync(sn, body) {
        return await this._worldService.pushMallStorageTakeAsync(sn, MallRequests.storageTake2(body));
    }

    async _onMallWishListAsync(sn, body) {
        return await this._worldService.pushWishListAsync(sn, MallRequests.wishList2(body));
    }

    async _onTradeBoardCategoryPageAsync(sn, body) {
        const request = TradeBoardRequests.categoryPage2(body);
        const colour = DyeColourOffers.searchedColourOf(request.filters);
        if (colour === null) return await this._charService.pushTradeBoardCategoryAsync(sn, request);
        return await this._charService.pushTradeBoardDyeColourPageAsync(sn, { category: request.category, subCategory: request.subCategory, pageSize: request.pageSize, page: request.page, colour });
    }

    async _onObjectRequestAsync(sn, body) {
        const { op, objectId, state } = SocialRequests.objectRequest2(body);
        this._logger.debug(`world <- object request op=${op} objectId=${objectId} state=${JSON.stringify(state)} (sn=${sn})`);
        return await this._worldService.pushObjectRequestAsync(sn, op, objectId, state);
    }

    async _onGuildDialogListAsync(sn, body) {
        GuildRequests.dialogList2(body);
        return await this._worldService.pushGuildDialogListAsync(sn);
    }

    async _onLevelPotionUseAsync(sn, body) {
        return await this._charService.pushLevelPotionUseAsync(sn, WorldWire.levelPotionItemId(body));
    }

    async _onLevelPotionApplyAsync(sn, body) {
        return await this._charService.pushLevelPotionApplyAsync(sn, WorldWire.levelPotionItemId(body));
    }

    async _onGuildChatAsync(sn, body) {
        return await this._worldService.pushGuildChatAsync(sn, GuildRequests.chat2(body));
    }

    async _onGuildBoardAsync(sn, body) {
        GuildRequests.board2(body);
        return await this._worldService.pushGuildBoardAsync(sn);
    }

    async _onGuildProfileAsync(sn, body) {
        return await this._worldService.pushGuildProfileAsync(sn, GuildRequests.profile2(body));
    }

    async _onGuildApplyAsync(sn, body) {
        const { guildId, message } = GuildRequests.apply2(body);
        return await this._charService.pushGuildApplyAsync(sn, guildId, message);
    }

    async _onGuildDisbandAsync(sn, body) {
        GuildRequests.disband2(body);
        return await this._charService.pushGuildDisbandAsync(sn);
    }

    async _onGuildConnectAsync(sn, body) {
        return await this._worldService.pushGuildConnectAsync(sn, GuildRequests.connect2(body));
    }

    async _onGuildRankingViewAsync(sn, body) {
        return await this._worldService.pushGuildRankingAsync(sn, GuildRequests.rankingView2(body));
    }

    async _onGuildHouseEnterAsync(sn, body) {
        GuildRequests.houseMove2(body);
        return await this._worldService.pushGuildHouseEnterAsync(sn);
    }

    async _onGuildHouseLeaveAsync(sn, body) {
        GuildRequests.houseMove2(body);
        return await this._worldService.pushGuildHouseLeaveAsync(sn);
    }

    async _onGuildFarmHarvestAsync(sn, body) {
        return await this._worldService.pushGuildFarmHarvestAsync(sn, GuildRequests.farmHarvest2(body));
    }

    async _onGuildSupperUseAsync(sn, body) {
        return await this._worldService.pushGuildSupperUseAsync(sn, GuildRequests.supperUse2(body));
    }

    async _onGuildSupperBuffAsync(sn, body) {
        GuildRequests.supperBuff2(body);
        return await this._worldService.pushGuildSupperBuffAsync(sn);
    }

    async _onGuildHouseObjectAsync(sn, body) {
        GuildRequests.houseObject2(body);
        return await this._worldService.pushGuildHouseObjectAsync(sn);
    }

    async _onGuildHouseDispenseAsync(sn, body) {
        return await this._worldService.pushGuildHouseDispenseAsync(sn, GuildRequests.houseDispense2(body));
    }

    async _onGuildFarmWaterAsync(sn, body) {
        return await this._worldService.pushGuildFarmWaterAsync(sn, GuildRequests.farmWater2(body));
    }

    async _onGuildDialogPresenceAsync(sn, body) {
        GuildRequests.dialogPresence2(body);
        return await this._worldService.pushGuildDialogPresenceAsync(sn);
    }

    async _onGuildNameCheckAsync(sn, body) {
        return await this._worldService.pushGuildNameCheckAsync(sn, GuildRequests.guildName2(body));
    }

    async _onGuildCreateAsync(sn, body) {
        return await this._worldService.pushGuildCreateAsync(sn, GuildRequests.guildName2(body));
    }

    async _onGuildMissionPanelAsync(sn, body) {
        GuildRequests.missionPanel2(body);
        return await this._worldService.pushGuildMissionPanelAsync(sn);
    }

    async _onGuildGpShopBuyAsync(sn, body) {
        GuildRequests.gpShopBuy2(body);
        return await this._worldService.pushGuildGpShopBuyAsync(sn);
    }

    async _onGuildNoticeWriteAsync(sn, body) {
        return await this._worldService.pushGuildNoticeWriteAsync(sn, GuildRequests.guildText2(body));
    }

    async _onGuildIntroductionWriteAsync(sn, body) {
        return await this._worldService.pushGuildIntroductionWriteAsync(sn, GuildRequests.guildText2(body));
    }

    async _onWhisperAsync(sn, body) {
        const line = SocialRequests.whisper2(body);
        this._logger.debug(`world <- whisper receiverName=${JSON.stringify(line.receiverName)} message=${JSON.stringify(line.message)} word=0x${line.word.toString(16)}, body ${body.subarray(16).toString("hex")} (sn=${sn})`);
        return await this._worldService.pushWhisperAsync(sn, line);
    }

    async _onMegaphoneAsync(sn, body) {
        const line = SocialRequests.megaphone2(body);
        this._logger.debug(`world <- megaphone itemId=${line.itemId} isBlessphone=${line.isBlessphone} isChannel=${line.isChannel} message=${JSON.stringify(line.message)} word=0x${line.word.toString(16)}, body ${body.subarray(16).toString("hex")} (sn=${sn})`);
        return await this._worldService.pushMegaphoneAsync(sn, line);
    }

    async _onWeaponEffectAsync(sn, body) {
        const request = LookRequests.weaponEffect2(body);
        this._logger.debug(`world <- weapon effect level=${request.level}, body ${body.subarray(16).toString("hex")} (sn=${sn})`);
        return await this._charService.pushWeaponEffectAsync(sn, request);
    }

    async _onHideWeaponAsync(sn, body) {
        const request = LookRequests.hideWeapon2(body);
        this._logger.debug(`world <- hide weapon isHidden=${request.isHidden}, body ${body.subarray(16).toString("hex")} (sn=${sn})`);
        return await this._charService.pushHideWeaponAsync(sn, request);
    }

    async _onHidePartAsync(sn, body) {
        const request = LookRequests.hidePart2(body);
        this._logger.debug(`world <- hide part isHelmetHidden=${request.isHelmetHidden} part=0x${request.part.toString(16)} partHidden=0x${request.partHidden.toString(16)}, body ${body.subarray(16).toString("hex")} (sn=${sn})`);
        return await this._charService.pushHidePartAsync(sn, request);
    }

    async _onDyeSubmitAsync(sn, body) {
        const request = DyeRequests.submit2(body);
        this._logger.debug(`world <- dye submit options=${JSON.stringify(request.options)} chosenName=${JSON.stringify(request.chosenName)}, body ${body.subarray(16).toString("hex")} (sn=${sn})`);
        if (!DyeRequests.isDyeSubmit(request)) return await this._worldService.pushTradeBoardBatchQueryAsync(sn, request);
        return await this._charService.pushDyeSubmitAsync(sn, request);
    }

    async _onAccountExpeditionAssignMemberAsync(sn, body) {
        return await this._charService.pushExpeditionAssignAsync(sn, AccountExpeditionRequests.assignMember2(body));
    }

    async _onAccountExpeditionCollectRewardAsync(sn, body) {
        return await this._charService.pushExpeditionCollectAsync(sn, AccountExpeditionRequests.collectReward2(body));
    }

    _onSelectGachaOpen(sn, body) {
        GachaRequests.bare2(body, "select gacha open");
        return this._charService.pushSelectGachaOpen(sn);
    }

    async _onSelectGachaListAsync(sn, body) {
        GachaRequests.bare2(body, "select gacha list");
        return await this._charService.pushSelectGachaListAsync(sn);
    }

    async _onSelectGachaDrawAsync(sn, body) {
        return await this._charService.pushSelectGachaDrawAsync(sn, GachaRequests.selectGachaDraw2(body));
    }

    async _onGachaRollPoolAsync(sn, body) {
        return await this._charService.pushSelectGachaTakeAsync(sn, GachaRequests.rollPool2(body));
    }

    async _onDressItemGrantAsync(sn, body) {
        return await this._charService.pushDressItemGrantAsync(sn, DressItemRequests.grantItem2(body));
    }

    async _onDressAmpleColourSaveAsync(sn, body) {
        return await this._charService.pushDressAmpleColourSaveAsync(sn, DressItemRequests.ampleColourSave2(body));
    }

    async _onOutfitSaveNameAsync(sn, body) {
        return await this._charService.pushOutfitSaveNameAsync(sn, OutfitRequests.saveName2(body));
    }

    async _onOutfitSaveAllAsync(sn, body) {
        return await this._charService.pushOutfitSaveAllAsync(sn, OutfitRequests.saveAll2(body));
    }

    async _onOutfitApplyAsync(sn, body) {
        return await this._charService.pushOutfitApplyAsync(sn, OutfitRequests.apply2(body));
    }

    async _onOutfitSaveRulesAsync(sn, body) {
        return await this._charService.pushOutfitRulesAsync(sn, OutfitRequests.saveRules2(body));
    }

    async _onOutfitSelectSlotAsync(sn, body) {
        return await this._charService.pushOutfitSlotSelectAsync(sn, OutfitRequests.selectSlot2(body));
    }

    async _onAmpleColourAsync(sn, body) {
        return await this._charService.pushAmpleColourAsync(sn, DyeFamilyRequests.readAmpleColour(body));
    }

    async _onMakeColourDyeAsync(sn, body) {
        return await this._charService.pushMakeColourDyeAsync(sn, DyeFamilyRequests.readMakeColourDye(body));
    }

    async _onVocationCouponUseAsync(sn, body) {
        return await this._charService.pushVocationCouponUseAsync(sn, VocationSwitch.readCouponUse(body));
    }

    async _onDyeRandomRollAsync(sn, body) {
        return await this._charService.pushDyeRandomRollAsync(sn, DyeFamilyRequests.readRandomRoll(body));
    }

    async _onDyeExtractionUseAsync(sn, body) {
        return await this._charService.pushItemOnItemUseAsync(sn, DyeFamilyRequests.readExtractionUse(body));
    }

    async _onBoardSearchAsync(sn, body) {
        const request = DyeFamilyRequests.readBoardSearch(body);
        const colour = DyeColourOffers.searchedColourOf(request.filters);
        if (colour === null) return await this._charService.pushBoardSearchAsync(sn, request);
        return await this._charService.pushDyeColourSearchAsync(sn, { categories: request.categories, requestId: request.requestId, colour });
    }

    async _onExchangeBuyAsync(sn, body) {
        return await this._charService.pushExchangeBuyAsync(sn, ExchangeRequests.readBuy(body));
    }

    async _onDyeOfferLookupAsync(sn, body) {
        return await this._charService.pushDyeOfferLookupAsync(sn, DyeOfferRequests.readOfferLookup(body));
    }

    async _onDyeOfferBuyAsync(sn, body) {
        return await this._charService.pushDyeBuyAsync(sn, DyeOfferRequests.readBuy(body));
    }

    async _onEnhancePreviewAsync(sn, body) {
        return await this._charService.pushEnhancePreviewAsync(sn, EnhanceRequests.readPreview(body), false);
    }

    async _onAccessoryEnhancePreviewAsync(sn, body) {
        return await this._charService.pushEnhancePreviewAsync(sn, EnhanceRequests.readAccessoryPreview(body), true);
    }

    async _onEnhanceCommitAsync(sn, body) {
        return await this._charService.pushEnhanceAsync(sn, EnhanceRequests.readCommit(body));
    }

    async _onAccessoryEnhanceCommitAsync(sn, body) {
        return await this._charService.pushEnhanceAsync(sn, EnhanceRequests.readAccessoryCommit(body));
    }

    async _onSkillEnhanceSelectAsync(sn, body) {
        return await this._charService.pushSkillEnhanceSelectAsync(sn, SkillRequests.readEnhanceSelect(body));
    }

    async _onSkillEnhanceFeedAsync(sn, body) {
        return await this._charService.pushSkillEnhanceFeedAsync(sn, SkillRequests.readEnhanceFeed(body));
    }

    async _onSkillEnhanceCommitAsync(sn, body) {
        return await this._charService.pushSkillEnhanceCommitAsync(sn, SkillRequests.readEnhanceCommit(body));
    }

    async _onSkillEnhanceChargeAsync(sn, body) {
        return await this._charService.pushSkillEnhanceChargeAsync(sn, SkillRequests.readEnhanceCharge(body));
    }

    async _onEnchantAsync(sn, body) {
        return await this._charService.pushEnchantAsync(sn, GearTuningRequests.readEnchant(body));
    }

    async _onWeaponSynthesisAsync(sn, body) {
        return await this._charService.pushWeaponSynthesisAsync(sn, GearTuningRequests.readWeaponSynthesis(body));
    }

    async _onEnchantSlotUnlockAsync(sn, body) {
        return await this._charService.pushEnchantSlotUnlockAsync(sn, GearTuningRequests.readEnchantSlotUnlock(body));
    }

    async _onEnchantSlotSwitchAsync(sn, body) {
        return await this._charService.pushEnchantSlotSwitchAsync(sn, GearTuningRequests.readEnchantSlotSwitch(body));
    }

    async _onSpiritInjectionAsync(sn, body) {
        return await this._charService.pushSpiritInjectionAsync(sn, GearTuningRequests.readSpiritInjection(body));
    }

    async _onSpiritSlotUnlockAsync(sn, body) {
        return await this._charService.pushSpiritSlotUnlockAsync(sn, GearTuningRequests.readSpiritSlotUnlock(body));
    }

    async _onGemCombineAsync(sn, body) {
        return await this._charService.pushGemCombineAsync(sn, GearTuningRequests.readGemCombine(body));
    }

    async _onGemRollbackAsync(sn, body) {
        return await this._charService.pushGemRollbackAsync(sn, GearTuningRequests.readGemRollback(body));
    }

    async _onItemTuningOpenAsync(sn, body) {
        return await this._charService.pushItemTuningOpenAsync(sn, ItemTuningRequests.readOpen(body));
    }

    async _onItemTuningProcessAsync(sn, body) {
        return await this._charService.pushItemTuningAsync(sn, ItemTuningRequests.readProcess(body));
    }

    async _onItemRarityUpAsync(sn, body) {
        return await this._charService.pushItemRarityUpAsync(sn, ItemRarityUp.readRarityUp(body));
    }

    async _onItemTuningCloseAsync(sn, body) {
        return await this._charService.pushItemTuningCloseAsync(sn, ItemTuningRequests.readClose(body));
    }

    async _onAmpleSelectBoxAsync(sn, body) {
        return await this._charService.pushAmpleSelectAsync(sn, AmpleCraftRequests.readSelectBox(body));
    }

    async _onAmpleNewCandidateAsync(sn, body) {
        return await this._charService.pushAmpleNewCandidateAsync(sn, AmpleCraftRequests.readNewCandidate(body));
    }

    async _onAmpleCraftAsync(sn, body) {
        return await this._charService.pushAmpleCraftAsync(sn, AmpleCraftRequests.readCraft(body));
    }

    async _onHotSpringAddPotionAsync(sn, body) {
        const request = HotSpringRequests.addPotion2(body);
        this._logger.debug(`world <- hot spring add potion channel=${request.channel} town=${request.town} itemId=${request.itemId}, body ${body.subarray(16).toString("hex")} (sn=${sn})`);
        return await this._worldService.pushHotSpringAddPotionAsync(sn, request);
    }

    async _onHotSpringBatheAsync(sn, body) {
        const request = HotSpringRequests.bathe2(body);
        this._logger.debug(`world <- hot spring bathe channel=${request.channel} town=${request.town} itemClass=${request.itemClass}, body ${body.subarray(16).toString("hex")} (sn=${sn})`);
        return await this._worldService.pushHotSpringBatheAsync(sn, request);
    }

    async _onZoneChangeNotification(sn, body, session, followsArrivalRequest) {
        if (await this._worldService.pushGuildHouseArrivedAsync(sn)) return;
        if (await this._battleService.pushFightLoad2ZoneChangeAsync(sn)) return;
        if (!followsArrivalRequest || session.charId === null || body.length !== 17 || body[16] !== 1) return this._noAnswer(sn, body);
        return this._worldTopic.pushWorld(sn, [BurnGauge.serialize()], BurnGauge.name);
    }

    async _pvpAsync(sn, body) {
        const T = PvpRequests.TOKEN;
        const token = WorldWire.requestToken(body);
        this._logger.debug(`pvp <- ${Object.keys(T).find(name => T[name] === token) ?? token} (sn=${sn})`);
        const handlerName = WorldTCPController.PVP_REQUEST_HANDLERS.get(token);
        if (handlerName !== undefined) return await this[handlerName].call(this, sn, body);
        // PvpReport comes from srcds in DS mode (the world-line one is the player-host case)
        return this._noAnswer(sn, body);
    }

    async _onPvpQueryChannelListAsync(sn, body) {
        const { pvpMode, key } = PvpRequests.channelQuery2(body);
        return await this._pvpService.pushChannelListAsync(sn, pvpMode, key);
    }

    _onPvpQueryStateAsync(sn, body) {
        return this._pvpService.pushQueryStateAsync(sn, PvpRequests.queryState2(body));
    }

    async _onPvpRegisterAsync(sn, body) {
        const { pvpMode, channelId } = PvpRequests.register2(body);
        return await this._pvpService.pushRegisterAsync(sn, pvpMode, channelId);
    }

    async _onPvpUnregisterAsync(sn, body) {
        return await this._pvpService.pushUnregisterAsync(sn);
    }

    async _onPvpRegisterGameWaitingQueueAsync(sn, body) {
        return await this._pvpService.pushRegisterWaitingQueueAsync(sn, PvpRequests.gameIndex2(body));
    }

    async _onPvpUnregisterGameWaitingQueueAsync(sn, body) {
        return await this._pvpService.pushUnregisterWaitingQueueAsync(sn);
    }

    // a request PartyService.takes: a picked char, for a token with two meanings the party's
    async _partyAsync(sn, body) {
        const handlerName = WorldTCPController.PARTY_REQUEST_HANDLERS.get(WorldWire.requestToken(body));
        if (handlerName !== undefined) return await this[handlerName].call(this, sn, body);
        return this._noAnswer(sn, body);
    }

    async _onPartyCreatePartyAsync(sn, body) {
        return await this._battleService.pushCreatePartyAsync(sn, PartyRequests.createParty2(body));
    }

    async _onPartyOpenShipAsync(sn, body) {
        return await this._battleService.pushOpenShipAsync(sn, PartyRequests.openShip2(body));
    }

    async _onPartyRegisterServerAsync(sn, body) {
        return await this._battleService.pushRegisterServerAsync(sn, PartyRequests.registerServer2(body));
    }

    async _onPartyInviteAsync(sn, body) {
        return await this._battleService.pushInviteAsync(sn, PartyRequests.invite2(body));
    }

    async _onPartyAcceptAsync(sn, body) {
        return await this._battleService.pushAcceptAsync(sn, PartyRequests.partyId2(body));
    }

    async _onPartyRejectAsync(sn, body) {
        return await this._battleService.pushRejectAsync(sn, PartyRequests.partyId2(body));
    }

    async _onPartyJoinShipAsync(sn, body) {
        return await this._battleService.pushJoinShipAsync(sn, PartyRequests.joinShip2(body));
    }

    async _onPartyReadyAsync(sn, body) {
        return await this._battleService.pushReadyAsync(sn, PartyRequests.ready2(body));
    }

    _onPartyBlessStonePlaceAsync(sn, body) {
        return this._battleService.handleBlessStonePlace(sn, PartyRequests.blessStonePlace2(body));
    }

    _onPartyCoreBoostUseAsync(sn, body) {
        return this._battleService.handleCoreBoostUse(sn, PartyRequests.coreBoostUse2(body));
    }

    async _onPartyLeaveAsync(sn, body) {
        return await this._battleService.pushLeaveAsync(sn);
    }

    async _onPartyLeaveWithHostAsync(sn, body) {
        return await this._battleService.pushLeaveWithHostAsync(sn, PartyRequests.leaveWithHost2(body));
    }

    async _onPartyStartGameAsync(sn, body) {
        return await this._battleService.pushStartGameAsync(sn);
    }

    async _onPartyQuestLoadedAsync(sn, body) {
        return await this._battleService.pushQuestLoadedAsync(sn);
    }

    async _onPartyChatAsync(sn, body) {
        return await this._battleService.pushPartyChatAsync(sn, PartyRequests.partyChat2(body));
    }

    async _onPartyUseReviveItemAsync(sn, body) {
        return await this._battleService.pushUseReviveItemAsync(sn, PartyRequests.reviveItem2(body));
    }

    async _onPartyExpeditionChoiceAsync(sn, body) {
        if (PartyRequests.isBackToDock(body)) return await this._battleService.pushBackToDockAsync(sn);
        return await this._battleService.pushPartyRetryAsync(sn);
    }

    async _onPartyRetryVoteAsync(sn, body) {
        return await this._battleService.pushRetryVoteAsync(sn, PartyRequests.retryVote2(body));
    }

    async _onPartyShipListAsync(sn, body) {
        return await this._battleService.pushShipListAsync(sn, PartyRequests.shipList2(body));
    }

    async _onPartyBattleSetQuickSlotAsync(sn, body) {
        const { shortcut, slotIndex } = EquipmentRequests.setQuickSlot2(body);
        return await this._battleService.pushSetBattleQuickSlotAsync(sn, slotIndex, shortcut);
    }

    async _onPartyReloadInventoryAsync(sn, body) {
        return await this._battleService.pushReloadInventoryAsync(sn);
    }

    async _onPartyReloadRecordAsync(sn, body) {
        return await this._battleService.pushReloadRecordAsync(sn, PartyRequests.reloadRecordTicks2(body));
    }

    async _onPartyReloadQuestRecordsAsync(sn, body) {
        return await this._battleService.pushReloadQuestRecordsAsync(sn);
    }

    async _onPartyPromoteAsync(sn, body) {
        PartyRequests.promote2(body);
        return await this._battleService.pushPartyPromotionAsync(sn);
    }

    async _onPartyInfoAsync(sn, body) {
        return await this._battleService.pushPartyInfoAsync(sn, PartyRequests.partyInfo2(body));
    }

    async _onPartyReloadArrivalAsync(sn, body) {
        return await this._battleService.pushReloadArrivalAsync(sn);
    }

    // the answer of a request the quest flow takes in the session's stage (a taken request may have none); null = not taken, it goes
    // on to World
    _expeditionPush(sn, session, body) {
        const handlerName = WorldTCPController.QUEST_FLOW_REQUEST_HANDLERS.get(WorldWire.requestToken(body));
        return handlerName !== undefined ? this[handlerName].call(this, sn, body, session) : null;
    }

    _onQuestFlowFightLoad(sn, body) {
        return body.length === 31 ? () => this._battleService.pushFightLoadAsync(sn) : null;
    }

    _onQuestFlowFightLoad2(sn, body) {
        return body.length === 23 ? () => this._battleService.pushFightLoad2Async(sn) : null;
    }

    _onQuestFlowOwnNameQuery(sn, body) {
        const name = WorldWire.ownNameQueryName(body);
        return name !== null ? () => this._battleService.pushOwnNameRecordAsync(sn, name) : null;
    }

    _onQuestFlowPetList(sn, body) {
        return body.length === 17 ? () => this._battleService.pushPetListAsync(sn) : null;
    }

    _onQuestFlowTitleProgress(sn, body) {
        const event = WorldWire.titleEventText(body);
        return event !== null ? () => this._battleService.pushConsoleCommandReportAsync(sn, event) : null;
    }

    _onQuestFlowAnimationReport(sn, body) {
        const report = BattleAnimationReportRequest.read(body);
        if (report === null) return null;
        const isKill = BattleAnimationReportRequest.isKill(body);
        return async () => {
            await this._battleService.pushAnimationReportAsync(sn, report);
            if (isKill) await this._charService.pushHeroPathKillAsync(sn);
        };
    }

    _onQuestFlowBattleResult(sn, body) {
        return body.length === 137 ? () => this._battleService.pushBattleResultAsync(sn, UserDsRequests.memberIndex2(body)) : null;
    }

    _onQuestFlowBasketUpdate(sn, body) {
        const request = WorldWire.basketUpdateRequest(body);
        return request !== null ? () => this._battleService.pushBasketUpdateAsync(sn, request.unknownLeadU32) : null;
    }

    // the inventory answers the inventory reload; a rejoin's rides its quest records reload (the rejoin flush)
    _onQuestFlowReloadInventory(sn, body, session) {
        if (body.length !== 17) return null;
        if (session.expedition.stage === EXPEDITION_STAGE.REJOINING) return () => this._noAnswer(sn, body);
        return () => this._battleService.pushReloadInventoryAsync(sn);
    }

    // the quest records answer the quest records reload; a rejoin's answers the whole reload with the rejoin flush (its inventory and record
    // included) and starts its battle, an abandon's also routes a party member's effects
    _onQuestFlowSettlementAck(sn, body, session) {
        const { stage } = session.expedition;
        if (body.length !== 17) return null;
        if (stage === EXPEDITION_STAGE.REJOINING) return () => this._battleService.pushRejoinAckAsync(sn);
        if (stage === EXPEDITION_STAGE.ABANDONED) return () => this._battleService.pushAbandonAckAsync(sn);
        return () => this._battleService.pushReloadQuestRecordsAsync(sn);
    }

    // the record keyed by the asked target answers the record reload; a rejoin's rides its quest records reload (the rejoin flush); a won
    // battle's is followed by its Hero's Path season clear step
    _onQuestFlowWorldLoad3QuestRecords(sn, body, session) {
        const { stage } = session.expedition;
        if (body.length !== 33) return null;
        if (stage === EXPEDITION_STAGE.REJOINING) return () => this._noAnswer(sn, body);
        if (stage === EXPEDITION_STAGE.PARTY_WON) {
            return async () => {
                await this._battleService.pushReloadRecordAsync(sn, PartyRequests.reloadRecordTicks2(body));
                await this._charService.pushHeroPathSeasonClearAsync(sn);
            };
        }
        return () => this._battleService.pushReloadRecordAsync(sn, PartyRequests.reloadRecordTicks2(body));
    }

    // the settlement upload answers nothing, but in the next flow of a member who stayed and after a battle given up
    _onQuestFlowSettlementUpload(sn, body, session) {
        if (this._battleService.isInFlowRestart(sn)) return () => this._battleService.pushFlowRestartUploadAsync(sn);
        if (session.expedition.stage === EXPEDITION_STAGE.ABANDONED) return () => this._battleService.pushAbandonUploadAsync(sn);
        return () => this._noAnswer(sn, body);
    }

    _onQuestFlowExpeditionChoice(sn, body) {
        if (WorldWire.expeditionChoice(body) === WorldWire.EXPEDITION_CHOICE.RETRY) return () => this._battleService.pushRetryAsync(sn);
        return WorldWire.expeditionChoice(body) === WorldWire.EXPEDITION_CHOICE.BACK_TO_VILLAGE ? () => this._battleService.pushBackToVillageAsync(sn) : null;
    }

    _onQuestFlowVillageArrival(sn, body) {
        return body.length === 17 ? () => this._battleService.pushVillageArrivalAsync(sn) : null;
    }

    // a death is answered; the dead_front report gets nothing
    _onQuestFlowClientEventReport(sn, body) {
        return () => this._noAnswer(sn, body);
    }

    _onQuestFlowGoddessPrompt(sn, body) {
        return () => this._battleService.pushGoddessAsync(sn, PartyRequests.reviveItem2(body));
    }

    _onQuestFlowRevive(sn, body) {
        const notice = WorldReviveRequest.read(body);
        return notice !== null ? () => this._battleService.pushFeatherReceivedAsync(sn, notice) : () => this._noAnswer(sn, body);
    }

    _onQuestFlowAbandon(sn, body) {
        return body.length === 17 ? () => this._battleService.pushAbandonAsync(sn) : null;
    }

    _onQuestFlowRepairCostQuery(sn, body) {
        return body.length === 20 ? () => this._battleService.pushRepairCostAsync(sn) : null;
    }

    _onQuestFlowRepairItems(sn, body) {
        return body.length === 20 ? () => this._battleService.pushRepairItemsAsync(sn) : null;
    }

    _onQuestFlowStatusEffectsQuery(sn, body) {
        return body.length === 17 ? () => this._battleService.pushExpeditionEffectsAsync(sn) : null;
    }

    _onQuestFlowInBattleUnnamedExchange(sn, body) {
        return body.length === 22 ? () => this._battleService.pushInBattleUnnamedExchange(sn) : null;
    }

    // what a request gets outside the quest flow; a body of another length, a token not listed = logged, no answer
    async _worldAsync(sn, session, body) {
        const handlerName = WorldTCPController.OUTSIDE_QUEST_FLOW_REQUEST_HANDLERS.get(WorldWire.requestToken(body));
        if (handlerName !== undefined) return await this[handlerName].call(this, sn, body, session);
        return this._noAnswer(sn, body);
    }

    async _onShopCatalogAsync(sn, body) {
        return body.length === 17 ? await this._worldService.pushShopCategoryTreeAsync(sn, pushAsync => this._afterQueuedAsks(sn, pushAsync)) : this._noAnswer(sn, body);
    }

    async _onCashShopCatalogAsync(sn, body) {
        return body.length === 21 ? await this._worldService.pushCashShopCatalogAsync(sn) : this._noAnswer(sn, body);
    }

    async _onTitleEquipAsync(sn, body) {
        return body.length === 21 ? await this._charService.pushTitleEquipAsync(sn, body) : this._noAnswer(sn, body);
    }

    async _onTitleColourAsync(sn, body) {
        return body.length === 21 ? await this._charService.pushTitleColourAsync(sn, body) : this._noAnswer(sn, body);
    }

    async _onPatternWearAsync(sn, body) {
        const ask = WorldWire.patternWearRequest(body);
        return ask !== null ? await this._charService.pushPatternWearAsync(sn, ask) : this._noAnswer(sn, body);
    }

    async _onPatternFavoritesAsync(sn, body) {
        const ask = WorldWire.patternFavoritesRequest(body);
        return ask !== null ? await this._charService.pushPatternFavoritesAsync(sn, ask) : this._noAnswer(sn, body);
    }

    async _onPhotoPresetSaveAsync(sn, body) {
        const ask = WorldWire.photoPresetSaveRequest(body);
        return ask !== null ? await this._charService.savePhotoPresetAsync(sn, ask) : this._noAnswer(sn, body);
    }

    async _onPostProcessingPresetSaveAsync(sn, body) {
        const ask = PostProcessingPresetSaveRequest.read(body);
        return ask !== null ? await this._charService.savePostProcessingPresetAsync(sn, ask) : this._noAnswer(sn, body);
    }

    async _onTransformAsync(sn, body) {
        return body.length === 25 ? await this._battleService.pushTransformAsync(sn) : this._noAnswer(sn, body);
    }

    async _onTransformEndAsync(sn, body) {
        return body.length === 21 ? await this._battleService.pushTransformEndAsync(sn) : this._noAnswer(sn, body);
    }

    async _onMallWindowOpenAsync(sn, body) {
        return body.length === 21 ? await this._worldService.pushMallWindowAckAsync(sn) : this._noAnswer(sn, body);
    }

    async _onBattlePassClaimAllAsync(sn, body) {
        return body.length === BattlePassClaimAllRequest.ASK_BYTES ? await this._worldService.pushBattlePassClaimAllAsync(sn) : this._noAnswer(sn, body);
    }

    async _onReviveServiceSelectAsync(sn, body) {
        if (body.length !== ReviveServiceSelectRequest.ASK_BYTES) return this._noAnswer(sn, body);
        this._battleService.markDownOnDeathAsk(sn, "the death dialog's revive service select");
        return await this._battleService.pushArmorBrokenAsync(sn);
    }

    async _onTowerFloorProbeAsync(sn, body) {
        return body.length === TowerFloorProbeRequest.ASK_BYTES ? await this._worldService.pushTowerFloorRecordAsync(sn) : this._noAnswer(sn, body);
    }

    async _onShopWindowRefreshAsync(sn, body) {
        return body.length === 17 ? await this._worldService.pushShopWindowAsync(sn) : this._noAnswer(sn, body);
    }

    async _onQuestBoardAsync(sn, body) {
        const questIndexes = WorldWire.questBoardIndexes(body);
        return questIndexes !== null ? await this._battleService.pushQuestBoardAsync(sn, questIndexes) : this._noAnswer(sn, body);
    }

    async _onWorldLoad1Async(sn, body, session) {
        if (body.length !== 17) return this._noAnswer(sn, body);
        // the same ask the client fires on the char-select screen as a wallet poll; the world-load step keeps its once-per-load burst
        if (session.charId === null) return await this._userService.pushWalletPollAsync(sn);
        return await this._onceAsync(session, "worldLoad1", () => this._charService.pushWorldLoad1Async(sn));
    }

    async _onWorldLoad2RegionAsync(sn, body, session) {
        if (body.length !== WorldWorldLoad2RegionRequest.LENGTH || body[16] !== 1) return this._noAnswer(sn, body);
        if (session.charId !== null) session.villageZoneId = WorldWorldLoad2RegionRequest.readZoneId(body);
        return await this._onceAsync(session, "worldLoad2", () => this._charService.pushWorldLoad2Async(sn));
    }

    // the record keyed by the asked target; the world load's third part goes with the world load request
    async _onWorldLoad3QuestRecordsAsync(sn, body, session) {
        if (body.length !== 33 || session.charId === null) return this._noAnswer(sn, body);
        return await this._battleService.pushReloadRecordAsync(sn, PartyRequests.reloadRecordTicks2(body));
    }

    async _onReloadInventoryAsync(sn, body, session) {
        if (body.length !== 17 || session.charId === null) return this._noAnswer(sn, body);
        return await this._battleService.pushReloadInventoryAsync(sn);
    }

    async _onReloadQuestRecordsAsync(sn, body, session) {
        if (body.length !== 17 || session.charId === null) return this._noAnswer(sn, body);
        return await this._battleService.pushReloadQuestRecordsAsync(sn);
    }

    async _onWorldLoad4Async(sn, body, session) {
        return body.length === 21 ? await this._onceAsync(session, "worldLoad4", () => this._charService.pushWorldLoad4Async(sn)) : this._noAnswer(sn, body);
    }

    async _onWorldLoad5Async(sn, body) {
        return body.length === 17 ? await this._charService.pushOwnDressRecordAsync(sn) : this._noAnswer(sn, body);
    }

    async _onQuickQuestListAsync(sn, body) {
        const questIndexes = WorldWire.quickQuestIndexes(body);
        return questIndexes !== null ? await this._charService.pushQuickQuestListAsync(sn, questIndexes) : this._noAnswer(sn, body);
    }

    async _onIdleAckAsync(sn, body) {
        return body.length === 17 ? await this._charService.pushIdleAckAsync(sn) : this._noAnswer(sn, body);
    }

    async _onQuestJournalAsync(sn, body) {
        return body.length === 17 ? await this._charService.pushQuestJournalAsync(sn) : this._noAnswer(sn, body);
    }

    async _onLeaveInnAsync(sn, body) {
        return body.length === 18 ? await this._worldService.pushLeaveInnAsync(sn) : this._noAnswer(sn, body);
    }

    async _onVillageEnterAsync(sn, body) {
        return body.length === 17 ? await this._worldService.pushVillageEnterAsync(sn) : this._noAnswer(sn, body);
    }

    // a town arrival's refresh (after the arrival's guild dialog list, no channel change since) also sends the char's own appearance
    async _onQuickSlotRefreshAsync(sn, body, session) {
        const isTownArrival = session.isTownArrivalAsked;
        session.isTownArrivalAsked = false;
        if (body.length !== 17) return this._noAnswer(sn, body);
        await this._charService.pushQuickSlotRefreshAsync(sn);
        if (isTownArrival) await this._charService.pushTownArrivalAppearanceAsync(sn);
    }

    async _onQuickSlotBindAsync(sn, body) {
        return body.length === 35 ? await this._charService.pushQuickSlotBindAsync(sn, body) : this._noAnswer(sn, body);
    }

    async _onQuickSlotMoveAsync(sn, body) {
        return body.length === 25 ? await this._charService.pushQuickSlotMoveAsync(sn, body) : this._noAnswer(sn, body);
    }

    async _onVillageEntryAsync(sn, body) {
        return body.length === 17 ? await this._worldService.pushVillageEntryAsync(sn) : this._noAnswer(sn, body);
    }

    async _onVillageEntryAckAsync(sn, body) {
        if (body.length !== 29) return this._noAnswer(sn, body);
        const { channel, word } = WorldWire.villageEntryAck2(body);
        return await this._worldService.pushVillageEntryAckAsync(sn, channel, word);
    }

    async _onUiOpAsync(sn, body) {
        return body.length === 21 ? await this._worldService.pushUiOpAsync(sn) : this._noAnswer(sn, body);
    }

    async _onHotSpringPowdersAsync(sn, body) {
        return body.length === VillageEnterRequests.LENGTH ? await this._worldService.pushHotSpringPowdersAsync(sn) : this._noAnswer(sn, body);
    }

    async _onProductListAsync(sn, body) {
        return body.length === VillageEnterRequests.LENGTH ? await this._worldService.pushProductListAsync(sn) : this._noAnswer(sn, body);
    }

    async _onEventNotifyIdsAsync(sn, body) {
        return body.length === VillageEnterRequests.LENGTH ? await this._worldService.pushEventNotifyIdsAsync(sn) : this._noAnswer(sn, body);
    }

    async _onHeroLeapCheckAsync(sn, body) {
        return body.length === VillageEnterRequests.LENGTH ? await this._worldService.pushHeroLeapCheckAsync(sn) : this._noAnswer(sn, body);
    }

    async _onQuickSlotUseAsync(sn, body) {
        const use = ItemRequests.quickSlotUse2(body);
        return use !== null && use.memberIndex === 0 && use.tail === 0n ? await this._charService.pushQuickSlotUseAsync(sn, use.slotNo) : this._noAnswer(sn, body);
    }

    async _onActionPointsQueryAsync(sn, body) {
        return body.length === 17 ? await this._charService.pushMeditationClaimAsync(sn) : this._noAnswer(sn, body);
    }

    async _onPathPickAsync(sn, body) {
        if (body.length !== 25) return this._noAnswer(sn, body);
        const { path, weapon } = StoryRequests.pathPick2(body);
        return await this._charService.pushPathPickAsync(sn, path, weapon);
    }

    async _onHeroPathQuestStartAsync(sn, body) {
        const start = HeroPathQuestStartRequest.read(body);
        return start !== null ? await this._battleService.pushHeroPathDepartAsync(sn, start.questKey) : this._noAnswer(sn, body);
    }

    async _onCharRecordPageAsync(sn, body) {
        const request = CharRecordPageRequest.read(body);
        return request !== null ? await this._charService.pushCharRecordPageAsync(sn, request.charName) : this._noAnswer(sn, body);
    }

    async _onVillageSupportAcceptAsync(sn, body) {
        const accept = VillageSupportAcceptRequest.read(body);
        return accept !== null ? await this._battleService.pushVillageSupportAcceptAsync(sn, accept.questKey, accept.companionClass) : this._noAnswer(sn, body);
    }

    _onHeroPathTabQuery(sn, body) {
        const query = HeroPathTabQueryRequest.read(body);
        return query !== null ? this._charService.pushHeroPathTabList(sn, query.group) : this._noAnswer(sn, body);
    }

    async _onQuestPanelNotifyAsync(sn, body) {
        const notify = QuestPanelNotifyRequest.read(body);
        return notify !== null ? await this._worldService.pushQuestPanelNotifyAsync(sn, notify.word) : this._noAnswer(sn, body);
    }

    async _onCouponShopLimitsAsync(sn, body) {
        const query = CouponShopLimitsQuery.read(body);
        return query !== null ? await this._charService.pushCouponShopLimitsAsync(sn, query.shopVersion) : this._noAnswer(sn, body);
    }

    async _onCouponShopBuyAsync(sn, body) {
        const buy = CouponShopBuyRequest.read(body);
        return buy !== null ? await this._charService.pushCouponShopBuyAsync(sn, buy) : this._noAnswer(sn, body);
    }

    async _onInteractionRewardAsync(sn, body) {
        return body.length === InteractionRewardRequest.LENGTH ? await this._charService.pushInteractionRewardAsync(sn) : this._noAnswer(sn, body);
    }

    async _onHeroPathClaimAsync(sn, body) {
        return body.length === HeroPathClaimRequest.LENGTH ? await this._charService.pushHeroPathClaimAsync(sn) : this._noAnswer(sn, body);
    }

    async _onTownGuideQueryAsync(sn, body) {
        return body.length === 17 ? await this._charService.pushTownGuideAsync(sn) : this._noAnswer(sn, body);
    }

    async _onRankingSubscribeAsync(sn, body) {
        const { category, serverName } = RankingRequests.subscribe2(body);
        return await this._charService.pushRankingSubscribedAsync(sn, category, serverName);
    }

    async _onRankingListAsync(sn, body) {
        const { unknownA, category, serverName } = RankingRequests.list2(body);
        return await this._charService.pushRankingRowsAsync(sn, unknownA, category, serverName);
    }

    _onCharEditOpen(sn, body) {
        return body.length === 17 ? this._userService.pushEditOpened(sn) : this._noAnswer(sn, body);
    }

    async _onCharNameCheckAsync(sn, body) {
        return await this._userService.pushNameCheckAsync(sn, CharCreateRequests.checkName2(body));
    }

    async _onCharCreateAsync(sn, body) {
        return await this._userService.pushCreateAsync(sn, CharCreateRequests.create2(body));
    }

    async _onCharDeleteAsync(sn, body) {
        return await this._userService.pushDeleteCharAsync(sn, CharCreateRequests.deleteChar2(body));
    }

    async _onCharDeleteCancelAsync(sn, body) {
        return await this._userService.pushCancelCharDeletionAsync(sn, CharCreateRequests.deleteChar2(body));
    }

    async _onKeyBindingAsync(sn, body) {
        return await this._charService.pushKeyBindingAsync(sn, SettingsRequests.keyBinding2(body));
    }

    async _onConsoleVariableAsync(sn, body) {
        return await this._charService.saveConsoleVariableAsync(sn, SettingsRequests.consoleVariable2(body));
    }

    async _onChatTabAsync(sn, body) {
        return await this._charService.saveChatTabAsync(sn, SettingsRequests.chatTab2(body));
    }

    async _onUiOptionAsync(sn, body) {
        return await this._charService.saveUiOptionAsync(sn, SettingsRequests.uiOption2(body));
    }

    async _onUiLayoutAsync(sn, body) {
        return await this._userService.saveUiLayoutAsync(sn, SettingsRequests.uiLayout2(body));
    }

    async _onUiLayoutQueryAsync(sn, body) {
        return await this._userService.pushUiLayoutAsync(sn);
    }

    async _onTownMoveAsync(sn, body) {
        return TownMoveRequest.isBare(body) ? await this._worldService.pushTownMoveAsync(sn) : this._noAnswer(sn, body);
    }

    async _onPetActionAsync(sn, body) {
        const action = PetActionRequest.read(body);
        return action !== null ? await this._charService.pushPetActionAsync(sn, action) : this._noAnswer(sn, body);
    }

    async _onAssignmentSlotQueryAsync(sn, body) {
        return AssignmentSlotQueryRequest.isBare(body) ? await this._charService.pushAssignmentSlotsAsync(sn) : this._noAnswer(sn, body);
    }

    async _onTimeShopFreeRewardClaimAsync(sn, body) {
        const ask = TimeShopFreeRewardClaimRequest.read(body);
        return ask !== null ? await this._worldService.pushTimeShopFreeRewardClaimAsync(sn, ask) : this._noAnswer(sn, body);
    }

    async _onTimeShopSlotOpenAsync(sn, body) {
        const ask = TimeShopSlotOpenRequest.read(body);
        return ask !== null ? await this._worldService.pushTimeShopSlotOpenAsync(sn, ask) : this._noAnswer(sn, body);
    }

    // an answer given once per world load; asked before a pick it answers nothing and stays open
    async _onceAsync(session, step, pushAsync) {
        if (session.answeredOnce.has(step)) return;
        await pushAsync();
        if (session.charId !== null) session.answeredOnce.add(step);
    }

    // pushAsync runs after the asks the world connection already received (an answer sent behind a later ask of the same
    // burst); a dispatch outside a connection's queue has no ask behind it: pushAsync runs now
    async _afterQueuedAsks(sn, pushAsync) {
        const socket = this._worldTopic.session(sn)?.worldSocket ?? null;
        if (socket === null || !this._connections.has(socket)) return await pushAsync();
        this._enqueue(socket, pushAsync);
    }

    _noAnswer(sn, body) {
        this._logger.debug(`world <- ${WorldWire.requestToken(body)}:${body.length}B -> no answer, body ${body.subarray(16, 272).toString("hex")} (sn=${sn})`);
    }

    _doNothing(sn, body) {
        this._logger.debug(`world <- ${WorldWire.requestToken(body)}:${body.length}B -> nothing to do (sn=${sn})`);
    }

    _doNothingNGuardBlackCipher(body) {
        const { payloadBytes, extraBytes } = NGuardBlackCipherAttestationUpload.readEnvelope(body);
        this._logger.debug(`world c2s <- ${NGuardBlackCipherAttestationUpload.name} packetBytes=${body.length} payloadBytes=${payloadBytes} extraBytes=${extraBytes} -> no answer`);
    }

    _enqueue(socket, answerAsync, request, input) {
        const connection = this._connections.get(socket);
        const handleAsync = async () => {
            try {
                return await answerAsync();
            } catch (error) {
                this._logger.logError(`world task failed (sn=${connection.sn})`, error);
            }
        };
        if (input === undefined) connection.chain = connection.chain.then(handleAsync);
        else {
            const seq = ++connection.seqC2s;
            const label = `frame world c2s sn=${connection.sn} seq=${seq} ${request}`;
            connection.chain = connection.chain.then(() => this._traceTcp(label, input, handleAsync));
        }
        this._trackChain(connection.chain);
    }

    _trackChain(chain) {
        this._chainPromises.add(chain);
        const release = () => { this._chainPromises.delete(chain); };
        chain.then(release, release);
    }

    /** @returns {Promise[]} the frame chains and the world offline handlers still running (graceful shutdown drain) */
    pendingWork() {
        return [...this._chainPromises, ...this._pendingOfflineBySn.values()];
    }

    _send(socket, frames) {
        const connection = this._connections.get(socket);
        if (connection === undefined) {
            this._logger.log(`world -> ${frames.length} frame(s) dropped (socket gone)`);
            return;
        }
        for (const frame of frames) {
            socket.write(connection.cipher.encrypt(frame));
            const seq = ++connection.seqS2c;
            this._logger.recordTcpOutput?.(`frame world s2c sn=${connection.sn ?? "-"} seq=${seq}`, frame);
        }
    }

    _goOffline(sn) {
        this._worldService.pushLeaveAsync(sn);
        const offline = this._worldService.handleWorldOffline(sn)
            .catch((error) => this._logger.logError(`world offline of sn=${sn} failed`, error))
            .finally(() => {
                if (this._pendingOfflineBySn.get(sn) === offline) this._pendingOfflineBySn.delete(sn);
            });
        this._pendingOfflineBySn.set(sn, offline);
        this._pvpService.handleWorldOffline2(sn);
    }

    _waitForPendingOffline(sn, connection) {
        const offline = this._pendingOfflineBySn.get(sn);
        if (offline !== undefined) connection.chain = connection.chain.then(() => offline);
    }
}
