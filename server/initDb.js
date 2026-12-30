import fs from "node:fs";
import path from "node:path";
import url from "node:url";
import { Db } from "./src/Repos/Db/Db.js";
import { buildDb3Async } from "./db3.js";
import { Db3Repo } from "./src/Repos/Db3/Db3Repo.js";
import { Program } from "./src/Program.js";
import { GmHandler } from "./src/Handlers/GmHandler.js";
import { UserRepo } from "./src/Repos/User/UserRepo.js";
import { CharRepo } from "./src/Repos/Char/CharRepo.js";
import { ItemRepo } from "./src/Repos/Item/ItemRepo.js";
import { CharHandler } from "./src/Handlers/CharHandler.js";
import { CharacterRows } from "./src/Models/Char/CharacterRows.js";

const root = path.resolve(path.dirname(url.fileURLToPath(import.meta.url)));


// the scan order of the battle playbook files: digit runs compare by number, so 1, 2, ..., 9, 10, 11
const byNumberSize = (a, b) => {
    let i = 0;
    let j = 0;
    const digit = char => char >= "0" && char <= "9";
    while (i < a.length && j < b.length) {
        if (digit(a[i]) && digit(b[j])) {
            let p = i;
            while (p < a.length && digit(a[p])) p += 1;
            let q = j;
            while (q < b.length && digit(b[q])) q += 1;
            const order = Number(a.slice(i, p)) - Number(b.slice(j, q));
            if (order !== 0) return order;
            i = p;
            j = q;
            continue;
        }
        if (a[i] !== b[j]) return a[i] < b[j] ? -1 : 1;
        i += 1;
        j += 1;
    }
    return a.length - b.length;
};

const readSql = file => fs.readFileSync(path.join(root, "sql", file), "utf8");

// every sequence of a public column (identity or serial), with its table and column
const OWNED_SEQUENCES_SQL = `
SELECT
    seq.relname AS sequence_name,
    tbl.relname AS table_name,
    col.attname AS column_name
FROM pg_class seq
JOIN pg_namespace ns ON ns.oid = seq.relnamespace
JOIN pg_depend dep ON dep.objid = seq.oid AND dep.classid = 'pg_class'::regclass AND dep.refclassid = 'pg_class'::regclass
JOIN pg_class tbl ON tbl.oid = dep.refobjid
JOIN pg_attribute col ON col.attrelid = tbl.oid AND col.attnum = dep.refobjsubid
WHERE
    seq.relkind = 'S'
    AND ns.nspname = 'public'
ORDER BY seq.relname;
`;

// the gap after account 1: the dev rows (their explicit ids and the ids their chars generate) stay apart from account 1's ids
const SEQUENCE_GAP_AFTER_IT_ACCOUNT = 10000;
// the gap after the whole seed: the ids a server generates stay apart from the seed's
const SEQUENCE_GAP_ABOVE_SEED = 100000;
// the dev accounts' chars (dev_0_init_accounts.sql holds the accounts, dev_1_give_char_items.sql their items), created as a char
// created in game is, each at its own id
const DEV_CHARACTERS = Object.freeze([
    Object.freeze({ charId: 576460752303423490n, userId: 2, charName: "Calia", classId: 26, createdAt: 1767225600000n }),
    Object.freeze({ charId: 576460752303424389n, userId: 901, charName: "Daoeepe", classId: 25, createdAt: 1739297793000n }),
    Object.freeze({ charId: 576460752303424390n, userId: 902, charName: "馬利修", classId: 12, createdAt: 1718967297000n }),
    Object.freeze({ charId: 576460752303424391n, userId: 903, charName: "塵星語", classId: 2, createdAt: 1440829953000n }),
    Object.freeze({ charId: 576460752303424392n, userId: 904, charName: "MikoCatTWT", classId: 19, createdAt: 1642505217000n }),
    Object.freeze({ charId: 576460752303424393n, userId: 905, charName: "卡咪莎", classId: 8, createdAt: 1672898817000n }),
    Object.freeze({ charId: 576460752303424395n, userId: 906, charName: "淚珠", classId: 24, createdAt: 1787478017000n }),
]);

