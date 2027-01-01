import { createDb3Reader } from "./Db3Reader.js";
import { ClassType } from "../../Models/Char/ClassType.js";
import { FeatureExpressionRule } from "../../Models/Rules/FeatureExpressionRule.js";
import { GainedItems } from "../../Models/Item/GainedItems.js";
/** @import { EquipCostumePartTable } from "./Tables/EquipCostumePartTable.js" */
/** @import { ExpeditionMemberBonusTable } from "./Tables/ExpeditionMemberBonusTable.js" */
/** @import { MailTypeTable } from "./Tables/MailTypeTable.js" */
/** @import { GuildDailySkillRankTable } from "./Tables/GuildDailySkillRankTable.js" */
/** @import { EventNotifyTable } from "./Tables/EventNotifyTable.js" */
/** @import { EventNotifyItemTable } from "./Tables/EventNotifyItemTable.js" */
/** @import { GuildMissionTable } from "./Tables/GuildMissionTable.js" */
/** @import { GuildGeneralTable } from "./Tables/GuildGeneralTable.js" */
/** @import { NewCharBodyColorTable } from "./Tables/NewCharBodyColorTable.js" */
/** @import { CostumeTypeTable } from "./Tables/CostumeTypeTable.js" */
/** @import { GuildFarmCropTable } from "./Tables/GuildFarmCropTable.js" */
/** @import { GuildFarmHelpTable } from "./Tables/GuildFarmHelpTable.js" */
/** @import { CustomizeItemCategoryTable } from "./Tables/CustomizeItemCategoryTable.js" */
/** @import { QualityStatTable } from "./Tables/QualityStatTable.js" */
/** @import { GemstoneTable } from "./Tables/GemstoneTable.js" */
/** @import { SetEffectTable } from "./Tables/SetEffectTable.js" */
/** @import { SkillArgumentTable } from "./Tables/SkillArgumentTable.js" */
/** @import { VocationSkillRankTable } from "./Tables/VocationSkillRankTable.js" */
/** @import { VocationSkillTable } from "./Tables/VocationSkillTable.js" */
/** @import { SuicideSquadTable, SuicideSquadGoalTable } from "./Tables/SuicideSquadTable.js" */
/** @import { SuicideSquadGroupTable } from "./Tables/SuicideSquadGroupTable.js" */
/** @import { SuicideSquadGoalStatTable } from "./Tables/SuicideSquadGoalStatTable.js" */
/** @import { CoreBoostTable } from "./Tables/CoreBoostTable.js" */
/** @import { TodayMissionTable } from "./Tables/TodayMissionTable.js" */
/** @import { PeriodicMissionTable } from "./Tables/PeriodicMissionTable.js" */
/** @import { InteractionTable } from "./Tables/InteractionTable.js" */
/** @import { GuildHouseVendingObjectTable } from "./Tables/GuildHouseVendingObjectTable.js" */
/** @import { FoodTable } from "./Tables/FoodTable.js" */
/** @import { CouponShopItemTable } from "./Tables/CouponShopItemTable.js" */
/** @import { InteractionEmotionTable } from "./Tables/InteractionEmotionTable.js" */
/** @import { InteractionRewardTable } from "./Tables/InteractionRewardTable.js" */
/** @import { StatusEffectDurationTable } from "./Tables/StatusEffectDurationTable.js" */
/** @import { ManufactureGradeTable } from "./Tables/ManufactureGradeTable.js" */
/** @import { RecipeMadeItemTable } from "./Tables/RecipeMadeItemTable.js" */
/** @import { RecipeMaterialTable } from "./Tables/RecipeMaterialTable.js" */
/** @import { CraftShopRecipeTable } from "./Tables/CraftShopRecipeTable.js" */
/** @import { CraftShopProductTable } from "./Tables/CraftShopProductTable.js" */
/** @import { PetBookBuffTable } from "./Tables/PetBookBuffTable.js" */
/** @import { TalkTopicTable } from "./Tables/TalkTopicTable.js" */
/** @import { HeroPathProgressTable } from "./Tables/HeroPathProgressTable.js" */
/** @import { HeroPathPresetTable } from "./Tables/HeroPathPresetTable.js" */
/** @import { HeroPathCompleteTable } from "./Tables/HeroPathCompleteTable.js" */
/** @import { HeroPathSkillRankUpTable } from "./Tables/HeroPathSkillRankUpTable.js" */
/** @import { HeroPathStatusEffectTable } from "./Tables/HeroPathStatusEffectTable.js" */
/** @import { EquipPartTable } from "./Tables/EquipPartTable.js" */
/** @import { EmotionTable } from "./Tables/EmotionTable.js" */
/** @import { EmotionSequenceTable } from "./Tables/EmotionSequenceTable.js" */
/** @import { HotSpringPotionTable } from "./Tables/HotSpringPotionTable.js" */
/** @import { GuildSupperFoodTable } from "./Tables/GuildSupperFoodTable.js" */
/** @import { GuildSupperEffectTable } from "./Tables/GuildSupperEffectTable.js" */
/** @import { BlessStoneTable } from "./Tables/BlessStoneTable.js" */
/** @import { ItemClassTable } from "./Tables/ItemClassTable.js" */
/** @import { TradeBoardItemClassTable } from "./Tables/TradeBoardItemClassTable.js" */
/** @import { ConsumableClassTable } from "./Tables/ConsumableClassTable.js" */
/** @import { NpcRepairEquipClassTable } from "./Tables/NpcRepairEquipClassTable.js" */
/** @import { NpcRepairEnhanceTable } from "./Tables/NpcRepairEnhanceTable.js" */
/** @import { NpcRepairQualityTable } from "./Tables/NpcRepairQualityTable.js" */
/** @import { NpcRepairEnchantTable } from "./Tables/NpcRepairEnchantTable.js" */
/** @import { FeedingEventTable } from "./Tables/FeedingEventTable.js" */
/** @import { FeedingDialogueTable } from "./Tables/FeedingDialogueTable.js" */
/** @import { FeedingGradeTable } from "./Tables/FeedingGradeTable.js" */
/** @import { AttendanceRaceVersionTable } from "./Tables/AttendanceRaceVersionTable.js" */
/** @import { EquipItemTable } from "./Tables/EquipItemTable.js" */
/** @import { EnhanceStatTable } from "./Tables/EnhanceStatTable.js" */
/** @import { EnchantLineTable } from "./Tables/EnchantLineTable.js" */
/** @import { TuningStatTable } from "./Tables/TuningStatTable.js" */
/** @import { SkillRankTable } from "./Tables/SkillRankTable.js" */
/** @import { ClassSkillTable } from "./Tables/ClassSkillTable.js" */
/** @import { SkillUseTypeTable } from "./Tables/SkillUseTypeTable.js" */
/** @import { StatusEffectStatTable } from "./Tables/StatusEffectStatTable.js" */
/** @import { EqualQuestTitleTable } from "./Tables/EqualQuestTitleTable.js" */
/** @import { SuicideSquadGoalTable } from "./Tables/SuicideSquadGoalTable.js" */
/** @import { EqualQuestTable } from "./Tables/EqualQuestTable.js" */
/** @import { EqualQuestDifficultyTable } from "./Tables/EqualQuestDifficultyTable.js" */
/** @import { GuaranteedDropQuestTable } from "./Tables/GuaranteedDropQuestTable.js" */
/** @import { CoreBoostQuestTable } from "./Tables/CoreBoostQuestTable.js" */
/** @import { CoreBoostQuestDifficultyTable } from "./Tables/CoreBoostQuestDifficultyTable.js" */
/** @import { GrowthMissionTable } from "./Tables/GrowthMissionTable.js" */
/** @import { GrowthMissionRewardTable } from "./Tables/GrowthMissionRewardTable.js" */
/** @import { MissionGuideRewardTable } from "./Tables/MissionGuideRewardTable.js" */
/** @import { MissionGuideMissionTable } from "./Tables/MissionGuideMissionTable.js" */
/** @import { QuestRestrictionTable } from "./Tables/QuestRestrictionTable.js" */
/** @import { QuestReviveRuleTable } from "./Tables/QuestReviveRuleTable.js" */
/** @import { WeeklyAchievementTable } from "./Tables/WeeklyAchievementTable.js" */
/** @import { PetBookConditionTable } from "./Tables/PetBookConditionTable.js" */
/** @import { DressSkillTable } from "./Tables/DressSkillTable.js" */
/** @import { NpcShopItemTable } from "./Tables/NpcShopItemTable.js" */
/** @import { NpcShopItemAttributeTable } from "./Tables/NpcShopItemAttributeTable.js" */
/** @import { NpcShopLimitTable } from "./Tables/NpcShopLimitTable.js" */
/** @import { NpcShopRestrictionTable } from "./Tables/NpcShopRestrictionTable.js" */
/** @import { DressSkillRewardTable } from "./Tables/DressSkillRewardTable.js" */
/** @import { DressSkillAssignTable } from "./Tables/DressSkillAssignTable.js" */
/** @import { CustomizePriceTable } from "./Tables/CustomizePriceTable.js" */
/** @import { CustomizeCouponTable } from "./Tables/CustomizeCouponTable.js" */
/** @import { EmptyAmpleTable } from "./Tables/EmptyAmpleTable.js" */
/** @import { ColourAmpleMakeTable } from "./Tables/ColourAmpleMakeTable.js" */
/** @import { LevelExpTable } from "./Tables/LevelExpTable.js" */
/** @import { TitleTable } from "./Tables/TitleTable.js" */
/** @import { PetTable } from "./Tables/PetTable.js" */
/** @import { PetLevelTable } from "./Tables/PetLevelTable.js" */
/** @import { PetSkillTable } from "./Tables/PetSkillTable.js" */
/** @import { DyeablePartsTable } from "./Tables/DyeablePartsTable.js" */
/** @import { SpiritInjectionCostTable } from "./Tables/SpiritInjectionCostTable.js" */
/** @import { SkillEnhanceTable } from "./Tables/SkillEnhanceTable.js" */
/** @import { SkillEnhanceMaterialTable } from "./Tables/SkillEnhanceMaterialTable.js" */
/** @import { GemstoneTopRowTable } from "./Tables/GemstoneTopRowTable.js" */
/** @import { ItemTuningLineTable } from "./Tables/ItemTuningLineTable.js" */
/** @import { ItemTuningMaterialTable } from "./Tables/ItemTuningMaterialTable.js" */
/** @import { AbilityChangeTable } from "./Tables/AbilityChangeTable.js" */
/** @import { ItemRarityUpTable } from "./Tables/ItemRarityUpTable.js" */
/** @import { ItemRarityUpMaterialTable } from "./Tables/ItemRarityUpMaterialTable.js" */
/** @import { SpiritInjectionPoolTable } from "./Tables/SpiritInjectionPoolTable.js" */
/** @import { MateTable } from "./Tables/MateTable.js" */
/** @import { MateSkillTable } from "./Tables/MateSkillTable.js" */
/** @import { MateSkillRankTable } from "./Tables/MateSkillRankTable.js" */
/** @import { EnchantTable } from "./Tables/EnchantTable.js" */
/** @import { EnhanceRecipeTable } from "./Tables/EnhanceRecipeTable.js" */
/** @import { ReplaceableMaterialTable } from "./Tables/ReplaceableMaterialTable.js" */
/** @import { FeatureTable } from "./Tables/FeatureTable.js" */
/** @import { QuestInfoTable } from "./Tables/QuestInfoTable.js" */
/** @import { QuestTable } from "./Tables/QuestTable.js" */
/** @import { QuestGoalTable } from "./Tables/QuestGoalTable.js" */
/** @import { SuicideSquadQuestTable } from "./Tables/SuicideSquadQuestTable.js" */
/** @import { VendingMissionTable } from "./Tables/VendingMissionTable.js" */
/** @import { BattlePassMainTable } from "./Tables/BattlePassMainTable.js" */
/** @import { BattlePassGoalTable } from "./Tables/BattlePassGoalTable.js" */
/** @import { BattlePassLineTable } from "./Tables/BattlePassLineTable.js" */
/** @import { BattlePassLineRewardTable } from "./Tables/BattlePassLineRewardTable.js" */
/** @import { AttendanceRaceRewardTable } from "./Tables/AttendanceRaceRewardTable.js" */
/** @import { CombinePartTable } from "./Tables/CombinePartTable.js" */
/** @import { GmAccessoryEnhanceTypeTable } from "./Tables/GmAccessoryEnhanceTypeTable.js" */
/** @import { GmEquipItemInfoTable } from "./Tables/GmEquipItemInfoTable.js" */
/** @import { GmCustomizeDefaultInfoTable } from "./Tables/GmCustomizeDefaultInfoTable.js" */
/** @import { GmItemClassInfoTable } from "./Tables/GmItemClassInfoTable.js" */
/** @import { PackageContentsTable } from "./Tables/PackageContentsTable.js" */
/** @import { QuickBulkBoxTable } from "./Tables/QuickBulkBoxTable.js" */
/** @import { SelectGachaTable } from "./Tables/SelectGachaTable.js" */
/** @import { StorylineInfoTable } from "./Tables/StorylineInfoTable.js" */
/** @import { StoryGoalTable } from "./Tables/StoryGoalTable.js" */
/** @import { TodayMissionRewardTable } from "./Tables/TodayMissionRewardTable.js" */

const MINUTE_MS = 60000n;

// db3 bit columns are 1 / 0 or 'True' / 'False'
const isDb3True = value => value === 1 || value === "True" || value === "1";

// db3 datetime text (UTC) -> unix ms
const db3TimeMs = text => BigInt(Date.parse(`${String(text).replace(" ", "T")}Z`));

// "1;1000" -> [1, 1000]; null / '' -> []
const db3IntList = text => (text === null || text === undefined || text === "" ? [] : String(text).split(";").map(Number));

const keyOf = (...parts) => parts.join("|");

// ascending by each column in turn, text by code point (the rows' order when they were cfg tables of a C.UTF-8 database)
const byColumns = (...columns) => (a, b) => {
    for (const column of columns) {
        if (a[column] < b[column]) return -1;
        if (a[column] > b[column]) return 1;
    }
    return 0;
};

// "box[BIND:1][ANTIBIND:3]" -> { itemClass: "box", attributes: [["BIND", "1"], ["ANTIBIND", "3"]] }
function splitShopItemClass(text) {
    const match = Db3Repo.SHOP_ITEM_CLASS.exec(text);
    if (match === null) throw new Error(`ShopInfo.ItemClass ${text}: not a class with [KEY:value] parts`);
    return { itemClass: match[1], attributes: [...match[2].matchAll(Db3Repo.SHOP_ITEM_ATTRIBUTE)].map(([, key, value]) => [key, value]) };
}

const NPC_SHOP_SQL = `
SELECT
    ShopID AS shop_key,
    "Order" AS sort_order,
    ItemClass AS item_class,
    Count AS quantity,
    PriceItemClass AS cost_item_class_key,
    PriceCount AS cost_quantity,
    CharacterBind AS character_bind,
    Color1 AS color1,
    Color2 AS color2,
    Color3 AS color3,
    Color4 AS color4,
    Color5 AS color5,
    Color6 AS color6,
    AppearQuestID AS required_quest_key,
    CharacterRestrictionID AS char_restriction_key,
    ID AS shop_info_id,
    RestrictionCount AS limit_count,
    RestrictionPeriodDay AS period_days,
    Feature AS feature
FROM ShopInfo
ORDER BY rowid;
`;
const shopRowKey = row => keyOf(row.shop_key, row.sort_order);