// the UIInfo document each dev account starts with (a new account in game has none until its client uploads one)
const DEV_UI_LAYOUT = `<UIInfo>
  <ScreenWidth>1920</ScreenWidth>
  <ScreenHeight>1080</ScreenHeight>
  <UIScale>0</UIScale>
  <MovableUIPos>
    <Element name="MaterialsPopUpDialog" x="779" y="304" />
    <Element name="BraceletCombinationDialog" x="10" y="9" />
    <Element name="DressRoomDyeSlotDialog" x="742" y="55" />
    <Element name="InventoryDialog_V2" x="1304" y="75" />
    <Element name="ChangeAvatarDialog" x="672" y="85" />
    <Element name="PartsUpgradeDialog" x="10" y="50" />
    <Element name="EqualQuestDialog_LevelRank" x="793" y="271" />
    <Element name="KillCountGauge" x="925" y="790" />
    <Element name="CharacterNameExtractEventDialog" x="630" y="205" />
    <Element name="VendingMachineDialog" x="560" y="240" />
    <Element name="SharedInventoryDialog" x="10" y="25" />
    <Element name="LettySkillDialog" x="784.5" y="50" />
    <Element name="EquipGiveDialog" x="460" y="147" />
    <Element name="TokenBlessSailingDialog" x="758" y="554" />
    <Element name="SkillUntrainDialog" x="10" y="50" />
    <Element name="AvatarSynthesisDialog" x="10" y="50" />
    <Element name="EquipmentDialog" x="1304" y="75" />
    <Element name="SailingMapDialog_ShadowRaid" x="710" y="271" />
    <Element name="FeedingEventDialog" x="0" y="150" />
    <Element name="InGameGuildDialog_V2_List_SendedInvitation" x="1416" y="0" />
    <Element name="ItemCombinationDialog" x="10" y="75" />
    <Element name="SpiritInjectionDialog" x="10" y="50" />
    <Element name="CommunityDialog" x="1430" y="75" />
    <Element name="DayCheckDialog" x="628.5" y="230" />
    <Element name="BattlePassDialog" x="369" y="209" />
    <Element name="PlayGuideDialog" x="351" y="96.5" />
    <Element name="InventoryRecentryItemDialog" x="790" y="320" />
    <Element name="InGameGuildDialog_V2_MailBox" x="1470" y="75" />
    <Element name="ItemBasketListDialog" x="1423" y="495" />
    <Element name="TrainingHistoryDialog" x="1510" y="345" />
    <Element name="OrnamentDialog" x="960" y="540" />
    <Element name="HoldImmuneGauge" x="766" y="138" />
    <Element name="SkillDialogMatePopup" x="730" y="302.5" />
    <Element name="QuickQuestCreateShipDialog" x="736" y="246" />
    <Element name="TitleListDialog_ColorPopup" x="0" y="0" />
    <Element name="InventorySubDialog" x="1334" y="0" />
    <Element name="BingoDialog" x="10" y="25" />
    <Element name="PublicEnhanceDialog_List" x="0" y="40" />
    <Element name="PlayGuideDialog_Popup_list" x="708" y="175" />
    <Element name="CharacterViewDialog" x="10" y="75" />
    <Element name="Relationship_ListDialog" x="602.5" y="215" />
    <Element name="SemiasGauge" x="1260" y="36" />
    <Element name="NpcTalkFinderDialog" x="492.5" y="214.5" />
    <Element name="ReplayStoryViewDialog" x="718" y="260" />
    <Element name="EnhancePreviewDialog" x="10" y="50" />
    <Element name="PetDialog" x="832.5" y="308" />
    <Element name="SelectGachaDialog" x="621" y="239" />
    <Element name="ManufactureDialog" x="10" y="0" />
    <Element name="BurnDialog" x="10" y="50" />
    <Element name="GoalEventDialog" x="575.5" y="274" />
    <Element name="RaidCountManagementDialog" x="502.5" y="264" />
    <Element name="CloneAvatarBoxDialog" x="788" y="293" />
    <Element name="Pvp_GodMatchDialog" x="558" y="243" />
    <Element name="CharacterChangeQuickDialog" x="778" y="172" />
    <Element name="EnchantDialog" x="10" y="50" />
    <Element name="CharacterDialog" x="10" y="75" />
    <Element name="DressRoomDyeSlotBuyDialog" x="647" y="164" />
    <Element name="CashItemDateExpired" x="960" y="540" />
    <Element name="EnchantDialog_V2" x="616.5" y="231" />
    <Element name="InGameGuildDialog_V2_SearchSetting" x="1236" y="75" />
    <Element name="AvatarSkillChangeDialog" x="745" y="345" />
    <Element name="HeroPathGuideDialog" x="37" y="22" />
    <Element name="InventoryDialog_ItemPopup" x="451.5" y="264" />
    <Element name="AvatarSynthesisResultDialog" x="970" y="590" />
    <Element name="UseItemDialog" x="773" y="306" />
    <Element name="GuildPetDialog" x="614" y="219" />
    <Element name="DressRoomUiOptionDialog" x="0" y="0" />
    <Element name="DyeSelectDialog" x="930" y="510" />
    <Element name="RandomStoryBookDialog" x="10" y="75" />
    <Element name="DyeHairColorLinkedDialog" x="960" y="540" />
    <Element name="ObjectDialog" x="815" y="321" />
    <Element name="InGameGuildDialog" x="479" y="213.5" />
    <Element name="HelpBookDialog" x="739" y="255" />
    <Element name="GoddessgraceDialog" x="724" y="230" />
    <Element name="EnchantLimitlessDialog" x="10" y="50" />
    <Element name="EnchantDialog_V3" x="486" y="192" />
    <Element name="TradeGoldDialog" x="960" y="540" />
    <Element name="DurabilityDialog" x="10" y="50" />
    <Element name="ItemCombinationEnhanceDialog" x="1480" y="0" />
    <Element name="ItemViewList_Popup" x="779" y="304" />
    <Element name="ItemCombinationDecomposeDialog" x="10" y="50" />
    <Element name="MapAreaDialog" x="1349" y="218.5" />
    <Element name="QuickQuestShipListPopupDialog" x="774.5" y="320" />
    <Element name="GuildHouseFarmDialog" x="0" y="281" />
    <Element name="PartyMakeDialog" x="758" y="295" />
    <Element name="GuildHouseJukeboxDialog" x="805" y="317.5" />
    <Element name="TrashCanDialog" x="1640" y="50" />
    <Element name="StatusEffectIcon_V2_3" x="685" y="190" />
    <Element name="StatusEffectIcon_V2_1" x="685" y="120" />
    <Element name="UseItemDialog_MultiItem" x="960" y="540" />
    <Element name="TradeRegistDialog" x="10" y="75" />
    <Element name="SelectEquipSharingOrGiveDialog" x="773" y="356.5" />
    <Element name="CairdeDialog" x="604" y="246" />
    <Element name="GuildInventoryDialog" x="10" y="25" />
    <Element name="NewEquipNoticeDialog" x="960" y="540" />
    <Element name="MateDialog" x="625" y="282" />
    <Element name="InventorySettingDialog" x="810" y="540" />
    <Element name="FishingResultDialog" x="10" y="75" />
    <Element name="DressRoomShoppingViewerDialog" x="285" y="335" />
    <Element name="GetItemListDialog" x="1423" y="495" />
    <Element name="AttackGraphDialog" x="665" y="271" />
    <Element name="PlayGuideDialog_V2" x="352" y="49" />
    <Element name="SailingMapDialog" x="458" y="271" />
    <Element name="SpiritInjectionDialog_V2" x="10" y="50" />
    <Element name="InventoryStoryDialog" x="810" y="324" />
    <Element name="FacebookImageUploadDialog" x="960" y="540" />
    <Element name="AttendanceReturnDialog" x="407.5" y="155.5" />
    <Element name="EqualQuestDialog_Achievement" x="689" y="271" />
    <Element name="AssignmentDialog" x="545" y="225" />
    <Element name="SkillDialog" x="10" y="75" />
    <Element name="StampDialog" x="10" y="75" />
    <Element name="DressRoomShoppingCartDialog" x="572.5" y="928" />
    <Element name="EquipSharingConfirmDialog" x="623.5" y="323.5" />
    <Element name="RelationshipDialog_Desk" x="630" y="160" />
    <Element name="SendMailBoxDialog" x="10" y="75" />
    <Element name="AvatarSynthesisV3Dialog" x="10" y="50" />
    <Element name="TeleportDialog" x="960" y="540" />
    <Element name="NotifyPopupDialog" x="560" y="300" />
    <Element name="CoreBoostSettingDialog" x="745" y="230" />
    <Element name="HistoryBookListDialog" x="10" y="75" />
    <Element name="MiriSkillDialog" x="1197" y="435" />
    <Element name="MirageGauge" x="743" y="145" />
    <Element name="QuestList" x="10" y="75" />
    <Element name="ChangeItemDialog" x="960" y="540" />
    <Element name="SecurityDialog" x="587" y="175" />
    <Element name="ManaInjectionDialog" x="960" y="540" />
    <Element name="MyQuestDetailDialog_V2" x="758" y="271" />
    <Element name="OnTimeEventDialog" x="0" y="90" />
    <Element name="CheckAttendanceReturnChanceService" x="800" y="370" />
    <Element name="PetListDialog" x="10" y="75" />
    <Element name="DressRoomDyeSettingDialog" x="760" y="211" />
    <Element name="InventoryGiftBoxDialog" x="850" y="370" />
    <Element name="PartyInfoDialog" x="758" y="271" />
    <Element name="SuicideSquadRewardDialog" x="641" y="187.25" />
    <Element name="QuickCraftDialog" x="960" y="540" />
    <Element name="InventoryViewDialog" x="840" y="319" />
    <Element name="InventoryFilterDialog" x="830" y="540" />
    <Element name="DecomposeItemDialog_Preview" x="0" y="0" />
    <Element name="ItemTuningMenuDialog" x="798.5" y="394" />
    <Element name="EventNotifyDialog_V2_DropInfoList" x="760" y="305" />
    <Element name="CharacterGrowthGuideDialog" x="707" y="206" />
    <Element name="InGameGuildDialog_V2_List_JoinRequest" x="1416" y="0" />
    <Element name="SynthesisDialog" x="10" y="50" />
    <Element name="EventNotifyDialog_V3" x="530" y="145" />
    <Element name="SailingMapDialog_RegisterDSQueue" x="758" y="321" />
    <Element name="BattlePassGetItemDialog" x="730" y="252.5" />
    <Element name="RaidCount_ExpiryNotice" x="0" y="322" />
    <Element name="EventMenuDialog" x="607" y="290" />
    <Element name="DecomposeItemDialog" x="10" y="50" />
    <Element name="SlotSystemOptionDialog" x="10" y="50" />
    <Element name="QuickQuestShipListDialog" x="775" y="237" />
    <Element name="AddEquipSlot_Popup" x="717" y="219" />
    <Element name="NeamhainSkillGauge" x="1197" y="435" />
    <Element name="RelationshipDialog" x="513" y="212" />
    <Element name="LumielleGauge" x="1208.8" y="444.95" />
    <Element name="ScreenShotOptionDialog" x="400" y="150" />
    <Element name="TokenBlessSailingDialog_Main" x="1493" y="75" />
    <Element name="ChatPanel_EmoticonsBg" x="682.5" y="318" />
    <Element name="PublicEnhanceDialog_Make" x="0" y="40" />
    <Element name="EqualQuestDialog_List" x="780" y="271" />
    <Element name="EnchantDigCouponDialog" x="960" y="540" />
    <Element name="ShadowRaidIntermissionSummaryDialog" x="16" y="310" />
    <Element name="TitleListDialog" x="10" y="75" />
    <Element name="CharacterStatRankDialog_V2" x="736" y="234" />
    <Element name="ShopDialog" x="10" y="75" />
    <Element name="AutomaticEquipDialog" x="10" y="50" />
    <Element name="SanyaaStackDialog" x="940" y="36" />
    <Element name="SpiritInjectionDialog_SelectPopup" x="970" y="590" />
    <Element name="InGameCashShopDialog_V2" x="455" y="207" />
    <Element name="ScreenShotDialog" x="10" y="150" />
    <Element name="SelectPackageDialog" x="1423" y="495" />
    <Element name="VocationSkillDialogOld" x="328" y="75" />
    <Element name="TradePurchase_Popup_KeyWord" x="690" y="280" />
    <Element name="SelectSecondWeaponDialog" x="749" y="322.5" />
    <Element name="InGameGuildDialog_V2_Sub" x="623" y="233.5" />
    <Element name="Pvp_GodMatchDialog_Help" x="960" y="540" />
    <Element name="StoryLineDetailDialog" x="-10" y="75" />
    <Element name="DressRoomInputColorDialog" x="307" y="200" />
    <Element name="MyRankDialog" x="10" y="75" />
    <Element name="InventoryAvatarItemViewDialog" x="960" y="540" />
    <Element name="StoryLineList" x="10" y="75" />
    <Element name="GuildHouseRankingDialog" x="699" y="210" />
    <Element name="TradeMiniPopup" x="722" y="182" />
    <Element name="WalletDialog" x="669" y="274" />
    <Element name="EquipSelectCharacterDialog" x="759" y="157" />
    <Element name="TodayMissionDialog" x="1518" y="75" />
    <Element name="PatternDialog" x="10" y="75" />
    <Element name="HPStaminaPanel" x="743" y="0" />
    <Element name="WeeklyRaidSharingRewardDialog" x="960" y="540" />
    <Element name="MileageShopIcon" x="0" y="440" />
    <Element name="TimerEventGauge" x="0" y="400" />
    <Element name="EquipSharingDialog" x="460" y="147" />
    <Element name="StatusEffectIcon_V2_4" x="960" y="190" />
    <Element name="TimeShopDialog" x="410" y="220" />
    <Element name="StatusEffectIcon_V2_2" x="960" y="120" />
    <Element name="StatusEffectIcon_V2_0" x="685" y="50" />
    <Element name="ItemTuningDialog" x="665" y="150" />
    <Element name="StoryLineHint" x="1683" y="292" />
    <Element name="DecomposeAvatarDialog" x="0" y="0" />
    <Element name="EquipmentItemChangeDialog" x="20" y="20" />
    <Element name="EventNotifyDialog_V3_RegularEventList" x="791" y="440" />
    <Element name="StoryLineDetailDialogForHint" x="-10" y="75" />
    <Element name="HotTimeEvent" x="undefined" y="undefined" />
    <Element name="QuickQuestDialog" x="545" y="200" />
    <Element name="InventorySearchDialog" x="790" y="276.5" />
    <Element name="EquipmentRentalDialog" x="572" y="247" />
    <Element name="PublicEnhanceDialog" x="616" y="256" />
    <Element name="DressRoomAppearanceEditLookSaveDialog" x="717" y="222" />
    <Element name="QuickQuestDialog_Messege" x="0" y="-1" />
    <Element name="HeroJumpDialog" x="350" y="205" />
    <Element name="MyRankDetailDialog" x="1462" y="75" />
    <Element name="InventoryBeautyListDialog" x="1618" y="50" />
    <Element name="EnchantMiniGameDialog" x="10" y="50" />
    <Element name="HurkSkillDialog" x="1070" y="828" />
    <Element name="RelationshipDialog_Info" x="960" y="540" />
    <Element name="InventoryEquipSharingDialog" x="960" y="540" />
    <Element name="MirageTowerRankDialog" x="736" y="234" />
    <Element name="ExpeditionDialog" x="549" y="263" />
    <Element name="EffectSelectDialog" x="746" y="310" />
    <Element name="InGameGuildDialog_V2_TagSearchList" x="1454" y="75" />
    <Element name="QuickQuestDialog_CustomParty" x="737" y="195" />
    <Element name="GuildHouseUpgradeDialog" x="0" y="0" />
    <Element name="DressRankDialog" x="738" y="188" />
    <Element name="ChainingQuestDialog" x="411" y="230" />
    <Element name="CafeMenuDialog" x="766" y="330" />
    <Element name="MateShareDialog" x="625" y="277" />
    <Element name="QuickQuestDialog_Party" x="737" y="195" />
    <Element name="CouponShopDialog" x="555.5" y="252" />
    <Element name="NoticeBoardViewDialog" x="782.5" y="875" />
    <Element name="TownInteractionPopupDialog" x="603" y="313.5" />
    <Element name="CheckRaceDialog" x="399" y="134" />
    <Element name="DressRoomSkillShareDialog" x="625" y="253.5" />
    <Element name="QuickSlotPanel" x="701" y="973" />
    <Element name="SailingMapDialog_CreateParty" x="756" y="269" />
    <Element name="ReadMailDialog" x="10" y="75" />
    <Element name="CharacterStatRankDialog" x="736" y="234" />
    <Element name="ManufactureSkillExtractDialog" x="784" y="360" />
    <Element name="TitleListDialog_V2" x="0" y="0" />
    <Element name="EqualQuestTotalRankDialog" x="735" y="185" />
    <Element name="ShadowRaidDPSDialog" x="16" y="207" />
    <Element name="TrainingGroundDialog_Dps" x="795" y="100" />
    <Element name="SPMPPanel" x="757.5" y="36" />
    <Element name="RandomStoryBookDetailDialog" x="1491" y="75" />
    <Element name="NoticeBoardDialog" x="762" y="248" />
    <Element name="RewardManagementDialog" x="765" y="205" />
    <Element name="PetBookDialog" x="677" y="189" />
    <Element name="SailingMapDialog_Single" x="758" y="271" />
    <Element name="SpecialPopupShopDialog" x="591" y="350" />
    <Element name="ShadowRaidBuffListDialog" x="758" y="271" />
    <Element name="GuideDialog" x="739" y="255" />
    <Element name="SkillEnhanceDialog" x="10" y="50" />
    <Element name="SharedInventoryDialog_V2" x="10" y="25" />
    <Element name="ThirdQuickSlotPanel" x="6" y="350" />
    <Element name="CandidateItemDialog" x="773" y="306" />
    <Element name="ItemSimulationDialog" x="333" y="83" />
    <Element name="AchievementDialog" x="10" y="75" />
    <Element name="InventoryDialog" x="1268" y="75" />
    <Element name="TimeShopWishStoreDialog" x="615" y="220" />
    <Element name="TradePurchaseDialog" x="10" y="75" />
    <Element name="TokenGoddessgraceSailing_Main" x="1504" y="327" />
    <Element name="BlacksmithDialog" x="10" y="75" />
    <Element name="TrainingGroundDialog_Key" x="20" y="680" />
    <Element name="ReplayStoryDialog" x="685" y="240" />
    <Element name="EnhanceDialog_V2" x="10" y="50" />
    <Element name="VocationSkillDialog" x="10" y="75" />
    <Element name="EventNotifyDialog_V2" x="569.5" y="138" />
    <Element name="BodyShapeDebugUI" x="781.5" y="315" />
    <Element name="MailBoxDialog" x="10" y="75" />
    <Element name="AttendanceReturnNewlinesPopupDialog" x="642" y="85" />
    <Element name="TrainingGroundDialog" x="1510" y="30" />
    <Element name="EnhanceDialog" x="10" y="50" />
    <Element name="EmotionExpressionDialog" x="550" y="187" />
    <Element name="MessageDialog_MultiItem" x="960" y="540" />
    <Element name="CraftRequestStallDialog_Mini" x="0" y="898" />
    <Element name="StorageSettingDialog" x="1113" y="202" />
    <Element name="DressRoomColorTableDialog" x="0" y="120" />
    <Element name="GuildDialog" x="1490" y="75" />
  </MovableUIPos>
  <IconPos>
    <Element icon="Button_All,Button_Character,Button_Inventory,Button_Story,Button_Quest,Button_Skill,Button_Guild,Button_Community,Button_QuickQuest,Button_SailingMenu,Button_TrashCan," />
  </IconPos>
  <StatusEffectInfo>
    <Element value="0,100,1;1,100,1;2,100,0;3,100,1;4,100,0" />
  </StatusEffectInfo>
</UIInfo>`;

/**
 * each public column's sequence moved up to its table's highest id plus the gap: rows loaded with explicit ids (the sql files,
 * the battle files) leave the sequence behind them otherwise, and the next generated id takes a row's id. A sequence already past
 * that keeps its value. @param {Db} db @param {number} gap @returns {Promise<number>} the sequences moved
 */
async function alignSequencesAsync(db, gap) {
    let moved = 0;
    for (const { sequence_name: sequence, table_name: table, column_name: column } of (await db.queryAsync(OWNED_SEQUENCES_SQL)).rows) {
        const sql = `
SELECT setval('public."${sequence}"', top.max_id + $1, true)
FROM (SELECT max("${column}") AS max_id FROM public."${table}") top, public."${sequence}" seq
WHERE
    top.max_id IS NOT NULL
    AND (NOT seq.is_called OR top.max_id + $1 > seq.last_value);
`;
        moved += (await db.queryAsync(sql, [gap])).rows.length;
    }
    return moved;
}

/**
 * each public column's sequence with its table, column and current value (null before its first call)
 * @param {Db} db @returns {Promise<{ sequence_name: string, table_name: string, column_name: string, last_value: string | null }[]>}
 */
export async function selectOwnedSequenceValuesAsync(db) {
    const values = new Map((await db.queryAsync("SELECT sequencename, last_value::text AS last_value FROM pg_sequences WHERE schemaname = 'public'")).rows.map(row => [row.sequencename, row.last_value]));
    return (await db.queryAsync(OWNED_SEQUENCES_SQL)).rows.map(row => ({ ...row, last_value: values.get(row.sequence_name) }));
}