// Read-only game data. Each select caches its result after the first call.
export class Db3Repo {
    // the Feature mark titles are kept for and the marks that turn a title feature off (FeatureExpressionRule.filterOf)
    static TITLE_FEATURE_MARK = "zhTW";
    static TITLE_EXCLUDED_MARKS = Object.freeze(["koKR", "kr"]);
    // the Feature mark of the pets shown in this build's pet book (PetInfo.ShowingPetBook, SeedPets.isInPetBook)
    static PET_BOOK_MARK = "zhTW";
    // the titles left out of the title list, by TitleInfo.Description
    static #EXCLUDED_TITLE_DESCRIPTIONS = new Set([
        "HEROES_TITLE_NAME_kill_icedigger_for_puzzle",
        "HEROES_TITLE_NAME_kill_icedigger_for_quiz",
        "HEROES_TITLE_NAME_title_10th_202112_cn",
        "HEROES_TITLE_NAME_title_10th_arisha",
        "HEROES_TITLE_NAME_title_10th_lynn",
        "HEROES_TITLE_NAME_title_11th_202212_cn",
        "HEROES_TITLE_NAME_title_11th_web_202212_cn",
        "HEROES_TITLE_NAME_title_17173_20160203_zhcn",
        "HEROES_TITLE_NAME_title_17173_game_elite",
        "HEROES_TITLE_NAME_title_1_year_old_eneu",
        "HEROES_TITLE_NAME_title_1st_arisha",
        "HEROES_TITLE_NAME_title_1st_delia",
        "HEROES_TITLE_NAME_title_1year_jajp",
        "HEROES_TITLE_NAME_title_201802_cn_01",
        "HEROES_TITLE_NAME_title_201802_cn_02",
        "HEROES_TITLE_NAME_title_201802_cn_03",
        "HEROES_TITLE_NAME_title_201803_newbie_th",
        "HEROES_TITLE_NAME_title_2018_jajp",
        "HEROES_TITLE_NAME_title_2_year_old_eneu",
        "HEROES_TITLE_NAME_title_2nd_arisha",
        "HEROES_TITLE_NAME_title_2nd_lynn",
        "HEROES_TITLE_NAME_title_2nd_zhcn",
        "HEROES_TITLE_NAME_title_2st_jajp",
        "HEROES_TITLE_NAME_title_30th_nexon_202410_kokr",
        "HEROES_TITLE_NAME_title_33_chieftain",
        "HEROES_TITLE_NAME_title_3_year_old_eneu",
        "HEROES_TITLE_NAME_title_3rd_arisha",
        "HEROES_TITLE_NAME_title_3rd_lynn",
        "HEROES_TITLE_NAME_title_4th_arisha",
        "HEROES_TITLE_NAME_title_4th_birthday_jajp",
        "HEROES_TITLE_NAME_title_4th_july1_1905_enus",
        "HEROES_TITLE_NAME_title_4th_july2_1905_enus",
        "HEROES_TITLE_NAME_title_4th_lynn",
        "HEROES_TITLE_NAME_title_5th_arisha",
        "HEROES_TITLE_NAME_title_5th_lynn",
        "HEROES_TITLE_NAME_title_6th_arisha",
        "HEROES_TITLE_NAME_title_6th_kr",
        "HEROES_TITLE_NAME_title_6th_kr_re",
        "HEROES_TITLE_NAME_title_6th_lynn",
        "HEROES_TITLE_NAME_title_7th_arisha",
        "HEROES_TITLE_NAME_title_7th_lynn",
        "HEROES_TITLE_NAME_title_8th_arisha",
        "HEROES_TITLE_NAME_title_8th_lynn",
        "HEROES_TITLE_NAME_title_95lv_201712_thth",
        "HEROES_TITLE_NAME_title_9th_arisha",
        "HEROES_TITLE_NAME_title_9th_lynn",
        "HEROES_TITLE_NAME_title_China_Post_201709_cn",
        "HEROES_TITLE_NAME_title_DAL_bingo",
        "HEROES_TITLE_NAME_title_DAL_kurumi",
        "HEROES_TITLE_NAME_title_Event_bingo_201703_cn",
        "HEROES_TITLE_NAME_title_Labordayevent_201908_enus",
        "HEROES_TITLE_NAME_title_Pass_202003_enus",
        "HEROES_TITLE_NAME_title_Premier_Hello_201704_cn",
        "HEROES_TITLE_NAME_title_Roulette_jajp",
        "HEROES_TITLE_NAME_title_Valentine_2019_01_enus",
        "HEROES_TITLE_NAME_title_Valentine_2019_02_enus",
        "HEROES_TITLE_NAME_title_XE_Bye_201704_cn",
        "HEROES_TITLE_NAME_title_answer_king_jajp",
        "HEROES_TITLE_NAME_title_arena_pioneer_jajp",
        "HEROES_TITLE_NAME_title_artbook_cn_1412",
        "HEROES_TITLE_NAME_title_attendance_event_1505",
        "HEROES_TITLE_NAME_title_avatar_1_202112_zhtw",
        "HEROES_TITLE_NAME_title_avatar_reward_best_enus",
        "HEROES_TITLE_NAME_title_avatar_reward_t5_enus",
        "HEROES_TITLE_NAME_title_battlepass_1908_cn",
        "HEROES_TITLE_NAME_title_battlepass_event_202205_enus",
        "HEROES_TITLE_NAME_title_bel_cashpkg1_cn",
        "HEROES_TITLE_NAME_title_bel_cashpkg2_cn",
        "HEROES_TITLE_NAME_title_bel_cashpkg3_cn",
        "HEROES_TITLE_NAME_title_bel_cashpkg4_cn",
        "HEROES_TITLE_NAME_title_bel_dress1_cn",
        "HEROES_TITLE_NAME_title_bel_dress2_cn",
        "HEROES_TITLE_NAME_title_bel_levelup_201908_cn",
        "HEROES_TITLE_NAME_title_bel_press1_cn",
        "HEROES_TITLE_NAME_title_bel_press2_cn",
        "HEROES_TITLE_NAME_title_bel_press3_cn",
        "HEROES_TITLE_NAME_title_bel_rangking1_cn",
        "HEROES_TITLE_NAME_title_bel_rangking2_cn",
        "HEROES_TITLE_NAME_title_bel_rangking3_cn",
        "HEROES_TITLE_NAME_title_best_friend_zhcn",
        "HEROES_TITLE_NAME_title_bestcouple_zhcn_2013",
        "HEROES_TITLE_NAME_title_bfly_202002_cn",
        "HEROES_TITLE_NAME_title_bingo_202109_enus",
        "HEROES_TITLE_NAME_title_blackfryday_pack_201911_enus",
        "HEROES_TITLE_NAME_title_bone_fan_duowan",
        "HEROES_TITLE_NAME_title_bp_2006_cn",
        "HEROES_TITLE_NAME_title_bugreport_reward",
        "HEROES_TITLE_NAME_title_cartoonist",
        "HEROES_TITLE_NAME_title_cash1_1912_cn",
        "HEROES_TITLE_NAME_title_cash1_2006_cn",
        "HEROES_TITLE_NAME_title_cash1_202002_cn",
        "HEROES_TITLE_NAME_title_cash1_202003_cn",
        "HEROES_TITLE_NAME_title_cash1_202004_cn",
        "HEROES_TITLE_NAME_title_cash1_202005_cn",
        "HEROES_TITLE_NAME_title_cash1_202007_cn",
        "HEROES_TITLE_NAME_title_cash1_202008_cn",
        "HEROES_TITLE_NAME_title_cash1_202009_cn",
        "HEROES_TITLE_NAME_title_cash1_202010_cn",
        "HEROES_TITLE_NAME_title_cash1_202011_cn",
        "HEROES_TITLE_NAME_title_cash1_202102_cn",
        "HEROES_TITLE_NAME_title_cash1_202104_cn",
        "HEROES_TITLE_NAME_title_cash1_202105_cn",
        "HEROES_TITLE_NAME_title_cash1_202106_cn",
        "HEROES_TITLE_NAME_title_cash1_202107_cn",
        "HEROES_TITLE_NAME_title_cash1_202108_cn",
        "HEROES_TITLE_NAME_title_cash1_202109_cn",
        "HEROES_TITLE_NAME_title_cash1_202110_cn",
        "HEROES_TITLE_NAME_title_cash1_202111_cn",
        "HEROES_TITLE_NAME_title_cash1_202112_cn",
        "HEROES_TITLE_NAME_title_cash1_202201_cn",
        "HEROES_TITLE_NAME_title_cash1_202202_cn",
        "HEROES_TITLE_NAME_title_cash1_202203_cn",
        "HEROES_TITLE_NAME_title_cash1_202204_cn",
        "HEROES_TITLE_NAME_title_cash1_202205_cn",
        "HEROES_TITLE_NAME_title_cash1_202206_cn",
        "HEROES_TITLE_NAME_title_cash1_202207_cn",
        "HEROES_TITLE_NAME_title_cash1_202208_cn",
        "HEROES_TITLE_NAME_title_cash1_202209_cn",
        "HEROES_TITLE_NAME_title_cash1_202210_cn",
        "HEROES_TITLE_NAME_title_cash1_202211_cn",
        "HEROES_TITLE_NAME_title_cash1_202212_cn",
        "HEROES_TITLE_NAME_title_cash1_202301_cn",
        "HEROES_TITLE_NAME_title_cash1_202302_cn",
        "HEROES_TITLE_NAME_title_cash1_202303_cn",
        "HEROES_TITLE_NAME_title_cash1_202304_cn",
        "HEROES_TITLE_NAME_title_cash1_202305_cn",
        "HEROES_TITLE_NAME_title_cash1_202306_cn",
        "HEROES_TITLE_NAME_title_cash1_202307_cn",
        "HEROES_TITLE_NAME_title_cash1_202308_cn",
        "HEROES_TITLE_NAME_title_cash1_202310_cn",
        "HEROES_TITLE_NAME_title_cash1_202311_cn",
        "HEROES_TITLE_NAME_title_cash1_202312_cn",
        "HEROES_TITLE_NAME_title_cash1_202401_cn",
        "HEROES_TITLE_NAME_title_cash1_202403_cn",
        "HEROES_TITLE_NAME_title_cash1_202404_cn",
        "HEROES_TITLE_NAME_title_cash1_202406_cn",
        "HEROES_TITLE_NAME_title_cash1_202408_cn",
        "HEROES_TITLE_NAME_title_cash1_202409_cn",
        "HEROES_TITLE_NAME_title_cash1_202410_cn",
        "HEROES_TITLE_NAME_title_cash1_202411_cn",
        "HEROES_TITLE_NAME_title_cash1_20241231_cn",
        "HEROES_TITLE_NAME_title_cash1_202501_cn",
        "HEROES_TITLE_NAME_title_cash1_202502_cn",
        "HEROES_TITLE_NAME_title_cash1_202503_cn",
        "HEROES_TITLE_NAME_title_cash1_202504_cn",
        "HEROES_TITLE_NAME_title_cash1_202505_cn",
        "HEROES_TITLE_NAME_title_cash1_202506_cn",
        "HEROES_TITLE_NAME_title_cash1_202507_cn",
        "HEROES_TITLE_NAME_title_cash1_202508_cn",
        "HEROES_TITLE_NAME_title_cash1_202509_cn",
        "HEROES_TITLE_NAME_title_cash1_20251021_cn",
        "HEROES_TITLE_NAME_title_cash1_20251118_cn",
        "HEROES_TITLE_NAME_title_cash1_202512_cn",
        "HEROES_TITLE_NAME_title_cash1_20260113_cn",
        "HEROES_TITLE_NAME_title_cash1_202602_cn",
        "HEROES_TITLE_NAME_title_cash1_202608_cn",
        "HEROES_TITLE_NAME_title_cash1_20260915_cn",
        "HEROES_TITLE_NAME_title_cash2_1912_cn",
        "HEROES_TITLE_NAME_title_cash2_2006_cn",
        "HEROES_TITLE_NAME_title_cash2_202002_cn",
        "HEROES_TITLE_NAME_title_cash2_202003_cn",
        "HEROES_TITLE_NAME_title_cash2_202004_cn",
        "HEROES_TITLE_NAME_title_cash2_202007_cn",
        "HEROES_TITLE_NAME_title_cash2_202009_cn",
        "HEROES_TITLE_NAME_title_cash2_202010_cn",
        "HEROES_TITLE_NAME_title_cash2_202102_cn",
        "HEROES_TITLE_NAME_title_cash2_202104_cn",
        "HEROES_TITLE_NAME_title_cash2_202105_cn",
        "HEROES_TITLE_NAME_title_cash2_202106_cn",
        "HEROES_TITLE_NAME_title_cash2_202107_cn",
        "HEROES_TITLE_NAME_title_cash2_202108_cn",
        "HEROES_TITLE_NAME_title_cash2_202109_cn",
        "HEROES_TITLE_NAME_title_cash2_202112_cn",
        "HEROES_TITLE_NAME_title_cash2_202201_cn",
        "HEROES_TITLE_NAME_title_cash2_202202_cn",
        "HEROES_TITLE_NAME_title_cash2_202207_cn",
        "HEROES_TITLE_NAME_title_cash2_202209_cn",
        "HEROES_TITLE_NAME_title_cash2_202211_cn",
        "HEROES_TITLE_NAME_title_cash2_202301_cn",
        "HEROES_TITLE_NAME_title_cash2_202302_cn",
        "HEROES_TITLE_NAME_title_cash2_202304_cn",
        "HEROES_TITLE_NAME_title_cash2_202306_cn",
        "HEROES_TITLE_NAME_title_cash2_202308_cn",
        "HEROES_TITLE_NAME_title_cash2_202310_cn",
        "HEROES_TITLE_NAME_title_cash2_202311_cn",
        "HEROES_TITLE_NAME_title_cash2_202312_cn",
        "HEROES_TITLE_NAME_title_cash2_202401_cn",
        "HEROES_TITLE_NAME_title_cash2_202403_cn",
        "HEROES_TITLE_NAME_title_cash2_202404_cn",
        "HEROES_TITLE_NAME_title_cash2_202405_cn",
        "HEROES_TITLE_NAME_title_cash2_202406_cn",
        "HEROES_TITLE_NAME_title_cash2_202407_cn",
        "HEROES_TITLE_NAME_title_cash2_202408_cn",
        "HEROES_TITLE_NAME_title_cash2_202409_cn",
        "HEROES_TITLE_NAME_title_cash2_202410_cn",
        "HEROES_TITLE_NAME_title_cash2_202411_cn",
        "HEROES_TITLE_NAME_title_cash2_202501_cn",
        "HEROES_TITLE_NAME_title_cash2_202502_cn",
        "HEROES_TITLE_NAME_title_cash2_202503_cn",
        "HEROES_TITLE_NAME_title_cash2_202504_cn",
        "HEROES_TITLE_NAME_title_cash2_202506_cn",
        "HEROES_TITLE_NAME_title_cash2_202507_cn",
        "HEROES_TITLE_NAME_title_cash2_202508_cn",
        "HEROES_TITLE_NAME_title_cash2_202509_cn",
        "HEROES_TITLE_NAME_title_cash2_202512_cn",
        "HEROES_TITLE_NAME_title_cash2_202602_cn",
        "HEROES_TITLE_NAME_title_cash2_202608_cn",
        "HEROES_TITLE_NAME_title_cash2_20260915_cn",
        "HEROES_TITLE_NAME_title_cash3_1912_cn",
        "HEROES_TITLE_NAME_title_cash3_202002_cn",
        "HEROES_TITLE_NAME_title_cash3_202003_cn",
        "HEROES_TITLE_NAME_title_cash3_202004_cn",
        "HEROES_TITLE_NAME_title_cash3_202009_cn",
        "HEROES_TITLE_NAME_title_cash3_202102_cn",
        "HEROES_TITLE_NAME_title_cash3_202104_cn",
        "HEROES_TITLE_NAME_title_cash3_202108_cn",
        "HEROES_TITLE_NAME_title_cash3_202109_cn",
        "HEROES_TITLE_NAME_title_cash3_202201_cn",
        "HEROES_TITLE_NAME_title_cash3_202202_cn",
        "HEROES_TITLE_NAME_title_cash3_202209_cn",
        "HEROES_TITLE_NAME_title_cash3_202301_cn",
        "HEROES_TITLE_NAME_title_cash3_202302_cn",
        "HEROES_TITLE_NAME_title_cash3_202304_cn",
        "HEROES_TITLE_NAME_title_cash3_202306_cn",
        "HEROES_TITLE_NAME_title_cash3_202308_cn",
        "HEROES_TITLE_NAME_title_cash3_202312_cn",
        "HEROES_TITLE_NAME_title_cash3_202401_cn",
        "HEROES_TITLE_NAME_title_cash3_202404_cn",
        "HEROES_TITLE_NAME_title_cash3_202408_cn",
        "HEROES_TITLE_NAME_title_cash3_202409_cn",
        "HEROES_TITLE_NAME_title_cash3_202412_cn",
        "HEROES_TITLE_NAME_title_cash3_202501_cn",
        "HEROES_TITLE_NAME_title_cash3_202503_cn",
        "HEROES_TITLE_NAME_title_cash3_202508_cn",
        "HEROES_TITLE_NAME_title_cash3_202512_cn",
        "HEROES_TITLE_NAME_title_cash3_202602_cn",
        "HEROES_TITLE_NAME_title_cash4_202009_cn",
        "HEROES_TITLE_NAME_title_cash4_202102_cn",
        "HEROES_TITLE_NAME_title_cash4_202109_cn",
        "HEROES_TITLE_NAME_title_cash4_202201_cn",
        "HEROES_TITLE_NAME_title_cash4_202209_cn",
        "HEROES_TITLE_NAME_title_cash4_202301_cn",
        "HEROES_TITLE_NAME_title_cash4_202306_cn",
        "HEROES_TITLE_NAME_title_cash4_202308_cn",
        "HEROES_TITLE_NAME_title_cash4_202401_cn",
        "HEROES_TITLE_NAME_title_cash4_202408_cn",
        "HEROES_TITLE_NAME_title_cash4_202412_cn",
        "HEROES_TITLE_NAME_title_cash4_202501_cn",
        "HEROES_TITLE_NAME_title_cash4_202508_cn",
        "HEROES_TITLE_NAME_title_cash4_202602_cn",
        "HEROES_TITLE_NAME_title_cash5_202009_cn",
        "HEROES_TITLE_NAME_title_cash5_202102_cn",
        "HEROES_TITLE_NAME_title_cash5_202201_cn",
        "HEROES_TITLE_NAME_title_cash5_202306_cn",
        "HEROES_TITLE_NAME_title_cash5_202308_cn",
        "HEROES_TITLE_NAME_title_cash5_202401_cn",
        "HEROES_TITLE_NAME_title_cash5_202408_cn",
        "HEROES_TITLE_NAME_title_cash5_202501_cn",
        "HEROES_TITLE_NAME_title_cash5_202602_cn",
        "HEROES_TITLE_NAME_title_cash6_202109_cn",
        "HEROES_TITLE_NAME_title_cash6_202201_cn",
        "HEROES_TITLE_NAME_title_cash6_202308_cn",
        "HEROES_TITLE_NAME_title_cash6_202401_cn",
        "HEROES_TITLE_NAME_title_cash6_202408_cn",
        "HEROES_TITLE_NAME_title_cash7_202109_cn",
        "HEROES_TITLE_NAME_title_cash7_202201_cn",
        "HEROES_TITLE_NAME_title_cash7_202308_cn",
        "HEROES_TITLE_NAME_title_cash7_202401_cn",
        "HEROES_TITLE_NAME_title_cash7_202408_cn",
        "HEROES_TITLE_NAME_title_cash8_202401_cn",
        "HEROES_TITLE_NAME_title_cash_201804_cn",
        "HEROES_TITLE_NAME_title_cash_201907_enus",
        "HEROES_TITLE_NAME_title_cash_202101_cn",
        "HEROES_TITLE_NAME_title_cash_202103_cn",
        "HEROES_TITLE_NAME_title_cash_202309_cn",
        "HEROES_TITLE_NAME_title_cash_202402_cn",
        "HEROES_TITLE_NAME_title_cash_202603_cn",
        "HEROES_TITLE_NAME_title_cash_202604_cn",
        "HEROES_TITLE_NAME_title_cash_20260519_cn",
        "HEROES_TITLE_NAME_title_cash_20260623_cn",
        "HEROES_TITLE_NAME_title_cash_20260721_cn",
        "HEROES_TITLE_NAME_title_cash_20260818_cn",
        "HEROES_TITLE_NAME_title_cash_6th_201711_cn",
        "HEROES_TITLE_NAME_title_cash_6th_201711_jajp",
        "HEROES_TITLE_NAME_title_cash_avatar_1905_cn",
        "HEROES_TITLE_NAME_title_cash_bp_2001_cn",
        "HEROES_TITLE_NAME_title_cash_bp_2102_cn",
        "HEROES_TITLE_NAME_title_cash_cvvip180_2009_cn",
        "HEROES_TITLE_NAME_title_cash_cvvip360_2001_cn",
        "HEROES_TITLE_NAME_title_cash_daily_pkg_2001_cn",
        "HEROES_TITLE_NAME_title_cash_fullmoon_2001_cn",
        "HEROES_TITLE_NAME_title_cash_gacha100_2001_cn",
        "HEROES_TITLE_NAME_title_cash_image_2508_cn",
        "HEROES_TITLE_NAME_title_cash_image_2602_cn",
        "HEROES_TITLE_NAME_title_cash_image_2608_cn",
        "HEROES_TITLE_NAME_title_cash_mate_pkg_2001_cn",
        "HEROES_TITLE_NAME_title_cash_pre_lethor_2001_cn",
        "HEROES_TITLE_NAME_title_cash_reg_lethor_2001_cn",
        "HEROES_TITLE_NAME_title_cash_whiteday_2018_jajp",
        "HEROES_TITLE_NAME_title_challenge_eneu_01",
        "HEROES_TITLE_NAME_title_challenge_eneu_02",
        "HEROES_TITLE_NAME_title_chapter_1_clear_2015",
        "HEROES_TITLE_NAME_title_child_202004_kokr",
        "HEROES_TITLE_NAME_title_chocolate_202001_enus",
        "HEROES_TITLE_NAME_title_christmas_santa_2012",
        "HEROES_TITLE_NAME_title_christmas_tree_2014",
        "HEROES_TITLE_NAME_title_cn_arisha_1",
        "HEROES_TITLE_NAME_title_cn_arisha_2",
        "HEROES_TITLE_NAME_title_cn_arisha_3",
        "HEROES_TITLE_NAME_title_cn_gold_arisha",
        "HEROES_TITLE_NAME_title_cn_gold_hagie",
        "HEROES_TITLE_NAME_title_cn_history",
        "HEROES_TITLE_NAME_title_comback_01_zhcn",
        "HEROES_TITLE_NAME_title_comback_02_zhcn",
        "HEROES_TITLE_NAME_title_comback_03_zhcn",
        "HEROES_TITLE_NAME_title_comback_04_zhcn",
        "HEROES_TITLE_NAME_title_cp_jajp_20140226",
        "HEROES_TITLE_NAME_title_cvip_zhcn",
        "HEROES_TITLE_NAME_title_cvvip360_cn",
        "HEROES_TITLE_NAME_title_cvvip_zhcn",
        "HEROES_TITLE_NAME_title_czern_dress1_cn",
        "HEROES_TITLE_NAME_title_czern_dress2_cn",
        "HEROES_TITLE_NAME_title_czern_event_202301_enus",
        "HEROES_TITLE_NAME_title_czern_pre_cn",
        "HEROES_TITLE_NAME_title_daily_pkg_1906_cn",
        "HEROES_TITLE_NAME_title_daily_pkg_1907_cn",
        "HEROES_TITLE_NAME_title_danah_dress1_cn",
        "HEROES_TITLE_NAME_title_danah_dress2_cn",
        "HEROES_TITLE_NAME_title_danah_event_202111_enus",
        "HEROES_TITLE_NAME_title_danah_pre_cn",
        "HEROES_TITLE_NAME_title_danah_rangking1_cn",
        "HEROES_TITLE_NAME_title_danah_rangking2_cn",
        "HEROES_TITLE_NAME_title_danah_rangking3_cn",
        "HEROES_TITLE_NAME_title_delia30_jajp",
        "HEROES_TITLE_NAME_title_delia50_jajp",
        "HEROES_TITLE_NAME_title_delia_20160203_zhcn",
        "HEROES_TITLE_NAME_title_des_childlike",
        "HEROES_TITLE_NAME_title_dimension_emperor",
        "HEROES_TITLE_NAME_title_dimension_holyruler",
        "HEROES_TITLE_NAME_title_dimension_walker",
        "HEROES_TITLE_NAME_title_dino_cn",
        "HEROES_TITLE_NAME_title_discord_202005_enus",
        "HEROES_TITLE_NAME_title_discord_event_201908_eneu",
        "HEROES_TITLE_NAME_title_discord_event_201910_eneu",
        "HEROES_TITLE_NAME_title_discord_event_202011_enus",
        "HEROES_TITLE_NAME_title_dogfeeding_202005_enus",
        "HEROES_TITLE_NAME_title_duowan_20160203_zhcn",
        "HEROES_TITLE_NAME_title_duowan_mbheroes",
        "HEROES_TITLE_NAME_title_easter_202003_enus",
        "HEROES_TITLE_NAME_title_easter_202103_enus",
        "HEROES_TITLE_NAME_title_emotion_top10_201703_cn",
        "HEROES_TITLE_NAME_title_erg01_zhcn",
        "HEROES_TITLE_NAME_title_erg02_zhcn",
        "HEROES_TITLE_NAME_title_erg03_zhcn",
        "HEROES_TITLE_NAME_title_event1_20160203_zhcn",
        "HEROES_TITLE_NAME_title_event1_202303_cn",
        "HEROES_TITLE_NAME_title_event1_202505_cn",
        "HEROES_TITLE_NAME_title_event2_20160203_zhcn",
        "HEROES_TITLE_NAME_title_event3_20160203_zhcn",
        "HEROES_TITLE_NAME_title_event_01_201908_us",
        "HEROES_TITLE_NAME_title_event_0815_1908_kokr",
        "HEROES_TITLE_NAME_title_event_105lv_web_cn",
        "HEROES_TITLE_NAME_title_event_1111_1910_cn",
        "HEROES_TITLE_NAME_title_event_12th_202311_zhcn",
        "HEROES_TITLE_NAME_title_event_15th_202510_enus",
        "HEROES_TITLE_NAME_title_event_1809_grimden_cn",
        "HEROES_TITLE_NAME_title_event_1809_mooncacke_cn",
        "HEROES_TITLE_NAME_title_event_1809_ontime_cn",
        "HEROES_TITLE_NAME_title_event_1809_rangking",
        "HEROES_TITLE_NAME_title_event_1810_solo_cn",
        "HEROES_TITLE_NAME_title_event_1901_1st_cn",
        "HEROES_TITLE_NAME_title_event_1901_rest1_cn",
        "HEROES_TITLE_NAME_title_event_1901_rest2_cn",
        "HEROES_TITLE_NAME_title_event_1901web_17_cn",
        "HEROES_TITLE_NAME_title_event_1901web_do_cn",
        "HEROES_TITLE_NAME_title_event_1901web_mv1_cn",
        "HEROES_TITLE_NAME_title_event_1901web_mv_2cn",
        "HEROES_TITLE_NAME_title_event_1901web_pig_cn",
        "HEROES_TITLE_NAME_title_event_1901web_tieba_cn",
        "HEROES_TITLE_NAME_title_event_1901web_xu_cn",
        "HEROES_TITLE_NAME_title_event_1903web_cn",
        "HEROES_TITLE_NAME_title_event_1904web1_cn",
        "HEROES_TITLE_NAME_title_event_1904web2_cn",
        "HEROES_TITLE_NAME_title_event_19wonso_cn",
        "HEROES_TITLE_NAME_title_event_1_cn_1507",
        "HEROES_TITLE_NAME_title_event_1_cn_201608",
        "HEROES_TITLE_NAME_title_event_1_cn_201609",
        "HEROES_TITLE_NAME_title_event_1_jajp",
        "HEROES_TITLE_NAME_title_event_2001web_17_cn",
        "HEROES_TITLE_NAME_title_event_2001web_do_cn",
        "HEROES_TITLE_NAME_title_event_2001web_xu_cn",
        "HEROES_TITLE_NAME_title_event_20140325_01_jajp",
        "HEROES_TITLE_NAME_title_event_20140325_02_jajp",
        "HEROES_TITLE_NAME_title_event_20140325_03_jajp",
        "HEROES_TITLE_NAME_title_event_201410_01_cp_jajp",
        "HEROES_TITLE_NAME_title_event_201410_01_jajp",
        "HEROES_TITLE_NAME_title_event_201410_02_cp_jajp",
        "HEROES_TITLE_NAME_title_event_201410_02_jajp",
        "HEROES_TITLE_NAME_title_event_201410_03_cp_jajp",
        "HEROES_TITLE_NAME_title_event_201410_03_jajp",
        "HEROES_TITLE_NAME_title_event_201410_04_cp_jajp",
        "HEROES_TITLE_NAME_title_event_201410_05_cp_jajp",
        "HEROES_TITLE_NAME_title_event_201410_06_cp_jajp",
        "HEROES_TITLE_NAME_title_event_201410_07_cp_jajp",
        "HEROES_TITLE_NAME_title_event_201410_08_cp_jajp",
        "HEROES_TITLE_NAME_title_event_201410_09_cp_jajp",
        "HEROES_TITLE_NAME_title_event_20150422_10_jajp",
        "HEROES_TITLE_NAME_title_event_20150422_11_jajp",
        "HEROES_TITLE_NAME_title_event_20150422_12_jajp",
        "HEROES_TITLE_NAME_title_event_20150422_13_jajp",
        "HEROES_TITLE_NAME_title_event_20150422_14_jajp",
        "HEROES_TITLE_NAME_title_event_20150422_15_jajp",
        "HEROES_TITLE_NAME_title_event_20150422_16_jajp",
        "HEROES_TITLE_NAME_title_event_20150422_17_jajp",
        "HEROES_TITLE_NAME_title_event_20150422_18_jajp",
        "HEROES_TITLE_NAME_title_event_20150422_19_jajp",
        "HEROES_TITLE_NAME_title_event_20150422_1_jajp",
        "HEROES_TITLE_NAME_title_event_20150422_20_jajp",
        "HEROES_TITLE_NAME_title_event_20150422_2_jajp",
        "HEROES_TITLE_NAME_title_event_20150422_3_jajp",
        "HEROES_TITLE_NAME_title_event_20150422_4_jajp",
        "HEROES_TITLE_NAME_title_event_20150422_5_jajp",
        "HEROES_TITLE_NAME_title_event_20150422_6_jajp",
        "HEROES_TITLE_NAME_title_event_20150422_7_jajp",
        "HEROES_TITLE_NAME_title_event_20150422_8_jajp",
        "HEROES_TITLE_NAME_title_event_20150422_9_jajp",
        "HEROES_TITLE_NAME_title_event_20150617_10_jajp",
        "HEROES_TITLE_NAME_title_event_20150617_11_jajp",
        "HEROES_TITLE_NAME_title_event_20150617_12_jajp",
        "HEROES_TITLE_NAME_title_event_20150617_13_jajp",
        "HEROES_TITLE_NAME_title_event_20150617_14_jajp",
        "HEROES_TITLE_NAME_title_event_20150617_15_jajp",
        "HEROES_TITLE_NAME_title_event_20150617_1_jajp",
        "HEROES_TITLE_NAME_title_event_20150617_2_jajp",
        "HEROES_TITLE_NAME_title_event_20150617_3_jajp",
        "HEROES_TITLE_NAME_title_event_20150617_4_jajp",
        "HEROES_TITLE_NAME_title_event_20150617_5_jajp",
        "HEROES_TITLE_NAME_title_event_20150617_6_jajp",
        "HEROES_TITLE_NAME_title_event_20150617_7_jajp",
        "HEROES_TITLE_NAME_title_event_20150617_8_jajp",
        "HEROES_TITLE_NAME_title_event_20150617_9_jajp",
        "HEROES_TITLE_NAME_title_event_201510_1_jajp",
        "HEROES_TITLE_NAME_title_event_201510_2_jajp",
        "HEROES_TITLE_NAME_title_event_201510_3_jajp",
        "HEROES_TITLE_NAME_title_event_201510_4_jajp",
        "HEROES_TITLE_NAME_title_event_20151125_zhcn",
        "HEROES_TITLE_NAME_title_event_20151216_1_jaJP",
        "HEROES_TITLE_NAME_title_event_20151216_2_jaJP",
        "HEROES_TITLE_NAME_title_event_20151216_3_jaJP",
        "HEROES_TITLE_NAME_title_event_20151216_4_jaJP",
        "HEROES_TITLE_NAME_title_event_20151216_5_jaJP",
        "HEROES_TITLE_NAME_title_event_201707_95lv1_enus",
        "HEROES_TITLE_NAME_title_event_201707_95lv2_enus",
        "HEROES_TITLE_NAME_title_event_2017_guild_rank_1st",
        "HEROES_TITLE_NAME_title_event_2017_guild_rank_2nd",
        "HEROES_TITLE_NAME_title_event_2017_guild_rank_3rd",
        "HEROES_TITLE_NAME_title_event_201802_cn",
        "HEROES_TITLE_NAME_title_event_201804_cn1",
        "HEROES_TITLE_NAME_title_event_201804_cn2",
        "HEROES_TITLE_NAME_title_event_201805_cn1",
        "HEROES_TITLE_NAME_title_event_201805_cn2",
        "HEROES_TITLE_NAME_title_event_201810_01_enus",
        "HEROES_TITLE_NAME_title_event_201810_02_enus",
        "HEROES_TITLE_NAME_title_event_201811_01_enus",
        "HEROES_TITLE_NAME_title_event_201811_01_guild_enus",
        "HEROES_TITLE_NAME_title_event_201811_02_guild_enus",
        "HEROES_TITLE_NAME_title_event_201811_03_guild_enus",
        "HEROES_TITLE_NAME_title_event_201811_04_guild_enus",
        "HEROES_TITLE_NAME_title_event_201812_01_enus",
        "HEROES_TITLE_NAME_title_event_201812_02_enus",
        "HEROES_TITLE_NAME_title_event_201812_03_enus",
        "HEROES_TITLE_NAME_title_event_201812_04_enus",
        "HEROES_TITLE_NAME_title_event_201812_05_enus",
        "HEROES_TITLE_NAME_title_event_201812_06_enus",
        "HEROES_TITLE_NAME_title_event_201812_07_enus",
        "HEROES_TITLE_NAME_title_event_2018gremlin_cn",
        "HEROES_TITLE_NAME_title_event_201901_feeding_kokr",
        "HEROES_TITLE_NAME_title_event_201902_01_enus",
        "HEROES_TITLE_NAME_title_event_201902_02_enus",
        "HEROES_TITLE_NAME_title_event_201902_03_enus",
        "HEROES_TITLE_NAME_title_event_201902_04_enus",
        "HEROES_TITLE_NAME_title_event_201909_findgremlin_enus",
        "HEROES_TITLE_NAME_title_event_2019_1_enus",
        "HEROES_TITLE_NAME_title_event_2019_2_enus",
        "HEROES_TITLE_NAME_title_event_2019_4_enus",
        "HEROES_TITLE_NAME_title_event_2019_5_enus",
        "HEROES_TITLE_NAME_title_event_2019_bel_01_enus",
        "HEROES_TITLE_NAME_title_event_2019_bel_02_enus",
        "HEROES_TITLE_NAME_title_event_2019_bel_03_enus",
        "HEROES_TITLE_NAME_title_event_2019_bel_web",
        "HEROES_TITLE_NAME_title_event_2019_valentine_1_kokr",
        "HEROES_TITLE_NAME_title_event_2019_valentine_2_kokr",
        "HEROES_TITLE_NAME_title_event_202005_cn",
        "HEROES_TITLE_NAME_title_event_202105_cn",
        "HEROES_TITLE_NAME_title_event_202201_kokr",
        "HEROES_TITLE_NAME_title_event_202301_kokr",
        "HEROES_TITLE_NAME_title_event_202411_thxgiving",
        "HEROES_TITLE_NAME_title_event_202509_cn",
        "HEROES_TITLE_NAME_title_event_2_cn_1507",
        "HEROES_TITLE_NAME_title_event_2_cn_201609",
        "HEROES_TITLE_NAME_title_event_2_jajp",
        "HEROES_TITLE_NAME_title_event_30th_2412_kokr",
        "HEROES_TITLE_NAME_title_event_3_01_jajp",
        "HEROES_TITLE_NAME_title_event_3_02_jajp",
        "HEROES_TITLE_NAME_title_event_3_03_jajp",
        "HEROES_TITLE_NAME_title_event_3_cn_1507",
        "HEROES_TITLE_NAME_title_event_3_cn_201609",
        "HEROES_TITLE_NAME_title_event_421287",
        "HEROES_TITLE_NAME_title_event_44_bear",
        "HEROES_TITLE_NAME_title_event_4_02_jajp",
        "HEROES_TITLE_NAME_title_event_4_03_jajp",
        "HEROES_TITLE_NAME_title_event_4_04_jajp",
        "HEROES_TITLE_NAME_title_event_4_05_jajp",
        "HEROES_TITLE_NAME_title_event_5th_cn_201612",
        "HEROES_TITLE_NAME_title_event_6year_201610_useu",
        "HEROES_TITLE_NAME_title_event_7thucc_cn",
        "HEROES_TITLE_NAME_title_event_7thweb_cn",
        "HEROES_TITLE_NAME_title_event_8th_1911_cn",
        "HEROES_TITLE_NAME_title_event_8th_offline_2001_cn",
        "HEROES_TITLE_NAME_title_event_8th_ucc_1911_cn",
        "HEROES_TITLE_NAME_title_event_8th_web_1912_cn",
        "HEROES_TITLE_NAME_title_event_9th_2012_cn",
        "HEROES_TITLE_NAME_title_event_9th_enus",
        "HEROES_TITLE_NAME_title_event_9th_kokr",
        "HEROES_TITLE_NAME_title_event_GM_2016_jajp",
        "HEROES_TITLE_NAME_title_event_WeeklyRaid_lv2_kokr",
        "HEROES_TITLE_NAME_title_event_achel_levelbox_enus",
        "HEROES_TITLE_NAME_title_event_app_binding_cn",
        "HEROES_TITLE_NAME_title_event_bel_speedpack_enus",
        "HEROES_TITLE_NAME_title_event_best_1_miri_201709_cn",
        "HEROES_TITLE_NAME_title_event_best_2_miri_201709_cn",
        "HEROES_TITLE_NAME_title_event_best_3_miri_201709_cn",
        "HEROES_TITLE_NAME_title_event_best_4_miri_201709_cn",
        "HEROES_TITLE_NAME_title_event_best_server_1911_cn",
        "HEROES_TITLE_NAME_title_event_best_total_1911_cn",
        "HEROES_TITLE_NAME_title_event_bingo_201811_kokr",
        "HEROES_TITLE_NAME_title_event_bj_201811_cn1",
        "HEROES_TITLE_NAME_title_event_bj_201811_cn2",
        "HEROES_TITLE_NAME_title_event_bj_201811_cn3",
        "HEROES_TITLE_NAME_title_event_bloom_cn",
        "HEROES_TITLE_NAME_title_event_brigit_fast_1911_cn",
        "HEROES_TITLE_NAME_title_event_brigit_first_1911_cn",
        "HEROES_TITLE_NAME_title_event_cash1_202012_cn",
        "HEROES_TITLE_NAME_title_event_cash2_202012_cn",
        "HEROES_TITLE_NAME_title_event_cash3_202012_cn",
        "HEROES_TITLE_NAME_title_event_chieftain_201609_useu",
        "HEROES_TITLE_NAME_title_event_children_202303_enus",
        "HEROES_TITLE_NAME_title_event_children_2404_kokr",
        "HEROES_TITLE_NAME_title_event_choco_2022_enus",
        "HEROES_TITLE_NAME_title_event_christmas_2017",
        "HEROES_TITLE_NAME_title_event_christmas_201911_enus",
        "HEROES_TITLE_NAME_title_event_christmas_2019_kokr",
        "HEROES_TITLE_NAME_title_event_clean_202011_cn",
        "HEROES_TITLE_NAME_title_event_cn_1508",
        "HEROES_TITLE_NAME_title_event_czern_levelbox_enus",
        "HEROES_TITLE_NAME_title_event_danah_level_110_enus",
        "HEROES_TITLE_NAME_title_event_danah_levelbox_enus",
        "HEROES_TITLE_NAME_title_event_dancing_2207_kokr",
        "HEROES_TITLE_NAME_title_event_dano_2006_cn",
        "HEROES_TITLE_NAME_title_event_dano_201705_cn",
        "HEROES_TITLE_NAME_title_event_dog_guard_cn",
        "HEROES_TITLE_NAME_title_event_easter_201603_useu",
        "HEROES_TITLE_NAME_title_event_enus_5th_1510",
        "HEROES_TITLE_NAME_title_event_enus_6th_1610",
        "HEROES_TITLE_NAME_title_event_enus_7th_1709",
        "HEROES_TITLE_NAME_title_event_fall_202010_cn",
        "HEROES_TITLE_NAME_title_event_feeding_201704_ra",
        "HEROES_TITLE_NAME_title_event_feeding_2017_kokr_rabbit",
        "HEROES_TITLE_NAME_title_event_first_bel_web_enus",
        "HEROES_TITLE_NAME_title_event_fish_202211_kokr",
        "HEROES_TITLE_NAME_title_event_foolsday1_2018_enus",
        "HEROES_TITLE_NAME_title_event_foolsday2_2018_enus",
        "HEROES_TITLE_NAME_title_event_foolsday3_2018_enus",
        "HEROES_TITLE_NAME_title_event_foolsday_201703",
        "HEROES_TITLE_NAME_title_event_foolsday_201903_kokr",
        "HEROES_TITLE_NAME_title_event_foolsday_B_2019_cn",
        "HEROES_TITLE_NAME_title_event_foolsday_G_2019_cn",
        "HEROES_TITLE_NAME_title_event_freematch_th_1",
        "HEROES_TITLE_NAME_title_event_freematch_th_10",
        "HEROES_TITLE_NAME_title_event_freematch_th_2",
        "HEROES_TITLE_NAME_title_event_freematch_th_3",
        "HEROES_TITLE_NAME_title_event_freematch_th_4",
        "HEROES_TITLE_NAME_title_event_freematch_th_5",
        "HEROES_TITLE_NAME_title_event_freematch_th_6",
        "HEROES_TITLE_NAME_title_event_freematch_th_7",
        "HEROES_TITLE_NAME_title_event_freematch_th_8",
        "HEROES_TITLE_NAME_title_event_freematch_th_9",
        "HEROES_TITLE_NAME_title_event_giftset_202209_kokr",
        "HEROES_TITLE_NAME_title_event_gmcoin_202203_enus",
        "HEROES_TITLE_NAME_title_event_gold_chieftain",
        "HEROES_TITLE_NAME_title_event_golden2018_jajp",
        "HEROES_TITLE_NAME_title_event_goldenweek_201704_jajp",
        "HEROES_TITLE_NAME_title_event_habit_cn",
        "HEROES_TITLE_NAME_title_event_halloween1_2019_enus",
        "HEROES_TITLE_NAME_title_event_halloween2_2019_enus",
        "HEROES_TITLE_NAME_title_event_halloween4_2019_enus",
        "HEROES_TITLE_NAME_title_event_halloween_201910_kokr",
        "HEROES_TITLE_NAME_title_event_happynewyear_1912_enus",
        "HEROES_TITLE_NAME_title_event_hell1_cn",
        "HEROES_TITLE_NAME_title_event_hell2_cn",
        "HEROES_TITLE_NAME_title_event_hinamatsuri_201702_jajp",
        "HEROES_TITLE_NAME_title_event_hottime_201709_cn",
        "HEROES_TITLE_NAME_title_event_indemove_2002_kokr",
        "HEROES_TITLE_NAME_title_event_jumping_2017_kokr",
        "HEROES_TITLE_NAME_title_event_jumping_201811_kokr",
        "HEROES_TITLE_NAME_title_event_jumping_2018_kokr",
        "HEROES_TITLE_NAME_title_event_jumping_2310_kokr",
        "HEROES_TITLE_NAME_title_event_kael_level_105_enus",
        "HEROES_TITLE_NAME_title_event_kingston_2208_cn",
        "HEROES_TITLE_NAME_title_event_kobold_2018kr",
        "HEROES_TITLE_NAME_title_event_kof_heroes_201710_jajp",
        "HEROES_TITLE_NAME_title_event_lantern_201701_cn",
        "HEROES_TITLE_NAME_title_event_latiya_levelbox_enus",
        "HEROES_TITLE_NAME_title_event_letty_level_110_enus",
        "HEROES_TITLE_NAME_title_event_letty_levelbox_enus",
        "HEROES_TITLE_NAME_title_event_lugh2_cn",
        "HEROES_TITLE_NAME_title_event_lynn_world_cn",
        "HEROES_TITLE_NAME_title_event_magic_201705_enus",
        "HEROES_TITLE_NAME_title_event_manufacturing_2018_kokr",
        "HEROES_TITLE_NAME_title_event_mate_arcana_cn",
        "HEROES_TITLE_NAME_title_event_miri_1711_enus",
        "HEROES_TITLE_NAME_title_event_miul100_cn",
        "HEROES_TITLE_NAME_title_event_miul_web_enus",
        "HEROES_TITLE_NAME_title_event_moderater_1912_enus",
        "HEROES_TITLE_NAME_title_event_necoje_201911_kokr",
        "HEROES_TITLE_NAME_title_event_new_return_201712_jajp",
        "HEROES_TITLE_NAME_title_event_newyear_2019_kokr",
        "HEROES_TITLE_NAME_title_event_newyear_2022_enus",
        "HEROES_TITLE_NAME_title_event_newyear_2401",
        "HEROES_TITLE_NAME_title_event_newyear_cn_201612",
        "HEROES_TITLE_NAME_title_event_pass_202211_enus",
        "HEROES_TITLE_NAME_title_event_petal_useu",
        "HEROES_TITLE_NAME_title_event_rabbit_2022_enus",
        "HEROES_TITLE_NAME_title_event_revival_201904_enus",
        "HEROES_TITLE_NAME_title_event_rockpaperscissors_enus_1",
        "HEROES_TITLE_NAME_title_event_rockpaperscissors_enus_2",
        "HEROES_TITLE_NAME_title_event_sanyaa_levelbox_enus",
        "HEROES_TITLE_NAME_title_event_sd_201710_jajp",
        "HEROES_TITLE_NAME_title_event_sd_coupon_201708_jajp",
        "HEROES_TITLE_NAME_title_event_sou_levelbox_enus",
        "HEROES_TITLE_NAME_title_event_stp_202202_enus",
        "HEROES_TITLE_NAME_title_event_stpday_2018_enus",
        "HEROES_TITLE_NAME_title_event_study_01_202011_kokr",
        "HEROES_TITLE_NAME_title_event_study_01_202101_enus",
        "HEROES_TITLE_NAME_title_event_study_02_202011_kokr",
        "HEROES_TITLE_NAME_title_event_study_02_202101_enus",
        "HEROES_TITLE_NAME_title_event_suicidesquad_201802_jajp",
        "HEROES_TITLE_NAME_title_event_summer1905_cn",
        "HEROES_TITLE_NAME_title_event_supply_box_kokr",
        "HEROES_TITLE_NAME_title_event_tessa_level_105_enus",
        "HEROES_TITLE_NAME_title_event_tessa_levelbox_enus",
        "HEROES_TITLE_NAME_title_event_thanks_202211_enus",
        "HEROES_TITLE_NAME_title_event_thanksgiving_120925_kokr",
        "HEROES_TITLE_NAME_title_event_thxgiving1_1711_enus",
        "HEROES_TITLE_NAME_title_event_thxgiving2_1711_enus",
        "HEROES_TITLE_NAME_title_event_todaymission_2402_kokr",
        "HEROES_TITLE_NAME_title_event_ucc_1908_kokr",
        "HEROES_TITLE_NAME_title_event_useu_1606",
        "HEROES_TITLE_NAME_title_event_valentine1_2018_enus",
        "HEROES_TITLE_NAME_title_event_valentine2_2018_enus",
        "HEROES_TITLE_NAME_title_event_valentine3_2018_enus",
        "HEROES_TITLE_NAME_title_event_valentine_2018_kokr",
        "HEROES_TITLE_NAME_title_event_web2_202010_cn",
        "HEROES_TITLE_NAME_title_event_web_201806_cn1",
        "HEROES_TITLE_NAME_title_event_web_201806_cn2",
        "HEROES_TITLE_NAME_title_event_web_201806_cn3",
        "HEROES_TITLE_NAME_title_event_web_201806_cn4",
        "HEROES_TITLE_NAME_title_event_web_201806_cn5",
        "HEROES_TITLE_NAME_title_event_web_201807_cn1",
        "HEROES_TITLE_NAME_title_event_web_201807_cn2",
        "HEROES_TITLE_NAME_title_event_web_201808_cn1",
        "HEROES_TITLE_NAME_title_event_web_201808_cn2",
        "HEROES_TITLE_NAME_title_event_web_201809_cn1",
        "HEROES_TITLE_NAME_title_event_web_201809_cn2",
        "HEROES_TITLE_NAME_title_event_web_201809_cn3",
        "HEROES_TITLE_NAME_title_event_web_201810_cn",
        "HEROES_TITLE_NAME_title_event_web_201810_cn2",
        "HEROES_TITLE_NAME_title_event_web_202010_cn",
        "HEROES_TITLE_NAME_title_event_winds_attack",
        "HEROES_TITLE_NAME_title_fairytail_allbingo",
        "HEROES_TITLE_NAME_title_fan_art_01",
        "HEROES_TITLE_NAME_title_fan_art_02",
        "HEROES_TITLE_NAME_title_fan_art_03",
        "HEROES_TITLE_NAME_title_fan_art_04",
        "HEROES_TITLE_NAME_title_fan_art_05",
        "HEROES_TITLE_NAME_title_feeding_1907_kokr",
        "HEROES_TITLE_NAME_title_fighting_1906_cn",
        "HEROES_TITLE_NAME_title_fighting_exam_2012",
        "HEROES_TITLE_NAME_title_first_bel_cn",
        "HEROES_TITLE_NAME_title_first_miul_cn",
        "HEROES_TITLE_NAME_title_first_squad",
        "HEROES_TITLE_NAME_title_fish_202205_kokr",
        "HEROES_TITLE_NAME_title_fishing_event_201509",
        "HEROES_TITLE_NAME_title_fishing_event_202106_enus",
        "HEROES_TITLE_NAME_title_fishing_event_202205_enus",
        "HEROES_TITLE_NAME_title_foolsday_1503",
        "HEROES_TITLE_NAME_title_foolsday_2003_kokr",
        "HEROES_TITLE_NAME_title_foolsday_202103_enus",
        "HEROES_TITLE_NAME_title_foolsday_2021_kokr",
        "HEROES_TITLE_NAME_title_foolsday_202203_zhtw",
        "HEROES_TITLE_NAME_title_fortunecookie_jajp_01",
        "HEROES_TITLE_NAME_title_fortunecookie_jajp_02",
        "HEROES_TITLE_NAME_title_fortunecookie_jajp_03",
        "HEROES_TITLE_NAME_title_fortunecookie_jajp_04",
        "HEROES_TITLE_NAME_title_fortunecookie_jajp_05",
        "HEROES_TITLE_NAME_title_fortunecookie_jajp_06",
        "HEROES_TITLE_NAME_title_fortunecookie_jajp_07",
        "HEROES_TITLE_NAME_title_fortunecookie_jajp_08",
        "HEROES_TITLE_NAME_title_fortunecookie_jajp_09",
        "HEROES_TITLE_NAME_title_fortunecookie_jajp_10",
        "HEROES_TITLE_NAME_title_fortunecookie_jajp_11",
        "HEROES_TITLE_NAME_title_fortunecookie_jajp_12",
        "HEROES_TITLE_NAME_title_friend_100_jajp",
        "HEROES_TITLE_NAME_title_fullmoon_2016_kokr",
        "HEROES_TITLE_NAME_title_gm_jajp_2015_01",
        "HEROES_TITLE_NAME_title_gm_jajp_2015_02",
        "HEROES_TITLE_NAME_title_gm_jajp_2015_03",
        "HEROES_TITLE_NAME_title_gm_jajp_2015_04",
        "HEROES_TITLE_NAME_title_gm_jajp_2015_05",
        "HEROES_TITLE_NAME_title_gm_jajp_2015_06",
        "HEROES_TITLE_NAME_title_gm_jajp_2015_07",
        "HEROES_TITLE_NAME_title_gm_jajp_2015_08",
        "HEROES_TITLE_NAME_title_gm_jajp_2015_09",
        "HEROES_TITLE_NAME_title_golden_2016_kokr_1",
        "HEROES_TITLE_NAME_title_golden_2016_kokr_2",
        "HEROES_TITLE_NAME_title_good_pig_cn",
        "HEROES_TITLE_NAME_title_goodluck_201701_cn",
        "HEROES_TITLE_NAME_title_grown_up_2013_jajp",
        "HEROES_TITLE_NAME_title_guild_201902_enus",
        "HEROES_TITLE_NAME_title_guild_event_202007_enus",
        "HEROES_TITLE_NAME_title_guild_squad_hero",
        "HEROES_TITLE_NAME_title_haegi_levelup",
        "HEROES_TITLE_NAME_title_hagie_90lv_enus",
        "HEROES_TITLE_NAME_title_hagie_first_enus",
        "HEROES_TITLE_NAME_title_hangul_201909_kokr",
        "HEROES_TITLE_NAME_title_hangul_202010_kokr",
        "HEROES_TITLE_NAME_title_happ_newyear_2013_jajp",
        "HEROES_TITLE_NAME_title_happ_newyear_2014_jajp",
        "HEROES_TITLE_NAME_title_hero_event3",
        "HEROES_TITLE_NAME_title_hero_event4",
        "HEROES_TITLE_NAME_title_heroes_app_201701_cn",
        "HEROES_TITLE_NAME_title_heropass_202102_enus",
        "HEROES_TITLE_NAME_title_image_expire_test",
        "HEROES_TITLE_NAME_title_innercontest_emblem_th",
        "HEROES_TITLE_NAME_title_kael_dress1_cn",
        "HEROES_TITLE_NAME_title_kael_dress2_cn",
        "HEROES_TITLE_NAME_title_kael_event_202011_enus",
        "HEROES_TITLE_NAME_title_kael_levelup_202009_cn",
        "HEROES_TITLE_NAME_title_kael_levelup_202011_enus",
        "HEROES_TITLE_NAME_title_kael_rangking1_cn",
        "HEROES_TITLE_NAME_title_kael_rangking2_cn",
        "HEROES_TITLE_NAME_title_kael_rangking3_cn",
        "HEROES_TITLE_NAME_title_kill_cromcurach_avoid_event",
        "HEROES_TITLE_NAME_title_kill_cromcurach_event",
        "HEROES_TITLE_NAME_title_kill_elahan_event",
        "HEROES_TITLE_NAME_title_kill_elahan_javalin_event",
        "HEROES_TITLE_NAME_title_kill_jellys_2013_zhcn",
        "HEROES_TITLE_NAME_title_kill_lavasat_event",
        "HEROES_TITLE_NAME_title_kill_yulkes_event",
        "HEROES_TITLE_NAME_title_kindergarten",
        "HEROES_TITLE_NAME_title_latiya_dress1_cn",
        "HEROES_TITLE_NAME_title_latiya_dress2_cn",
        "HEROES_TITLE_NAME_title_latiya_event_202207_enus",
        "HEROES_TITLE_NAME_title_latiya_pre_cn",
        "HEROES_TITLE_NAME_title_latiya_rangking1_cn",
        "HEROES_TITLE_NAME_title_latiya_rangking2_cn",
        "HEROES_TITLE_NAME_title_latiya_rangking3_cn",
        "HEROES_TITLE_NAME_title_lavasat_kick_event",
        "HEROES_TITLE_NAME_title_lethor_dress1_cn",
        "HEROES_TITLE_NAME_title_lethor_dress2_cn",
        "HEROES_TITLE_NAME_title_lethor_event_202007_enus",
        "HEROES_TITLE_NAME_title_lethor_levelup_202001_kokr",
        "HEROES_TITLE_NAME_title_lethor_rangking1_cn",
        "HEROES_TITLE_NAME_title_lethor_rangking2_cn",
        "HEROES_TITLE_NAME_title_lethor_rangking3_cn",
        "HEROES_TITLE_NAME_title_letty_dress1_cn",
        "HEROES_TITLE_NAME_title_letty_dress2_cn",
        "HEROES_TITLE_NAME_title_letty_event_202202_enus",
        "HEROES_TITLE_NAME_title_letty_pre_cn",
        "HEROES_TITLE_NAME_title_letty_rangking1_cn",
        "HEROES_TITLE_NAME_title_letty_rangking2_cn",
        "HEROES_TITLE_NAME_title_letty_rangking3_cn",
        "HEROES_TITLE_NAME_title_levelup_burning_lynn",
        "HEROES_TITLE_NAME_title_liar_202003_enus",
        "HEROES_TITLE_NAME_title_lightwing_201803_cn",
        "HEROES_TITLE_NAME_title_love_game_17173",
        "HEROES_TITLE_NAME_title_luckyguy_zhcn",
        "HEROES_TITLE_NAME_title_lugh2_title1_201907_enus",
        "HEROES_TITLE_NAME_title_lugh2_title2_201907_enus",
        "HEROES_TITLE_NAME_title_lv90_event1_1507",
        "HEROES_TITLE_NAME_title_lv90_event2_1507",
        "HEROES_TITLE_NAME_title_lv90_event3_1507",
        "HEROES_TITLE_NAME_title_lynn_02_jajp",
        "HEROES_TITLE_NAME_title_lynn_jajp",
        "HEROES_TITLE_NAME_title_lynnevent_01_zhcn",
        "HEROES_TITLE_NAME_title_lynnevent_02_zhcn",
        "HEROES_TITLE_NAME_title_lynnevent_03_zhcn",
        "HEROES_TITLE_NAME_title_lynnevent_04_zhcn",
        "HEROES_TITLE_NAME_title_lynnevent_05_zhcn",
        "HEROES_TITLE_NAME_title_lynnevent_06_zhcn",
        "HEROES_TITLE_NAME_title_magi_friend_jajp",
        "HEROES_TITLE_NAME_title_magi_loof_jajp",
        "HEROES_TITLE_NAME_title_maid_female_zhcn",
        "HEROES_TITLE_NAME_title_maid_male_zhcn",
        "HEROES_TITLE_NAME_title_master_egg",
        "HEROES_TITLE_NAME_title_mayqueen_202005_enus",
        "HEROES_TITLE_NAME_title_memorialday_202205_kokr",
        "HEROES_TITLE_NAME_title_memorialday_202405_kokr",
        "HEROES_TITLE_NAME_title_miul_jumping_cn",
        "HEROES_TITLE_NAME_title_mobileweb_jajp_1",
        "HEROES_TITLE_NAME_title_mobileweb_jajp_2",
        "HEROES_TITLE_NAME_title_moviecontest_eneu",
        "HEROES_TITLE_NAME_title_my_great_guild",
        "HEROES_TITLE_NAME_title_neamhain_A_201701_cn",
        "HEROES_TITLE_NAME_title_neamhain_B_201701_cn",
        "HEROES_TITLE_NAME_title_neamhain_C_201701_cn",
        "HEROES_TITLE_NAME_title_newyear_2013_jajp",
        "HEROES_TITLE_NAME_title_newyear_2014_jajp",
        "HEROES_TITLE_NAME_title_newyear_2015_jajp",
        "HEROES_TITLE_NAME_title_newyear_2016_enus",
        "HEROES_TITLE_NAME_title_newyear_2016_jajp",
        "HEROES_TITLE_NAME_title_newyear_2017_useu",
        "HEROES_TITLE_NAME_title_officer_cn",
        "HEROES_TITLE_NAME_title_onlyyou_201702_cn",
        "HEROES_TITLE_NAME_title_onttwothree_202109_enus",
        "HEROES_TITLE_NAME_title_onttwothree_2106_kokr",
        "HEROES_TITLE_NAME_title_package_dream_201709_cn",
        "HEROES_TITLE_NAME_title_package_jumping_miri_201709_cn",
        "HEROES_TITLE_NAME_title_pass_202109_cn",
        "HEROES_TITLE_NAME_title_pass_202201_cn",
        "HEROES_TITLE_NAME_title_pass_202209_cn",
        "HEROES_TITLE_NAME_title_pass_202301_cn",
        "HEROES_TITLE_NAME_title_patricks_day_2021_enus",
        "HEROES_TITLE_NAME_title_pigpkg_cn",
        "HEROES_TITLE_NAME_title_pkg1_1909_cn",
        "HEROES_TITLE_NAME_title_pkg2_1909_cn",
        "HEROES_TITLE_NAME_title_pkg3_1909_cn",
        "HEROES_TITLE_NAME_title_pkg_1910_cn",
        "HEROES_TITLE_NAME_title_pkg_1911_cn",
        "HEROES_TITLE_NAME_title_pre_jumping_1908_cn",
        "HEROES_TITLE_NAME_title_precious_egg",
        "HEROES_TITLE_NAME_title_raidevent_202102_enus",
        "HEROES_TITLE_NAME_title_rangking1_2020_cn",
        "HEROES_TITLE_NAME_title_rangking1_2024_cn",
        "HEROES_TITLE_NAME_title_rangking2_2020_cn",
        "HEROES_TITLE_NAME_title_rangking2_2024_cn",
        "HEROES_TITLE_NAME_title_ranking_2013jajp",
        "HEROES_TITLE_NAME_title_riseofglory_201707_cn",
        "HEROES_TITLE_NAME_title_rockpaperscissors_2004_enus",
        "HEROES_TITLE_NAME_title_rockpaperscissors_202205_enus",
        "HEROES_TITLE_NAME_title_rou_bbom_winner",
        "HEROES_TITLE_NAME_title_rou_dalgaebi_tailor",
        "HEROES_TITLE_NAME_title_roulette_202003_cn",
        "HEROES_TITLE_NAME_title_s3ep10_clear",
        "HEROES_TITLE_NAME_title_s4ep2_clear",
        "HEROES_TITLE_NAME_title_s4ep3_clear",
        "HEROES_TITLE_NAME_title_shamrock_202002_enus",
        "HEROES_TITLE_NAME_title_sina_20160203_zhcn",
        "HEROES_TITLE_NAME_title_solo1_cn_1411",
        "HEROES_TITLE_NAME_title_solo_cn_1411",
        "HEROES_TITLE_NAME_title_spawn_jormoon_2017_kokr",
        "HEROES_TITLE_NAME_title_special_dungeon_1906_enus",
        "HEROES_TITLE_NAME_title_spweek_2016_kokr_1",
        "HEROES_TITLE_NAME_title_spweek_2016_kokr_2",
        "HEROES_TITLE_NAME_title_spweek_2016_kokr_3",
        "HEROES_TITLE_NAME_title_spweek_2016_kokr_4",
        "HEROES_TITLE_NAME_title_starter_arisha",
        "HEROES_TITLE_NAME_title_starter_delia",
        "HEROES_TITLE_NAME_title_succubus_event_cn_1412_1",
        "HEROES_TITLE_NAME_title_summer14_useu",
        "HEROES_TITLE_NAME_title_summer14_useu_ver2",
        "HEROES_TITLE_NAME_title_takeoff_zhcn",
        "HEROES_TITLE_NAME_title_teddybear",
        "HEROES_TITLE_NAME_title_teide_201708_cn",
        "HEROES_TITLE_NAME_title_tessa_dress1_cn",
        "HEROES_TITLE_NAME_title_tessa_dress2_cn",
        "HEROES_TITLE_NAME_title_tessa_event_202107_enus",
        "HEROES_TITLE_NAME_title_tessa_rangking1_cn",
        "HEROES_TITLE_NAME_title_tessa_rangking2_cn",
        "HEROES_TITLE_NAME_title_tessa_rangking3_cn",
        "HEROES_TITLE_NAME_title_thanksgiving_202011_enus",
        "HEROES_TITLE_NAME_title_thankyou_2013_zhcn",
        "HEROES_TITLE_NAME_title_thx_2111_enus",
        "HEROES_TITLE_NAME_title_title_foolsday_2016",
        "HEROES_TITLE_NAME_title_ucc_event_1_enus",
        "HEROES_TITLE_NAME_title_ucc_event_2_enus",
        "HEROES_TITLE_NAME_title_ucc_event_3_enus",
        "HEROES_TITLE_NAME_title_united_2017_useu",
        "HEROES_TITLE_NAME_title_use_snowball3",
        "HEROES_TITLE_NAME_title_use_snowball4",
        "HEROES_TITLE_NAME_title_use_waterballoon_enus_1",
        "HEROES_TITLE_NAME_title_use_waterballoon_enus_2",
        "HEROES_TITLE_NAME_title_use_waterballoon_jajp",
        "HEROES_TITLE_NAME_title_valentine_2014_eneu",
        "HEROES_TITLE_NAME_title_valentine_2021_enus",
        "HEROES_TITLE_NAME_title_valentine_fishing_2016",
        "HEROES_TITLE_NAME_title_valentine_succubus_2016",
        "HEROES_TITLE_NAME_title_vip_image_cn",
        "HEROES_TITLE_NAME_title_vvip360_1908_cn",
        "HEROES_TITLE_NAME_title_web10_202602_cn",
        "HEROES_TITLE_NAME_title_web11_202602_cn",
        "HEROES_TITLE_NAME_title_web1_1908_cn",
        "HEROES_TITLE_NAME_title_web1_1909_cn",
        "HEROES_TITLE_NAME_title_web1_20160203_zhcn",
        "HEROES_TITLE_NAME_title_web1_202001_cn",
        "HEROES_TITLE_NAME_title_web1_202004_cn",
        "HEROES_TITLE_NAME_title_web1_202009_cn",
        "HEROES_TITLE_NAME_title_web1_202102_cn",
        "HEROES_TITLE_NAME_title_web1_202109_cn",
        "HEROES_TITLE_NAME_title_web1_202111_cn",
        "HEROES_TITLE_NAME_title_web1_202112_cn",
        "HEROES_TITLE_NAME_title_web1_202201_cn",
        "HEROES_TITLE_NAME_title_web1_202209_cn",
        "HEROES_TITLE_NAME_title_web1_202301_cn",
        "HEROES_TITLE_NAME_title_web1_202308_cn",
        "HEROES_TITLE_NAME_title_web1_202309_cn",
        "HEROES_TITLE_NAME_title_web1_202312_cn",
        "HEROES_TITLE_NAME_title_web1_202312_kokr",
        "HEROES_TITLE_NAME_title_web1_202401_cn",
        "HEROES_TITLE_NAME_title_web1_202404_cn",
        "HEROES_TITLE_NAME_title_web1_202408_cn",
        "HEROES_TITLE_NAME_title_web1_202411_cn",
        "HEROES_TITLE_NAME_title_web1_202412_cn",
        "HEROES_TITLE_NAME_title_web1_202501_cn",
        "HEROES_TITLE_NAME_title_web1_20251118_cn",
        "HEROES_TITLE_NAME_title_web1_20251216_cn",
        "HEROES_TITLE_NAME_title_web1_202602_cn",
        "HEROES_TITLE_NAME_title_web1_20260818_cn",
        "HEROES_TITLE_NAME_title_web1_202608_cn",
        "HEROES_TITLE_NAME_title_web2_1908_cn",
        "HEROES_TITLE_NAME_title_web2_1909_cn",
        "HEROES_TITLE_NAME_title_web2_20160203_zhcn",
        "HEROES_TITLE_NAME_title_web2_202001_cn",
        "HEROES_TITLE_NAME_title_web2_202008_cn",
        "HEROES_TITLE_NAME_title_web2_202009_cn",
        "HEROES_TITLE_NAME_title_web2_202102_cn",
        "HEROES_TITLE_NAME_title_web2_202109_cn",
        "HEROES_TITLE_NAME_title_web2_202112_cn",
        "HEROES_TITLE_NAME_title_web2_202209_cn",
        "HEROES_TITLE_NAME_title_web2_202308_cn",
        "HEROES_TITLE_NAME_title_web2_202312_cn",
        "HEROES_TITLE_NAME_title_web2_202312_kokr",
        "HEROES_TITLE_NAME_title_web2_202401_cn",
        "HEROES_TITLE_NAME_title_web2_202408_cn",
        "HEROES_TITLE_NAME_title_web2_202411_cn",
        "HEROES_TITLE_NAME_title_web2_202501_cn",
        "HEROES_TITLE_NAME_title_web2_202602_cn",
        "HEROES_TITLE_NAME_title_web2_20260818_cn",
        "HEROES_TITLE_NAME_title_web2_202608_cn",
        "HEROES_TITLE_NAME_title_web3_1908_cn",
        "HEROES_TITLE_NAME_title_web3_20160203_zhcn",
        "HEROES_TITLE_NAME_title_web3_202001_cn",
        "HEROES_TITLE_NAME_title_web3_202008_cn",
        "HEROES_TITLE_NAME_title_web3_202102_cn",
        "HEROES_TITLE_NAME_title_web3_202109_cn",
        "HEROES_TITLE_NAME_title_web3_202112_cn",
        "HEROES_TITLE_NAME_title_web3_202308_cn",
        "HEROES_TITLE_NAME_title_web3_202401_cn",
        "HEROES_TITLE_NAME_title_web3_202408_cn",
        "HEROES_TITLE_NAME_title_web3_202501_cn",
        "HEROES_TITLE_NAME_title_web3_202602_cn",
        "HEROES_TITLE_NAME_title_web3_202608_cn",
        "HEROES_TITLE_NAME_title_web4_1908_cn",
        "HEROES_TITLE_NAME_title_web4_202001_cn",
        "HEROES_TITLE_NAME_title_web4_202102_cn",
        "HEROES_TITLE_NAME_title_web4_202112_cn",
        "HEROES_TITLE_NAME_title_web4_202308_cn",
        "HEROES_TITLE_NAME_title_web4_202401_cn",
        "HEROES_TITLE_NAME_title_web4_202408_cn",
        "HEROES_TITLE_NAME_title_web4_202501_cn",
        "HEROES_TITLE_NAME_title_web4_202602_cn",
        "HEROES_TITLE_NAME_title_web4_202608_cn",
        "HEROES_TITLE_NAME_title_web5_1908_cn",
        "HEROES_TITLE_NAME_title_web5_202001_cn",
        "HEROES_TITLE_NAME_title_web5_202308_cn",
        "HEROES_TITLE_NAME_title_web5_202401_cn",
        "HEROES_TITLE_NAME_title_web5_202408_cn",
        "HEROES_TITLE_NAME_title_web5_202501_cn",
        "HEROES_TITLE_NAME_title_web5_202602_cn",
        "HEROES_TITLE_NAME_title_web5_202608_cn",
        "HEROES_TITLE_NAME_title_web6_202001_cn",
        "HEROES_TITLE_NAME_title_web6_202308_cn",
        "HEROES_TITLE_NAME_title_web6_202401_cn",
        "HEROES_TITLE_NAME_title_web6_202408_cn",
        "HEROES_TITLE_NAME_title_web6_202501_cn",
        "HEROES_TITLE_NAME_title_web6_202602_cn",
        "HEROES_TITLE_NAME_title_web6_202608_cn",
        "HEROES_TITLE_NAME_title_web7_202001_cn",
        "HEROES_TITLE_NAME_title_web7_202308_cn",
        "HEROES_TITLE_NAME_title_web7_202401_cn",
        "HEROES_TITLE_NAME_title_web7_202408_cn",
        "HEROES_TITLE_NAME_title_web7_202501_cn",
        "HEROES_TITLE_NAME_title_web7_202602_cn",
        "HEROES_TITLE_NAME_title_web7_202608_cn",
        "HEROES_TITLE_NAME_title_web8_202408_cn",
        "HEROES_TITLE_NAME_title_web8_202501_cn",
        "HEROES_TITLE_NAME_title_web8_202602_cn",
        "HEROES_TITLE_NAME_title_web8_202608_cn",
        "HEROES_TITLE_NAME_title_web9_202602_cn",
        "HEROES_TITLE_NAME_title_web_1905_cn",
        "HEROES_TITLE_NAME_title_web_1906_cn",
        "HEROES_TITLE_NAME_title_web_1907_cn",
        "HEROES_TITLE_NAME_title_web_2006_cn",
        "HEROES_TITLE_NAME_title_web_201711_couple_cn",
        "HEROES_TITLE_NAME_title_web_201711_solo_cn",
        "HEROES_TITLE_NAME_title_web_202002_cn",
        "HEROES_TITLE_NAME_title_web_202003_cn",
        "HEROES_TITLE_NAME_title_web_202005_cn",
        "HEROES_TITLE_NAME_title_web_202008_cn",
        "HEROES_TITLE_NAME_title_web_202407_cn",
        "HEROES_TITLE_NAME_title_web_DUOWAN_201709_cn",
        "HEROES_TITLE_NAME_title_web_Friend_A_201707_cn",
        "HEROES_TITLE_NAME_title_web_Friend_B_201707_cn",
        "HEROES_TITLE_NAME_title_web_Friend_C_201707_cn",
        "HEROES_TITLE_NAME_title_web_Normal_201709_cn",
        "HEROES_TITLE_NAME_title_web_SOGOU_201709_cn",
        "HEROES_TITLE_NAME_title_web_XUNYOU_201709_cn",
        "HEROES_TITLE_NAME_title_web_avatar_1906_cn",
        "HEROES_TITLE_NAME_title_web_avatar_1907_cn",
        "HEROES_TITLE_NAME_title_web_best_voice_201708_cn",
        "HEROES_TITLE_NAME_title_web_butler_201708_cn",
        "HEROES_TITLE_NAME_title_web_casino_jajp",
        "HEROES_TITLE_NAME_title_web_dullahan_A_201707_cn",
        "HEROES_TITLE_NAME_title_web_dullahan_B_201707_cn",
        "HEROES_TITLE_NAME_title_web_dullahan_C_201707_cn",
        "HEROES_TITLE_NAME_title_web_dullahan_D_201707_cn",
        "HEROES_TITLE_NAME_title_web_gz_1906_cn",
        "HEROES_TITLE_NAME_title_web_new_201708_cn",
        "HEROES_TITLE_NAME_title_web_sh_1906_cn",
        "HEROES_TITLE_NAME_title_web_tj_1906_cn",
        "HEROES_TITLE_NAME_title_webevent1_202508_cn",
        "HEROES_TITLE_NAME_title_webevent2_202508_cn",
        "HEROES_TITLE_NAME_title_wecandoit_jajp",
        "HEROES_TITLE_NAME_title_whiteday_2015_jajp",
        "HEROES_TITLE_NAME_title_whiteday_2015_jajp_02",
        "HEROES_TITLE_NAME_title_whiteday_2016_jajp_female",
        "HEROES_TITLE_NAME_title_whiteday_2016_jajp_male",
        "HEROES_TITLE_NAME_title_whiteday_catchme_2014",
        "HEROES_TITLE_NAME_title_whiteday_cn_1502",
        "HEROES_TITLE_NAME_title_whiteday_jajp_2014",
        "HEROES_TITLE_NAME_title_whiteday_succubus_2013",
        "HEROES_TITLE_NAME_title_whiteday_youdie_2014",
        "HEROES_TITLE_NAME_title_whiteday_zhcn_2013",
        "HEROES_TITLE_NAME_title_whitewing_20151222_zhcn",
        "HEROES_TITLE_NAME_title_with_spring_201903_enus",
        "HEROES_TITLE_NAME_title_work_cn",
        "HEROES_TITLE_NAME_title_yulkes_javelin_event",
        "HEROES_TITLE_NAME_title_zhcn_17173_king",
        "HEROES_TITLE_NAME_title_zhcn_duowan_king",
        "HEROES_TITLE_NAME_title_zhcn_snake_2013",
        "HEROES_TITLE_NAME_titlescroll_421259",
        "HEROES_TITLE_NAME_titlescroll_421268",
        "HEROES_TITLE_NAME_titlescroll_421269",
        "HEROES_TITLE_NAME_titlescroll_421270",
    ]);
    // the skills whose SkillArgumentInfo the stat formula reads
    static STAT_FORMULA_SKILLS = ["skill_str_mastery", "skill_dex_mastery", "skill_int_mastery", "skill_will_mastery", "skill_stamina_mastery",
        "skill_defence_mastery", "skill_hp_mastery", "skill_critical_hit", "skill_common_armor_mastery", "skill_stone_skin"];
    // EquipItemInfo stat column -> EquipItemTable column (PVP_ATK / PVP_MATK / PVP_DEF are 0 on every row: not read)
    static EQUIP_STAT_COLUMNS = Object.freeze({
        ATK: "atk", ATK_Speed: "atk_speed", Critical: "critical", Balance: "balance", MATK: "matk", DEF: "def", Res_Critical: "res_critical",
        STR: "str", DEX: "dex", INT: "int", WILL: "will", LUCK: "luck", HP: "hp", STAMINA: "stamina", TOWN_SPEED: "town_speed",
        ATK_LimitOver: "atk_limit_over", ATK_Absolute: "atk_absolute", Immunity: "immunity", DamageReflect: "damage_reflect",
    });
    // the stats the stat formula computes; status effect lines of other names (EXP, "0") are left out
    static STAT_FORMULA_STATS = new Set(["ATK", "MATK", "DEF", "STR", "DEX", "INT", "WILL", "LUCK", "HP", "STAMINA", "ATK_Speed", "ATK_Absolute", "Critical",
        "CritFactor", "Res_Critical", "Balance", "PVP_ATK", "PVP_MATK", "PVP_DEF", "TOWN_SPEED", "ATK_LimitOver", "DamageReflect", "Immunity"]);
    static STATUS_EFFECT_STAT_KINDS = Object.freeze(["stat_adder", "stat_adder_with_limit"]);
    // an EnchantStatInfo line "<stat>+N" / "<stat>-N"; any other line has no stat
    static PLAIN_ENCHANT_LINE = /^([A-Za-z_]+)([+-]\d+)$/;
    static SHOP_COLOR_COLUMNS = Object.freeze(["color1", "color2", "color3", "color4", "color5", "color6"]);
    static NO_SHOP_COLOR = -1;
    static SHOP_ITEM_CLASS = /^([^[\]]+)((?:\[[A-Z_]+:[^\]]*\])*)$/;
    static SHOP_ITEM_ATTRIBUTE = /\[([A-Z_]+):([^\]]*)\]/g;
    // a box's contents: a recipe given on use, or select package choices (one ItemNo picked)
    static PACKAGE_KIND = Object.freeze({ FIXED: "fixed", SELECT: "select" });
    // the ItemClassInfo Category whose RandomItem_Client (V1) recipes are contents: every row given once
    static PACKAGE_CATEGORY = "AVATAR_PACKAGE";
    static V1_ROW_COUNT = 1;
    // a RandomItemV2Recipe_Client ItemClass "#name" = the rows of recipe name
    static NESTED_RECIPE_MARK = "#";
    // a class condition CharacterRestrictionInfo does not list: no class
    static NO_CLASS_MASK = 0n;
    // a null Color column of a recipe row with colours
    static NO_RECIPE_COLOUR = 0;
    // the SelectGachaRecipe_Client Group the main slot draws from
    static SELECT_GACHA_MAIN_GROUP = 1;
    static FEATURE_OPERATORS = /\|\||&&|!/;

    /** @param {string} assetsDirectory */
    // the FeatureMatrix column of each boot language (GmRepo.LANGUAGES), the marks that turn on a feature it does not list, and its CashShopType
    static LANGUAGE_FEATURES = Object.freeze({
        tw: Object.freeze({ column: "ZH-TW", marks: Object.freeze(["zhtw", "tw"]), cashShopType: "zh-TW" }),
        cn: Object.freeze({ column: "ZH-CN", marks: Object.freeze(["zhcn", "cn"]), cashShopType: "zh-CN" }),
        en: Object.freeze({ column: "EN-US", marks: Object.freeze(["enus", "us"]), cashShopType: "en-US" }),
    });
    static _warnedLanguages = new Set();

    /** @param {Buffer | string} db3Bytes the built db3 bytes, or (P2-02) the path of the db3 cache file to read them from on each open @param {string} language the boot language, a key of LANGUAGE_FEATURES: every select keeps its rows */
    constructor(db3Bytes, language) {
        let languageFeatures = Db3Repo.LANGUAGE_FEATURES[language];
        if (languageFeatures === undefined) {
            if (!Db3Repo._warnedLanguages.has(language)) {
                Db3Repo._warnedLanguages.add(language);
                console.warn(`warning: db3: unknown language ${String(language)}, falling back to tw`);
            }
            languageFeatures = Db3Repo.LANGUAGE_FEATURES.tw;
        }
        this._languageFeatures = languageFeatures;
        this._reader = createDb3Reader(db3Bytes, this._languageFeatures);
        this._data = {};
    }

    close() {
        this._reader.close();
    }

    /** the Category of each customize product: its first boot-language CustomizeItemInfo row of the boot language's CashShopType @returns {Promise<CustomizeItemCategoryTable[]>} in db3 order */
    async selectCustomizeItemCategoriesAsync() {
        if (this._data.customizeItemCategories) return this._data.customizeItemCategories;
        const sql = `
SELECT
    ItemClass AS item_class,
    Category AS category,
    Feature AS feature
FROM CustomizeItemInfo
WHERE
    CashShopType = '${this._languageFeatures.cashShopType}'
ORDER BY rowid;
`;
        const rows = this._reader.firstLanguageRows(sql, row => row.item_class);
        this._data.customizeItemCategories = rows.map(row => ({ item_class: row.item_class, category: row.category }));
        return this._data.customizeItemCategories;
    }

    /** the body colours of a new char: the first colour by Order of the skin, skin_sss and eye palettes (boot-language rows) @returns {Promise<NewCharBodyColorTable[]>} by category */
    async selectNewCharBodyColorsAsync() {
        if (this._data.newCharBodyColors) return this._data.newCharBodyColors;
        const sql = `
SELECT
    Category AS category,
    Color AS color,
    Feature AS feature
FROM CustomizeColorInfo
WHERE
    Category IN ('skin', 'skin_sss', 'eye')
ORDER BY Category, "Order", rowid;
`;
        const rows = this._reader.firstLanguageRows(sql, row => row.category);
        this._data.newCharBodyColors = rows.map(row => ({ category: row.category, color: row.color }));
        return this._data.newCharBodyColors;
    }

    /** the CostumeType of each item class: its first boot-language EquipItemInfo row @returns {Promise<CostumeTypeTable[]>} in db3 order */
    async selectCostumeTypesAsync() {
        if (this._data.costumeTypes) return this._data.costumeTypes;
        const sql = `
SELECT
    ItemClass AS item_class,
    CostumeType AS costume_type,
    Feature AS feature
FROM EquipItemInfo
ORDER BY rowid;
`;
        const rows = this._reader.firstLanguageRows(sql, row => row.item_class);
        this._data.costumeTypes = rows.map(row => ({ item_class: row.item_class, costume_type: row.costume_type }));
        return this._data.costumeTypes;
    }

    /** the costume rows of EquipPartInfo (CostumeCategory Costume) @returns {Promise<EquipCostumePartTable[]>} by equip part and item category */
    async selectEquipCostumePartsAsync() {
        if (this._data.equipCostumeParts) return this._data.equipCostumeParts;
        const sql = `
SELECT
    EquipPartNum AS equip_part,
    ItemCategory AS item_category,
    CostumePartNum AS costume_part
FROM EquipPartInfo
WHERE CostumeCategory = 'Costume'
ORDER BY EquipPartNum, ItemCategory;
`;
        this._data.equipCostumeParts = this._reader.database().prepare(sql).all();
        return this._data.equipCostumeParts;
    }

    /** @returns {Promise<GuildDailySkillRankTable[]>} the ranks of the guild skills that give a daily item, by skill and rank */
    async selectGuildDailySkillRanksAsync() {
        if (this._data.guildDailySkillRanks) return this._data.guildDailySkillRanks;
        const sql = `
SELECT
    r.ID AS skill_id,
    r.Rank AS skill_rank,
    r.Arg AS arg
FROM GuildSkillRankInfo r
    JOIN GuildSkillInfo s ON s.ID = r.ID
WHERE
    s.UseDailyItem = 'True'
ORDER BY r.ID, r.Rank;
`;
        this._data.guildDailySkillRanks = this._reader.database().prepare(sql).all();
        return this._data.guildDailySkillRanks;
    }

    /** the boot-language GuildMissionInfo rows @returns {Promise<GuildMissionTable[]>} by mission */
    async selectGuildMissionsAsync() {
        if (this._data.guildMissions) return this._data.guildMissions;
        const sql = `
SELECT
    ID AS mission_id,
    Goal AS goal,
    GoalCount AS goal_count,
    RewardGP AS reward_gp,
    RewardItem AS reward_item_class,
    RewardNum AS reward_item_count,
    Feature AS feature
FROM GuildMissionInfo
ORDER BY ID;
`;
        const rows = this._reader.languageRows(sql);
        this._data.guildMissions = rows.map(({ feature, ...row }) => row);
        return this._data.guildMissions;
    }

    /** the first boot-language GuildGeneralInfo row @returns {Promise<GuildGeneralTable>} */
    async selectGuildGeneralAsync() {
        if (this._data.guildGeneral) return this._data.guildGeneral;
        const sql = `
SELECT
    MaxGuildPoint AS max_guild_point,
    MissionResetTime AS mission_reset_time,
    Feature AS feature
FROM GuildGeneralInfo
ORDER BY rowid;
`;
        const [row] = this._reader.languageRows(sql);
        if (row === undefined) throw new Error("GuildGeneralInfo has no boot-language row");
        this._data.guildGeneral = { max_guild_point: row.max_guild_point, mission_reset_time: row.mission_reset_time };
        return this._data.guildGeneral;
    }

    /** @returns {Promise<ExpeditionMemberBonusTable[]>} by member count */
    async selectExpeditionMemberBonusesAsync() {
        if (this._data.expeditionMemberBonuses) return this._data.expeditionMemberBonuses;
        const sql = `
SELECT
    ExpeditionMemberCount AS member_count,
    RealBonusStatusEffect AS real_bonus_status_effect
FROM ExpeditionMemberBonusInfo
ORDER BY ExpeditionMemberCount;
`;
        this._data.expeditionMemberBonuses = this._reader.database().prepare(sql).all();
        return this._data.expeditionMemberBonuses;
    }

    /** @returns {Promise<MailTypeTable[]>} by mail type */
    async selectMailTypesAsync() {
        if (this._data.mailTypes) return this._data.mailTypes;
        const sql = `
SELECT
    MailType AS mail_type,
    Description AS description,
    Expire_in AS expire_in_minutes,
    Fee AS fee,
    FeeForItem AS fee_for_item,
    FeeForGold AS fee_for_gold
FROM MailTypeInfo
ORDER BY MailType;
`;
        this._data.mailTypes = this._reader.database().prepare(sql).all();
        return this._data.mailTypes;
    }

    /** every QualityStatInfo row is ValueType Multiply with Base = Stat, so neither is kept @returns {Promise<QualityStatTable[]>} by type, grade and stat */
    async selectQualityStatsAsync() {
        if (this._data.qualityStats) return this._data.qualityStats;
        const sql = `
SELECT
    ItemType AS quality_type_key,
    Quality AS quality_grade,
    Stat AS stat_key,
    Value AS multiplier
FROM QualityStatInfo
ORDER BY ItemType, Quality, Stat;
`;
        this._data.qualityStats = this._reader.database().prepare(sql).all();
        return this._data.qualityStats;
    }

    /** the base stats of a bracelet gem stone, every GemstoneInfo row @returns {Promise<GemstoneTable[]>} by gemstone */
    async selectGemstonesAsync() {
        if (this._data.gemstones) return this._data.gemstones;
        const sql = `
SELECT
    ID AS gemstone_id,
    ItemClass AS item_class_key,
    Type AS gem_type,
    Grade AS grade,
    ATK AS atk,
    MATK AS matk,
    DEF AS def,
    HP AS hp,
    ATK_LimitOver AS atk_limit_over
FROM GemstoneInfo
ORDER BY ID;
`;
        this._data.gemstones = this._reader.database().prepare(sql).all();
        return this._data.gemstones;
    }

    /** what wearing exactly set_count pieces of a set adds @returns {Promise<SetEffectTable[]>} by set, worn count and stat */
    async selectSetEffectsAsync() {
        if (this._data.setEffects) return this._data.setEffects;
        const sql = `
SELECT
    SetID AS set_key,
    SetCount AS set_count,
    EffectTarget AS stat_key,
    Amount AS stat_value
FROM SetEffectInfo
ORDER BY SetID, SetCount, EffectTarget;
`;
        this._data.setEffects = this._reader.database().prepare(sql).all();
        return this._data.setEffects;
    }

    /** the SkillArgumentInfo rows of the stat formula skills @returns {Promise<SkillArgumentTable[]>} by skill, rank and argument */
    async selectSkillArgumentsAsync() {
        if (this._data.skillArguments) return this._data.skillArguments;
        const sql = `
SELECT
    SkillId AS skill_key,
    Rank AS skill_rank,
    KeyWord AS argument_key,
    Value AS argument_value
FROM SkillArgumentInfo
WHERE
    SkillId IN (${Db3Repo.STAT_FORMULA_SKILLS.map(() => "?").join(", ")})
ORDER BY SkillId, Rank, KeyWord;
`;
        this._data.skillArguments = this._reader.database().prepare(sql).all(...Db3Repo.STAT_FORMULA_SKILLS);
        return this._data.skillArguments;
    }

    /**
     * the boot-language CouponShopItemInfo rows of every coupon shop, in rowid order, the price class of a row with none being its
     * CouponShopVersionInfo PriceItemClass; ResetTime read as UTC unix ms
     * @returns {Promise<Map<number, CouponShopItemTable[]>>} by ShopVersion
     */
    async selectCouponShopItemsAsync() {
        if (this._data.couponShopItems) return this._data.couponShopItems;
        const sql = `
SELECT
    item.ShopVersion AS shop_version,
    item."Order" AS coupon_order,
    item.RewardItemClass AS reward_item_key,
    item.RewardItemCount AS reward_item_count,
    item.PriceItemCount AS price_item_count,
    COALESCE(item.PriceItemClass, version.PriceItemClass) AS price_item_class,
    item.ResetTime AS reset_time,
    item.PeriodDay AS period_days,
    item.RestrictCount AS restrict_count,
    item.RestrictType AS restrict_type,
    item.Feature AS feature
FROM CouponShopItemInfo AS item
LEFT JOIN CouponShopVersionInfo AS version ON version.ShopVersion = item.ShopVersion
ORDER BY item.rowid;
`;
        this._data.couponShopItems = groupedBy(this._reader.languageRows(sql).map(row => ({
            shop_version: row.shop_version,
            coupon_order: row.coupon_order,
            reward_item_key: row.reward_item_key,
            reward_item_count: row.reward_item_count,
            price_item_count: row.price_item_count,
            price_item_class: row.price_item_class,
            reset_at: row.reset_time === null ? null : Date.parse(`${row.reset_time.replace(" ", "T")}Z`),
            period_days: row.period_days,
            restrict_count: row.restrict_count,
            restrict_type: row.restrict_type,
        })), row => row.shop_version);
        return this._data.couponShopItems;
    }

    /** the boot-language GuildHouseVendingObject rows: each vending object's gold price and the random item it draws from @returns {Promise<GuildHouseVendingObjectTable[]>} by object */
    async selectGuildHouseVendingObjectsAsync() {
        if (this._data.guildHouseVendingObjects) return this._data.guildHouseVendingObjects;
        const sql = `
SELECT
    ObjectID AS object_id,
    PriceGold AS price_gold,
    RandomItemClass AS random_item_class,
    Feature AS feature
FROM GuildHouseVendingObject
ORDER BY ObjectID;
`;
        this._data.guildHouseVendingObjects = this._reader.languageRows(sql)
            .map(row => ({ object_id: row.object_id, price_gold: row.price_gold, random_item_class: row.random_item_class }));
        return this._data.guildHouseVendingObjects;
    }

    /** every FoodInfo row: the food item's status effect, its level and duration @returns {Promise<FoodTable[]>} in db3 order */
    async selectFoodsAsync() {
        if (this._data.foods) return this._data.foods;
        const sql = `
SELECT
    ItemClass AS item_class_key,
    StatusEffect AS status_effect_key,
    Level AS effect_level,
    DurationSec AS duration_sec
FROM FoodInfo
ORDER BY rowid;
`;
        this._data.foods = this._reader.database().prepare(sql).all();
        return this._data.foods;
    }

    /** every SuicideSquadInfo quest with its group @returns {Promise<SuicideSquadTable[]>} in row order */
    async selectSuicideSquadsAsync() {
        if (this._data.suicideSquads) return this._data.suicideSquads;
        const sql = `
SELECT
    SuicideSquadGroupID AS group_id,
    QuestID AS quest_key
FROM SuicideSquadInfo
ORDER BY rowid;
`;
        this._data.suicideSquads = this._reader.database().prepare(sql).all().map(row => ({ group_id: row.group_id, quest_key: row.quest_key }));
        return this._data.suicideSquads;
    }

    /** the distinct goals of every SuicideSquadGoalInfo group @returns {Promise<SuicideSquadGoalTable[]>} in row order of each goal's first row */
    async selectSuicideSquadGoalsAsync() {
        if (this._data.suicideSquadGoals) return this._data.suicideSquadGoals;
        const sql = `
SELECT
    SuicideSquadGroupID AS group_id,
    SuicideSquadGoalID AS goal_id
FROM SuicideSquadGoalInfo
GROUP BY SuicideSquadGroupID, SuicideSquadGoalID
ORDER BY MIN(rowid);
`;
        this._data.suicideSquadGoals = this._reader.database().prepare(sql).all().map(row => ({ group_id: row.group_id, goal_id: row.goal_id }));
        return this._data.suicideSquadGoals;
    }

    /** the boot-language VocationSkillInfo rows @returns {Promise<VocationSkillTable[]>} by skill */
    async selectVocationSkillsAsync() {
        if (this._data.vocationSkills) return this._data.vocationSkills;
        const sql = `
SELECT
    SkillID AS skill_key,
    VocationClass AS vocation_class,
    IsAutoGiveSkill AS auto_give,
    Feature AS feature
FROM VocationSkillInfo
ORDER BY SkillID;
`;
        const rows = this._reader.languageRows(sql);
        this._data.vocationSkills = rows.map(row => ({ skill_key: row.skill_key, vocation_class: row.vocation_class, is_auto_give: isDb3True(row.auto_give) }));
        return this._data.vocationSkills;
    }

    /** the boot-language VocationSkillRankInfo rows @returns {Promise<VocationSkillRankTable[]>} by skill and rank */
    async selectVocationSkillRanksAsync() {
        if (this._data.vocationSkillRanks) return this._data.vocationSkillRanks;
        const sql = `
SELECT
    SkillID AS skill_key,
    SkillRank AS skill_rank,
    RequiredTP AS required_tp,
    Feature AS feature
FROM VocationSkillRankInfo
ORDER BY SkillID, SkillRank;
`;
        const rows = this._reader.languageRows(sql);
        this._data.vocationSkillRanks = rows.map(row => ({ skill_key: row.skill_key, skill_rank: row.skill_rank, required_tp: row.required_tp }));
        return this._data.vocationSkillRanks;
    }

    /** the boot-language SuicideSquadRookieInfo rows @returns {Promise<SuicideSquadGroupTable[]>} by group */
    async selectSuicideSquadGroupsAsync() {
        if (this._data.suicideSquadGroups) return this._data.suicideSquadGroups;
        const sql = `
SELECT
    SuicideSquadGroupID AS group_id,
    ReviveCount AS revive_count,
    Feature AS feature
FROM SuicideSquadRookieInfo
ORDER BY SuicideSquadGroupID;
`;
        const rows = this._reader.languageRows(sql);
        this._data.suicideSquadGroups = rows.map(row => ({ group_id: row.group_id, revive_count: row.revive_count }));
        return this._data.suicideSquadGroups;
    }

    /** the stats of a reached passive goal, the boot-language SuicideSquadStatInfo rows @returns {Promise<SuicideSquadGoalStatTable[]>} by goal and stat */
    async selectSuicideSquadGoalStatsAsync() {
        if (this._data.suicideSquadGoalStats) return this._data.suicideSquadGoalStats;
        const sql = `
SELECT
    SuicideSquadGoalID AS goal_id,
    StatName AS stat_key,
    StatValue AS stat_value,
    Feature AS feature
FROM SuicideSquadStatInfo
ORDER BY SuicideSquadGoalID, StatName;
`;
        const rows = this._reader.languageRows(sql);
        this._data.suicideSquadGoalStats = rows.map(row => ({ goal_id: row.goal_id, stat_key: row.stat_key, stat_value: row.stat_value }));
        return this._data.suicideSquadGoalStats;
    }

    /** the boot-language CoreBoostInfo rows @returns {Promise<CoreBoostTable[]>} by boost */
    async selectCoreBoostsAsync() {
        if (this._data.coreBoosts) return this._data.coreBoosts;
        const sql = `
SELECT
    CoreBoostID AS core_boost_id,
    DailiyCount AS daily_count,
    ResetType AS reset_type,
    Feature AS feature
FROM CoreBoostInfo
ORDER BY CoreBoostID;
`;
        const rows = this._reader.languageRows(sql);
        this._data.coreBoosts = rows.map(row => ({ core_boost_id: row.core_boost_id, daily_count: row.daily_count, reset_type: row.reset_type }));
        return this._data.coreBoosts;
    }

    /** the boot-language TodayMissionInfo rows @returns {Promise<TodayMissionTable[]>} by mission */
    async selectTodayMissionsAsync() {
        if (this._data.todayMissions) return this._data.todayMissions;
        const sql = `
SELECT
    ID AS mission_id,
    IsRandom AS is_random,
    Feature AS feature
FROM TodayMissionInfo
ORDER BY ID;
`;
        const rows = this._reader.languageRows(sql);
        this._data.todayMissions = rows.map(row => ({ mission_id: row.mission_id, is_random: isDb3True(row.is_random) }));
        return this._data.todayMissions;
    }

    /** the first boot-language PeriodicMissionInfo row of each mission; period_type 0 weekly, 1 monthly @returns {Promise<PeriodicMissionTable[]>} by mission */
    async selectPeriodicMissionsAsync() {
        if (this._data.periodicMissions) return this._data.periodicMissions;
        const sql = `
SELECT
    ID AS mission_id,
    PeriodType AS period_type,
    GoalCount AS goal_count,
    IsRandom AS is_random,
    StartTime AS started_at,
    EndTime AS ended_at,
    Feature AS feature
FROM PeriodicMissionInfo
ORDER BY ID, rowid;
`;
        const rows = this._reader.firstLanguageRows(sql, row => row.mission_id);
        this._data.periodicMissions = rows.map(row => ({
            mission_id: row.mission_id, period_type: row.period_type, goal_count: row.goal_count, is_random: isDb3True(row.is_random), started_at: db3TimeMs(row.started_at), ended_at: db3TimeMs(row.ended_at),
        }));
        return this._data.periodicMissions;
    }

    /** the boot-language InteractionInfo rows @returns {Promise<InteractionTable[]>} by interaction */
    async selectInteractionsAsync() {
        if (this._data.interactions) return this._data.interactions;
        const sql = `
SELECT
    ID AS interaction_id,
    MissionType AS mission_type,
    MissionGoalCount AS goal_count,
    MissionGoalLimitTime AS goal_limit_minutes,
    Feature AS feature
FROM InteractionInfo
ORDER BY ID;
`;
        const rows = this._reader.languageRows(sql);
        this._data.interactions = rows.map(row => ({ interaction_id: row.interaction_id, mission_type: row.mission_type, goal_count: row.goal_count, goal_limit_minutes: row.goal_limit_minutes }));
        return this._data.interactions;
    }

    /** every InteractionEmotionInfo row: the reward id of each mission type for the emotion @returns {Promise<InteractionEmotionTable[]>} by emotion */
    async selectInteractionEmotionsAsync() {
        if (this._data.interactionEmotions) return this._data.interactionEmotions;
        const sql = `
SELECT
    EmotionID AS emotion_id,
    MissionType1 AS mission_type_1,
    MissionType2 AS mission_type_2,
    MissionType3 AS mission_type_3,
    MissionType4 AS mission_type_4
FROM InteractionEmotionInfo
ORDER BY EmotionID;
`;
        this._data.interactionEmotions = this._reader.database().prepare(sql).all();
        return this._data.interactionEmotions;
    }

    /** every InteractionRewardInfo row @returns {Promise<InteractionRewardTable[]>} by reward */
    async selectInteractionRewardsAsync() {
        if (this._data.interactionRewards) return this._data.interactionRewards;
        const sql = `
SELECT
    RewardID AS reward_id,
    RewardItemClass AS reward_item_class,
    RewardItemCount AS reward_item_count,
    RewardStatusEffect AS reward_status_effect_key,
    AfterEmotionID AS after_emotion_id
FROM InteractionRewardInfo
ORDER BY RewardID;
`;
        this._data.interactionRewards = this._reader.database().prepare(sql).all();
        return this._data.interactionRewards;
    }

    /** per (Type, Level) the Duration of the first boot-language StatusEffectGroupInfo row @returns {Promise<StatusEffectDurationTable[]>} by effect and level */
    async selectStatusEffectDurationsAsync() {
        if (this._data.statusEffectDurations) return this._data.statusEffectDurations;
        const sql = `
SELECT
    Type AS status_effect_key,
    Level AS effect_level,
    Duration AS duration_sec,
    Feature AS feature
FROM StatusEffectGroupInfo
ORDER BY rowid;
`;
        this._data.statusEffectDurations = this._reader.firstLanguageRows(sql, row => keyOf(row.status_effect_key, row.effect_level))
            .map(row => ({ status_effect_key: row.status_effect_key, effect_level: row.effect_level, duration_sec: row.duration_sec }));
        return this._data.statusEffectDurations;
    }

    /** the cumulative exp range of a manufacture grade, every ManufactureInfo row @returns {Promise<ManufactureGradeTable[]>} by manufacture and grade */
    async selectManufactureGradesAsync() {
        if (this._data.manufactureGrades) return this._data.manufactureGrades;
        const sql = `
SELECT
    ManufactureID AS manufacture_key,
    Grade AS grade,
    ExperienceMin AS exp_min,
    ExperienceMax AS exp_max
FROM ManufactureInfo
ORDER BY ManufactureID, Grade;
`;
        this._data.manufactureGrades = this._reader.database().prepare(sql).all();
        return this._data.manufactureGrades;
    }

    /** the item each recipe makes: every ManufactureMaterialInfo Type 0 row with its ManufactureRecipeInfo InheritBind and ManufactureID @returns {Promise<RecipeMadeItemTable[]>} by recipe */
    async selectRecipeMadeItemsAsync() {
        if (this._data.recipeMadeItems) return this._data.recipeMadeItems;
        const sql = `
SELECT
    material.RecipeID AS recipe_key,
    material.ItemClass AS item_class_key,
    material.Num AS count,
    recipe.InheritBind AS inherit_bind,
    recipe.ManufactureID AS manufacture_key
FROM ManufactureMaterialInfo AS material
LEFT JOIN ManufactureRecipeInfo AS recipe ON recipe.RecipeID = material.RecipeID
WHERE material.Type = 0
ORDER BY material.RecipeID;
`;
        this._data.recipeMadeItems = this._reader.database().prepare(sql).all()
            .map(row => ({ recipe_key: row.recipe_key, item_class_key: row.item_class_key, count: row.count, inherits_bind: isDb3True(row.inherit_bind), manufacture_key: row.manufacture_key }));
        return this._data.recipeMadeItems;
    }

    /** the pieces one craft of each manufacture recipe takes: every ManufactureMaterialInfo Type 1 row @returns {Promise<RecipeMaterialTable[]>} by recipe */
    async selectRecipeMaterialsAsync() {
        if (this._data.recipeMaterials) return this._data.recipeMaterials;
        const sql = `
SELECT
    RecipeID AS recipe_key,
    ItemClass AS item_class_key,
    Num AS count
FROM ManufactureMaterialInfo
WHERE Type = 1
ORDER BY RecipeID, rowid;
`;
        this._data.recipeMaterials = this._reader.database().prepare(sql).all();
        return this._data.recipeMaterials;
    }

    /** the recipes of every craft shop's list by their order: the CraftShopInfo rows on for the language @returns {Promise<CraftShopRecipeTable[]>} by shop and order */
    async selectCraftShopRecipesAsync() {
        if (this._data.craftShopRecipes) return this._data.craftShopRecipes;
        const sql = `
SELECT
    ShopID AS shop_key,
    "Order" AS recipe_order,
    RecipeID AS recipe_key,
    Feature AS feature
FROM CraftShopInfo
ORDER BY ShopID, "Order", rowid;
`;
        this._data.craftShopRecipes = this._reader.languageRows(sql)
            .map(row => ({ shop_key: row.shop_key, recipe_order: row.recipe_order, recipe_key: row.recipe_key }));
        return this._data.craftShopRecipes;
    }

    /** the item each craft shop recipe makes per craft: the RecipeMaterialInfo Type 0 rows on for the language @returns {Promise<CraftShopProductTable[]>} by recipe */
    async selectCraftShopProductsAsync() {
        if (this._data.craftShopProducts) return this._data.craftShopProducts;
        const sql = `
SELECT
    RecipeID AS recipe_key,
    ItemClass AS item_class_key,
    Num AS count,
    InheritMaterialBind AS inherit_material_bind,
    Feature AS feature
FROM RecipeMaterialInfo
WHERE Type = 0
ORDER BY RecipeID, rowid;
`;
        this._data.craftShopProducts = this._reader.languageRows(sql)
            .map(row => ({ recipe_key: row.recipe_key, item_class_key: row.item_class_key, count: row.count, inherits_material_bind: isDb3True(row.inherit_material_bind) }));
        return this._data.craftShopProducts;
    }

    /** the pieces one craft of each craft shop recipe takes: the RecipeMaterialInfo Type 1 rows on for the language @returns {Promise<RecipeMaterialTable[]>} by recipe */
    async selectCraftShopMaterialsAsync() {
        if (this._data.craftShopMaterials) return this._data.craftShopMaterials;
        const sql = `
SELECT
    RecipeID AS recipe_key,
    ItemClass AS item_class_key,
    Num AS count,
    Feature AS feature
FROM RecipeMaterialInfo
WHERE Type = 1
ORDER BY RecipeID, rowid;
`;
        this._data.craftShopMaterials = this._reader.languageRows(sql)
            .map(row => ({ recipe_key: row.recipe_key, item_class_key: row.item_class_key, count: row.count }));
        return this._data.craftShopMaterials;
    }

    /** the boot-language PetBookBuffInfo rows: a buff reaches buff_level when every slot of pet_book_condition_id is met @returns {Promise<PetBookBuffTable[]>} by buff and level */
    async selectPetBookBuffsAsync() {
        if (this._data.petBookBuffs) return this._data.petBookBuffs;
        const sql = `
SELECT
    ID AS buff_id,
    Level AS buff_level,
    ConditionalIndex AS pet_book_condition_id,
    Feature AS feature
FROM PetBookBuffInfo
ORDER BY ID, Level;
`;
        const rows = this._reader.languageRows(sql);
        this._data.petBookBuffs = rows.map(row => ({ buff_id: row.buff_id, buff_level: row.buff_level, pet_book_condition_id: row.pet_book_condition_id }));
        return this._data.petBookBuffs;
    }

    /** every HeroPathProgressInfo row (no Feature column) @returns {Promise<HeroPathProgressTable[]>} by season, then index */
    async selectHeroPathProgressesAsync() {
        if (this._data.heroPathProgresses) return this._data.heroPathProgresses;
        const sql = `
SELECT
    Season AS season,
    [Index] AS progress_index,
    CharacterLevel AS char_level,
    Goal AS goal,
    StoryLineSkipGroupID AS skip_group_id,
    StoryLineSkipOrder AS skip_order
FROM HeroPathProgressInfo
ORDER BY Season, [Index];
`;
        this._data.heroPathProgresses = this._reader.database().prepare(sql).all().map(row => ({
            season: row.season, progress_index: row.progress_index, char_level: row.char_level, goal: row.goal, skip_group_id: row.skip_group_id, skip_order: row.skip_order,
        }));
        return this._data.heroPathProgresses;
    }

    /** every QuestGroupComponent row (no Feature column) @returns {Promise<{ quest_group: string, quest_key: string }[]>} in table order */
    async selectQuestGroupComponentsAsync() {
        if (this._data.questGroupComponents) return this._data.questGroupComponents;
        const sql = `
SELECT
    QuestGroup AS quest_group,
    Quest AS quest_key
FROM QuestGroupComponent
ORDER BY rowid;
`;
        this._data.questGroupComponents = this._reader.database().prepare(sql).all().map(row => ({ quest_group: row.quest_group, quest_key: row.quest_key }));
        return this._data.questGroupComponents;
    }

    /**
     * every StoryLineInfo row's auto-give level condition, account flag, the CharacterRestrictionInfo mask of its class restriction (null =
     * no such group) and whether its Feature is on in the boot language
     * @returns {Promise<{ storyline_key: string, auto_give_level_condition: string, is_account: boolean, class_mask: bigint | null, is_feature_on: boolean }[]>} in table order
     */
    async selectStorylineGivesAsync() {
        if (this._data.storylineGives) return this._data.storylineGives;
        const sql = `
SELECT
    s.StoryLineID AS storyline_key,
    s.AutoGiveLevelCondition AS auto_give_level_condition,
    s.IsAccount AS is_account,
    r.CharacterRestriction AS class_mask,
    s.Feature AS feature
FROM StoryLineInfo s
    LEFT JOIN CharacterRestrictionInfo r ON r.ID = s.ClassRestriction
ORDER BY s.rowid;
`;
        const isFeatureOn = this._reader.isLanguageRow();
        this._data.storylineGives = this._reader.database().prepare(sql).all().map(row => ({
            storyline_key: row.storyline_key, auto_give_level_condition: row.auto_give_level_condition, is_account: isDb3True(row.is_account),
            class_mask: row.class_mask === null ? null : BigInt(row.class_mask), is_feature_on: isFeatureOn(row.feature),
        }));
        return this._data.storylineGives;
    }

    /** every HeroPathQuestInfo row (no Feature column) @returns {Promise<{ season: number, quest_key: string, storyline_key: string, storyline_phase: string, force_equip_item_class: string | null }[]>} in table order */
    async selectHeroPathQuestsAsync() {
        if (this._data.heroPathQuests) return this._data.heroPathQuests;
        const sql = `
SELECT
    Season AS season,
    QuestID AS quest_key,
    StoryLineID AS storyline_key,
    StoryLinePhase AS storyline_phase,
    ForceEquipItemClass AS force_equip_item_class
FROM HeroPathQuestInfo
ORDER BY rowid;
`;
        this._data.heroPathQuests = this._reader.database().prepare(sql).all().map(row => ({
            season: row.season, quest_key: row.quest_key, storyline_key: row.storyline_key, storyline_phase: row.storyline_phase, force_equip_item_class: row.force_equip_item_class,
        }));
        return this._data.heroPathQuests;
    }

    /**
     * the boot-language GrowthMissionInfo rows, with the CharacterRestrictionInfo mask of their class restriction (null = no such group)
     * @returns {Promise<{ mission_type: number, mission_no: number, mission_order: number, class_mask: bigint | null, goal: string }[]>} by type, then Order, then table order
     */
    async selectGrowthMissionInfosAsync() {
        if (this._data.growthMissionInfos) return this._data.growthMissionInfos;
        const sql = `
SELECT
    g.MissionType AS mission_type,
    g."Index" AS mission_no,
    g."Order" AS mission_order,
    r.CharacterRestriction AS class_mask,
    g.Goal AS goal,
    g.Feature AS feature
FROM GrowthMissionInfo g
    LEFT JOIN CharacterRestrictionInfo r ON r.ID = g.ClassRestriction
ORDER BY g.MissionType, g."Order", g.rowid;
`;
        const isFeatureOn = this._reader.isLanguageRow();
        this._data.growthMissionInfos = this._reader.database().prepare(sql).all().filter(row => isFeatureOn(row.feature)).map(row => ({
            mission_type: row.mission_type, mission_no: row.mission_no, mission_order: row.mission_order, class_mask: row.class_mask === null ? null : BigInt(row.class_mask), goal: row.goal,
        }));
        return this._data.growthMissionInfos;
    }

    /** the boot-language EqualQuestInfo rows of the groups whose GroupType is 0 @returns {Promise<{ equal_quest_id: number }[]>} in table order */
    async selectListedEqualQuestsAsync() {
        if (this._data.listedEqualQuests) return this._data.listedEqualQuests;
        const sql = `
SELECT
    q.EqualQuestID AS equal_quest_id,
    q.Feature AS feature
FROM EqualQuestInfo q
    JOIN EqualQuestGroupInfo g ON g.GroupName = q."Group"
WHERE
    g.GroupType = 0
ORDER BY q.rowid;
`;
        const isFeatureOn = this._reader.isLanguageRow();
        this._data.listedEqualQuests = this._reader.database().prepare(sql).all().filter(row => isFeatureOn(row.feature)).map(row => ({ equal_quest_id: row.equal_quest_id }));
        return this._data.listedEqualQuests;
    }

    /** every HeroPathPresetInfo row (no Feature column), the six colours in order (-1 = not set) @returns {Promise<HeroPathPresetTable[]>} in table order */
    async selectHeroPathPresetsAsync() {
        if (this._data.heroPathPresets) return this._data.heroPathPresets;
        const sql = `
SELECT
    ClassRestriction AS class_restriction_key,
    WeaponType AS weapon_type,
    ItemClassEx AS item_class_ex,
    Count AS item_count,
    Color1 AS color1,
    Color2 AS color2,
    Color3 AS color3,
    Color4 AS color4,
    Color5 AS color5,
    Color6 AS color6
FROM HeroPathPresetInfo
ORDER BY rowid;
`;
        this._data.heroPathPresets = this._reader.database().prepare(sql).all().map(row => ({
            class_restriction_key: row.class_restriction_key, weapon_type: row.weapon_type, item_class_ex: row.item_class_ex, item_count: row.item_count,
            colours: [row.color1, row.color2, row.color3, row.color4, row.color5, row.color6],
        }));
        return this._data.heroPathPresets;
    }

    /** every HeroPathCompleteInfo row of the completion pack (Type 0) whose Feature is on for the language @returns {Promise<HeroPathCompleteTable[]>} by ID */
    async selectHeroPathCompletePackAsync() {
        if (this._data.heroPathCompletePack) return this._data.heroPathCompletePack;
        const sql = `
SELECT
    ID AS complete_id,
    ClassRestriction AS class_restriction_key,
    ItemClassEx AS item_class_ex,
    RewardCount AS reward_count,
    Feature AS feature
FROM HeroPathCompleteInfo
WHERE
    Type = 0
ORDER BY ID;
`;
        this._data.heroPathCompletePack = this._reader.languageRows(sql).map(row => ({
            complete_id: row.complete_id, class_restriction_key: row.class_restriction_key, item_class_ex: row.item_class_ex, reward_count: row.reward_count,
        }));
        return this._data.heroPathCompletePack;
    }

    /** every HeroPathSkillRankUpInfo row (no Feature column) @returns {Promise<HeroPathSkillRankUpTable[]>} in table order */
    async selectHeroPathSkillRankUpsAsync() {
        if (this._data.heroPathSkillRankUps) return this._data.heroPathSkillRankUps;
        const sql = `
SELECT
    ClassRestriction AS class_restriction_key,
    WeaponType AS weapon_type,
    Level AS char_level,
    SkillID AS skill_key,
    Rank AS skill_rank
FROM HeroPathSkillRankUpInfo
ORDER BY rowid;
`;
        this._data.heroPathSkillRankUps = this._reader.database().prepare(sql).all().map(row => ({
            class_restriction_key: row.class_restriction_key, weapon_type: row.weapon_type, char_level: row.char_level, skill_key: row.skill_key, skill_rank: row.skill_rank,
        }));
        return this._data.heroPathSkillRankUps;
    }

    /** every HeroPathStatusEffectInfo row (no Feature column) @returns {Promise<HeroPathStatusEffectTable[]>} in table order */
    async selectHeroPathStatusEffectsAsync() {
        if (this._data.heroPathStatusEffects) return this._data.heroPathStatusEffects;
        const sql = `
SELECT
    ProgressIndex AS progress_index,
    ClassRestriction AS class_restriction_key,
    WeaponType AS weapon_type,
    StatusEffect AS status_effect_key,
    Level AS effect_level
FROM HeroPathStatusEffectInfo
ORDER BY rowid;
`;
        this._data.heroPathStatusEffects = this._reader.database().prepare(sql).all().map(row => ({
            progress_index: row.progress_index, class_restriction_key: row.class_restriction_key, weapon_type: row.weapon_type, status_effect_key: row.status_effect_key, effect_level: row.effect_level,
        }));
        return this._data.heroPathStatusEffects;
    }

    /** every EquipPartInfo row with an item category (no Feature column) @returns {Promise<EquipPartTable[]>} by equip part and item category */
    async selectEquipPartsAsync() {
        if (this._data.equipParts) return this._data.equipParts;
        const sql = `
SELECT
    EquipPartNum AS equip_part,
    ItemCategory AS item_category
FROM EquipPartInfo
WHERE ItemCategory IS NOT NULL
ORDER BY EquipPartNum, ItemCategory;
`;
        this._data.equipParts = this._reader.database().prepare(sql).all().map(row => ({ equip_part: row.equip_part, item_category: row.item_category }));
        return this._data.equipParts;
    }

    /**
     * every RelationshipKeywordInfo row, no Feature filter: the base talks that carry Relationship_2 (off for boot-language) stay base talks
     * @returns {Promise<TalkTopicTable[]>} by topic
     */
    async selectTalkTopicsAsync() {
        if (this._data.talkTopics) return this._data.talkTopics;
        const sql = `
SELECT
    ID AS talk_topic_id,
    BaseTalk AS is_base_talk
FROM RelationshipKeywordInfo
ORDER BY ID;
`;
        const rows = this._reader.database().prepare(sql).all();
        this._data.talkTopics = rows.map(row => ({ talk_topic_id: row.talk_topic_id, is_base_talk: isDb3True(row.is_base_talk) }));
        return this._data.talkTopics;
    }

    /** every Emotion, the first boot-language row per emotion and class @returns {Promise<EmotionSequenceTable[]>} by emotion and class */
    async selectEmotionSequencesAsync() {
        if (this._data.emotionSequences) return this._data.emotionSequences;
        const sql = `
SELECT
    ID AS emotion_id,
    COALESCE(EmotionSequence, '') AS emotion_sequence,
    LOWER(COALESCE(RequiredClass, '')) AS required_class_key,
    COALESCE(RequiredItem, '') AS required_item_class_key,
    COALESCE(ChatCommand, '') AS chat_command,
    Feature AS feature
FROM Emotion
ORDER BY ID, required_class_key, rowid;
`;
        const rows = this._reader.firstLanguageRows(sql, row => `${row.emotion_id}|${row.required_class_key}`);
        this._data.emotionSequences = rows.map(({ feature, ...row }) => row);
        return this._data.emotionSequences;
    }

    /**
     * the pattern each pattern item registers (PatternInfo) and the PatternCollectionRecipe groups that pattern counts in
     * @returns {Promise<{ item_class_key: string, pattern_id: number, group_ids: number[] }[]>} by item class
     */
    async selectPatternItemsAsync() {
        if (this._data.patternItems) return this._data.patternItems;
        const patterns = this._reader.database().prepare("SELECT ItemClass AS item_class_key, ID AS pattern_id FROM PatternInfo ORDER BY ItemClass, rowid;").all();
        const recipes = this._reader.database().prepare("SELECT GroupID AS group_id, PatternID AS pattern_id FROM PatternCollectionRecipe ORDER BY GroupID, rowid;").all();
        const patternByItem = new Map();
        for (const row of patterns) if (!patternByItem.has(row.item_class_key)) patternByItem.set(row.item_class_key, row.pattern_id);
        this._data.patternItems = [...patternByItem].map(([itemClassKey, patternId]) => ({
            item_class_key: itemClassKey,
            pattern_id: patternId,
            group_ids: [...new Set(recipes.filter(recipe => recipe.pattern_id === patternId).map(recipe => recipe.group_id))],
        }));
        return this._data.patternItems;
    }

    /** every pattern of this build's language (PatternInfoV2) @returns {Promise<{ pattern_id: number }[]>} by pattern id */
    async selectPatternsAsync() {
        if (this._data.patterns) return this._data.patterns;
        const sql = "SELECT ID AS pattern_id, Feature AS feature FROM PatternInfoV2 ORDER BY ID, rowid;";
        const patternIds = new Set(this._reader.languageRows(sql).map(row => row.pattern_id));
        this._data.patterns = [...patternIds].map(patternId => ({ pattern_id: patternId }));
        return this._data.patterns;
    }

    /** the ornament crystal items and the ornament index each wears as (OrnamentAcquireInfo) @returns {Promise<{ item_class_key: string, ornament_index: number }[]>} by index */
    async selectOrnamentItemsAsync() {
        if (this._data.ornamentItems) return this._data.ornamentItems;
        const sql = "SELECT ItemClass AS item_class_key, OrnamentIndex AS ornament_index FROM OrnamentAcquireInfo ORDER BY OrnamentIndex, rowid;";
        this._data.ornamentItems = this._reader.database().prepare(sql).all().map(row => ({ item_class_key: row.item_class_key, ornament_index: row.ornament_index }));
        return this._data.ornamentItems;
    }

    /**
     * the Emotion rows with a RequiredItem, every language's, the first row per item, emotion and class: a char holding the item has the
     * emotion; required_class_key '' = every class
     * @returns {Promise<EmotionTable[]>} by item, emotion and class
     */
    async selectEmotionsAsync() {
        if (this._data.emotions) return this._data.emotions;
        const sql = `
SELECT
    RequiredItem AS required_item_class_key,
    ID AS emotion_id,
    COALESCE(RequiredClass, '') AS required_class_key
FROM Emotion
WHERE
    RequiredItem != ''
ORDER BY RequiredItem, ID, required_class_key, rowid;
`;
        const rowByKey = new Map();
        for (const row of this._reader.database().prepare(sql).all()) {
            const key = `${row.required_item_class_key}|${row.emotion_id}|${row.required_class_key}`;
            if (!rowByKey.has(key)) rowByKey.set(key, row);
        }
        this._data.emotions = [...rowByKey.values()].map(row => ({ required_item_class_key: row.required_item_class_key, emotion_id: row.emotion_id, required_class_key: row.required_class_key }));
        return this._data.emotions;
    }

    /**
     * the first boot-language ItemClassInfo row of every item class: price = the repair base, sell_price = gold per piece sold to a shop,
     * quick_slot_max_stack 0 = cannot sit in a quick slot, storage 1 bag tabs, 2 tab 100, 3 wallet tab 101; db3 null = price and
     * sell price 0, storage 1; a MaxStack of 0 or null = 1
     * @returns {Promise<ItemClassTable[]>} by class
     */
    async selectItemClassesAsync() {
        if (this._data.itemClasses) return this._data.itemClasses;
        const sql = `
SELECT
    ItemClass AS item_class_key,
    Category AS category,
    Price AS price,
    SellPrice AS sell_price,
    MaxStack AS max_stack,
    QuickSlotMaxStack AS quick_slot_max_stack,
    Storage AS storage,
    UseInTown AS use_in_town,
    UseInQuest AS use_in_quest,
    ExpireIn AS expire_in_seconds,
    RequiredLevel AS required_level,
    Level AS level,
    SortOrder AS sort_order,
    InventoryFilterName AS inventory_filter_name,
    Feature AS feature
FROM ItemClassInfo
ORDER BY ItemClass, rowid;
`;
        const rows = this._reader.firstLanguageRows(sql, row => row.item_class_key);
        this._data.itemClasses = rows.map(row => ({
            item_class_key: row.item_class_key,
            category: row.category,
            price: row.price ?? 0,
            sell_price: row.sell_price ?? 0,
            max_stack: row.max_stack || 1,
            quick_slot_max_stack: row.quick_slot_max_stack > 0 ? row.quick_slot_max_stack : 0,
            storage: row.storage ?? 1,
            use_in_town: row.use_in_town ?? 0,
            use_in_quest: row.use_in_quest ?? 0,
            expire_in_seconds: row.expire_in_seconds ?? null,
            required_level: row.required_level ?? null,
            level: row.level ?? null,
            sort_order: row.sort_order ?? null,
            inventory_filter_name: row.inventory_filter_name ?? null,
        }));
        return this._data.itemClasses;
    }

    /** the first boot-language ItemClassInfo row of every item class: its TradeCategory, TradeCategorySub, RequiredLevel and Rarity @returns {Promise<TradeBoardItemClassTable[]>} by class */
    async selectTradeBoardItemClassesAsync() {
        if (this._data.tradeBoardItemClasses) return this._data.tradeBoardItemClasses;
        const sql = `
SELECT
    ItemClass AS item_class_key,
    TradeCategory AS trade_category,
    TradeCategorySub AS trade_category_sub,
    RequiredLevel AS required_level,
    Rarity AS rarity,
    Feature AS feature
FROM ItemClassInfo
ORDER BY ItemClass, rowid;
`;
        this._data.tradeBoardItemClasses = this._reader.firstLanguageRows(sql, row => row.item_class_key).map(row => ({
            item_class_key: row.item_class_key,
            trade_category: row.trade_category ?? null,
            trade_category_sub: row.trade_category_sub ?? null,
            required_level: row.required_level ?? null,
            rarity: row.rarity ?? null,
        }));
        return this._data.tradeBoardItemClasses;
    }

    /**
     * the ConsumableClassInfo rows of every boot-language ConsumableGroupInfo group: group_item_class_key = the quick slot shortcut,
     * item_class_key = an item class the slot uses
     * @returns {Promise<ConsumableClassTable[]>} by group, in table order
     */
    async selectConsumableClassesAsync() {
        if (this._data.consumableClasses) return this._data.consumableClasses;
        const sql = `
SELECT
    g.GroupID AS group_id,
    g.GroupItemClass AS group_item_class_key,
    c.ItemClass AS item_class_key,
    g.Feature AS feature
FROM ConsumableGroupInfo g
    JOIN ConsumableClassInfo c ON c.GroupID = g.GroupID
ORDER BY g.GroupID, c.rowid;
`;
        const rows = this._reader.languageRows(sql);
        this._data.consumableClasses = rows.map(row => ({ group_id: row.group_id, group_item_class_key: row.group_item_class_key, item_class_key: row.item_class_key }));
        return this._data.consumableClasses;
    }

    /** the repair points of an equipment class, its first boot-language RepairEquipClassInfo row (FeatureMatrix DiscountRepair resolved for boot-language) @returns {Promise<NpcRepairEquipClassTable[]>} by equip class */
    async selectNpcRepairEquipClassesAsync() {
        if (this._data.npcRepairEquipClasses) return this._data.npcRepairEquipClasses;
        const sql = `
SELECT
    EquipClass AS equip_class_key,
    Point AS point,
    Feature AS feature
FROM RepairEquipClassInfo
ORDER BY EquipClass, rowid;
`;
        const rows = this._reader.firstLanguageRows(sql, row => row.equip_class_key);
        this._data.npcRepairEquipClasses = rows.map(row => ({ equip_class_key: row.equip_class_key, point: row.point }));
        return this._data.npcRepairEquipClasses;
    }

    /** the repair points of an enhance level, its first boot-language RepairEnhanceInfo row @returns {Promise<NpcRepairEnhanceTable[]>} by enhance level */
    async selectNpcRepairEnhancesAsync() {
        if (this._data.npcRepairEnhances) return this._data.npcRepairEnhances;
        const sql = `
SELECT
    EnhanceLevel AS enhance_level,
    Point AS point,
    Feature AS feature
FROM RepairEnhanceInfo
ORDER BY EnhanceLevel, rowid;
`;
        const rows = this._reader.firstLanguageRows(sql, row => row.enhance_level);
        this._data.npcRepairEnhances = rows.map(row => ({ enhance_level: row.enhance_level, point: row.point }));
        return this._data.npcRepairEnhances;
    }

    /** the repair points of a quality grade, its first boot-language RepairQualityInfo row @returns {Promise<NpcRepairQualityTable[]>} by quality */
    async selectNpcRepairQualitiesAsync() {
        if (this._data.npcRepairQualities) return this._data.npcRepairQualities;
        const sql = `
SELECT
    Quality AS quality,
    Point AS point,
    Feature AS feature
FROM RepairQualityInfo
ORDER BY Quality, rowid;
`;
        const rows = this._reader.firstLanguageRows(sql, row => row.quality);
        this._data.npcRepairQualities = rows.map(row => ({ quality: row.quality, point: row.point }));
        return this._data.npcRepairQualities;
    }

    /**
     * the repair points of the enchant level on the prefix / suffix slot (level 0 = no enchant there), its first boot-language
     * RepairEnchantInfo row
     * @returns {Promise<NpcRepairEnchantTable[]>} by enchant level
     */
    async selectNpcRepairEnchantsAsync() {
        if (this._data.npcRepairEnchants) return this._data.npcRepairEnchants;
        const sql = `
SELECT
    EnchantLevel AS enchant_level,
    PrefixPoint AS prefix_point,
    SuffixPoint AS suffix_point,
    Feature AS feature
FROM RepairEnchantInfo
ORDER BY EnchantLevel, rowid;
`;
        const rows = this._reader.firstLanguageRows(sql, row => row.enchant_level);
        this._data.npcRepairEnchants = rows.map(row => ({ enchant_level: row.enchant_level, prefix_point: row.prefix_point, suffix_point: row.suffix_point }));
        return this._data.npcRepairEnchants;
    }

    /** every FeedingEventInfo row (the feeding period's db3_id picks one) @returns {Promise<FeedingEventTable[]>} by event */
    async selectFeedingEventsAsync() {
        if (this._data.feedingEvents) return this._data.feedingEvents;
        const sql = `
SELECT
    ID AS event_id,
    DialogueTermSec AS dialogue_term_seconds
FROM FeedingEventInfo
ORDER BY ID;
`;
        this._data.feedingEvents = this._reader.database().prepare(sql).all();
        return this._data.feedingEvents;
    }

    /** every FeedingEventGradeInfo row @returns {Promise<FeedingGradeTable[]>} by event, then by grade */
    async selectFeedingGradesAsync() {
        if (this._data.feedingGrades) return this._data.feedingGrades;
        const sql = `
SELECT
    EventID AS event_id,
    Grade AS grade,
    GaugeCount AS gauge_count
FROM FeedingEventGradeInfo
ORDER BY EventID, Grade;
`;
        this._data.feedingGrades = this._reader.database().prepare(sql).all();
        return this._data.feedingGrades;
    }

    /** every FeedingEventDialogueInfo row (events reuse dialogue ids: a reader takes its event's rows) @returns {Promise<FeedingDialogueTable[]>} by dialogue */
    async selectFeedingDialoguesAsync() {
        if (this._data.feedingDialogues) return this._data.feedingDialogues;
        const sql = `
SELECT
    ID AS dialogue_id,
    EventID AS event_id,
    ConditionID AS condition_id
FROM FeedingEventDialogueInfo
ORDER BY ID;
`;
        this._data.feedingDialogues = this._reader.database().prepare(sql).all();
        return this._data.feedingDialogues;
    }

    /** every AttendanceRaceVersionInfo row, its times in unix ms @returns {Promise<AttendanceRaceVersionTable[]>} by version */
    async selectAttendanceRaceVersionsAsync() {
        if (this._data.attendanceRaceVersions) return this._data.attendanceRaceVersions;
        const sql = `
SELECT
    AttendanceEventVer AS event_version,
    StartDate AS started_at,
    EndDate AS ended_at,
    DelaySec AS delay_seconds,
    Period AS period_minutes
FROM AttendanceRaceVersionInfo
ORDER BY AttendanceEventVer;
`;
        const rows = this._reader.database().prepare(sql).all();
        this._data.attendanceRaceVersions = rows.map(row => ({
            event_version: row.event_version, started_at: db3TimeMs(row.started_at), ended_at: db3TimeMs(row.ended_at), delay_seconds: row.delay_seconds,
            period_minutes: row.period_minutes,
        }));
        return this._data.attendanceRaceVersions;
    }

    /** every AttendanceRaceReward row of the boot language (first row per version and cell) @returns {Promise<AttendanceRaceRewardTable[]>} by version, then cell */
    async selectAttendanceRaceRewardsAsync() {
        if (this._data.attendanceRaceRewards) return this._data.attendanceRaceRewards;
        const sql = `
SELECT
    AttendanceEventVer AS event_version,
    RewardID AS reward_id,
    RewardItemClass AS reward_item_key,
    RewardItemCount AS reward_count,
    Feature AS feature
FROM AttendanceRaceReward
ORDER BY AttendanceEventVer, RewardID, rowid;
`;
        this._data.attendanceRaceRewards = this._reader.firstLanguageRows(sql, row => keyOf(row.event_version, row.reward_id))
            .map(row => ({ event_version: row.event_version, reward_id: row.reward_id, reward_item_key: row.reward_item_key, reward_count: row.reward_count }));
        return this._data.attendanceRaceRewards;
    }

    /**
     * the first boot-language EquipItemInfo row of every equipment class with its SetItemInfo.SetID and ItemTuningGroupInfo.TuningGroup
     * (the last row of the class); '' = none, a stat '' or null = 0
     * @returns {Promise<EquipItemTable[]>} by class
     */
    async selectEquipItemsAsync() {
        if (this._data.equipItems) return this._data.equipItems;
        const setSql = `
SELECT
    ItemClass AS item_class_key,
    SetID AS set_key
FROM SetItemInfo;
`;
        const tuningGroupSql = `
SELECT
    ItemClass AS item_class_key,
    TuningGroup AS tuning_group_key
FROM ItemTuningGroupInfo;
`;
        const sql = `
SELECT
    ItemClass AS item_class_key,
    EquipClass AS equip_class_key,
    QualityType AS quality_type_key,
    EnhanceType AS enhance_type_key,
    MaxDurability AS max_durability,
    CostumeType AS costume_type,
    ArmorHP AS armor_hp,
    ${Object.keys(Db3Repo.EQUIP_STAT_COLUMNS).map(stat => `"${stat}"`).join(",\n    ")},
    Feature AS feature
FROM EquipItemInfo
ORDER BY rowid;
`;
        const db3 = this._reader.database();
        const setKeyByClass = new Map(db3.prepare(setSql).all().map(row => [row.item_class_key, row.set_key]));
        const tuningGroupByClass = new Map(db3.prepare(tuningGroupSql).all().map(row => [row.item_class_key, row.tuning_group_key]));
        const rows = this._reader.firstLanguageRows(sql, row => row.item_class_key);
        this._data.equipItems = rows.map(row => ({
            item_class_key: row.item_class_key,
            equip_class_key: row.equip_class_key,
            quality_type_key: row.quality_type_key || null,
            enhance_type_key: row.enhance_type_key || null,
            set_key: setKeyByClass.get(row.item_class_key) ?? null,
            tuning_group_key: tuningGroupByClass.get(row.item_class_key) ?? null,
            max_durability: row.max_durability,
            costume_type: row.costume_type,
            armor_hp: row.armor_hp,
            ...Object.fromEntries(Object.entries(Db3Repo.EQUIP_STAT_COLUMNS).map(([stat, column]) => [column, row[stat] === "" || row[stat] === null ? 0 : row[stat]])),
        })).toSorted(byColumns("item_class_key"));
        return this._data.equipItems;
    }

    /**
     * the boot-language EnhanceStatInfo rows, then the boot-language EnhanceAccessoryStatInfo rows; base_stat_key = Base of a Multiply line, else null
     * @returns {Promise<EnhanceStatTable[]>} by type, level and stat
     */
    async selectEnhanceStatsAsync() {
        if (this._data.enhanceStats) return this._data.enhanceStats;
        const sqlOf = table => `
SELECT
    EnhanceType AS enhance_type_key,
    EnhanceLevel AS enhance_level,
    Stat AS stat_key,
    Value AS stat_value,
    ValueType AS value_type,
    Base AS base,
    Feature AS feature
FROM ${table}
ORDER BY rowid;
`;
        const rows = [...this._reader.languageRows(sqlOf("EnhanceStatInfo")), ...this._reader.languageRows(sqlOf("EnhanceAccessoryStatInfo"))];
        this._data.enhanceStats = rows.map(row => ({
            enhance_type_key: row.enhance_type_key, enhance_level: row.enhance_level, stat_key: row.stat_key, stat_value: row.stat_value,
            base_stat_key: row.value_type === "Multiply" ? row.base : null,
        })).toSorted(byColumns("enhance_type_key", "enhance_level", "stat_key"));
        return this._data.enhanceStats;
    }

    /**
     * every EnchantInfo enchant's EnchantStatInfo lines, sort_order = the position in Order (Order has gaps); a line other than
     * "<stat>+N" has no stat
     * @returns {Promise<EnchantLineTable[]>} by enchant, in line order
     */
    async selectEnchantLinesAsync() {
        if (this._data.enchantLines) return this._data.enchantLines;
        const sql = `
SELECT
    i.EnchantClass AS enchant_key,
    s.Stat AS stat
FROM EnchantInfo i
    JOIN EnchantStatInfo s ON s.EnchantGroup = i.EnchantGroup
ORDER BY i.EnchantClass, s."Order";
`;
        const lineCountByEnchant = new Map();
        this._data.enchantLines = this._reader.database().prepare(sql).all().map(row => {
            const sortOrder = lineCountByEnchant.get(row.enchant_key) ?? 0;
            lineCountByEnchant.set(row.enchant_key, sortOrder + 1);
            const plainLine = Db3Repo.PLAIN_ENCHANT_LINE.exec(row.stat ?? "");
            return { enchant_key: row.enchant_key, sort_order: sortOrder, stat_key: plainLine?.[1] ?? null, stat_value: plainLine ? Number(plainLine[2]) : null };
        }).toSorted(byColumns("enchant_key", "sort_order"));
        return this._data.enchantLines;
    }

    /** the boot-language ItemTuningInfo rows; is_atk_and_matk = DisplayStatName ATK_MATK @returns {Promise<TuningStatTable[]>} by tuning */
    async selectTuningStatsAsync() {
        if (this._data.tuningStats) return this._data.tuningStats;
        const sql = `
SELECT
    TuningID AS tuning_id,
    TuningGroup AS tuning_group_key,
    "Order" AS sort_order,
    IndependenceType AS stat_key,
    DisplayStatName AS display_stat_name,
    IncreaseValueMax AS increase_value_max,
    Feature AS feature
FROM ItemTuningInfo
ORDER BY TuningID;
`;
        const rows = this._reader.languageRows(sql);
        this._data.tuningStats = rows.map(row => ({
            tuning_id: row.tuning_id, tuning_group_key: row.tuning_group_key, sort_order: row.sort_order, stat_key: row.stat_key,
            is_atk_and_matk: row.display_stat_name === "ATK_MATK", increase_value_max: row.increase_value_max,
        })).toSorted(byColumns("tuning_id"));
        return this._data.tuningStats;
    }

    /**
     * every SkillRankInfo row; a rank outside boot-language (Feature 'Disable' or off) or with RequiredAP -1 is disabled. One rank 0 has
     * RequiredAP '' (= 0, as every other rank 0)
     * @returns {Promise<SkillRankTable[]>} by skill and rank
     */
    async selectSkillRanksAsync() {
        if (this._data.skillRanks) return this._data.skillRanks;
        const sql = `
SELECT
    SkillID AS skill_key,
    Rank AS skill_rank,
    LevelConstraint AS min_level,
    RequiredAP AS required_ap,
    Feature AS feature
FROM SkillRankInfo
ORDER BY rowid;
`;
        const isLanguageRow = this._reader.isLanguageRow();
        this._data.skillRanks = this._reader.database().prepare(sql).all().map(row => ({
            skill_key: row.skill_key, skill_rank: row.skill_rank, min_level: row.min_level, required_ap: row.required_ap === "" ? 0 : row.required_ap,
            is_disabled: !isLanguageRow(row.feature) || row.required_ap === -1,
        })).toSorted(byColumns("skill_key", "skill_rank"));
        return this._data.skillRanks;
    }

    /** the UseType of every SkillInfo skill (no Feature column; a skill's rows share one UseType) @returns {Promise<SkillUseTypeTable[]>} by skill */
    async selectSkillUseTypesAsync() {
        if (this._data.skillUseTypes) return this._data.skillUseTypes;
        const sql = `
SELECT DISTINCT
    SkillID AS skill_key,
    UseType AS use_type
FROM SkillInfo
ORDER BY SkillID;
`;
        this._data.skillUseTypes = this._reader.database().prepare(sql).all().map(row => ({ skill_key: row.skill_key, use_type: row.use_type }));
        return this._data.skillUseTypes;
    }

    /**
     * the skills of every class: a SkillInfo skill belongs to each class whose bit (class id) is set in the CharacterRestrictionInfo
     * mask of its ClassRestriction group (the last row of the group)
     * @returns {Promise<ClassSkillTable[]>} by class and skill
     */
    async selectClassSkillsAsync() {
        if (this._data.classSkills) return this._data.classSkills;
        const maskSql = `
SELECT
    ID AS group_id,
    CharacterRestriction AS mask
FROM CharacterRestrictionInfo;
`;
        const sql = `
SELECT
    SkillID AS skill_key,
    ClassRestriction AS group_id
FROM SkillInfo
ORDER BY rowid;
`;
        const db3 = this._reader.database();
        const maskByGroup = new Map(db3.prepare(maskSql).all().map(row => [row.group_id, BigInt(row.mask)]));
        const rows = [];
        const seen = new Set();
        for (const { skill_key: skillKey, group_id: groupId } of db3.prepare(sql).all()) {
            const mask = maskByGroup.get(groupId) ?? 0n;
            for (const classId of Object.values(ClassType)) {
                if (((mask >> BigInt(classId)) & 1n) === 0n || seen.has(keyOf(classId, skillKey))) continue;
                seen.add(keyOf(classId, skillKey));
                rows.push({ class_id: classId, skill_key: skillKey });
            }
        }
        this._data.classSkills = rows.toSorted(byColumns("class_id", "skill_key"));
        return this._data.classSkills;
    }

    async selectBaseLookItemsAsync() {
        if (this._data.baseLookItems) return this._data.baseLookItems;
        const sql = `
SELECT
    ItemClass AS item_class_key,
    Category AS category,
    ClassRestriction AS class_restriction,
    Feature AS feature
FROM ItemClassInfo
ORDER BY rowid;
`;
        this._data.baseLookItems = this._reader.firstLanguageRows(sql, row => row.item_class_key)
            .filter(row => row.category === "HAIR" || row.category === "EYEBROW");
        return this._data.baseLookItems;
    }

    async selectBaseLookColorsAsync() {
        if (this._data.baseLookColors) return this._data.baseLookColors;
        const sql = `
SELECT
    ItemClass AS item_class_key,
    Color1 AS color1,
    Color2 AS color2,
    Color3 AS color3,
    Color4 AS color4,
    Color5 AS color5,
    Color6 AS color6,
    Feature AS feature
FROM CustomizeDefaultInfo
ORDER BY rowid;
`;
        this._data.baseLookColors = this._reader.firstLanguageRows(sql, row => row.item_class_key);
        return this._data.baseLookColors;
    }

    /** each gem's top SimulationGemstoneInfo row (상: its lowest Order), once @returns {Promise<GemstoneTopRowTable[]>} by gemstone */
    async selectGemstoneTopRowsAsync() {
        if (this._data.gemstoneTopRows) return this._data.gemstoneTopRows;
        const sql = `
SELECT
    GemstoneID AS gemstone_id,
    "Order" AS sort_order,
    ATK AS atk,
    MATK AS matk,
    DEF AS def,
    HP AS hp,
    Feature AS feature
FROM SimulationGemstoneInfo
ORDER BY GemstoneID, "Order";
`;
        this._data.gemstoneTopRows = this._reader.firstLanguageRows(sql, row => row.gemstone_id)
            .map(row => ({ gemstone_id: row.gemstone_id, atk: row.atk, matk: row.matk, def: row.def, hp: row.hp }));
        return this._data.gemstoneTopRows;
    }

    /** the storylines the gear popup's shortcuts wait on (ConnectCategoryInfo.RequiredStoryline), once @returns {Promise<string[]>} */
    async selectShortcutStorylinesAsync() {
        if (this._data.shortcutStorylines) return this._data.shortcutStorylines;
        const sql = `
SELECT DISTINCT
    RequiredStoryline AS storyline_key
FROM ConnectCategoryInfo
WHERE RequiredStoryline IS NOT NULL AND RequiredStoryline <> ''
ORDER BY RequiredStoryline;
`;
        this._data.shortcutStorylines = this._reader.database().prepare(sql).all().map(row => row.storyline_key);
        return this._data.shortcutStorylines;
    }

    /** the boot language's ItemTuningInfo lines, once @returns {Promise<ItemTuningLineTable[]>} */
    async selectItemTuningLinesAsync() {
        if (this._data.itemTuningLines) return this._data.itemTuningLines;
        const sql = `
SELECT
    TuningID AS tuning_id,
    TuningGroup AS tuning_group_key,
    "Order" AS line_order,
    IndependenceType AS stat_key,
    MinEnhance AS min_enhance,
    IncreaseValue AS increase_value,
    IncreaseValueMax AS increase_value_max,
    TuningMaterialID AS tuning_material_id,
    Feature AS feature
FROM ItemTuningInfo
ORDER BY rowid;
`;
        this._data.itemTuningLines = this._reader.firstLanguageRows(sql, row => row.tuning_id).map(({ feature, ...row }) => row);
        return this._data.itemTuningLines;
    }

    /** the boot language's ItemTuningMaterialInfo rows, once @returns {Promise<ItemTuningMaterialTable[]>} */
    async selectItemTuningMaterialsAsync() {
        if (this._data.itemTuningMaterials) return this._data.itemTuningMaterials;
        const sql = `
SELECT
    TuningMaterialID AS tuning_material_id,
    MaterialItemClass AS item_class_key,
    Count AS quantity,
    Feature AS feature
FROM ItemTuningMaterialInfo
ORDER BY rowid;
`;
        this._data.itemTuningMaterials = this._reader.languageRows(sql).map(({ feature, ...row }) => row);
        return this._data.itemTuningMaterials;
    }

    /** the boot language's AbilityChange rows, once @returns {Promise<AbilityChangeTable[]>} */
    async selectAbilityChangesAsync() {
        if (this._data.abilityChanges) return this._data.abilityChanges;
        const sql = `
SELECT
    ID AS ability_change_id,
    AbilityID AS ability_id,
    MaterialGroup AS tuning_material_id,
    TuningGroup AS tuning_group_key,
    Feature AS feature
FROM AbilityChange
ORDER BY rowid;
`;
        this._data.abilityChanges = this._reader.languageRows(sql).map(({ feature, ...row }) => row);
        return this._data.abilityChanges;
    }

    /** the boot language's ItemRarityUpInfo rows, once @returns {Promise<ItemRarityUpTable[]>} */
    async selectItemRarityUpsAsync() {
        if (this._data.itemRarityUps) return this._data.itemRarityUps;
        const sql = `
SELECT
    RarityUpID AS rarity_up_id,
    BaseItemClass AS base_item_class_key,
    ResultItemClass AS result_item_class_key,
    RarityUpMaterialID AS rarity_up_material_id,
    Feature AS feature
FROM ItemRarityUpInfo
ORDER BY rowid;
`;
        this._data.itemRarityUps = this._reader.languageRows(sql).map(({ feature, ...row }) => row);
        return this._data.itemRarityUps;
    }

    /** the boot language's ItemRarityUpMaterialInfo rows, once @returns {Promise<ItemRarityUpMaterialTable[]>} */
    async selectItemRarityUpMaterialsAsync() {
        if (this._data.itemRarityUpMaterials) return this._data.itemRarityUpMaterials;
        const sql = `
SELECT
    RarityUpMaterialID AS rarity_up_material_id,
    MaterialItemClass AS item_class_key,
    Count AS quantity,
    Feature AS feature
FROM ItemRarityUpMaterialInfo
ORDER BY rowid;
`;
        this._data.itemRarityUpMaterials = this._reader.languageRows(sql).map(({ feature, ...row }) => row);
        return this._data.itemRarityUpMaterials;
    }

    /** SkillEnhanceInfo, once @returns {Promise<SkillEnhanceTable[]>} */
    async selectSkillEnhancesAsync() {
        if (this._data.skillEnhances) return this._data.skillEnhances;
        const sql = `
SELECT
    SkillEnhanceGroup AS skill_enhance_group,
    SkillEnhanceKey AS skill_enhance_key,
    ItemClass AS item_class_key,
    MaxSuccessRatio AS max_success_ratio,
    EffectType AS effect_type,
    EffectValue AS effect_value,
    EffectValueFailFeature AS effect_value_fail_feature,
    EffectValueFail AS effect_value_fail,
    MaxDurability AS max_durability,
    RepairValue AS repair_value
FROM SkillEnhanceInfo
ORDER BY rowid;
`;
        this._data.skillEnhances = this._reader.database().prepare(sql).all();
        return this._data.skillEnhances;
    }

    /** SkillEnhanceMaterialInfo, once @returns {Promise<SkillEnhanceMaterialTable[]>} */
    async selectSkillEnhanceMaterialsAsync() {
        if (this._data.skillEnhanceMaterials) return this._data.skillEnhanceMaterials;
        const sql = `
SELECT
    MaterialItemClass AS item_class_key,
    Type AS type,
    MinIncreaseRatio AS min_increase_ratio,
    MaxIncreaseRatio AS max_increase_ratio
FROM SkillEnhanceMaterialInfo
ORDER BY rowid;
`;
        this._data.skillEnhanceMaterials = this._reader.database().prepare(sql).all();
        return this._data.skillEnhanceMaterials;
    }

    /** SpiritInjectionRequiredInfo, once @returns {Promise<SpiritInjectionCostTable[]>} */
    async selectSpiritInjectionCostsAsync() {
        if (this._data.spiritInjectionCosts) return this._data.spiritInjectionCosts;
        const sql = `
SELECT
    ItemClass AS item_class_key,
    LevelRange AS level_range,
    AP AS ap,
    Price AS price
FROM SpiritInjectionRequiredInfo
ORDER BY rowid;
`;
        this._data.spiritInjectionCosts = this._reader.database().prepare(sql).all();
        return this._data.spiritInjectionCosts;
    }

    /** the boot language's SimulationSpiritInjectionInfo rows, once @returns {Promise<SpiritInjectionPoolTable[]>} */
    async selectSpiritInjectionPoolAsync() {
        if (this._data.spiritInjectionPool) return this._data.spiritInjectionPool;
        const sql = `
SELECT
    EquipPart AS equip_part,
    StatName AS stat_name,
    StatValue AS stat_value,
    ClassRestriction AS class_restriction,
    Feature AS feature
FROM SimulationSpiritInjectionInfo
ORDER BY rowid;
`;
        this._data.spiritInjectionPool = this._reader.languageRows(sql)
            .map(row => ({ equip_part: row.equip_part, stat_name: row.stat_name, stat_value: row.stat_value, class_restriction: row.class_restriction }));
        return this._data.spiritInjectionPool;
    }

    /** every GuideTypeInfo.ID (the game guides, every language), once @returns {Promise<number[]>} ascending */
    async selectGuideTypeIdsAsync() {
        if (this._data.guideTypeIds) return this._data.guideTypeIds;
        const sql = `
SELECT DISTINCT
    ID AS guide_id
FROM GuideTypeInfo
ORDER BY ID;
`;
        this._data.guideTypeIds = this._reader.database().prepare(sql).all().map(row => row.guide_id);
        return this._data.guideTypeIds;
    }

    /** DyeableParts, an item once @returns {Promise<DyeablePartsTable[]>} */
    async selectDyeablePartsAsync() {
        if (this._data.dyeableParts) return this._data.dyeableParts;
        const sql = `
SELECT
    ItemClass AS item_class,
    channel1,
    channel2,
    channel3,
    channel4,
    channel5,
    channel6,
    Feature AS feature
FROM DyeableParts
ORDER BY rowid;
`;
        this._data.dyeableParts = this._reader.firstLanguageRows(sql, row => row.item_class)
            .map(row => ({ item_class: row.item_class, channels: [row.channel1, row.channel2, row.channel3, row.channel4, row.channel5, row.channel6] }));
        return this._data.dyeableParts;
    }

    async selectBaseCostumesAsync() {
        if (this._data.baseCostumes) return this._data.baseCostumes;
        const sql = `
SELECT
    CharacterClass AS class_id,
    ItemClass AS item_class_key,
    Feature AS feature
FROM CustomizeBaseCostumeInfo
ORDER BY rowid;
`;
        this._data.baseCostumes = this._reader.firstLanguageRows(sql, row => row.class_id);
        return this._data.baseCostumes;
    }

    /**
     * per (Type, Level) the first boot-language StatusEffectGroupInfo row; per kind its ServerEffect1..4 lines, else its Effect1..4 lines;
     * one row per stat of STAT_FORMULA_STATS, sort_order counted over the row's kept stats
     * @returns {Promise<StatusEffectStatTable[]>} by effect and level, in line order
     */
    async selectStatusEffectStatsAsync() {
        if (this._data.statusEffectStats) return this._data.statusEffectStats;
        const sql = `
SELECT
    *,
    Feature AS feature
FROM StatusEffectGroupInfo
ORDER BY rowid;
`;
        const rows = [];
        for (const group of this._reader.firstLanguageRows(sql, row => keyOf(row.Type, row.Level))) {
            let sortOrder = 0;
            for (const kind of Db3Repo.STATUS_EFFECT_STAT_KINDS) {
                const side = ["Server", ""].find(prefix => [1, 2, 3, 4].some(n => group[`${prefix}Effect${n}`] === kind));
                if (side === undefined) continue;
                for (const n of [1, 2, 3, 4].filter(effect => group[`${side}Effect${effect}`] === kind)) {
                    const [names, values, limits] = [1, 2, 3].map(arg => String(group[`${side}Effect${n}_Arg${arg}`] ?? "").split(";"));
                    names.forEach((statKey, at) => {
                        if (!Db3Repo.STAT_FORMULA_STATS.has(statKey)) return;
                        rows.push({
                            status_effect_key: group.Type, effect_level: group.Level, sort_order: sortOrder++, stat_key: statKey, stat_value: Number(values[at]),
                            stat_limit: kind === "stat_adder" ? null : Number(limits[at]),
                        });
                    });
                }
            }
        }
        this._data.statusEffectStats = rows.toSorted(byColumns("status_effect_key", "effect_level", "sort_order"));
        return this._data.statusEffectStats;
    }

    /** every GuildHouseSupperFoodInfo row, the first per item class @returns {Promise<GuildSupperFoodTable[]>} by item class */
    async selectGuildSupperFoodsAsync() {
        if (this._data.guildSupperFoods) return this._data.guildSupperFoods;
        const sql = `
SELECT
    ItemClass AS item_class_key,
    StatusEffect AS status_effect_key,
    Level AS effect_level,
    UntilEffectSec AS until_effect_sec,
    BathTimeSec AS bath_time_sec,
    OverlapMinSec AS overlap_min_sec,
    ShowName AS show_name,
    FoodModel AS food_model
FROM GuildHouseSupperFoodInfo
ORDER BY rowid;
`;
        const rowByClass = new Map();
        for (const row of this._reader.database().prepare(sql).all()) if (!rowByClass.has(row.item_class_key)) rowByClass.set(row.item_class_key, row);
        this._data.guildSupperFoods = [...rowByClass.values()].toSorted(byColumns("item_class_key"));
        return this._data.guildSupperFoods;
    }

    /**
     * per supper item, every effect and level of the first boot-language StatusEffectGroupInfo rows whose IconType is the IconType of the
     * supper's own effect and level, with its Duration
     * @returns {Promise<GuildSupperEffectTable[]>} by item class, then effect, then level
     */
    async selectGuildSupperEffectsAsync() {
        if (this._data.guildSupperEffects) return this._data.guildSupperEffects;
        const sql = `
SELECT
    Type AS status_effect_key,
    Level AS effect_level,
    Duration AS duration_sec,
    IconType AS icon_type,
    Feature AS feature
FROM StatusEffectGroupInfo
ORDER BY rowid;
`;
        const statuses = this._reader.firstLanguageRows(sql, row => keyOf(row.status_effect_key, row.effect_level));
        const statusByKey = new Map(statuses.map(row => [keyOf(row.status_effect_key, row.effect_level), row]));
        const effects = [];
        for (const food of await this.selectGuildSupperFoodsAsync()) {
            const iconType = statusByKey.get(keyOf(food.status_effect_key, food.effect_level))?.icon_type ?? null;
            if (iconType === null) continue;
            for (const status of statuses) {
                if (status.icon_type !== iconType) continue;
                effects.push({ item_class_key: food.item_class_key, status_effect_key: status.status_effect_key, effect_level: status.effect_level, duration_sec: status.duration_sec });
            }
        }
        this._data.guildSupperEffects = effects.toSorted(byColumns("item_class_key", "status_effect_key", "effect_level"));
        return this._data.guildSupperEffects;
    }

    /**
     * every HotSpringPotionInfo row, the first per item class, with the Duration of the first StatusEffectGroupInfo row of its effect and level
     * @returns {Promise<HotSpringPotionTable[]>} by item class
     */
    async selectHotSpringPotionsAsync() {
        if (this._data.hotSpringPotions) return this._data.hotSpringPotions;
        const sql = `
SELECT
    h.ItemClass AS item_class_key,
    h.StatusEffect AS status_effect_key,
    h.Level AS effect_level,
    h.UntilEffectSec AS until_effect_sec,
    h.BathTimeSec AS bath_time_sec,
    h.OverlapMinSec AS overlap_min_sec,
    h.AllAnnounce AS all_announce,
    h.ShowName AS show_name,
    h.TypeGroup AS type_group,
    (SELECT s.Duration FROM StatusEffectGroupInfo s WHERE s.Type = h.StatusEffect AND s.Level = h.Level ORDER BY s.rowid LIMIT 1) AS effect_duration_sec
FROM HotSpringPotionInfo h
ORDER BY h.rowid;
`;
        const rowByClass = new Map();
        for (const row of this._reader.database().prepare(sql).all()) if (!rowByClass.has(row.item_class_key)) rowByClass.set(row.item_class_key, row);
        this._data.hotSpringPotions = [...rowByClass.values()].toSorted(byColumns("item_class_key"));
        return this._data.hotSpringPotions;
    }

    /**
     * every BlessStoneInfo row with the NameLocalizedText and Duration of the first StatusEffectGroupInfo row of its effect and level
     * @returns {Promise<BlessStoneTable[]>} by stone type, then delete order
     */
    async selectBlessStonesAsync() {
        if (this._data.blessStones) return this._data.blessStones;
        const sql = `
SELECT
    b.ItemClass AS item_class_key,
    b.EffectType AS status_effect_key,
    b.EffectLevel AS effect_level,
    b.StoneType AS stone_type,
    b.DeleteOrder AS delete_order,
    b.Feature AS feature,
    (SELECT s.NameLocalizedText FROM StatusEffectGroupInfo s WHERE s.Type = b.EffectType AND s.Level = b.EffectLevel ORDER BY s.rowid LIMIT 1) AS name_text_key,
    (SELECT s.Duration FROM StatusEffectGroupInfo s WHERE s.Type = b.EffectType AND s.Level = b.EffectLevel ORDER BY s.rowid LIMIT 1) AS effect_duration_sec
FROM BlessStoneInfo b
ORDER BY b.rowid;
`;
        this._data.blessStones = this._reader.database().prepare(sql).all().toSorted(byColumns("stone_type", "delete_order"));
        return this._data.blessStones;
    }

    /** every EqualQuestTitleReward row (Elach titles), sort_order = its row position; AccountBonusMatchValue '' = null @returns {Promise<EqualQuestTitleTable[]>} by title */
    async selectEqualQuestTitlesAsync() {
        if (this._data.equalQuestTitles) return this._data.equalQuestTitles;
        const sql = `
SELECT
    TitleID AS title_id,
    MatchValue AS match_value,
    AccountBonusMatchValue AS account_bonus_match_value
FROM EqualQuestTitleReward
ORDER BY rowid;
`;
        this._data.equalQuestTitles = this._reader.database().prepare(sql).all().map((row, sortOrder) => ({
            title_id: row.title_id, sort_order: sortOrder, match_value: Number(row.match_value),
            account_bonus_match_value: row.account_bonus_match_value === null || row.account_bonus_match_value === "" ? null : Number(row.account_bonus_match_value),
        })).toSorted(byColumns("title_id"));
        return this._data.equalQuestTitles;
    }

    /** the boot-language SuicideSquadGoalInfo rows, sort_order = the row position within the group @returns {Promise<SuicideSquadGoalTable[]>} by group, in goal order */
    async selectSuicideSquadGoalsAsync() {
        if (this._data.suicideSquadGoals) return this._data.suicideSquadGoals;
        const sql = `
SELECT
    SuicideSquadGroupID AS group_id,
    SuicideSquadGoalID AS goal_id,
    GoalCount AS goal_count,
    IsPassive AS is_passive,
    Feature AS feature
FROM SuicideSquadGoalInfo
ORDER BY rowid;
`;
        const goalCountByGroup = new Map();
        this._data.suicideSquadGoals = this._reader.languageRows(sql).map(row => {
            const sortOrder = goalCountByGroup.get(row.group_id) ?? 0;
            goalCountByGroup.set(row.group_id, sortOrder + 1);
            return { group_id: row.group_id, sort_order: sortOrder, goal_id: row.goal_id, goal_count: row.goal_count, is_passive: isDb3True(row.is_passive) };
        }).toSorted(byColumns("group_id", "sort_order"));
        return this._data.suicideSquadGoals;
    }

    /** the boot-language EqualQuestInfo rows (Elach), sort_order = the position among them @returns {Promise<EqualQuestTable[]>} by equal quest */
    async selectEqualQuestsAsync() {
        if (this._data.equalQuests) return this._data.equalQuests;
        const sql = `
SELECT
    EqualQuestID AS equal_quest_id,
    QuestID AS quest_key,
    Feature AS feature
FROM EqualQuestInfo
ORDER BY rowid;
`;
        this._data.equalQuests = this._reader.languageRows(sql)
            .map((row, sortOrder) => ({ equal_quest_id: row.equal_quest_id, sort_order: sortOrder, quest_key: row.quest_key }))
            .toSorted(byColumns("equal_quest_id"));
        return this._data.equalQuests;
    }

    /** the quests EqualQuestDifficulty has (it has no Feature column) @returns {Promise<EqualQuestDifficultyTable[]>} by quest */
    async selectEqualQuestDifficultyQuestsAsync() {
        if (this._data.equalQuestDifficultyQuests) return this._data.equalQuestDifficultyQuests;
        const sql = `
SELECT DISTINCT
    EqualQuestID AS quest_key
FROM EqualQuestDifficulty
ORDER BY EqualQuestID;
`;
        this._data.equalQuestDifficultyQuests = this._reader.database().prepare(sql).all().map(row => ({ quest_key: row.quest_key }));
        return this._data.equalQuestDifficultyQuests;
    }

    /** the first boot-language GuaranteedDropQuestInfo row of each quest, sort_order = the position among them @returns {Promise<GuaranteedDropQuestTable[]>} by quest */
    async selectGuaranteedDropQuestsAsync() {
        if (this._data.guaranteedDropQuests) return this._data.guaranteedDropQuests;
        const sql = `
SELECT
    QuestID AS quest_key,
    Feature AS feature
FROM GuaranteedDropQuestInfo
ORDER BY rowid;
`;
        this._data.guaranteedDropQuests = this._reader.firstLanguageRows(sql, row => row.quest_key)
            .map((row, sortOrder) => ({ quest_key: row.quest_key, sort_order: sortOrder }))
            .toSorted(byColumns("quest_key"));
        return this._data.guaranteedDropQuests;
    }

    /**
     * the first boot-language CoreBoostQuestInfo row of each quest (a quest has one row per difficulty, all of one boost), sort_order = the
     * position among them
     * @returns {Promise<CoreBoostQuestTable[]>} by quest
     */
    async selectCoreBoostQuestsAsync() {
        if (this._data.coreBoostQuests) return this._data.coreBoostQuests;
        const sql = `
SELECT
    QuestID AS quest_key,
    CoreBoostID AS core_boost_id,
    Feature AS feature
FROM CoreBoostQuestInfo
ORDER BY rowid;
`;
        this._data.coreBoostQuests = this._reader.firstLanguageRows(sql, row => row.quest_key)
            .map((row, sortOrder) => ({ quest_key: row.quest_key, sort_order: sortOrder, core_boost_id: row.core_boost_id }))
            .toSorted(byColumns("quest_key"));
        return this._data.coreBoostQuests;
    }

    /** the boot-language CoreBoostQuestInfo rows, one per quest and difficulty @returns {Promise<CoreBoostQuestDifficultyTable[]>} by quest and difficulty */
    async selectCoreBoostQuestDifficultiesAsync() {
        if (this._data.coreBoostQuestDifficulties) return this._data.coreBoostQuestDifficulties;
        const sql = `
SELECT
    QuestID AS quest_key,
    Difficulty AS difficulty,
    CoreBoostID AS core_boost_id,
    Count AS spent_count,
    Feature AS feature
FROM CoreBoostQuestInfo
ORDER BY QuestID, Difficulty;
`;
        this._data.coreBoostQuestDifficulties = this._reader.languageRows(sql)
            .map(row => ({ quest_key: row.quest_key, difficulty: row.difficulty, core_boost_id: row.core_boost_id, spent_count: row.spent_count }));
        return this._data.coreBoostQuestDifficulties;
    }

    /**
     * the first boot-language GrowthMissionInfo row of each mission (a mission has one row per class group), sort_order = the position
     * among them
     * @returns {Promise<GrowthMissionTable[]>} by type and number
     */
    async selectGrowthMissionsAsync() {
        if (this._data.growthMissions) return this._data.growthMissions;
        const sql = `
SELECT
    MissionType AS mission_type,
    "Index" AS mission_no,
    Feature AS feature
FROM GrowthMissionInfo
ORDER BY rowid;
`;
        this._data.growthMissions = this._reader.firstLanguageRows(sql, row => keyOf(row.mission_type, row.mission_no))
            .map((row, sortOrder) => ({ mission_type: row.mission_type, mission_no: row.mission_no, sort_order: sortOrder }))
            .toSorted(byColumns("mission_type", "mission_no"));
        return this._data.growthMissions;
    }

    /**
     * the rewards of each mission: the boot-language GrowthMissionReward rows of the RewardID of its first boot-language
     * GrowthMissionInfo row, in db3 order
     * @returns {Promise<GrowthMissionRewardTable[]>} by type and number
     */
    async selectGrowthMissionRewardsAsync() {
        if (this._data.growthMissionRewards) return this._data.growthMissionRewards;
        const missionSql = `
SELECT
    MissionType AS mission_type,
    "Index" AS mission_no,
    RewardID AS reward_id,
    Feature AS feature
FROM GrowthMissionInfo
ORDER BY rowid;
`;
        const rewardSql = `
SELECT
    RewardID AS reward_id,
    ItemClass AS item_class_key,
    Count AS count,
    Feature AS feature
FROM GrowthMissionReward
ORDER BY rowid;
`;
        const rewards = this._reader.languageRows(rewardSql);
        this._data.growthMissionRewards = this._reader.firstLanguageRows(missionSql, row => keyOf(row.mission_type, row.mission_no))
            .flatMap(mission => rewards.filter(reward => reward.reward_id === mission.reward_id)
                .map(reward => ({ mission_type: mission.mission_type, mission_no: mission.mission_no, item_class_key: reward.item_class_key, count: reward.count })))
            .toSorted(byColumns("mission_type", "mission_no"));
        return this._data.growthMissionRewards;
    }

    /** the first boot-language MissionGuideMissionInfo row of each mission guide mission @returns {Promise<MissionGuideMissionTable[]>} by version, group and mission */
    async selectMissionGuideMissionsAsync() {
        if (this._data.missionGuideMissions) return this._data.missionGuideMissions;
        const sql = `
SELECT
    MissionGuideVer AS mission_guide_version,
    MissionGuideGroupID AS group_id,
    MissionGuideID AS mission_id,
    Goal AS goal,
    Count AS goal_count,
    Feature AS feature
FROM MissionGuideMissionInfo
ORDER BY rowid;
`;
        this._data.missionGuideMissions = this._reader.firstLanguageRows(sql, row => keyOf(row.mission_guide_version, row.group_id, row.mission_id))
            .map(row => ({ mission_guide_version: row.mission_guide_version, group_id: row.group_id, mission_id: row.mission_id, goal: row.goal, goal_count: row.goal_count }))
            .toSorted(byColumns("mission_guide_version", "group_id", "mission_id"));
        return this._data.missionGuideMissions;
    }

    /** the first boot-language MissionGuideRewardInfo row of each mission guide stage @returns {Promise<MissionGuideRewardTable[]>} by version, group and mission */
    async selectMissionGuideRewardsAsync() {
        if (this._data.missionGuideRewards) return this._data.missionGuideRewards;
        const sql = `
SELECT
    MissionGuideVer AS mission_guide_version,
    MissionGuideGroupID AS group_id,
    MissionGuideID AS mission_id,
    MissionReward AS reward_item_key,
    MissionRewardCount AS reward_count,
    Feature AS feature
FROM MissionGuideRewardInfo
ORDER BY rowid;
`;
        this._data.missionGuideRewards = this._reader.firstLanguageRows(sql, row => keyOf(row.mission_guide_version, row.group_id, row.mission_id))
            .map(row => ({ mission_guide_version: row.mission_guide_version, group_id: row.group_id, mission_id: row.mission_id, reward_item_key: row.reward_item_key, reward_count: row.reward_count }))
            .toSorted(byColumns("mission_guide_version", "group_id", "mission_id"));
        return this._data.missionGuideRewards;
    }

    /** the first boot-language WeeklyAchievementInfo row of each achievement, sort_order = the position among them @returns {Promise<WeeklyAchievementTable[]>} by achievement */
    async selectWeeklyAchievementsAsync() {
        if (this._data.weeklyAchievements) return this._data.weeklyAchievements;
        const sql = `
SELECT
    ID AS weekly_achievement_id,
    Feature AS feature
FROM WeeklyAchievementInfo
ORDER BY rowid;
`;
        this._data.weeklyAchievements = this._reader.firstLanguageRows(sql, row => row.weekly_achievement_id)
            .map((row, sortOrder) => ({ weekly_achievement_id: row.weekly_achievement_id, sort_order: sortOrder }))
            .toSorted(byColumns("weekly_achievement_id"));
        return this._data.weeklyAchievements;
    }

    /**
     * the boot-language PetConditionalInfo slots; PetID "1;2" = the pets that count,
     * null / '' = any pet
     * @returns {Promise<PetBookConditionTable[]>} by condition and slot
     */
    async selectPetBookConditionsAsync() {
        if (this._data.petBookConditions) return this._data.petBookConditions;
        const sql = `
SELECT
    ConditionalIndex AS pet_book_condition_id,
    SlotNo AS slot_no,
    Level AS min_pet_level,
    Grade AS grade,
    Race AS race,
    PetID AS pet_info_ids,
    Count AS pet_count,
    Feature AS feature
FROM PetConditionalInfo
ORDER BY rowid;
`;
        const rows = this._reader.languageRows(sql);
        this._data.petBookConditions = rows.map(row => ({
            pet_book_condition_id: row.pet_book_condition_id, slot_no: row.slot_no, min_pet_level: row.min_pet_level, grade: row.grade, race: row.race,
            pet_info_ids: row.pet_info_ids === null || row.pet_info_ids === "" ? null : db3IntList(row.pet_info_ids), pet_count: row.pet_count,
        })).toSorted(byColumns("pet_book_condition_id", "slot_no"));
        return this._data.petBookConditions;
    }

    /**
     * the first boot-language DressPointInfo row with a point for each item class, by class
     */
    async selectDressPointValuesAsync() {
        if (this._data.dressPoints) return this._data.dressPoints;
        const sql = `
SELECT
    ItemClass AS item_class_key,
    Point AS dress_point,
    Feature AS feature
FROM DressPointInfo
WHERE
    Point IS NOT NULL
ORDER BY rowid;
`;
        this._data.dressPoints = this._reader.firstLanguageRows(sql, row => row.item_class_key)
            .map(({ item_class_key, dress_point }) => ({ item_class_key, dress_point }))
            .toSorted(byColumns("item_class_key"));
        return this._data.dressPoints;
    }

    /** the boot-language DressSkillUnlockInfo rows, sort_order = the position among them @returns {Promise<DressSkillTable[]>} by skill */
    async selectDressSkillsAsync() {
        if (this._data.dressSkills) return this._data.dressSkills;
        const sql = `
SELECT
    SkillID AS dress_skill_id,
    PointCategory AS point_category,
    RequiredPoint AS required_point,
    Feature AS feature
FROM DressSkillUnlockInfo
ORDER BY rowid;
`;
        this._data.dressSkills = this._reader.languageRows(sql)
            .map((row, sortOrder) => ({ dress_skill_id: row.dress_skill_id, sort_order: sortOrder, point_category: row.point_category, required_point: row.required_point }))
            .toSorted(byColumns("dress_skill_id"));
        return this._data.dressSkills;
    }

    /** the first boot-language DressSkillRewardInfo row of each dress skill @returns {Promise<DressSkillRewardTable[]>} by dress skill */
    async selectDressSkillRewardsAsync() {
        if (this._data.dressSkillRewards) return this._data.dressSkillRewards;
        const sql = `
SELECT
    SkillID AS dress_skill_id,
    RewardType AS reward_type,
    Reward AS reward,
    SystemMessage AS message_key,
    Feature AS feature
FROM DressSkillRewardInfo
ORDER BY rowid;
`;
        this._data.dressSkillRewards = this._reader.firstLanguageRows(sql, row => row.dress_skill_id)
            .map(row => ({ dress_skill_id: row.dress_skill_id, reward_type: row.reward_type, reward: row.reward, message_key: row.message_key }))
            .toSorted(byColumns("dress_skill_id"));
        return this._data.dressSkillRewards;
    }

    /** the first boot-language DressSkillAssignInfo row of each dress skill: the AP of its 1st / 2nd / 3rd assignee @returns {Promise<DressSkillAssignTable[]>} by dress skill */
    async selectDressSkillAssignsAsync() {
        if (this._data.dressSkillAssigns) return this._data.dressSkillAssigns;
        const sql = `
SELECT
    SkillID AS dress_skill_id,
    RequiredAP1 AS required_ap1,
    RequiredAP2 AS required_ap2,
    RequiredAP3 AS required_ap3,
    Feature AS feature
FROM DressSkillAssignInfo
ORDER BY rowid;
`;
        this._data.dressSkillAssigns = this._reader.firstLanguageRows(sql, row => row.dress_skill_id)
            .map(row => ({ dress_skill_id: row.dress_skill_id, required_aps: [row.required_ap1, row.required_ap2, row.required_ap3] }))
            .toSorted(byColumns("dress_skill_id"));
        return this._data.dressSkillAssigns;
    }

    /** the boot-language CustomizePriceInfo rows of the boot language's CashShopType @returns {Promise<CustomizePriceTable[]>} in db3 order */
    async selectCustomizePricesAsync() {
        if (this._data.customizePrices) return this._data.customizePrices;
        const sql = `
SELECT
    ItemClass AS item_class,
    Duration AS duration_days,
    Price AS price,
    CashShopType AS cash_shop_type,
    Feature AS feature
FROM CustomizePriceInfo
ORDER BY rowid;
`;
        this._data.customizePrices = this._reader.languageRows(sql)
            .filter(row => row.cash_shop_type === this._languageFeatures.cashShopType)
            .map(row => ({ item_class: row.item_class, duration_days: row.duration_days, price: row.price }));
        return this._data.customizePrices;
    }

    /** the boot-language CustomizeCouponInfo rows of every CashShopType (none) or the boot language's @returns {Promise<CustomizeCouponTable[]>} in db3 order */
    async selectCustomizeCouponsAsync() {
        if (this._data.customizeCoupons) return this._data.customizeCoupons;
        const sql = `
SELECT
    ItemClass AS item_class,
    Category AS category,
    Price AS price_code,
    CashShopType AS cash_shop_type,
    Feature AS feature
FROM CustomizeCouponInfo
ORDER BY rowid;
`;
        this._data.customizeCoupons = this._reader.languageRows(sql)
            .filter(row => row.cash_shop_type === null || row.cash_shop_type === this._languageFeatures.cashShopType)
            .map(row => ({ item_class: row.item_class, category: row.category, price_code: row.price_code }));
        return this._data.customizeCoupons;
    }

    /** the boot-language ChangeToEmptyAmpleInfo rows: a coloured ample (by bind type) and the empty ample it clears to @returns {Promise<EmptyAmpleTable[]>} in db3 order */
    async selectEmptyAmplesAsync() {
        if (this._data.emptyAmples) return this._data.emptyAmples;
        const sql = `
SELECT
    ColorAmpleItemClass AS color_ample_item_class,
    ColorAmpleBindType AS color_ample_bind_type,
    EmptyAmpleItemClass AS empty_ample_item_class,
    Feature AS feature
FROM ChangeToEmptyAmpleInfo
ORDER BY rowid;
`;
        this._data.emptyAmples = this._reader.languageRows(sql)
            .map(row => ({ color_ample_item_class: row.color_ample_item_class, color_ample_bind_type: row.color_ample_bind_type, empty_ample_item_class: row.empty_ample_item_class }));
        return this._data.emptyAmples;
    }

    /** the boot-language MakeColorAmpleInfo rows: an empty ample and the coloured ample made from it, with that one's bind type @returns {Promise<ColourAmpleMakeTable[]>} in db3 order */
    async selectColourAmpleMakesAsync() {
        if (this._data.colourAmpleMakes) return this._data.colourAmpleMakes;
        const sql = `
SELECT
    EmptyAmpleItemClass AS empty_ample_item_class,
    ColorAmpleItemClass AS color_ample_item_class,
    ColorAmpleBindType AS color_ample_bind_type,
    Feature AS feature
FROM MakeColorAmpleInfo
ORDER BY rowid;
`;
        this._data.colourAmpleMakes = this._reader.languageRows(sql)
            .map(row => ({ empty_ample_item_class: row.empty_ample_item_class, color_ample_item_class: row.color_ample_item_class, color_ample_bind_type: row.color_ample_bind_type }));
        return this._data.colourAmpleMakes;
    }

    /** the DressAmpleColorTable colours (0x00RRGGBB) a random empty ample rolls its colour from, in ColorID order @returns {Promise<number[]>} */
    async selectDressAmpleColoursAsync() {
        if (this._data.dressAmpleColours) return this._data.dressAmpleColours;
        const sql = `
SELECT
    Color AS colour
FROM DressAmpleColorTable
ORDER BY ColorID;
`;
        this._data.dressAmpleColours = this._reader.database().prepare(sql).all().map(row => Number(row.colour) >>> 0);
        return this._data.dressAmpleColours;
    }

    /**
     * the entry of every first boot-language ShopInfo row per (ShopID, Order): its class without the [KEY:value] parts, Color1..6 (-1 = none;
     * null when none is given), '' quest / restriction = null, shop_info_id = ShopInfo.ID (null = no limit)
     * @returns {Promise<NpcShopItemTable[]>} by shop, in entry order
     */
    async selectNpcShopItemsAsync() {
        if (this._data.npcShopItems) return this._data.npcShopItems;
        this._data.npcShopItems = this._reader.firstLanguageRows(NPC_SHOP_SQL, shopRowKey).map(row => {
            const colors = Db3Repo.SHOP_COLOR_COLUMNS.map(column => row[column] ?? Db3Repo.NO_SHOP_COLOR);
            return {
                shop_key: row.shop_key,
                sort_order: row.sort_order,
                item_class_key: splitShopItemClass(row.item_class).itemClass,
                quantity: row.quantity,
                cost_item_class_key: row.cost_item_class_key,
                cost_quantity: row.cost_quantity,
                is_char_bound: isDb3True(row.character_bind),
                colors: colors.every(color => color === Db3Repo.NO_SHOP_COLOR) ? null : colors,
                required_quest_key: row.required_quest_key || null,
                char_restriction_key: row.char_restriction_key || null,
                shop_info_id: row.shop_info_id ?? null,
            };
        }).toSorted(byColumns("shop_key", "sort_order"));
        return this._data.npcShopItems;
    }

    /** the [KEY:value] parts after the ItemClass of every shop entry (BIND, ANTIBIND, VALUE, ENHANCE, EXPIRE, PREFIX, SUFFIX) @returns {Promise<NpcShopItemAttributeTable[]>} by shop, entry and attribute */
    async selectNpcShopItemAttributesAsync() {
        if (this._data.npcShopItemAttributes) return this._data.npcShopItemAttributes;
        this._data.npcShopItemAttributes = this._reader.firstLanguageRows(NPC_SHOP_SQL, shopRowKey)
            .flatMap(row => splitShopItemClass(row.item_class).attributes
                .map(([key, value]) => ({ shop_key: row.shop_key, sort_order: row.sort_order, attribute_key: key, attribute_value: value })))
            .toSorted(byColumns("shop_key", "sort_order", "attribute_key"));
        return this._data.npcShopItemAttributes;
    }

    /** the purchase allowance of every ShopInfo.ID, values of its first boot-language entry @returns {Promise<NpcShopLimitTable[]>} by limit */
    async selectNpcShopLimitsAsync() {
        if (this._data.npcShopLimits) return this._data.npcShopLimits;
        const limitById = new Map();
        for (const row of this._reader.firstLanguageRows(NPC_SHOP_SQL, shopRowKey)) {
            if (row.shop_info_id === null || limitById.has(row.shop_info_id)) continue;
            limitById.set(row.shop_info_id, { shop_info_id: row.shop_info_id, limit_count: row.limit_count ?? 0, period_days: row.period_days ?? 0 });
        }
        this._data.npcShopLimits = [...limitById.values()].toSorted(byColumns("shop_info_id"));
        return this._data.npcShopLimits;
    }

    /**
     * the boot-language shop entries with a purchase restriction (ID set, RestrictionCount > 0) whose Feature names only features the
     * FeatureMatrix lists for the boot language: a feature it does not list is off here (the shop-open answer leaves out
     * those entries)
     * @returns {Promise<NpcShopRestrictionTable[]>} by shop and entry
     */
    async selectNpcShopRestrictionsAsync() {
        if (this._data.npcShopRestrictions) return this._data.npcShopRestrictions;
        const listed = new Set(this._reader.selectFeatures().filter(row => row.is_on).map(row => row.feature));
        const namesOf = feature => String(feature ?? "").split(Db3Repo.FEATURE_OPERATORS).map(name => name.trim()).filter(name => name !== "");
        this._data.npcShopRestrictions = this._reader.firstLanguageRows(NPC_SHOP_SQL, shopRowKey)
            .filter(row => row.shop_info_id !== null && row.limit_count > 0 && namesOf(row.feature).every(name => listed.has(name)))
            .map(row => ({ shop_key: row.shop_key, sort_order: row.sort_order, shop_info_id: row.shop_info_id, limit_count: row.limit_count, period_days: row.period_days }))
            .toSorted(byColumns("shop_key", "sort_order"));
        return this._data.npcShopRestrictions;
    }

    /** the boot-language MateInfo rows @returns {Promise<MateTable[]>} by mate */
    async selectMatesAsync() {
        if (this._data.mates) return this._data.mates;
        const sql = `
SELECT
    MateID AS mate_id,
    SkillID AS skill_key,
    MateSkillGroup AS skill_groups,
    ATK AS atk,
    Balance AS balance,
    Critical AS critical,
    CritFactor AS crit_factor,
    ATK_Absolute AS atk_absolute,
    MotionSpeed AS motion_speed,
    PlayerStatPercent AS player_stat_percent,
    Feature AS feature
FROM MateInfo
ORDER BY rowid;
`;
        this._data.mates = this._reader.firstLanguageRows(sql, row => row.mate_id).map(row => ({
            mate_id: row.mate_id, skill_key: row.skill_key, skill_group_ids: db3IntList(row.skill_groups), atk: row.atk, balance: row.balance, critical: row.critical,
            crit_factor: row.crit_factor, atk_absolute: row.atk_absolute, motion_speed: row.motion_speed, player_stat_percent: row.player_stat_percent,
        })).toSorted(byColumns("mate_id"));
        return this._data.mates;
    }

    /** every MateSkillInfo row @returns {Promise<MateSkillTable[]>} by skill */
    async selectMateSkillsAsync() {
        if (this._data.mateSkills) return this._data.mateSkills;
        const sql = `
SELECT
    MateSkillID AS mate_skill_id,
    MateSkillGroup AS skill_group_id,
    ShowOrder AS sort_order
FROM MateSkillInfo
ORDER BY rowid;
`;
        this._data.mateSkills = this._reader.database().prepare(sql).all().toSorted(byColumns("mate_skill_id"));
        return this._data.mateSkills;
    }

    /** the boot-language MateSkillRankInfo rows, db3 null = 0 @returns {Promise<MateSkillRankTable[]>} by skill and rank */
    async selectMateSkillRanksAsync() {
        if (this._data.mateSkillRanks) return this._data.mateSkillRanks;
        const sql = `
SELECT
    MateSkillID AS mate_skill_id,
    SkillRank AS skill_rank,
    RequiredAP AS required_ap,
    ATK AS atk,
    Balance AS balance,
    Critical AS critical,
    CritFactor AS crit_factor,
    ATKAbsolute AS atk_absolute,
    PlayerStatPercent AS player_stat_percent,
    Feature AS feature
FROM MateSkillRankInfo
ORDER BY rowid;
`;
        const orZero = value => value ?? 0;
        this._data.mateSkillRanks = this._reader.firstLanguageRows(sql, row => keyOf(row.mate_skill_id, row.skill_rank)).map(row => ({
            mate_skill_id: row.mate_skill_id, skill_rank: row.skill_rank, required_ap: orZero(row.required_ap), atk: orZero(row.atk), balance: orZero(row.balance), critical: orZero(row.critical),
            crit_factor: orZero(row.crit_factor), atk_absolute: orZero(row.atk_absolute), player_stat_percent: orZero(row.player_stat_percent),
        })).toSorted(byColumns("mate_skill_id", "skill_rank"));
        return this._data.mateSkillRanks;
    }

    /** every PetInfo row @returns {Promise<PetTable[]>} by pet */
    async selectPetsAsync() {
        if (this._data.pets) return this._data.pets;
        const sql = `
SELECT
    PetID AS pet_info_id,
    Race AS race,
    ItemGrade AS grade,
    StatBalanceType AS stat_type,
    MaxActiveTime AS max_active_seconds,
    ItemClass AS item_class,
    MaxHunger AS max_hunger,
    ShowingPetBook AS pet_book
FROM PetInfo
ORDER BY rowid;
`;
        this._data.pets = this._reader.database().prepare(sql).all().toSorted(byColumns("pet_info_id"));
        return this._data.pets;
    }

    /** every PetSkillInfo row @returns {Promise<PetSkillTable[]>} by skill */
    async selectPetSkillsAsync() {
        if (this._data.petSkills) return this._data.petSkills;
        const sql = `
SELECT
    SkillID AS pet_skill_id,
    SkillType AS skill_type,
    SkillLevel AS skill_level
FROM PetSkillInfo
ORDER BY rowid;
`;
        this._data.petSkills = this._reader.database().prepare(sql).all().toSorted(byColumns("pet_skill_id"));
        return this._data.petSkills;
    }

    /** every QuestInfo quest once, its first row, in any boot language (a battle's quest may have no boot-language row) @returns {Promise<QuestInfoTable[]>} by quest */
    async selectQuestInfosAsync() {
        if (this._data.questInfos) return this._data.questInfos;
        const sql = `
SELECT
    ID AS quest_key,
    Level AS quest_level,
    TimeLimit AS time_limit,
    QuestSet AS quest_set,
    EnablePracticeMode AS enable_practice_mode
FROM QuestInfo
ORDER BY rowid;
`;
        const questInfoByKey = new Map();
        for (const row of this._reader.database().prepare(sql).all()) {
            if (questInfoByKey.has(row.quest_key)) continue;
            questInfoByKey.set(row.quest_key, {
                quest_key: row.quest_key, quest_level: row.quest_level, time_limit_seconds: row.time_limit === -1 ? 0 : row.time_limit * 60,
                quest_set: row.quest_set, enable_practice_mode: row.enable_practice_mode,
            });
        }
        this._data.questInfos = [...questInfoByKey.values()].toSorted(byColumns("quest_key"));
        return this._data.questInfos;
    }

    /** every QuestCommonInfo quest, the QuestInfo columns from its first boot-language row (a quest without one has none) @returns {Promise<QuestTable[]>} by quest */
    async selectQuestsAsync() {
        if (this._data.quests) return this._data.quests;
        const questInfoSql = `
SELECT
    ID AS quest_key,
    QuestSet AS quest_set,
    EnableTodayQuest AS enable_today_quest,
    Season3TodayGroup AS season3_today_group_key,
    Feature AS feature
FROM QuestInfo
ORDER BY rowid;
`;
        const sql = `
SELECT
    QuestID AS quest_key,
    QuestIndex AS quest_no
FROM QuestCommonInfo
ORDER BY rowid;
`;
        const questInfoByKey = new Map(this._reader.firstLanguageRows(questInfoSql, row => row.quest_key).map(row => [row.quest_key, row]));
        this._data.quests = this._reader.database().prepare(sql).all().map(row => {
            const questInfo = questInfoByKey.get(row.quest_key);
            return {
                quest_key: row.quest_key, quest_no: row.quest_no, quest_set: questInfo?.quest_set ?? null,
                is_today_quest: questInfo?.enable_today_quest === "Enable", season3_today_group_key: questInfo?.season3_today_group_key || null,
            };
        }).toSorted(byColumns("quest_key"));
        return this._data.quests;
    }

    /** the first boot-language QuestRestrictInfo row of each quest difficulty @returns {Promise<QuestRestrictionTable[]>} by quest and difficulty */
    /**
     * the revive rules of each quest difficulty: the first boot-language QuestDifficultyInfo row of it, IsHardcore from the first
     * boot-language QuestInfo row of its quest
     * @returns {Promise<QuestReviveRuleTable[]>} by quest and difficulty
     */
    async selectQuestReviveRulesAsync() {
        if (this._data.questReviveRules) return this._data.questReviveRules;
        const difficultySql = `
SELECT
    QuestID AS quest_key,
    Difficulty AS difficulty,
    ReviveCount AS revive_count,
    ReviveCooltime AS revive_cooltime,
    UsingCashRevive AS using_cash_revive,
    Feature AS feature
FROM QuestDifficultyInfo
ORDER BY rowid;
`;
        const questSql = `
SELECT
    ID AS quest_key,
    IsHardcore AS is_hardcore,
    Feature AS feature
FROM QuestInfo
ORDER BY rowid;
`;
        const hardcoreByQuest = new Map(this._reader.firstLanguageRows(questSql, row => row.quest_key).map(row => [row.quest_key, String(row.is_hardcore) === "True"]));
        this._data.questReviveRules = this._reader.firstLanguageRows(difficultySql, row => keyOf(row.quest_key, row.difficulty))
            .filter(row => hardcoreByQuest.has(row.quest_key))
            .map(row => ({
                quest_key: row.quest_key, difficulty: row.difficulty, revive_count: row.revive_count, revive_cooltime_seconds: row.revive_cooltime,
                is_cash_revive_on: Number(row.using_cash_revive) === 1, is_hardcore: hardcoreByQuest.get(row.quest_key),
            }))
            .toSorted(byColumns("quest_key", "difficulty"));
        return this._data.questReviveRules;
    }

    async selectQuestRestrictionsAsync() {
        if (this._data.questRestrictions) return this._data.questRestrictions;
        const sql = `
SELECT
    QuestID AS quest_key,
    Difficulty AS difficulty,
    RequireATK AS require_atk,
    RequireDEF AS require_def,
    RequireCritical AS require_critical,
    RequireBalance AS require_balance,
    RequireImmunity AS require_immunity,
    RequireAbsoluteATK AS require_absolute_atk,
    Feature AS feature
FROM QuestRestrictInfo
ORDER BY rowid;
`;
        this._data.questRestrictions = this._reader.firstLanguageRows(sql, row => keyOf(row.quest_key, row.difficulty))
            .map(row => ({
                quest_key: row.quest_key, difficulty: row.difficulty, require_atk: row.require_atk, require_def: row.require_def, require_critical: row.require_critical,
                require_balance: row.require_balance, require_immunity: row.require_immunity, require_absolute_atk: row.require_absolute_atk,
            }))
            .toSorted(byColumns("quest_key", "difficulty"));
        return this._data.questRestrictions;
    }

    /** the first boot-language QuestGoalInfo row of each goal, sort_order = its order among them within the quest @returns {Promise<QuestGoalTable[]>} by quest, in goal order */
    async selectQuestGoalsAsync() {
        if (this._data.questGoals) return this._data.questGoals;
        const sql = `
SELECT
    ID AS goal_id,
    QuestID AS quest_key,
    Relation AS goal_relation,
    Weight AS weight,
    XP AS xp,
    Gold AS gold,
    MaxAP AS max_ap,
    Target AS target,
    Feature AS feature
FROM QuestGoalInfo
ORDER BY rowid;
`;
        const goalCountByQuest = new Map();
        this._data.questGoals = this._reader.firstLanguageRows(sql, row => row.goal_id).map(row => {
            const sortOrder = goalCountByQuest.get(row.quest_key) ?? 0;
            goalCountByQuest.set(row.quest_key, sortOrder + 1);
            return {
                goal_id: row.goal_id, quest_key: row.quest_key, sort_order: sortOrder, goal_relation: row.goal_relation, weight: row.weight, xp: row.xp, gold: row.gold,
                max_ap: row.max_ap, target: row.target,
            };
        }).toSorted(byColumns("quest_key", "sort_order"));
        return this._data.questGoals;
    }

    /** the boot-language SuicideSquadInfo rows @returns {Promise<SuicideSquadQuestTable[]>} by quest */
    async selectSuicideSquadQuestsAsync() {
        if (this._data.suicideSquadQuests) return this._data.suicideSquadQuests;
        const sql = `
SELECT
    QuestID AS quest_key,
    SuicideSquadGroupID AS group_id,
    ClearPoint AS clear_points,
    Feature AS feature
FROM SuicideSquadInfo
ORDER BY rowid;
`;
        this._data.suicideSquadQuests = this._reader.languageRows(sql).map(({ feature, ...row }) => row).toSorted(byColumns("quest_key"));
        return this._data.suicideSquadQuests;
    }

    /**
     * the boot-language StoryLineInfo rows: the storyline and its ClassRestriction ('all', a class key, or another group name)
     * @returns {Promise<{ storyline_key: string, class_restriction: string | null }[]>} by storyline
     */
    async selectStorylinesAsync() {
        if (this._data.storylines) return this._data.storylines;
        const sql = `
SELECT
    StoryLineID AS storyline_key,
    ClassRestriction AS class_restriction,
    Feature AS feature
FROM StoryLineInfo
ORDER BY rowid;
`;
        this._data.storylines = this._reader.languageRows(sql).map(({ feature, ...row }) => row).toSorted(byColumns("storyline_key"));
        return this._data.storylines;
    }

    /** every StoryLineInfo row with its reveal, sync and reward columns @returns {Promise<StorylineInfoTable[]>} by storyline */
    async selectStorylineInfosAsync() {
        if (this._data.storylineInfos) return this._data.storylineInfos;
        const sql = `
SELECT
    StoryLineID AS storyline_key,
    Category AS category,
    AutoReveal AS auto_reveal,
    IsForceSync AS force_sync,
    RewardGold AS reward_gold,
    RewardExp AS reward_exp,
    RewardAp AS reward_ap,
    RewardTitle AS reward_title,
    RewardItem AS reward_item,
    RewardItemCount AS reward_item_count,
    RewardSkill AS reward_skill,
    RewardSkillRank AS reward_skill_rank
FROM StoryLineInfo
ORDER BY rowid;
`;
        this._data.storylineInfos = this._reader.database().prepare(sql).all().map(({ auto_reveal: autoReveal, force_sync: forceSync, reward_item: rewardItem, reward_skill: rewardSkill, ...row }) => ({
            ...row, is_auto_reveal: isDb3True(autoReveal), is_force_sync: isDb3True(forceSync), reward_item: rewardItem === "" ? null : rewardItem, reward_skill: rewardSkill === "" ? null : rewardSkill,
        })).toSorted(byColumns("storyline_key"));
        return this._data.storylineInfos;
    }

    /** every StoryGoalInfo row @returns {Promise<StoryGoalTable[]>} in db3 order (the phase order of each storyline) */
    async selectStoryGoalsAsync() {
        if (this._data.storyGoals) return this._data.storyGoals;
        const sql = `
SELECT
    StoryLine AS storyline_key,
    Phase AS phase,
    "Group" AS goal_group,
    Type AS goal_type,
    Command AS command,
    Arg AS arg
FROM StoryGoalInfo
ORDER BY rowid;
`;
        this._data.storyGoals = this._reader.database().prepare(sql).all();
        return this._data.storyGoals;
    }

    /** the goal and reward of every TodayMissionInfo row @returns {Promise<TodayMissionRewardTable[]>} by mission */
    async selectTodayMissionRewardsAsync() {
        if (this._data.todayMissionRewards) return this._data.todayMissionRewards;
        const sql = `
SELECT
    ID AS mission_id,
    GoalCount AS goal_count,
    RewardItem AS reward_item,
    RewardItemCount AS reward_item_count
FROM TodayMissionInfo
ORDER BY ID;
`;
        this._data.todayMissionRewards = this._reader.database().prepare(sql).all();
        return this._data.todayMissionRewards;
    }

    /** the raw TitleInfo.ClassRestriction of every title ('all' or a class group) @returns {Promise<{ title_id: number, class_restriction: string }[]>} by title */
    async selectTitleClassRestrictionsAsync() {
        if (this._data.titleClassRestrictions) return this._data.titleClassRestrictions;
        const sql = `
SELECT DISTINCT
    ID AS title_id,
    ClassRestriction AS class_restriction
FROM TitleInfo
ORDER BY ID;
`;
        this._data.titleClassRestrictions = this._reader.database().prepare(sql).all();
        return this._data.titleClassRestrictions;
    }

    /** every vending mission group with a boot-language reward row @returns {Promise<VendingMissionTable[]>} by group */
    async selectVendingMissionsAsync() {
        if (this._data.vendingMissions) return this._data.vendingMissions;
        const rewardSql = `
SELECT
    VendingMachineEventID AS vending_event_id,
    MissionGroupID AS mission_group_id,
    Feature AS feature
FROM VendingMachineRewardInfo
WHERE
    MissionGroupID != ''
ORDER BY rowid;
`;
        const sql = `
SELECT
    MissionGroupID AS mission_group_id,
    StartTime AS start_time,
    Period AS period,
    RestrictPeriod AS restrict_period
FROM VendingMachineMissionInfo
GROUP BY MissionGroupID
ORDER BY MissionGroupID;
`;
        const eventByGroup = new Map(this._reader.firstLanguageRows(rewardSql, row => row.mission_group_id).map(row => [row.mission_group_id, row.vending_event_id]));
        this._data.vendingMissions = this._reader.database().prepare(sql).all().filter(row => eventByGroup.has(row.mission_group_id)).map(row => {
            const startedAt = db3TimeMs(row.start_time);
            return {
                mission_group_id: row.mission_group_id, vending_event_id: eventByGroup.get(row.mission_group_id), started_at: startedAt,
                ended_at: startedAt + BigInt(row.period) * MINUTE_MS, restrict_period_seconds: row.restrict_period === "" ? null : row.restrict_period * 60,
            };
        });
        return this._data.vendingMissions;
    }

    /** every BattlePassV2MainInfo row @returns {Promise<BattlePassMainTable[]>} by pass */
    async selectBattlePassMainsAsync() {
        if (this._data.battlePassMains) return this._data.battlePassMains;
        const sql = `
SELECT
    ID AS pass_id,
    StartTime AS start_time,
    EndTime AS end_time,
    LevelMax AS level_max,
    LevelExp AS level_exp
FROM BattlePassV2MainInfo
ORDER BY ID;
`;
        this._data.battlePassMains = this._reader.database().prepare(sql).all()
            .map(row => ({ pass_id: row.pass_id, started_at: db3TimeMs(row.start_time), ended_at: db3TimeMs(row.end_time), level_max: row.level_max, level_exp: row.level_exp }));
        return this._data.battlePassMains;
    }

    /** every BattlePassV2LineInfo row @returns {Promise<BattlePassLineTable[]>} by pass, then by line */
    async selectBattlePassLinesAsync() {
        if (this._data.battlePassLines) return this._data.battlePassLines;
        const sql = `
SELECT
    ID AS pass_id,
    LineID AS line_id,
    LineType AS line_type,
    OpenProductID AS open_product_id
FROM BattlePassV2LineInfo
ORDER BY ID, LineID;
`;
        this._data.battlePassLines = this._reader.database().prepare(sql).all()
            .map(row => ({ pass_id: row.pass_id, line_id: row.line_id, line_type: row.line_type, open_product_id: row.open_product_id === "" ? null : row.open_product_id }));
        return this._data.battlePassLines;
    }

    /** every BattlePassV2LineLevelRewardInfo row of the boot language (first row per pass, line and level) @returns {Promise<BattlePassLineRewardTable[]>} by pass, line, level */
    async selectBattlePassLineRewardsAsync() {
        if (this._data.battlePassLineRewards) return this._data.battlePassLineRewards;
        const sql = `
SELECT
    ID AS pass_id,
    LineID AS line_id,
    Level AS level,
    RewardItemClassEx AS reward_item_key,
    RewardCount AS reward_count,
    Feature AS feature
FROM BattlePassV2LineLevelRewardInfo
ORDER BY ID, LineID, Level, rowid;
`;
        this._data.battlePassLineRewards = this._reader.firstLanguageRows(sql, row => keyOf(row.pass_id, row.line_id, row.level))
            .map(row => ({ pass_id: row.pass_id, line_id: row.line_id, level: row.level, reward_item_key: row.reward_item_key, reward_count: row.reward_count }));
        return this._data.battlePassLineRewards;
    }

    /** every pass's missions, then its boot-language event missions (first row per pass and mission) @returns {Promise<BattlePassGoalTable[]>} by pass, in mission order */
    async selectBattlePassGoalsAsync() {
        if (this._data.battlePassGoals) return this._data.battlePassGoals;
        const missionSql = `
SELECT
    ID AS pass_id,
    MissionID AS mission_id,
    Goal AS goal,
    GoalCount AS goal_count,
    GoalExp AS goal_exp,
    PeriodTimeMinutes AS period_minutes,
    IsAccumulate AS is_accumulate,
    NULL AS restrict_count
FROM BattlePassV2MissionInfo
ORDER BY rowid;
`;
        const eventMissionSql = `
SELECT
    ID AS pass_id,
    MissionID AS mission_id,
    Goal AS goal,
    GoalCount AS goal_count,
    GoalExp AS goal_exp,
    NULL AS period_minutes,
    'False' AS is_accumulate,
    RestrictCount AS restrict_count,
    Feature AS feature
FROM BattlePassV2MissionEventInfo
ORDER BY rowid;
`;
        const missions = [
            ...this._reader.database().prepare(missionSql).all(),
            ...this._reader.firstLanguageRows(eventMissionSql, row => `${row.pass_id}|${row.mission_id}`),
        ];
        const missionCountByPass = new Map();
        this._data.battlePassGoals = missions.map(row => {
            const sortOrder = missionCountByPass.get(row.pass_id) ?? 0;
            missionCountByPass.set(row.pass_id, sortOrder + 1);
            return {
                pass_id: row.pass_id, mission_id: row.mission_id, sort_order: sortOrder, goal: row.goal, goal_count: row.goal_count, goal_exp: row.goal_exp,
                period_minutes: row.period_minutes, is_accumulate: String(row.is_accumulate).toLowerCase() === "true", restrict_count: row.restrict_count,
            };
        }).toSorted(byColumns("pass_id", "sort_order"));
        return this._data.battlePassGoals;
    }

    // the stat columns of CombineCraftPartsInfo
    static COMBINE_PART_STATS = Object.freeze([
        "ATK",
        "ATK_Speed",
        "Critical",
        "Balance",
        "MATK",
        "DEF",
        "Res_Critical",
        "PVP_ATK",
        "PVP_MATK",
        "PVP_DEF",
        "STR",
        "DEX",
        "INT",
        "WILL",
        "LUCK",
        "HP",
        "STAMINA",
        "TOWN_SPEED",
        "ATK_LimitOver",
        "DamageReflect",
    ]);

    /** the first boot-language CombineCraftPartsInfo row of each part @returns {Promise<CombinePartTable[]>} by part */
    async selectCombinePartsAsync() {
        if (this._data.combineParts) return this._data.combineParts;
        const sql = `
SELECT
    ItemClass AS item_class_key,
    ATK,
    ATK_Speed,
    Critical,
    Balance,
    MATK,
    DEF,
    Res_Critical,
    PVP_ATK,
    PVP_MATK,
    PVP_DEF,
    STR,
    DEX,
    INT,
    WILL,
    LUCK,
    HP,
    STAMINA,
    TOWN_SPEED,
    ATK_LimitOver,
    DamageReflect,
    Feature AS feature
FROM CombineCraftPartsInfo
ORDER BY rowid;
`;
        this._data.combineParts = this._reader.firstLanguageRows(sql, row => row.item_class_key)
            .map(row => ({ item_class_key: row.item_class_key, stats: Object.fromEntries(Db3Repo.COMBINE_PART_STATS.map(stat => [stat, row[stat]])) }))
            .toSorted(byColumns("item_class_key"));
        return this._data.combineParts;
    }

    /** the boot-language PetStatusBalanceInfo rows @returns {Promise<PetLevelTable[]>} by stat type and level */
    async selectPetLevelsAsync() {
        if (this._data.petLevels) return this._data.petLevels;
        const sql = `
SELECT
    StatType AS stat_type,
    Level AS pet_level,
    RequiredExp AS required_exp,
    MaxExp AS max_exp,
    HP AS hp,
    ResDamage AS res_damage,
    HPRecovery AS hp_recovery,
    DefBreak AS def_break,
    AtkBalance AS atk_balance,
    Atk AS atk,
    Def AS def,
    Critical AS critical,
    ResCritical AS res_critical,
    Feature AS feature
FROM PetStatusBalanceInfo
ORDER BY rowid;
`;
        this._data.petLevels = this._reader.firstLanguageRows(sql, row => keyOf(row.stat_type, row.pet_level))
            .map(({ feature, ...row }) => row).toSorted(byColumns("stat_type", "pet_level"));
        return this._data.petLevels;
    }

    // TitleStatInfo.Stat -> TitleTable column (db3 has no other stats)
    static TITLE_BONUS_COLUMNS = Object.freeze({ STR: "bonus_str", DEX: "bonus_dex", INT: "bonus_int", WILL: "bonus_will", HP: "bonus_hp", ATK: "bonus_atk",
        MATK: "bonus_matk", Balance: "bonus_balance", Critical: "bonus_critical" });

    /**
     * every TitleInfo row whose Feature is on for zhTW (FeatureExpressionRule.filterOf) and whose Description is not excluded
     * (#EXCLUDED_TITLE_DESCRIPTIONS), with its goal and its summed stat bonuses
     * @returns {Promise<TitleTable[]>} by title
     */
    async selectTitlesAsync() {
        if (this._data.titles) return this._data.titles;
        const goalSql = `
SELECT
    ID AS goal_id,
    TitleID AS title_id,
    Target AS target,
    TargetCount AS target_count
FROM TitleGoalInfo;
`;
        const statSql = `
SELECT
    TitleID AS title_id,
    Stat AS stat,
    Amount AS amount
FROM TitleStatInfo;
`;
        const maskSql = `
SELECT
    ID AS group_id,
    CharacterRestriction AS mask
FROM CharacterRestrictionInfo;
`;
        const sql = `
SELECT
    ID AS title_id,
    Description AS description,
    RequiredLevel AS required_level,
    HideUntil AS hide_until,
    ClassRestriction AS class_restriction,
    AllowShare AS allow_share,
    ExcludeStatRank AS exclude_stat_rank,
    Feature AS feature
FROM TitleInfo
ORDER BY rowid;
`;
        const db3 = this._reader.database();
        const maskByGroup = new Map(db3.prepare(maskSql).all().map(row => [row.group_id, row.mask]));
        const goalByTitle = new Map(db3.prepare(goalSql).all().map(row => [row.title_id, row]));
        const bonusesByTitle = new Map();
        for (const row of db3.prepare(statSql).all()) {
            const column = Db3Repo.TITLE_BONUS_COLUMNS[row.stat];
            if (column === undefined) throw new Error(`TitleStatInfo stat ${row.stat} has no title column`);
            const bonuses = bonusesByTitle.get(row.title_id) ?? {};
            bonuses[column] = (bonuses[column] ?? 0) + row.amount;
            bonusesByTitle.set(row.title_id, bonuses);
        }
        const noBonus = Object.fromEntries(Object.values(Db3Repo.TITLE_BONUS_COLUMNS).map(column => [column, 0]));
        const isFeatureOn = FeatureExpressionRule.filterOf(Db3Repo.TITLE_FEATURE_MARK, {
            features: new Map(this._reader.selectFeatures().map(row => [row.feature, row.is_on])), excludedMarks: Db3Repo.TITLE_EXCLUDED_MARKS,
        });
        const rowById = new Map();
        for (const row of db3.prepare(sql).all()) if (isFeatureOn(row.feature) && !Db3Repo.#EXCLUDED_TITLE_DESCRIPTIONS.has(row.description) && !rowById.has(row.title_id)) rowById.set(row.title_id, row);
        this._data.titles = [...rowById.values()].map(row => {
            const goal = goalByTitle.get(row.title_id);
            return {
                title_id: row.title_id, required_level: row.required_level, hide_until: row.hide_until ?? 0, class_mask: maskByGroup.get(row.class_restriction) ?? 0, is_shared: isDb3True(row.allow_share), is_excluded_from_stat_rank: isDb3True(row.exclude_stat_rank),
                goal_id: goal?.goal_id ?? null, goal_target_pattern: goal?.target ?? null, goal_target_count: goal?.target_count ?? null,
                ...noBonus, ...bonusesByTitle.get(row.title_id),
            };
        }).toSorted(byColumns("title_id"));
        return this._data.titles;
    }

    /** every LevelUpExpInfo row, the ones that are not boot-language disabled @returns {Promise<LevelExpTable[]>} by level */
    async selectLevelExpsAsync() {
        if (this._data.levelExps) return this._data.levelExps;
        const sql = `
SELECT
    Level AS char_level,
    RequiredExp AS required_exp,
    Feature AS feature
FROM LevelUpExpInfo
ORDER BY rowid;
`;
        const isLanguageRow = this._reader.isLanguageRow();
        this._data.levelExps = this._reader.database().prepare(sql).all()
            .map(row => ({ char_level: row.char_level, required_exp: BigInt(row.required_exp), is_disabled: !isLanguageRow(row.feature) }))
            .toSorted(byColumns("char_level"));
        return this._data.levelExps;
    }

    /** the first boot-language EnchantInfo row of each enchant whose EnchantGroup has an EnchantGroupInfo level (the group's last row) @returns {Promise<EnchantTable[]>} by enchant */
    async selectEnchantsAsync() {
        if (this._data.enchants) return this._data.enchants;
        const levelSql = `
SELECT
    EnchantGroup AS enchant_group,
    EnchantLevel AS enchant_level,
    IsPrefix AS is_prefix
FROM EnchantGroupInfo;
`;
        const sql = `
SELECT
    EnchantClass AS enchant_key,
    EnchantGroup AS enchant_group,
    Feature AS feature
FROM EnchantInfo
ORDER BY rowid;
`;
        const groupRows = this._reader.database().prepare(levelSql).all();
        const levelByGroup = new Map(groupRows.map(row => [row.enchant_group, row.enchant_level]));
        const isPrefixByGroup = new Map(groupRows.map(row => [row.enchant_group, isDb3True(row.is_prefix)]));
        this._data.enchants = this._reader.firstLanguageRows(sql, row => row.enchant_key).filter(row => levelByGroup.has(row.enchant_group))
            .map(row => ({ enchant_key: row.enchant_key, enchant_level: levelByGroup.get(row.enchant_group), is_prefix: isPrefixByGroup.get(row.enchant_group) }))
            .toSorted(byColumns("enchant_key"));
        return this._data.enchants;
    }

    /** every FeatureMatrix feature, on when the boot language's column has a value @returns {Promise<FeatureTable[]>} */
    /** the guild farm crops: GuildFarmCropInfo @returns {Promise<GuildFarmCropTable[]>} by crop id */
    async selectGuildFarmCropsAsync() {
        if (this._data.guildFarmCrops) return this._data.guildFarmCrops;
        const sql = `
SELECT
    CropID AS crop_id,
    ItemClass AS item_class,
    MaxCropHP AS max_crop_hp,
    MaxGrowthTime AS growth_seconds
FROM GuildFarmCropInfo
ORDER BY CropID;
`;
        this._data.guildFarmCrops = this._reader.database().prepare(sql).all();
        return this._data.guildFarmCrops;
    }

    /** the guild farm watering items: GuildFarmHelpInfo @returns {Promise<GuildFarmHelpTable[]>} in db3 order */
    async selectGuildFarmHelpsAsync() {
        if (this._data.guildFarmHelps) return this._data.guildFarmHelps;
        const sql = `
SELECT
    ItemClass AS item_class,
    GrowthHelpTime AS growth_help_seconds
FROM GuildFarmHelpInfo
ORDER BY rowid;
`;
        this._data.guildFarmHelps = this._reader.database().prepare(sql).all();
        return this._data.guildFarmHelps;
    }

    async selectFeaturesAsync() {
        return this._reader.selectFeatures();
    }

    /**
     * the boot-language enhance recipes: EnhanceInfo (equipment, 2 materials, no AP) and EnhanceAccessoryInfo (accessories, 3
     * materials, AP); a material of quantity 0 is left out
     * @returns {Promise<EnhanceRecipeTable[]>} by type and level
     */
    async selectEnhanceRecipesAsync() {
        if (this._data.enhanceRecipes) return this._data.enhanceRecipes;
        const equipmentSql = `
SELECT
    EnhanceType AS enhance_type_key,
    EnhanceLevel AS enhance_level,
    MaterialClass1 AS material_class_1, MaterialNum1 AS material_num_1,
    MaterialClass2 AS material_class_2, MaterialNum2 AS material_num_2,
    NULL AS material_class_3, 0 AS material_num_3,
    Gold AS gold,
    0 AS ap,
    OnFailBonusType AS fail_bonus_type,
    Feature AS feature
FROM EnhanceInfo
ORDER BY rowid;
`;
        const accessorySql = `
SELECT
    EnhanceType AS enhance_type_key,
    EnhanceLevel AS enhance_level,
    MaterialClass1 AS material_class_1, MaterialNum1 AS material_num_1,
    MaterialClass2 AS material_class_2, MaterialNum2 AS material_num_2,
    MaterialClass3 AS material_class_3, MaterialNum3 AS material_num_3,
    Gold AS gold,
    Ap AS ap,
    OnFailBonusType AS fail_bonus_type,
    Feature AS feature
FROM EnhanceAccessoryInfo
ORDER BY rowid;
`;
        const recipeOf = isAccessory => row => ({
            enhance_type_key: row.enhance_type_key,
            enhance_level: row.enhance_level,
            is_accessory: isAccessory,
            materials: [1, 2, 3].map(n => ({ item_class_key: row[`material_class_${n}`], quantity: row[`material_num_${n}`] ?? 0 }))
                .filter(material => material.item_class_key && material.quantity > 0),
            gold: row.gold ?? 0,
            ap: row.ap ?? 0,
            fail_bonus_type: row.fail_bonus_type || null,
        });
        this._data.enhanceRecipes = [
            ...this._reader.languageRows(equipmentSql).map(recipeOf(false)),
            ...this._reader.languageRows(accessorySql).map(recipeOf(true)),
        ].toSorted(byColumns("enhance_type_key", "enhance_level"));
        return this._data.enhanceRecipes;
    }

    /** the boot-language ReplaceableMaterialInfo rows: a material class and a class that may stand in for it @returns {Promise<ReplaceableMaterialTable[]>} */
    async selectReplaceableMaterialsAsync() {
        if (this._data.replaceableMaterials) return this._data.replaceableMaterials;
        const sql = `
SELECT
    ItemClass AS item_class_key,
    ReplaceableItemClass AS replaceable_item_class_key,
    Feature AS feature
FROM ReplaceableMaterialInfo
ORDER BY rowid;
`;
        this._data.replaceableMaterials = this._reader.languageRows(sql).map(row => ({ item_class_key: row.item_class_key, replaceable_item_class_key: row.replaceable_item_class_key }));
        return this._data.replaceableMaterials;
    }

    /** the rows of each EnhanceFailureBonusInfo bonus type @returns {Promise<Map<string, number>>} bonus type -> rows */
    async selectEnhanceFailureBonusCountsAsync() {
        if (this._data.enhanceFailureBonusCounts) return this._data.enhanceFailureBonusCounts;
        const sql = `
SELECT
    BonusType AS bonus_type,
    COUNT(*) AS rows_count
FROM EnhanceFailureBonusInfo
GROUP BY BonusType;
`;
        this._data.enhanceFailureBonusCounts = new Map(this._reader.database().prepare(sql).all().map(row => [row.bonus_type, row.rows_count]));
        return this._data.enhanceFailureBonusCounts;
    }

    /** the enhance types of accessories @returns {Promise<GmAccessoryEnhanceTypeTable[]>} */
    async selectAccessoryEnhanceTypesAsync() {
        if (this._data.accessoryEnhanceTypes) return this._data.accessoryEnhanceTypes;
        const sql = `
SELECT DISTINCT
    EnhanceType AS enhance_type
FROM EnhanceAccessoryInfo;
`;
        this._data.accessoryEnhanceTypes = this._reader.database().prepare(sql).all();
        return this._data.accessoryEnhanceTypes;
    }

    /** the item classes whose ItemClassInfo TradeCategory is MATERIAL @returns {Promise<Set<string>>} */
    async selectMaterialItemClassesAsync() {
        if (this._data.materialItemClasses) return this._data.materialItemClasses;
        const sql = `
SELECT
    ItemClass AS item_class_key
FROM ItemClassInfo
WHERE TradeCategory = 'MATERIAL'
ORDER BY ItemClass, rowid;
`;
        this._data.materialItemClasses = new Set(this._reader.firstLanguageRows(sql, row => row.item_class_key).map(row => row.item_class_key));
        return this._data.materialItemClasses;
    }

    /** EquipItemInfo, in db3 order; unfiltered, so a look default (costume_type) does not follow the boot language
     *  @returns {Promise<GmEquipItemInfoTable[]>} */
    async selectEquipItemInfosAsync() {
        if (this._data.equipItemInfos) return this._data.equipItemInfos;
        const sql = `
SELECT
    ItemClass AS item_class,
    MaxDurability AS max_durability,
    CostumeType AS costume_type,
    EnhanceType AS enhance_type,
    Dyeable AS dyeable,
    UseExColor AS use_ex_color,
    Feature AS feature
FROM EquipItemInfo
ORDER BY rowid;
`;
        this._data.equipItemInfos = this._reader.database().prepare(sql).all();
        return this._data.equipItemInfos;
    }

    /** EquipItemInfo rows by ItemClass, in db3 order @returns {Promise<Map<string, object[]>>} */
    async selectEquipItemInfosByClassAsync() {
        if (this._data.equipItemInfosByClass) return this._data.equipItemInfosByClass;
        this._data.equipItemInfosByClass = Map.groupBy(await this.selectEquipItemInfosAsync(), row => row.item_class);
        return this._data.equipItemInfosByClass;
    }

    /** the first CustomizeDefaultInfo row of each ItemClass @returns {Promise<Map<string, object>>} */
    async selectBaseLookColorByClassAsync() {
        if (this._data.baseLookColorByClass) return this._data.baseLookColorByClass;
        const byKey = new Map();
        for (const row of await this.selectBaseLookColorsAsync()) if (!byKey.has(row.item_class_key)) byKey.set(row.item_class_key, row);
        this._data.baseLookColorByClass = byKey;
        return byKey;
    }

    /** the first DyeableParts row of each ItemClass @returns {Promise<Map<string, DyeablePartsTable>>} */
    async selectDyeablePartByClassAsync() {
        if (this._data.dyeablePartByClass) return this._data.dyeablePartByClass;
        const byKey = new Map();
        for (const row of await this.selectDyeablePartsAsync()) if (!byKey.has(row.item_class)) byKey.set(row.item_class, row);
        this._data.dyeablePartByClass = byKey;
        return byKey;
    }

    /** CustomizeDefaultInfo, in db3 order @returns {Promise<GmCustomizeDefaultInfoTable[]>} */
    async selectCustomizeDefaultInfosAsync() {
        if (this._data.customizeDefaultInfos) return this._data.customizeDefaultInfos;
        const sql = `
SELECT
    ItemClass AS item_class,
    Color1 AS color1,
    Color2 AS color2,
    Color3 AS color3,
    Color4 AS color4,
    Color5 AS color5,
    X AS x,
    Y AS y,
    Rotation AS rotation,
    Scale AS scale,
    Surface AS surface,
    Clip AS clip,
    Blend AS blend,
    Feature AS feature
FROM CustomizeDefaultInfo
ORDER BY rowid;
`;
        this._data.customizeDefaultInfos = this._reader.languageRows(sql);
        return this._data.customizeDefaultInfos;
    }

    /**
     * every EventNotifyV2Info row of the boot nation (NationFeature on for the boot language; rows without one left out): an event notice
     * with its hit mark, dates (null end = open-ended) and continuous display
     * @returns {Promise<EventNotifyTable[]>} by event
     */
    async selectEventNotifiesAsync() {
        if (this._data.eventNotifies) return this._data.eventNotifies;
        const sql = `
SELECT
    EventID AS event_id,
    IsHitMark AS is_hit_mark,
    DateFrom AS date_from,
    DateEnd AS date_end,
    IsContinuousDisplay AS is_continuous_display,
    NationFeature AS feature
FROM EventNotifyV2Info
WHERE
    NationFeature IS NOT NULL
ORDER BY EventID, rowid;
`;
        this._data.eventNotifies = this._reader.firstLanguageRows(sql, row => row.event_id).map(row => ({
            event_id: row.event_id, is_hit_mark: isDb3True(row.is_hit_mark), date_from: db3TimeMs(row.date_from), date_end: row.date_end === null ? null : db3TimeMs(row.date_end),
            is_continuous_display: isDb3True(row.is_continuous_display),
        }));
        return this._data.eventNotifies;
    }

    /**
     * every EventNotifyV2ItemInfo row of an event of the boot nation (selectEventNotifiesAsync), with its event's dates: the item slot's class,
     * limit (LimitType, LimitCount, ResetCountPeriodTime hours, null = no reset period)
     * @returns {Promise<EventNotifyItemTable[]>} by event item
     */
    async selectEventNotifyItemsAsync() {
        if (this._data.eventNotifyItems) return this._data.eventNotifyItems;
        const sql = `
SELECT
    EventID AS event_id,
    EventItemID AS event_item_id,
    ItemClass AS item_class_key,
    LimitType AS limit_type,
    LimitCount AS limit_count,
    ResetCountPeriodTime AS reset_period_hours
FROM EventNotifyV2ItemInfo
ORDER BY EventItemID, rowid;
`;
        const notifyById = new Map((await this.selectEventNotifiesAsync()).map(notify => [notify.event_id, notify]));
        const seen = new Set();
        this._data.eventNotifyItems = this._reader.database().prepare(sql).all()
            .filter(row => notifyById.has(row.event_id) && !seen.has(row.event_item_id) && seen.add(row.event_item_id))
            .map(row => ({
                event_id: row.event_id, event_item_id: row.event_item_id, item_class_key: row.item_class_key, limit_type: row.limit_type, limit_count: row.limit_count,
                reset_period_hours: row.reset_period_hours, date_from: notifyById.get(row.event_id).date_from, date_end: notifyById.get(row.event_id).date_end,
            }));
        return this._data.eventNotifyItems;
    }

    /**
     * the HOME VVIP inner of every class: the first boot-language ItemClassInfo row of each item class ending _inner_kokr_homevip_kr, with
     * the class it is restricted to (ClassRestriction)
     * @returns {Promise<{ item_class_key: string, class_restriction: string }[]>} by item class
     */
    async selectVvipInnersAsync() {
        if (this._data.vvipInners) return this._data.vvipInners;
        const sql = `
SELECT
    ItemClass AS item_class_key,
    ClassRestriction AS class_restriction,
    Feature AS feature
FROM ItemClassInfo
WHERE
    ItemClass LIKE '%\\_inner\\_kokr\\_homevip\\_kr' ESCAPE '\\'
ORDER BY ItemClass, rowid;
`;
        this._data.vvipInners = this._reader.firstLanguageRows(sql, row => row.item_class_key)
            .map(row => ({ item_class_key: row.item_class_key, class_restriction: row.class_restriction }));
        return this._data.vvipInners;
    }

    /** ItemClassInfo, in db3 order @returns {Promise<GmItemClassInfoTable[]>} */
    async selectItemClassInfosAsync() {
        if (this._data.itemClassInfos) return this._data.itemClassInfos;
        const sql = `
SELECT
    ItemClass AS item_class,
    Category AS category,
    Storage AS storage,
    MaxStack AS max_stack,
    Feature AS feature
FROM ItemClassInfo
ORDER BY rowid;
`;
        this._data.itemClassInfos = this._reader.languageRows(sql);
        return this._data.itemClassInfos;
    }

    /**
     * what each box item gives, by its class: V1 (RandomItem_Client + RandomItemRecipe_Client, AVATAR_PACKAGE boxes only: every
     * row, count 1), else V2 (RandomItemV2_Client + RandomItemV2Recipe_Client: RecipeType, Count, Cond_Character, CharacterBind,
     * ExpireByMin; a "#name" row = recipe name nested), else a select package (SelectPackageRecipe: the ItemNo choices). Rows of the
     * boot language, in db3 order
     * @returns {Promise<Map<string, PackageContentsTable>>}
     */
    async selectPackageContentsAsync() {
        if (this._data.packageContents) return this._data.packageContents;
        const v1BoxSql = `
SELECT
    ItemClass AS item_class,
    RandomItemID AS random_item_id,
    Feature AS feature
FROM RandomItem_Client
ORDER BY rowid;
`;
        const v1RecipeSql = `
SELECT
    RandomItemID AS random_item_id,
    NULL AS item_no,
    ItemClass AS item_key,
    ${Db3Repo.V1_ROW_COUNT} AS quantity,
    ${GainedItems.RECIPE_TYPE.FIXED} AS recipe_type,
    NULL AS class_condition,
    Color1 AS color1, Color2 AS color2, Color3 AS color3, Color4 AS color4, Color5 AS color5, Color6 AS color6,
    NULL AS character_bind,
    NULL AS expire_minutes,
    NULL AS expire_seconds,
    Feature AS feature
FROM RandomItemRecipe_Client
ORDER BY rowid;
`;
        const v2BoxSql = `
SELECT
    ItemClass AS item_class,
    RandomItemID AS random_item_id,
    Feature AS feature
FROM RandomItemV2_Client
ORDER BY rowid;
`;
        const selectSql = `
SELECT
    PackageItemID AS item_class,
    ItemNo AS item_no,
    ItemClass AS item_key,
    Count AS quantity,
    ${GainedItems.RECIPE_TYPE.FIXED} AS recipe_type,
    ClassRestriction AS class_condition,
    Color1 AS color1, Color2 AS color2, Color3 AS color3, Color4 AS color4, Color5 AS color5, Color6 AS color6,
    CharacterBind AS character_bind,
    NULL AS expire_minutes,
    ExpireBySec AS expire_seconds,
    Cond_Feature AS feature
FROM SelectPackageRecipe
ORDER BY rowid;
`;
        const { FIXED, SELECT } = Db3Repo.PACKAGE_KIND;
        const packageClasses = new Set((await this.selectItemClassesAsync()).filter(row => row.category === Db3Repo.PACKAGE_CATEGORY).map(row => row.item_class_key));
        const maskOf = this._classMaskOf();
        const v2Rows = this._v2RecipeRowsOf(maskOf);
        const contents = new Map();
        const v1Rows = groupedBy(this._reader.languageRows(v1RecipeSql), row => String(row.random_item_id));
        for (const box of this._reader.firstLanguageRows(v1BoxSql, row => row.item_class)) {
            const rows = v1Rows.get(String(box.random_item_id));
            if (!packageClasses.has(box.item_class) || rows === undefined) continue;
            contents.set(box.item_class, { item_class: box.item_class, kind: FIXED, rows: rows.map(row => recipeRowOf(row, maskOf)) });
        }
        for (const box of this._reader.firstLanguageRows(v2BoxSql, row => row.item_class)) {
            if (contents.has(box.item_class)) continue;
            const rows = v2Rows(String(box.random_item_id), new Set());
            if (rows.length > 0) contents.set(box.item_class, { item_class: box.item_class, kind: FIXED, rows });
        }
        for (const [itemClass, rows] of groupedBy(this._reader.languageRows(selectSql), row => row.item_class)) {
            if (contents.has(itemClass)) continue;
            contents.set(itemClass, { item_class: itemClass, kind: SELECT, rows: rows.map(row => recipeRowOf(row, maskOf)) });
        }
        this._data.packageContents = contents;
        return this._data.packageContents;
    }

    /**
     * the boot-language QuickBulkRandomItemInfo boxes with their QuickBulkRandomItemRecipeInfo_Client rows (ItemClassEx, Count,
     * RecipeType, Color1..6), by box class
     * @returns {Promise<Map<string, QuickBulkBoxTable>>}
     */
    async selectQuickBulkBoxesAsync() {
        if (this._data.quickBulkBoxes) return this._data.quickBulkBoxes;
        const boxSql = `
SELECT
    ItemClass AS item_class,
    RandomItemID AS random_item_id,
    MaxUseCount AS max_use_count,
    Feature AS feature
FROM QuickBulkRandomItemInfo
ORDER BY rowid;
`;
        const recipeSql = `
SELECT
    RandomItemID AS random_item_id,
    NULL AS item_no,
    ItemClassEx AS item_key,
    Count AS quantity,
    RecipeType AS recipe_type,
    NULL AS class_condition,
    Color1 AS color1, Color2 AS color2, Color3 AS color3, Color4 AS color4, Color5 AS color5, Color6 AS color6,
    NULL AS character_bind,
    NULL AS expire_minutes,
    NULL AS expire_seconds,
    Feature AS feature
FROM QuickBulkRandomItemRecipeInfo_Client
ORDER BY rowid;
`;
        const maskOf = this._classMaskOf();
        const recipes = groupedBy(this._reader.languageRows(recipeSql), row => row.random_item_id);
        const boxes = new Map();
        for (const box of this._reader.firstLanguageRows(boxSql, row => row.item_class)) {
            const rows = (recipes.get(box.random_item_id) ?? []).map(row => recipeRowOf(row, maskOf));
            boxes.set(box.item_class, { item_class: box.item_class, random_item_id: box.random_item_id, max_use_count: box.max_use_count, rows });
        }
        this._data.quickBulkBoxes = boxes;
        return this._data.quickBulkBoxes;
    }

    /**
     * the boot-language SelectGacha vouchers with the SelectGachaRecipe_Client rows of their main group (Group
     * SELECT_GACHA_MAIN_GROUP), every row a pick row; by voucher class
     * @returns {Promise<Map<string, SelectGachaTable>>}
     */
    async selectSelectGachasAsync() {
        if (this._data.selectGachas) return this._data.selectGachas;
        const gachaSql = `
SELECT
    ItemClass AS item_class,
    SelectGachaID AS select_gacha_id,
    MovieClip AS movie_clip,
    Feature AS feature
FROM SelectGacha
ORDER BY rowid;
`;
        const recipeSql = `
SELECT
    SelectGachaID AS select_gacha_id,
    "Group" AS group_no,
    "Order" AS item_no,
    ProductID AS product_id,
    ParentID AS parent_id,
    ItemClass AS item_key,
    Count AS quantity,
    ${GainedItems.RECIPE_TYPE.PICK} AS recipe_type,
    Color1 AS color1, Color2 AS color2, Color3 AS color3, Color4 AS color4, Color5 AS color5, Color6 AS color6,
    ClassRestriction AS class_condition,
    CharacterBind AS character_bind,
    ExpireByMin AS expire_minutes,
    NULL AS expire_seconds,
    Cond_Feature AS feature
FROM SelectGachaRecipe_Client
ORDER BY rowid;
`;
        const maskOf = this._classMaskOf();
        const mainRows = this._reader.languageRows(recipeSql).filter(row => row.group_no === Db3Repo.SELECT_GACHA_MAIN_GROUP);
        const recipes = groupedBy(mainRows, row => row.select_gacha_id);
        const gachas = new Map();
        for (const gacha of this._reader.firstLanguageRows(gachaSql, row => row.item_class)) {
            const recipeRows = recipes.get(gacha.select_gacha_id) ?? [];
            const choices = recipeRows.filter(row => row.parent_id === null).flatMap(product => {
                const alternative = recipeRows.find(row => row.parent_id === product.product_id);
                return alternative === undefined ? [] : [{ product: recipeRowOf(product, maskOf), alternative: recipeRowOf(alternative, maskOf) }];
            });
            gachas.set(gacha.item_class, { item_class: gacha.item_class, select_gacha_id: gacha.select_gacha_id, movie_clip: gacha.movie_clip, choices });
        }
        this._data.selectGachas = gachas;
        return this._data.selectGachas;
    }

    // CharacterRestrictionInfo.ID -> its CharacterRestriction mask; no condition = null (any class), a condition no row names = NO_CLASS_MASK
    _classMaskOf() {
        const sql = `
SELECT
    ID AS id,
    CharacterRestriction AS mask
FROM CharacterRestrictionInfo;
`;
        const maskById = new Map(this._reader.database().prepare(sql).all().map(row => [row.id, BigInt(row.mask)]));
        return condition => (condition === null || condition === "" ? null : maskById.get(condition) ?? Db3Repo.NO_CLASS_MASK);
    }

    // the boot-language RandomItemV2Recipe_Client rows of a recipe name, "#name" rows nested (a name already being resolved = nothing)
    _v2RecipeRowsOf(maskOf) {
        const sql = `
SELECT
    RecipeClassName AS recipe_name,
    NULL AS item_no,
    ItemClass AS item_key,
    Count AS quantity,
    RecipeType AS recipe_type,
    Color1 AS color1, Color2 AS color2, Color3 AS color3, Color4 AS color4, Color5 AS color5, Color6 AS color6,
    CharacterBind AS character_bind,
    ExpireByMin AS expire_minutes,
    NULL AS expire_seconds,
    Cond_Character AS class_condition,
    Feature AS feature
FROM RandomItemV2Recipe_Client
ORDER BY rowid;
`;
        const recipes = groupedBy(this._reader.languageRows(sql), row => row.recipe_name);
        const rowsOf = (name, open) => {
            if (open.has(name)) return [];
            const inside = new Set([...open, name]);
            return (recipes.get(name) ?? []).map(row => {
                const recipeRow = recipeRowOf(row, maskOf);
                if (!row.item_key.startsWith(Db3Repo.NESTED_RECIPE_MARK)) return recipeRow;
                return { ...recipeRow, nested: rowsOf(row.item_key.slice(Db3Repo.NESTED_RECIPE_MARK.length), inside) };
            });
        };
        return rowsOf;
    }
}

// rows grouped by key, each group in row order
function groupedBy(rows, keyOf) {
    const groups = new Map();
    for (const row of rows) {
        const key = keyOf(row);
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(row);
    }
    return groups;
}

// a recipe row as PackageRecipeRowTable: colours null when every Color column is null (a null column of a coloured row =
// NO_RECIPE_COLOUR), an expiry of 0 or none = null, a RecipeType that is no number = null (no recipe type gives it)
function recipeRowOf(row, maskOf) {
    const colours = Db3Repo.SHOP_COLOR_COLUMNS.map(column => row[column]);
    const positive = value => (typeof value === "number" && value > 0 ? value : null);
    return {
        item_no: row.item_no,
        item_key: row.item_key,
        quantity: row.quantity,
        recipe_type: typeof row.recipe_type === "number" ? row.recipe_type : null,
        class_mask: maskOf(row.class_condition),
        colours: colours.every(colour => colour === null) ? null : colours.map(colour => (colour ?? Db3Repo.NO_RECIPE_COLOUR) >>> 0),
        expire_minutes: positive(row.expire_minutes),
        expire_seconds: positive(row.expire_seconds),
        is_bound: isDb3True(row.character_bind),
        nested: null,
    };
}