/**
 * the dev accounts' chars, each created as a char created in game is: CharHandler's base char, then GmHandler's grants
 * @param {Db} db @param {{ userRepo: UserRepo, charRepo: CharRepo, itemRepo: ItemRepo }} repos @param {Db3Repo} db3Repo
 * @returns {Promise<number>} the chars created
 */
async function createDevCharactersAsync(db, repos, db3Repo) {
    const { userRepo, charRepo } = repos;
    for (const { charId, userId, charName, classId, createdAt } of DEV_CHARACTERS) {
        const user = await userRepo.selectUserAsync(userId);
        if (user === null) throw new Error(`dev account ${userId} is missing`);
        const looks = await CharHandler.baseLooksAsync(db3Repo, classId);
        const newCharacterData = await GmHandler.grantNewCharacterOnlyDataAsync(db3Repo);
        const commonCharacterData = await GmHandler.grantCommonCharacterDataAsync(db3Repo);
        const commonAccountData = await GmHandler.grantCommonAccountDataAsync(charRepo, db3Repo, userId);
        // the char's own id: the next one the chars sequence gives
        await db.queryAsync("SELECT setval('public.chars_id_seq', $1::bigint - 1, true)", [charId]);
        const trans = await db.beginAsync();
        try {
            const char = await CharHandler.addCharAsync(trans, { ...repos, db3Repo }, user, { classId, charName, createdAt, looks });
            await GmHandler.grantNewCharacterOnlyAsync(trans, charRepo, char, newCharacterData);
            await GmHandler.grantFullProgressCharacterAsync(trans, charRepo, CharacterRows.fromRow(await charRepo.selectCharAsync(trans, char.id)), commonCharacterData);
            await GmHandler.grantCommonCharacterAsync(trans, repos, char.id, userId, commonCharacterData);
            await GmHandler.grantCommonAccountAsync(trans, repos, userId, commonAccountData);
            if (char.id !== charId) throw new Error(`dev char ${charName} was created as ${char.id}, not ${charId}`);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
    }
    return DEV_CHARACTERS.length;
}

/**
 * each dev account's UIInfo document, where it has none yet
 * @param {Db} db @param {UserRepo} userRepo @returns {Promise<number>} the accounts
 */
async function initDevAccountsUiLayoutAsync(db, userRepo) {
    const userIds = [...new Set(DEV_CHARACTERS.map(character => character.userId))];
    const trans = await db.beginAsync();
    try {
        for (const userId of userIds) await userRepo.insertMissingUserUiLayoutAsync(trans, userId, DEV_UI_LAYOUT);
        await trans.commitAsync();
    } catch (error) {
        await trans.rollbackAsync();
        throw error;
    }
    return userIds.length;
}

/**
 * the seed: schema and configuration; account 1 whole from 001.sql (the IT's account: every row as SQL) and the battle playbooks;
 * the sequences moved up; the dev accounts (dev_0_init_accounts.sql), their chars created through CharHandler and GmHandler, their UI
 * layouts, and their chars given their items (dev_1_give_char_items.sql); the sequences moved up again; test.sql
 * @returns {Promise<{ loadedSequences: object[] }>} loadedSequences: each sequence before test.sql
 * (selectOwnedSequenceValuesAsync rows)
 * @param {Db} db @param {Db3Repo} db3Repo the caller's db3, read only
 */
export async function seedDbAsync(db, db3Repo) {
    const repos = { userRepo: new UserRepo(db), charRepo: new CharRepo(db), itemRepo: new ItemRepo(db) };
    for (const file of ["schema.sql", "cfg.sql", "001.sql"]) await db.queryAsync(readSql(file));
    const battleDirectory = path.join(root, "sql", "battles");
    const battleFiles = fs.readdirSync(battleDirectory).filter(name => name.endsWith(".sql")).sort(byNumberSize);
    for (const name of battleFiles) await db.queryAsync(readSql(path.join("battles", name)));
    console.log(`schema.sql, cfg.sql, 001.sql loaded, battle playbooks applied: ${battleFiles.length}`);
    console.log(`sequences moved up ${SEQUENCE_GAP_AFTER_IT_ACCOUNT} above account 1: ${await alignSequencesAsync(db, SEQUENCE_GAP_AFTER_IT_ACCOUNT)}`);

    await db.queryAsync(readSql("dev_0_init_accounts.sql"));
    console.log(`dev_0_init_accounts.sql loaded, dev chars created: ${await createDevCharactersAsync(db, repos, db3Repo)}`);
    console.log(`dev accounts' UI layouts: ${await initDevAccountsUiLayoutAsync(db, repos.userRepo)}`);
    await db.queryAsync(readSql("dev_1_give_char_items.sql"));
    console.log("dev_1_give_char_items.sql applied");
    console.log(`sequences moved up ${SEQUENCE_GAP_ABOVE_SEED} above the seed: ${await alignSequencesAsync(db, SEQUENCE_GAP_ABOVE_SEED)}`);
    const loadedSequences = await selectOwnedSequenceValuesAsync(db);

    await db.queryAsync(readSql("test.sql"));
    console.log("sql/test.sql applied");
    return { loadedSequences };
}

if (import.meta.main) {
    const [language, databaseUrl] = process.argv.slice(2);
    if (!Program.LANGUAGES.includes(language) || !databaseUrl) {
        console.error(`usage: node initDb.js <${Program.LANGUAGES.join("|")}> <connectionString>   (needs pglite running: node pglite.js)`);
        process.exit(1);
    }
    const db = Db.connect(databaseUrl, { maxConnections: 1 });
    try {
        const seeded = (await db.queryAsync("select count(*)::int n from information_schema.tables where table_schema = 'public' and table_name = 'users'")).rows[0].n > 0;
        if (seeded) {
            console.log("database already initialized");
        } else {
            const db3Repo = new Db3Repo(await buildDb3Async(), language);
            try {
                await seedDbAsync(db, db3Repo);
            } finally {
                db3Repo.close();
            }
            console.log(`database initialized (db3 ${language})`);
        }
    } finally {
        await db.closeAsync();
    }
}
