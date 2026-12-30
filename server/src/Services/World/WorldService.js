import { CharHandler } from "../../Handlers/CharHandler.js";
import { ItemHandler } from "../../Handlers/ItemHandler.js";
import { GuildJoinFlush } from "../../Models/Guild/GuildJoinFlush.js";
import { MailHandler } from "../../Handlers/MailHandler.js";
import { VillageHandler } from "../../Handlers/VillageHandler.js";
import { PartyHandler } from "../../Handlers/PartyHandler.js";
import { ActivityPeriodHandler } from "../../Handlers/ActivityPeriodHandler.js";
import { EventHandler } from "../../Handlers/EventHandler.js";
import { AttendanceRaceBattleActivity } from "../../Models/Activity/Battle/AttendanceRaceBattleActivity.js";
import { FeedingBattleActivity } from "../../Models/Activity/Battle/FeedingBattleActivity.js";
import { BattlePassBattleActivity } from "../../Models/Activity/Battle/BattlePassBattleActivity.js";
import { AttendanceRaceSheet } from "../../Models/Activity/AttendanceRaceSheet.js";
import { BattlePassLines } from "../../Models/Activity/BattlePassLines.js";
import { HotSpringBathedEv } from "../Sch/Evs/HotSpringBathedEv.js";
import { ItemBoughtEv } from "../Sch/Evs/ItemBoughtEv.js";
import { MallProductTakenEv } from "../Sch/Evs/MallProductTakenEv.js";
import { TodayMissionClaimedEv } from "../Sch/Evs/TodayMissionClaimedEv.js";
import { UserHandler } from "../../Handlers/UserHandler.js";
import { GuildHandler } from "../../Handlers/GuildHandler.js";
import { GuildRankingBoards } from "../../Models/Guild/GuildRankingBoards.js";
import { GuildHouse } from "../../Models/Guild/GuildHouse.js";
import { GuildFarm } from "../../Models/Guild/GuildFarm.js";
import { GuildVending } from "../../Models/Guild/GuildVending.js";
import { GuildSupper } from "../../Models/Guild/GuildSupper.js";
import { GuildCreation } from "../../Models/Guild/GuildCreation.js";
import { GuildMissionBoard } from "../../Models/Guild/GuildMissionBoard.js";
import { EventNotifyBoard } from "../../Models/Activity/EventNotifyBoard.js";
import { MissionPeriods } from "../../Models/Missions/MissionPeriods.js";
import { ItemPlacement } from "../../Models/Item/ItemPlacement.js";
import { ItemTab } from "../../Models/Item/ItemTab.js";
import { Activity } from "../../Models/Activity/Activity.js";
/** @import { Trans } from "../../Repos/Db/Db.js" */
/** @import { CharRepo } from "../../Repos/Char/CharRepo.js" */
/** @import { ItemRepo } from "../../Repos/Item/ItemRepo.js" */
/** @import { ActivityRepo } from "../../Repos/Activity/ActivityRepo.js" */
/** @import { Db3Repo } from "../../Repos/Db3/Db3Repo.js" */
/** @import { InventoryRowTable } from "../../Repos/Item/Tables/InventoryRowTable.js" */
/** @import { UserRepo } from "../../Repos/User/UserRepo.js" */
/** @import { UsersTable } from "../../Repos/User/Tables/UsersTable.js" */
/** @import { CashShopProduct } from "../../Models/Shop/CashShopCatalog.js" */
import { CharacterRows } from "../../Models/Char/CharacterRows.js";
import { CharSkillsModel } from "../../Models/Char/CharSkillsModel.js";
import { ItemRows } from "../../Models/Item/ItemRows.js";
import { TagManager } from "../../Models/TagManager.js";
import { TradeBoardBatchQuery } from "../../Models/Shop/TradeBoardBatchQuery.js";
import { AttendanceRace } from "../../Models/Tags/AttendanceRace.js";
import { UserMails } from "../../Models/Tags/UserMails.js";
import { characterIdHex, tableCharId } from "../../Models/Char/Ids.js";
import { TimeUtil } from "../../Utils/TimeUtil.js";
import { VillageWire } from "../../Models/Wires/VillageWire.js";
import { VillageTopic } from "../../Topics/Village/VillageTopic.js";
import { ShopTrade } from "../../Models/Shop/ShopTrade.js";
import { QuickSlots } from "../../Models/Char/QuickSlots.js";
import { SkillTables } from "../../Models/Char/SkillTables.js";
import { MailTake } from "../../Models/Mail/MailTake.js";
import { MailType } from "../../Models/Mail/MailType.js";
import { MailSend } from "../../Models/Mail/MailSend.js";
import { ItemAttributes } from "../../Models/Item/ItemAttributes.js";
import { InventoryRows } from "../../Models/Item/InventoryRows.js";
import { Megaphones } from "../../Models/Social/Megaphones.js";
import { SocialRequests } from "../../Models/Social/SocialRequests.js";
import { ItemUse } from "../../Models/Item/ItemUse.js";
import { HotSpringPour } from "../../Models/Village/HotSpringPour.js";
import { ShopRestrictions } from "../../Models/Shop/ShopRestrictions.js";
import { PeriodicMissionGoals } from "../../Models/Missions/PeriodicMissionGoals.js";
import { MallPurchase } from "../../Models/Shop/MallPurchase.js";
import { AccountCurrencies } from "../../Models/Wallet/AccountCurrencies.js";
import { GoldMarketSimulation } from "../../Models/Wallet/GoldMarketSimulation.js";
import { AccountGold } from "../../Models/Wallet/AccountGold.js";
import { GainedItems } from "../../Models/Item/GainedItems.js";
import { CraftedWeaponAbility } from "../../Models/Item/CraftedWeaponAbility.js";
import { ItemKey } from "../../Models/Item/ItemKey.js";
import { InteractionReward } from "../../Models/Interaction/InteractionReward.js";
import { ShortcutStorylines } from "../../Models/Char/ShortcutStorylines.js";
import { DialogHandler } from "../../Handlers/DialogHandler.js";
import { ManufactureLevels } from "../../Models/Char/ManufactureLevels.js";
import { CoreQuests } from "../../Models/Quest/CoreQuests.js";
import { PlacedObjectTopic } from "../../Topics/Village/PlacedObjectTopic.js";

const GOLD_CLASS = ShopTrade.GOLD;

// The village world: the way into a village, its legs and presence, talk, NPCs, shops, mail and furniture. Questions not listed in
// the controllers are logged and get no answer.
//
// Village leg presence: presence lists = same channel + same partition file (partition 0 = inn / NPC dialog / loading = in
// no list); different partitions do not see each other.
//
// Village leg channel talk and emote text; the receivers = every player of the actor's village channel, the actor included.
//   SAY 11B11C53 [01][str message][u32 word] -> chat line [01][sender][familyName][familyId][message][u32 0][u32 word]
//   EMOTION_TEXT CECD916B [01][str text] -> emote text [01][actorName][text verbatim]
//
// World leg whisper and megaphone:
//   whisper ask [01][str receiver][str message][u32 word] -> receiver whisper [01][sender][familyName][familyId][message][u32 word];
//     sender refusal [01][receiver][u32 reason], reason 3 / 2 / 1
//   megaphone use [01][u64 itemId][u8 isBlessphone][u8 isChannel][str message][u32 word] -> sender item rows;
//     megaphone line [01][isBlessphone][isChannel][sender][familyName][familyId][u32 0][message][u32 word]
//
// World leg NPC dialogs and the answers defined by NpcScripts.
//   QueryNpcTalk 45FDC81A            -> 946 (the step's script) + 1112 + battle pass; any NPC / length; NPCs outside the table
//                                       = the inn welcome every time
//   ExecuteNpcServerCommand 22D0DE95 -> the open dialog's pending server command: ask_repair 946 (price); do_repair pays the
//                                       price in gold: 946, and when something was repaired 1061 + 656 887 875 993 + 1112 +
//                                       battle pass + 1063 489, else 1112 + battle pass; less gold than the price: no answer
//   SelectButton C6FC175C            -> the button step of the last 946 (buttons without a command word)
// Shops (db3 ShopInfo entries + attributes + limits, ItemClassInfo, the activity schemas' chars_has_shop_infos): open -> the restricted entries, none = no answer (pushShopOpenAsync); 689 buy -> 690 + 1061 + the periodic-mission batches;
// 1012 sell -> 727 + 1051 + 1061; 323 box open -> nothing.
// dialogId = server .NET ticks when the talk opens, valueU32 = 946 count since the world load.
//
// World leg mailbox requests:
//   893 take from the char box    -> 1051 per attachment, 856, 1061 (the changed and new bag rows)
//   199 take from the account box -> 1051 per attachment, 200, 1061; the items go to the picked char
// A refused take answers the 856 / 200 alone with its result code (MailTake) and changes nothing. No 930 / 201 follows a take.
//
// Furniture (interactive objects):
//   world 31A6350A op 1 place / 2 sit / 4 stand / 3 take back -> world 329 [01][op][result] to the requester;
//     op 1/2/4 -> 819 = the request's OBJECT_STATE copied (notFresh 0 for op 1, else 1); op 3 -> 820 takenBack 1
//   village 541CC9B8 -> 819 = the last state with action / actionActive replaced, notFresh 1
//   819 / 820 go to every player of the owner's channel, the owner included
//   failure 329 [01][op][00] when the requester has no village channel (the only modelled condition);
//   op 2/4/3 of an object nobody placed -> failure; op 3's OBJECT_STATE is uninitialised client memory (only op and id)
// Entering / leaving view (819 snapshot, 820 takenBack 0) is the presence flow (_snapshot2, _leave2).
// Use reward:
//   10.0 s after the character's sit (op 2), when the character got no use reward today (server-local day, RAM) ->
//   world 1051 GiveDaily_TotalFatiguePoint ["30", floor((fatigue_point + new fatigue_bonus_point) / fatigue_point x 100)],
//   231 [01][u32 bonus], 1061 the fatigue_bonus_point row; bonus = floor(30% x fatigue_point) (1000 -> 300).
//   The 10 s timer is cancelled by the character's stand (op 4) / take back (op 3) / going offline; the day boundary =
//   local midnight; the row shows the quantity + bonus and is not written, only the "rewarded today" mark is RAM.
// Not done: durability loss (when and how much is unknown).
export class WorldService {
    static OP = Object.freeze({ PLACE: 1, SIT: 2, TAKE_BACK: 3, STAND: 4 });
    static USE_REWARD_DELAY_MS = 10000; // 329 op 2 -> 1051 = 10.0 s
    static USE_REWARD_PERCENT = 30; // 1051 first argument; bonus 300 of fatigue_point 1000
    static FATIGUE_POINT_CLASS = "fatigue_point";
    static FATIGUE_BONUS_POINT_CLASS = "fatigue_bonus_point";

    static REGISTER_LENGTH = 29;
    static MOTION_A_AT = 36;

    static HOT_SPRING_POWDER_DURATION_MS = TimeUtil.minutes(25);

    static GOLD_BUY_MAIL_TITLE = "#GameUI_Heroes_GoldMarket_Buy_give_Mail_Title";
    // placeholder: the sale mail's title is not known (no zh-TW text key names a sold mail)
    static GOLD_SALE_MAIL_TITLE = "#GameUI_Heroes_GoldMarket_Sell_Mail_Title";

    // evQueue = the scheduler's event queue (EvQueue) the flows raise their events into
    constructor({ logger, runtime, worldTopic, villageTopic, placedObjectTopic, furnitureUseTopic, hotSpringTopic, db, userRepo, charRepo, itemRepo, shareRepo, eventRepo, db3Repo, activityRepo, gameText, cashShopProducts, npcScripts, dev, evQueue }) {
        this._logger = logger;
        // dev.js: every whisper goes to its onWhisperAsync(fromCharId, toCharId, message) first, true = a bot took it; null = none
        this._dev = dev;
        this._runtime = runtime;
        this._worldTopic = worldTopic;
        this._villageTopic = villageTopic;
        this._placedObjectTopic = placedObjectTopic;
        this._furnitureUseTopic = furnitureUseTopic;
        this._hotSpringTopic = hotSpringTopic;
        this._db = db;
        this._userRepo = userRepo;
        this._charRepo = charRepo;
        this._itemRepo = itemRepo;
        this._shareRepo = shareRepo;
        this._eventRepo = eventRepo;
        this._db3Repo = db3Repo;
        this._activityRepo = activityRepo;
        this._npcScripts = npcScripts;
        /** @type {Map<number, CashShopProduct>} the stored catalog's products (CashShopCatalog) */
        this._cashShopProducts = cashShopProducts;
        this._gameText = gameText;
        this._evQueue = evQueue;
        this._isHerosLeapEnabled = true;
        worldTopic.onCharOffline((charId) => this.handleCharOffline(charId));
    }

    /** what the char's weapon's highest pickable effect comes from (its looks carry it) @param {bigint} charId */
    async _weaponEffectBasisAsync(charId) {
        return CharHandler.weaponEffectBasisAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, charId);
    }

    async _crystalStateAsync(charId) {
        return CharHandler.crystalStateAsync(this._itemRepo, this._db3Repo, charId);
    }

    // channel words of a 799 that leave the choice to the server
    static SERVER_CHOOSES_CHANNEL = new Set(["0", "18446744073709551615"]);

    // a u64 channel as the codec reads it: a number when safe, else its decimal text
    static _channelValue(decimal) {
        const value = BigInt(decimal);
        return value <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(value) : decimal;
    }

    /** the char leaves the inn: its interaction mission, then the empty shop categories @param {string} sn */
    async pushLeaveInnAsync(sn) {
        const InteractionMission = TagManager.InteractionMission;
        const ShopCategories = TagManager.ShopCategories;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- leave inn before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, tableCharId(session.charId)));
            const mission = InteractionMission.serialize(char, await this._db3Repo.selectInteractionsAsync(), this._runtime.nowUnixMs(), InteractionMission.FORM.SESSION_INIT);

            this._worldTopic.pushWorld(sn, [mission], String(TagManager.tagOf(InteractionMission)));
            this._worldTopic.pushWorld(sn, [ShopCategories.serialize()], String(TagManager.tagOf(ShopCategories)));
        } catch (error) {
            this._logger.logError(`leave inn of sn=${sn} failed`, error);
        }
    }

    async pushVillageEnterAsync(sn) {
        const DungeonMate = TagManager.DungeonMate;
        const DungeonPets = TagManager.DungeonPets;
        try {
            if (this._worldTopic.session(sn).charId === null) {
                this._logger.debug?.(`world <- village enter before a character is picked -> no answer (sn=${sn})`);
                return;
            }

            this._worldTopic.pushWorld(sn, [DungeonMate.serialize()], String(TagManager.tagOf(DungeonMate)));
            this._worldTopic.pushWorld(sn, [DungeonPets.serialize()], String(TagManager.tagOf(DungeonPets)));
        } catch (error) {
            this._logger.logError(`village enter of sn=${sn} failed`, error);
        }
    }

    /** the village entry: 154, the hit-mark events @param {string} sn */
    async pushVillageEntryAsync(sn) {
        const Tag = TagManager.HitMarkEvents;
        const code = TagManager.tagOf(Tag);
        try {
            if (this._worldTopic.session(sn).charId === null) {
                this._logger.debug?.(`world <- village entry before a character is picked -> no answer (sn=${sn})`);
                return;
            }

            this._worldTopic.pushWorld(sn, [Tag.serialize(EventNotifyBoard.hitMarkEventIdsOf(await this._db3Repo.selectEventNotifiesAsync(), this._runtime.nowUnixMs()))], String(code));
        } catch (error) {
            this._logger.logError(`village entry of sn=${sn} failed`, error);
        }
    }

    /**
     * the client has the village of a channel loaded (its next presence poll gets the snapshot again): the powders in the channel's
     * springs and the word of the request, the zone entry's quick slot refresh, then the register snapshot held for this report, if any
     * @param {string} sn
     * @param {number} channel
     * @param {number} word
     */
    async pushVillageEntryAckAsync(sn, channel, word) {
        const Tag = TagManager.HotSpringPanels;
        const code = TagManager.tagOf(Tag);
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- village entry ack before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            session.villageEntered();
            this._logger.log(`world <- village of channel ${channel} entered (sn=${sn})`);
            const { quick_slots: quickSlots } = CharacterRows.fromRow(await this._charRepo.selectQuickSlotsAsync(tableCharId(session.charId)));

            this._worldTopic.pushWorld(sn, [Tag.serialize(this._hotSpringTopic.channelPowders(channel, this._runtime.nowUnixMs()), word)], String(code));
            this._worldTopic.pushWorld(sn, [TagManager.QuickSlotRefresh.serialize(QuickSlots.bar(quickSlots))], String(TagManager.tagOf(TagManager.QuickSlotRefresh)));
            const pendingLocation = session.pendingVillageSnapshotLocation;
            session.clearPendingVillageSnapshot();
            const member = this._villageTopic.memberBySn(sn);
            if (pendingLocation !== null && member?.location === pendingLocation) this._writeVillageEntrySnapshot2(member.villageSocket, pendingLocation, member.charId);
        } catch (error) {
            this._logger.logError(`village entry ack of sn=${sn} failed`, error);
        }
    }

    /** a UI operation: 1108, the account's feeding event @param {string} sn */
    async pushUiOpAsync(sn) {
        const Tag = TagManager.FeedingEvent;
        const code = TagManager.tagOf(Tag);
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- ui op before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const now = this._runtime.nowUnixMs();
            const period = await ActivityPeriodHandler.runningPeriodAsync({ logger: this._logger, eventRepo: this._eventRepo }, FeedingBattleActivity.KEY, now);
            if (period === null) {
                this._logger.log(`rule: ${FeedingBattleActivity.KEY} has no running period, the ui op gets no answer (sn=${sn})`);
                return;
            }
            const { user_id: userId } = await this._userRepo.selectUserCharAsync(tableCharId(session.charId));
            const feeding = await EventHandler.feedingAsync({ logger: this._logger, eventRepo: this._eventRepo, db3Repo: this._db3Repo }, userId, period.db3_id);
            const event = (await this._db3Repo.selectFeedingEventsAsync()).find(row => row.event_id === period.db3_id) ?? null;
            const dialogues = await this._db3Repo.selectFeedingDialoguesAsync();

            this._worldTopic.pushWorld(sn, [Tag.serialize(period.db3_id, feeding, event, dialogues, now)], String(code));
        } catch (error) {
            this._logger.logError(`ui op of sn=${sn} failed`, error);
        }
    }

    /** the hot spring powders asked on the way into a village: 406 @param {string} sn */
    async pushHotSpringPowdersAsync(sn) {
        const Tag = TagManager.HotSpringPowders;
        const code = TagManager.tagOf(Tag);
        try {
            if (this._worldTopic.session(sn).charId === null) {
                this._logger.debug?.(`world <- hot spring powders before a character is picked -> no answer (sn=${sn})`);
                return;
            }

            const now = this._runtime.nowUnixMs();
            this._worldTopic.pushWorld(sn, [Tag.serialize(this._hotSpringTopic.powders(now), now)], String(code));
        } catch (error) {
            this._logger.logError(`hot spring powders of sn=${sn} failed`, error);
        }
    }

    /**
     * a powder the char pours into a spring of its channel (551): the item used; an AllAnnounce potion's SystemMessage notice to every
     * player, HotSpringPoured to every player of the channel, then UpsertItems of the item (no result frame on success); another
     * channel: 552 NOT_USABLE_CHANNEL; no such item: 552 NO_ITEM; an item no potion row has: 552
     * NO_POTION_INFO; a powder there (not ended) of a higher level: 552 LOWER_POTION_LEVEL, of the same level outside its last 15
     * minutes: 552 BEFORE_CHANGE_TIME
     * @param {string} sn
     * @param {{ channel: number, town: number, itemId: bigint }} request
     */
    async pushHotSpringAddPotionAsync(sn, { channel, town, itemId }) {
        const HotSpringAddPotionResult = TagManager.HotSpringAddPotionResult;
        const UpsertItems = TagManager.UpsertItems;
        const { RESULT } = HotSpringPour;
        const refuse = (result, why) => {
            this._logger.log(`world <- hot spring add potion ${itemId} refused (${why}) -> result ${result} (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [HotSpringAddPotionResult.serialize(result)], String(TagManager.tagOf(HotSpringAddPotionResult)));
        };
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- hot spring add potion before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const villageChannel = this._villageTopic.villageChannelOfSn(sn);
            if (villageChannel !== channel) return refuse(RESULT.NOT_USABLE_CHANNEL, `channel ${channel}, the char is in ${villageChannel}`);
            const charId = tableCharId(session.charId);
            const now = this._runtime.nowUnixMs();
            const potions = await this._db3Repo.selectHotSpringPotionsAsync();
            const use = await ItemHandler.planItemUseAsync(this._charRepo, this._itemRepo, this._db3Repo, charId, { kind: ItemUse.KIND.HOT_SPRING, itemId, now: BigInt(now) });
            if (use.refusal !== undefined) return refuse(RESULT.NO_ITEM, use.refusal);
            const potion = potions.find(row => row.item_class_key === use.itemClass);
            const refusal = HotSpringPour.refusalOf(potion, this._hotSpringTopic.powder(channel, town, now), now);
            if (refusal !== null) return refuse(refusal, use.itemClass);
            const { char_name: ownerName } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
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

            VillageHandler.pour({ hotSpringTopic: this._hotSpringTopic, villageTopic: this._villageTopic, worldTopic: this._worldTopic }, potion, HotSpringPour.powderOf(potion, { channel, town, ownerName, now }), this._villageTopic.locationOfChar(session.charId), "hot spring");
            this._worldTopic.pushWorld(sn, [await ItemHandler.itemUseRowsAnswerAsync(this._db3Repo, written, this._runtime.nowDotNetTicksText())], String(TagManager.tagOf(UpsertItems)));
            if (titles.length > 0) this._worldTopic.pushWorld(sn, titles);
        } catch (error) {
            this._logger.logError(`hot spring add potion ${itemId} of sn=${sn} failed`, error);
        }
    }

    /**
     * the char has bathed long enough in a spring with a powder (553): kept in its session as its last bath, the powder's effect on the
     * char until now + its Duration, then CharMates (when it has mates), StatBonuses, CharBuffs, CharStats, AvatarSynthesis; no such powder
     * in that spring = no answer
     * @param {string} sn
     * @param {{ channel: number, town: number, itemClass: string }} request
     */
    async pushHotSpringBatheAsync(sn, { channel, town, itemClass }) {
        const AvatarSynthesis = TagManager.AvatarSynthesis;
        const CharMates = TagManager.CharMates;
        const CharBuffs = TagManager.CharBuffs;
        const CharStats = TagManager.CharStats;
        const StatBonuses = TagManager.StatBonuses;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- hot spring bathe before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const now = this._runtime.nowUnixMs();
            const powder = this._hotSpringTopic.powder(channel, town, now);
            const potion = (await this._db3Repo.selectHotSpringPotionsAsync()).find(row => row.item_class_key === itemClass);
            if (powder === null || powder.powder_item_class_key !== itemClass || potion === undefined) {
                this._logger.log(`world <- hot spring bathe in ${itemClass} at channel ${channel} town ${town}: no such powder there -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            session.hotSpringBath = { channel_no: channel, town_no: town, powder_item_class_key: itemClass, owner_name: powder.owner_name, bathed_at: now };
            const trans = await this._db.beginAsync();
            try {
                await this._charRepo.upsertStatusEffectAsync(trans, charId, potion.status_effect_key, potion.effect_level, BigInt(HotSpringPour.effectEndsAt(potion, now)));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._evQueue.enqueue(new HotSpringBathedEv({ charId: session.charId, occurredAt: now }));
            const { char_name: charName } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const charStats = await CharHandler.charStatsAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, charId);
            const stats = charStats.compute(await this._countedStatusEffectsAsync(charId, BigInt(now)));
            const timedEffects = await this._charRepo.selectTimedEffectsAsync(charId, BigInt(now));
            const mates = await CharHandler.ownedMatesAsync(this._charRepo, this._db3Repo, charId);

            if (mates.length > 0) this._worldTopic.pushWorld(sn, [CharMates.serialize(mates, stats.mainAttack, stats.total.Critical)], String(TagManager.tagOf(CharMates)));
            this._worldTopic.pushWorld(sn, [StatBonuses.serialize(stats.bonus)], String(TagManager.tagOf(StatBonuses)));
            this._worldTopic.pushWorld(sn, [await this._charBuffsAsync(charId, charName, CharBuffs.EXPEDITION_BUFF, timedEffects, now, await CharHandler.expeditionBuffLevelAsync(this._charRepo, this._db3Repo, charId))], String(TagManager.tagOf(CharBuffs)));
            this._worldTopic.pushWorld(sn, [CharStats.serialize(stats)], String(TagManager.tagOf(CharStats)));
            this._worldTopic.pushWorld(sn, [AvatarSynthesis.serialize()], String(TagManager.tagOf(AvatarSynthesis)));
        } catch (error) {
            this._logger.logError(`hot spring bathe of sn=${sn} failed`, error);
        }
    }

    /** the product list asked on the way into a village: the time shop @param {string} sn */
    async pushProductListAsync(sn) {
        const Tag = TagManager.TimeShop;
        const code = TagManager.tagOf(Tag);
        try {
            if (this._worldTopic.session(sn).charId === null) {
                this._logger.debug?.(`world <- product list before a character is picked -> no answer (sn=${sn})`);
                return;
            }

            this._worldTopic.pushWorld(sn, [Tag.serialize()], String(code));
        } catch (error) {
            this._logger.logError(`product list of sn=${sn} failed`, error);
        }
    }

    /**
     * a slot of the time shop's slot group opened: the time shop again with each product's slot state; the slot state is not kept,
     * every slot shows open as the product list does
     * @param {string} sn
     * @param {{ groupSelect: number, slotSelect: number }} ask
     */
    async pushTimeShopSlotOpenAsync(sn, { groupSelect, slotSelect }) {
        const TimeShopSlotOpened = TagManager.TimeShopSlotOpened;
        try {
            if (this._worldTopic.session(sn).charId === null) {
                this._logger.debug?.(`world <- time shop slot open before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            this._logger.log(`guessed: time shop group ${groupSelect} slot ${slotSelect} opened, no slot state is kept: the answer shows every slot open (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [TimeShopSlotOpened.serialize()], String(TagManager.tagOf(TimeShopSlotOpened)));
        } catch (error) {
            this._logger.logError(`time shop slot open of sn=${sn} failed`, error);
        }
    }

    /**
     * a time shop free reward claim: TimeShopFreeRewardClaimed (the time shop with that product's free reward claimed), then UpsertItems
     * with the product's item.
     * No claim is kept: every claim is answered as the first one. A product not in the time shop or no room = no answer
     * @param {string} sn @param {{ productId: number }} ask
     */
    async pushTimeShopFreeRewardClaimAsync(sn, { productId }) {
        const { TimeShop, TimeShopFreeRewardClaimed } = TagManager;
        const label = `time shop free reward claim of product ${productId}`;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- ${label} before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const product = TimeShop.productOf(productId);
            if (product === null) {
                this._logger.log(`world <- ${label}: not in the time shop -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const itemClass = product[TimeShop.ITEM_CLASS_COLUMN];
            const quantity = product[TimeShop.COUNT_COLUMN];
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const grants = GainedItems.grantsOf([GainedItems.plain({ itemClass, quantity, isBound: false })], await this._db3Repo.selectItemClassesAsync(), await this._db3Repo.selectEquipItemsAsync());
            const added = await ItemHandler.addCharItemsAsync(this._itemRepo, { charId, classId: char.class_id, now: BigInt(this._runtime.nowUnixMs()), heldAfter: null }, grants);
            if (added.refusal !== null) {
                this._logger.log(`world <- ${label}: ${added.refusal} -> no answer (sn=${sn})`);
                return;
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
            this._logger.log(`guessed: ${label} is claimable without limit (the owner's ruling): every claim is answered as the first one (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [
                TimeShopFreeRewardClaimed.serialize(productId),
                await ItemHandler.itemUseRowsAnswerAsync(this._db3Repo, { rows: addedRows, usedUp: [] }, this._runtime.nowDotNetTicksText()),
            ]);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /** a move out to the town: 835, the move to the village @param {string} sn */
    async pushTownMoveAsync(sn) {
        const WorldMove = TagManager.WorldMove;
        try {
            if (this._worldTopic.session(sn).charId === null) {
                this._logger.debug?.(`world <- town move before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            this._worldTopic.pushWorld(sn, [WorldMove.serialize(WorldMove.VILLAGE)], String(TagManager.tagOf(WorldMove)));
        } catch (error) {
            this._logger.logError(`town move of sn=${sn} failed`, error);
        }
    }

    /** the event notify ids asked on the way into a village: 1469 @param {string} sn */
    async pushEventNotifyIdsAsync(sn) {
        const Tag = TagManager.EventNotices;
        const code = TagManager.tagOf(Tag);
        try {
            if (this._worldTopic.session(sn).charId === null) {
                this._logger.debug?.(`world <- event notify ids before a character is picked -> no answer (sn=${sn})`);
                return;
            }

            const now = this._runtime.nowUnixMs();
            this._logger.log(`guessed: the event dialog list keeps the events that ended today with IsContinuousDisplay (the split's rule is not known) (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [Tag.serialize(EventNotifyBoard.noticeEventIdsOf(await this._db3Repo.selectEventNotifiesAsync(), now))], String(code));
        } catch (error) {
            this._logger.logError(`event notify ids of sn=${sn} failed`, error);
        }
    }

    /** the Hero's Leap check: its result @param {string} sn */
    async pushHeroLeapCheckAsync(sn) {
        const Tag = TagManager.HeroLeapCheckResult;
        const code = TagManager.tagOf(Tag);
        try {
            if (!this._isHerosLeapEnabled) {
                this._logger.log(`world <- Hero's Leap check disabled -> no answer (sn=${sn})`);
                return;
            }

            this._logger.log(`guessed: Hero's Leap check answered with the held result ${Tag.UNKNOWN_RESULT} (the rule for the result is not known) (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [Tag.serialize(Tag.UNKNOWN_RESULT)], String(code));
        } catch (error) {
            this._logger.logError(`Hero's Leap check of sn=${sn} failed`, error);
        }
    }

    /**
     * the cash shop's category tree, the answer of the catalog ask: the first ask of a session the tree, then the wallet; every
     * later ask the death state, then the wallet (the repeat-ask law). The wallet goes out after the asks the client sent with
     * this one (after a web purchase the storage poll's list comes between: death state, storage list, wallet)
     * @param {string} sn
     * @param {(pushAsync: () => Promise<void>) => Promise<void>} afterQueuedAsks runs pushAsync after the asks already received
     */
    async pushShopCategoryTreeAsync(sn, afterQueuedAsks) {
        const CashShopCategories = TagManager.CashShopCategories;
        const TirCoinBalances = TagManager.TirCoinBalances;
        try {
            const session = this._worldTopic.session(sn);
            if (session.isShopTreeSent) {
                this._worldTopic.pushWorld(sn, [TirCoinBalances.serialize()], String(TagManager.tagOf(TirCoinBalances)));
                await afterQueuedAsks(async () => await this._pushWalletAsync(sn));
                return;
            }
            session.isShopTreeSent = true;
            const tree = CashShopCategories.serialize(await this._shareRepo.selectCashShopCategoriesAsync());
            this._worldTopic.pushWorld(sn, [tree], String(TagManager.tagOf(CashShopCategories)));
            await afterQueuedAsks(async () => await this._pushWalletAsync(sn));
        } catch (error) {
            this._logger.logError(`shop category tree of sn=${sn} failed`, error);
        }
    }

    /** the mall window's open ask: the fixed ack, then the client's own repeat catalog ask takes the death state and the wallet @param {string} sn */
    async pushMallWindowAckAsync(sn) {
        const MallWindowAck = TagManager.MallWindowAck;
        try {
            this._worldTopic.pushWorld(sn, [MallWindowAck.serialize()], String(TagManager.tagOf(MallWindowAck)));
        } catch (error) {
            this._logger.logError(`mall window ack of sn=${sn} failed`, error);
        }
    }

    /** the cash shop's catalog body (the stored catalog file) and the wallet, the answer of the wallet probe
     * @param {string} sn */
    async pushCashShopCatalogAsync(sn) {
        const CharWallet = TagManager.CharWallet;
        const ItemCatalog = TagManager.ItemCatalog;
        try {
            const session = this._worldTopic.session(sn);
            if (session.isWalletSentByRoster) {
                session.isWalletSentByRoster = false;
                return this._logger.debug?.(`world <- wallet probe after a roster -> no answer, the roster flow sent it (sn=${sn})`);
            }
            const wallet = await this._userRepo.selectUserBySnAsync(sn);
            this._worldTopic.pushWorld(sn, [ItemCatalog.serialize()], String(TagManager.tagOf(ItemCatalog)));
            this._worldTopic.pushWorld(sn, [CharWallet.serialize(wallet)], String(TagManager.tagOf(CharWallet)));
        } catch (error) {
            this._logger.logError(`cash shop catalog of sn=${sn} failed`, error);
        }
    }

    /** the account's currencies @param {string} sn */
    async _pushWalletAsync(sn) {
        const CharWallet = TagManager.CharWallet;
        try {
            const wallet = await this._userRepo.selectUserBySnAsync(sn);
            this._worldTopic.pushWorld(sn, [CharWallet.serialize(wallet)], String(TagManager.tagOf(CharWallet)));
        } catch (error) {
            this._logger.logError(`wallet of sn=${sn} failed`, error);
        }
    }

    /** the mall storage poll: the account's storage rows @param {string} sn */
    async pushMallStorageAsync(sn) {
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- mall storage before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const { user_id: userId } = await this._userRepo.selectUserCharAsync(tableCharId(session.charId));
            await this._pushMallStorageListAsync(sn, userId);
        } catch (error) {
            this._logger.logError(`mall storage of sn=${sn} failed`, error);
        }
    }

    async _pushMallStorageListAsync(sn, userId) {
        const MallStorage = TagManager.MallStorageItems;
        this._worldTopic.pushWorld(sn, [MallStorage.serialize(await this._itemRepo.selectMallItemsAsync(userId))], String(TagManager.tagOf(MallStorage)));
    }

    /**
     * a mall storage row taken by the picked char, the row deleted in the same transaction: a currency product (AccountCurrencies) adds
     * its quantity to the account currency -> wallet, storage list, wallet; any other product goes into the bags
     * (ItemHandler.addCharItemsAsync) -> 1065, storage list, wallet. A row that is not there, a product no longer in the catalog or
     * no room: the storage list alone (placeholder: the refused take answer is not known)
     * @param {string} sn @param {{ orderNo: number, productNo: number }} take
     */
    async pushMallStorageTakeAsync(sn, { orderNo, productNo }) {
        const UpsertItems = TagManager.UpsertItems;
        const label = `mall storage take of order ${orderNo}`;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- ${label} before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const { user_id: userId } = await this._userRepo.selectUserCharAsync(charId);
            const row = (await this._itemRepo.selectMallItemsAsync(userId)).find(mallItem => mallItem.order_no === orderNo && mallItem.product_no === productNo) ?? null;
            const column = row === null ? null : AccountCurrencies.columnOfItemClass(ItemKey.parse(row.item_class_key).itemClass);
            if (row !== null && column !== null) {
                const user = await this._userRepo.selectUserBySnAsync(sn);
                await this._writeInTransactionAsync(async trans => {
                    await this._userRepo.updateUserAsync(trans, { ...user, [column]: BigInt(user[column]) + BigInt(row.quantity) });
                    await this._itemRepo.deleteMallItemAsync(trans, userId, orderNo);
                });
                this._logger.log(`world <- ${label} -> ${row.quantity} into ${column} (sn=${sn})`);
                await this._pushWalletAsync(sn);
                await this._pushMallStorageListAsync(sn, userId);
                await this._pushWalletAsync(sn);
                return;
            }
            const added = row === null ? null : await this._addMallProductAsync(charId, row);
            if (added === null || added.refusal !== null) {
                this._logger.log(`world <- ${label} refused (${row === null ? "no such row" : added === null ? "product not in the catalog" : added.refusal}) -> the storage list (sn=${sn})`);
                await this._pushMallStorageListAsync(sn, userId);
                return;
            }
            const rows = await this._writeInTransactionAsync(async trans => {
                const written = await added.writeAsync(trans);
                await this._itemRepo.deleteMallItemAsync(trans, userId, orderNo);
                return written;
            });
            this._evQueue.enqueue(new MallProductTakenEv({ charId: session.charId, occurredAt: this._runtime.nowUnixMs(), itemClass: ItemKey.parse(row.item_class_key).itemClass }));
            this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, rows), this._runtime.nowDotNetTicksText(), [])], String(TagManager.tagOf(UpsertItems)));
            await this._pushMallStorageListAsync(sn, userId);
            await this._pushWalletAsync(sn);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /** the stored product placed in the char's bags, null = a product the catalog no longer has */
    async _addMallProductAsync(charId, row) {
        const product = this._cashShopProducts.get(row.product_no) ?? null;
        if (product === null) return null;
        const now = this._runtime.nowUnixMs();
        const gained = { itemKey: row.item_class_key, quantity: row.quantity, isBound: MallPurchase.IS_BOUND, colours: null, expiresAt: MallPurchase.expiresAtOf(product, now) };
        const grants = GainedItems.grantsOf([gained], await this._db3Repo.selectItemClassesAsync(), await this._db3Repo.selectEquipItemsAsync());
        const { class_id: classId } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
        return await ItemHandler.addCharItemsAsync(this._itemRepo, { charId, classId, now: BigInt(now), heldAfter: null }, grants);
    }

    /** writeAsync inside one transaction, rolled back when it throws @param {(trans: Trans) => Promise<T>} writeAsync @returns {Promise<T>} @template T */
    async _writeInTransactionAsync(writeAsync) {
        const trans = await this._db.beginAsync();
        try {
            const written = await writeAsync(trans);
            await trans.commitAsync();
            return written;
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
    }

    /** the wish list load: the list cleared, no entries @param {string} sn @param {bigint} word the ask's word */
    async pushWishListAsync(sn, word) {
        const WishList = TagManager.WishList;
        try {
            this._worldTopic.pushWorld(sn, [WishList.serialize(WishList.RESULT.CLEAR, word)], String(TagManager.tagOf(WishList)));
        } catch (error) {
            this._logger.logError(`wish list of sn=${sn} failed`, error);
        }
    }

    /**
     * a claim of every battle pass reward: on each line the account opened, every level above its claimed level up to the pass level
     * mails its BattlePassV2LineLevelRewardInfo reward to the account mailbox (EventHandler.battlePassRewardMailAsync) and the line's
     * claim_line history records the level, in one transaction; then the battle pass (1604, as it stands after the claim), the claim's end
     * (1603) and the account mailbox (203). No rewardable period: the mailbox alone
     * @param {string} sn
     */
    async pushBattlePassClaimAllAsync(sn) {
        const BattlePass = TagManager.BattlePass;
        const BattlePassClaimAllDone = TagManager.BattlePassClaimAllDone;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- battle pass claim all before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const now = this._runtime.nowUnixMs();
            const passDeps = { logger: this._logger, eventRepo: this._eventRepo, db3Repo: this._db3Repo };
            const period = await ActivityPeriodHandler.rewardablePeriodAsync({ logger: this._logger, eventRepo: this._eventRepo }, BattlePassBattleActivity.KEY, now);
            const { user_id: userId } = await this._userRepo.selectUserCharAsync(charId);
            if (period !== null) {
                const before = await PartyHandler.battlePassAsync(passDeps, charId, period, now);
                const rewards = (await this._db3Repo.selectBattlePassLineRewardsAsync()).filter(reward => reward.pass_id === period.db3_id);
                const claims = before.lines.filter(line => line.claimed_level < before.level);
                const mails = [];
                for (const line of claims) {
                    for (const reward of rewards.filter(row => row.line_id === line.line_id && row.level > line.claimed_level && row.level <= before.level)) {
                        mails.push(await EventHandler.battlePassRewardMailAsync(this._db3Repo, reward, now));
                    }
                }
                const histories = claims.map(line => ({
                    user_id: userId, char_id: charId, db3_id: period.db3_id, action: BattlePassLines.CLAIM_LINE, target_id: line.line_id, amount: before.level, occurred_at: BigInt(now),
                }));
                if (histories.length > 0) {
                    await this._writeInTransactionAsync(async trans => {
                        for (const { mail, items } of mails) await UserHandler.sendUserMailAsync(trans, this._charRepo, this._userRepo, this._itemRepo, userId, mail, items);
                        await this._eventRepo.insertBattlePassHistoriesAsync(trans, histories);
                    });
                }
                this._logger.log(`guessed: battle pass ${period.db3_id} claim all up to level ${before.level} on ${claims.length} line(s): one account mail per line level (${mails.length}), titled by the line (sn=${sn})`);
                const pass = await PartyHandler.battlePassAsync(passDeps, charId, period, now);
                this._worldTopic.pushWorld(sn, [BattlePass.serialize(pass)], String(TagManager.tagOf(BattlePass)));
                this._worldTopic.pushWorld(sn, [BattlePassClaimAllDone.serialize()], String(TagManager.tagOf(BattlePassClaimAllDone)));
            } else {
                this._logger.log(`rule: ${BattlePassBattleActivity.KEY} has no rewardable period, the battle pass and the claim's end are not sent (sn=${sn})`);
            }
            const mailbox = await MailHandler.userMailsAsync(this._userRepo, this._itemRepo, userId);
            this._worldTopic.pushWorld(sn, [UserMails.serialize(mailbox, this._runtime.nowUnixMs())], String(TagManager.tagOf(UserMails)));
        } catch (error) {
            this._logger.logError(`battle pass claim all of sn=${sn} failed`, error);
        }
    }

    /** the tower probe: the tower floor record as one body, the floor it names not followed @param {string} sn */
    async pushTowerFloorRecordAsync(sn) {
        const TowerFloorRecord = TagManager.TowerFloorRecord;
        try {
            this._logger.log(`open: the tower floor record goes as one body for every probe, the floor and the ids it carries not followed (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [TowerFloorRecord.serialize()], String(TagManager.tagOf(TowerFloorRecord)));
        } catch (error) {
            this._logger.logError(`tower probe of sn=${sn} failed`, error);
        }
    }

    /**
     * the attendance race claim: while the race is rewardable, today's online time is done and today's cell is not claimed, the cell (the
     * days attended) is claimed: its claim_reward history and its AttendanceRaceReward mail to the account mailbox
     * (EventHandler.attendanceRaceRewardMailAsync) in one transaction; then the race (208), the reward (211) and the account mailbox (203).
     * Nothing to claim: the race and the mailbox; no rewardable period: the mailbox alone
     * @param {string} sn
     */
    async pushShopWindowAsync(sn) {
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- shop window before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const now = this._runtime.nowUnixMs();
            const { user_id: userId } = await this._userRepo.selectUserCharAsync(charId);
            const period = await ActivityPeriodHandler.rewardablePeriodAsync({ logger: this._logger, eventRepo: this._eventRepo }, AttendanceRaceBattleActivity.KEY, now);
            if (period === null) {
                this._logger.log(`rule: ${AttendanceRaceBattleActivity.KEY} has no rewardable period, the shop window's race is not sent (sn=${sn})`);
            } else {
                const raceDeps = { logger: this._logger, eventRepo: this._eventRepo, activityRepo: this._activityRepo, db3Repo: this._db3Repo };
                const versions = await this._db3Repo.selectAttendanceRaceVersionsAsync();
                const before = await EventHandler.attendanceRaceAsync(raceDeps, charId, period, now);
                const version = versions.find(row => row.event_version === period.db3_id);
                const isTodayPlayed = BigInt(before.played_ms) >= BigInt(version.delay_seconds) * EventHandler.SECOND_MS;
                const reward = (await this._db3Repo.selectAttendanceRaceRewardsAsync()).find(row => row.event_version === period.db3_id && row.reward_id === before.attended_count) ?? null;
                const isClaimable = isTodayPlayed && !before.is_rewarded && reward !== null;
                if (isClaimable) {
                    const { mail, items } = await EventHandler.attendanceRaceRewardMailAsync(this._db3Repo, reward, now);
                    const claim = {
                        user_id: userId, char_id: charId, db3_id: period.db3_id, action: AttendanceRaceSheet.CLAIM_REWARD, target_id: reward.reward_id,
                        amount: AttendanceRaceSheet.ONCE, occurred_at: BigInt(now),
                    };
                    await this._writeInTransactionAsync(async trans => {
                        await this._eventRepo.insertAttendanceRaceHistoriesAsync(trans, [claim]);
                        await UserHandler.sendUserMailAsync(trans, this._charRepo, this._userRepo, this._itemRepo, userId, mail, items);
                    });
                    this._logger.log(`rule: attendance race ${period.db3_id} cell ${reward.reward_id} claimed: ${reward.reward_item_key} x${reward.reward_count} mailed to the account (sn=${sn})`);
                } else {
                    this._logger.log(`unchecked: attendance race ${period.db3_id} claim with nothing to claim (played ${isTodayPlayed}, claimed today ${before.is_rewarded}, cell ${before.attended_count} ${reward === null ? "has no reward" : "has a reward"}): the race and the mailbox alone (sn=${sn})`);
                }
                const race = isClaimable ? await EventHandler.attendanceRaceAsync(raceDeps, charId, period, now) : before;
                this._worldTopic.pushWorld(sn, [AttendanceRace.serialize(race, versions)], AttendanceRace.name);
                if (isClaimable) {
                    const AttendanceRaceReward = TagManager.AttendanceRaceReward;
                    this._worldTopic.pushWorld(sn, [AttendanceRaceReward.serialize(reward)], String(TagManager.tagOf(AttendanceRaceReward)));
                }
            }
            const mails = await MailHandler.userMailsAsync(this._userRepo, this._itemRepo, userId);
            this._worldTopic.pushWorld(sn, [UserMails.serialize(mails, this._runtime.nowUnixMs())], UserMails.name);
        } catch (error) {
            this._logger.logError(`shop window of sn=${sn} failed`, error);
        }
    }

    /**
     * @param {string} sn
     */
    uncheckedAttendanceRaceChanceUse(sn) {
        this._logger.log(`unchecked: attendance race chance use (AttendanceRaceChancePrice, use_chance histories) nothing done (sn=${sn})`);
    }

    /**
     * the open-shop ask: the shop's purchase restrictions (db3 ShopInfo restricted rows) with the char's purchases left this period;
     * a shop without restricted rows = no answer
     * @param {string} sn @param {string} shop
     */
    async pushShopOpenAsync(sn, shop) {
        const NpcShopCatalog = TagManager.NpcShopCatalog;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- open shop before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const restrictions = (await this._db3Repo.selectNpcShopRestrictionsAsync()).filter(row => ShopRestrictions.isShop(shop, row.shop_key));
            if (restrictions.length === 0) {
                this._logger.log(`world <- open shop ${shop} without restricted entries -> no answer (sn=${sn})`);
                return;
            }
            const boughtByShopInfoId = new Map();
            for (const row of restrictions) {
                const purchase = await this._activityRepo.selectCharShopInfoAsync(Activity.ofPeriodDays(row.period_days), charId, row.shop_info_id);
                if (purchase !== null) boughtByShopInfoId.set(row.shop_info_id, purchase.bought_count);
            }
            const shopKey = ShopRestrictions.shopKeyOf(shop, (await this._db3Repo.selectNpcShopItemsAsync()).map(row => row.shop_key));
            this._worldTopic.pushWorld(sn, [NpcShopCatalog.serialize(shopKey, ShopRestrictions.catalogEntries(restrictions, boughtByShopInfoId))], String(TagManager.tagOf(NpcShopCatalog)));
        } catch (error) {
            this._logger.logError(`open shop ${shop} of sn=${sn} failed`, error);
        }
    }

    /**
     * the char asks for a village channel: a real channel is kept as the favorite channel; during the wait after a pick the ask is only
     * kept (the wait sends the channel), otherwise 800 of that channel, or of the default one when the server chooses; an open village
     * leg is reset after the 800
     * @param {string} sn
     * @param {bigint} channel
     * @param {number} partitionId
     * @param {number} cell
     * @param {Buffer} pose the 48 pose bytes
     */
    async pushChannelEnterAsync(sn, channel, partitionId, cell, pose) {
        const Tag = TagManager.VillageEndpoint;
        const code = TagManager.tagOf(Tag);
        try {
            const session = this._worldTopic.session(sn);
            const oldVillageSocket = this._villageTopic.memberBySn(sn)?.villageSocket ?? null;
            const askedChannel = String(channel);
            if (!WorldService.SERVER_CHOOSES_CHANNEL.has(askedChannel)) this._worldTopic.recordFavoriteChannel(sn, WorldService._channelValue(askedChannel));
            if (session.isWaitingToSendChannelAfterPick) return;
            const villageChannel = WorldService.SERVER_CHOOSES_CHANNEL.has(askedChannel) ? Tag.DEFAULT_CHANNEL : WorldService._channelValue(askedChannel);
            this._villageTopic.enterChannel(sn, villageChannel, this._runtime.randomInt(1, Tag.CREDENTIAL_LIMIT), partitionId, cell, pose);
            session.startVillageEntry();
            const place = this._villageTopic.placeOfSn(sn);

            this._worldTopic.pushWorld(sn, [Tag.serialize(place.channel, this._runtime.bootHost(), Tag.PORT, place.credential)], String(code));
            if (oldVillageSocket !== null) this._villageTopic.resetVillage(oldVillageSocket);
        } catch (error) {
            this._logger.logError(`channel enter of sn=${sn} failed`, error);
        }
    }

    /** the message registry to a new village connection, before its register @param {object} villageSocket */
    async pushConnectAsync(villageSocket) {
        const Tag = TagManager.MessageRegistry;
        const code = TagManager.tagOf(Tag);
        try {
            const packet = Tag.serialize(TagManager.registryMessages());

            this._villageTopic.writeToVillage(villageSocket, packet);
        } catch (error) {
            this._logger.logError(`tag ${code} message registry failed`, error);
        }
    }

    /** a motion to the mover's partition, the mover included; a pose with motionA 0 is neither relayed nor kept @param {object} villageSocket @param {Buffer} pose the 48 bytes */
    async pushMotionAsync(villageSocket, pose) {
        const Tag = TagManager.Pose;
        const code = TagManager.tagOf(Tag);
        try {
            const charId = this._villageTopic.villageCharId(villageSocket);
            if (charId === null) {
                this._logger.logError(`village <- unexpected motion before register -> no answer`);
                return;
            }
            if (pose.readUInt16BE(WorldService.MOTION_A_AT) === 0) {
                this._logger.debug(`village <- motion of ${charId} with motionA 0 -> not relayed`);
                return;
            }
            const packet = Tag.serialize(charId, pose);

            this._villageTopic.publishEvent(charId, { statePatch: { pose }, frame: packet, label: String(code), droppable: true });
        } catch (error) {
            this._logger.logError(`${code} of char ${this._villageTopic.villageCharId(villageSocket)} failed`, error);
        }
    }

    /**
     * a register with no answer: the character is bound to the village leg, nothing more
     * @param {object} villageSocket
     * @param {string} charId the topic form
     */
    async bindRegisterAsync(villageSocket, charId) {
        try {
            await this._bind2Async(villageSocket, charId);
        } catch (error) {
            this._logger.logError(`register of ${charId} failed`, error);
        }
    }

    /**
     * the character is bound to the village leg, the world leg gets its 656; a 799 that put it in a town partition (channel
     * change, login outside the inn) gives its pose, and the snapshot goes out twice once the client reported the village
     * entered (at once when the report came first, else at the report); partition 0 waits for the first poll
     * @param {object} villageSocket
     * @param {string} charId the topic form
     */
    async pushRegisterAsync(villageSocket, charId) {
        const Tag = TagManager.QuickSlotRefresh;
        const code = TagManager.tagOf(Tag);
        try {
            const sn = await this._bind2Async(villageSocket, charId);
            if (sn === null) return;
            const { quick_slots: quickSlots } = CharacterRows.fromRow(await this._charRepo.selectQuickSlotsAsync(tableCharId(charId)));
            if (this._hasCharLeft(charId, sn, "register")) return;
            this._worldTopic.pushWorld(sn, [Tag.serialize(QuickSlots.bar(quickSlots))], String(code));
            const session = this._worldTopic.session(sn);
            const place = this._villageTopic.placeOfSn(sn);
            if (place.partitionId === 0) return;
            const partitionFile = session.guildHouseVisit === null ? VillageWire.partitionFileName(place.partitionId) : GuildHouse.AREA;
            if (partitionFile === null) {
                this._logger.logError(`village <- register after a 799 in partition file id ${place.partitionId.toString(16).toUpperCase().padStart(8, "0")} (not a town served) -> no snapshot`);
                return;
            }
            const location = VillageTopic.locationKey(place.channel, partitionFile);
            const member = this._villageTopic.member(charId);
            if (place.pose !== null) this._villageTopic.keepState(charId, { pose: place.pose });
            this._villageTopic.join(charId, location, this._presence2(member));
            if (!session.isVillageEntryReported) {
                session.holdVillageSnapshot(location);
                return;
            }
            this._writeVillageEntrySnapshot2(villageSocket, location, charId);
        } catch (error) {
            this._logger.logError(`register of ${charId} failed`, error);
        }
    }

    /**
     * a poll that leaves the partition: the leaver gets its removal packets, the pose is forgotten; a leaver in no location (back
     * from a battle) still gets its own 814
     * @param {object} villageSocket
     */
    async pushLeavePollAsync(villageSocket) {
        try {
            const charId = this._villageTopic.villageCharId(villageSocket);
            if (charId === null) {
                this._logger.logError(`village <- unexpected poll before register -> no answer`);
                return;
            }
            const member = this._villageTopic.member(charId);
            const session = this._worldTopic.session(this._worldTopic.snOfChar(charId));
            if (member === null || session === null) {
                this._logger.log(`village <- poll of ${charId}, whose world leg is gone -> no answer`);
                return;
            }
            const packets = member.location === null ? [TagManager.CharLeave.serialize(member.charId)] : this._leave2(member);
            for (const packet of packets) this._villageTopic.writeToVillage(villageSocket, packet);
            this._villageTopic.keepState(charId, { pose: null });
            const sn = this._worldTopic.snOfChar(charId);
            this._villageTopic.moveToPartition(sn, 0, this._villageTopic.placeOfSn(sn).cell);
        } catch (error) {
            this._logger.logError("leave poll failed", error);
        }
    }

    async pushPollAsync(villageSocket, fileId, cell) {
        try {
            const charId = this._villageTopic.villageCharId(villageSocket);
            if (charId === null) {
                this._logger.logError(`village <- unexpected poll before register -> no answer`);
                return;
            }
            const member = this._villageTopic.member(charId);
            const session = this._worldTopic.session(this._worldTopic.snOfChar(charId));
            if (member === null || session === null) {
                this._logger.log(`village <- poll of ${charId}, whose world leg is gone -> no answer`);
                return;
            }
            const sn = this._worldTopic.snOfChar(charId);
            this._villageTopic.moveToPartition(sn, fileId, cell);
            const partitionFile = session.guildHouseVisit === null ? VillageWire.partitionFileName(fileId) : GuildHouse.AREA;
            if (partitionFile === null) {
                this._leave2(member);
                return;
            }
            const location = VillageTopic.locationKey(this._villageTopic.villageChannelOfSn(sn), partitionFile);
            if (!session.villageViewLoaded || member.location === location) return;
            const { packet: appearance } = await this._appearance2Async(charId);
            const departure = this._leave2(member);
            this._villageTopic.keepState(charId, { appearance });
            this._villageTopic.join(charId, location, this._presence2(member));
            for (const packet of [...departure, ...this._snapshot2(location, charId)]) this._villageTopic.writeToVillage(villageSocket, packet);
        } catch (error) {
            this._logger.logError(`poll of partition ${fileId} failed`, error);
        }
    }

    /**
     * the passers-by of dev.js become members at start, a char missing from the tables is left out
     * @param {{ charId: bigint, location: string, pose: Buffer, object?: { itemClass: string } }[]} passersBy object = an OBJECT_STATE
     */
    async dev2Async(passersBy) {
        const members = [];
        for (const { charId, location, pose, object } of passersBy) {
            if (CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId)) === null) {
                this._logger.logError(`passer-by ${charId} is not in the tables -> left out`);
                continue;
            }
            const { name, packet } = await this._appearance2Async(characterIdHex(charId));
            const [item] = object === undefined ? [] : ItemRows.fromRows(await this._itemRepo.selectHeldItemsOfClassesAsync(charId, [object.itemClass]));
            if (object !== undefined && item === undefined) this._logger.logError(`passer-by ${charId} has no ${object.itemClass} item -> no object`);
            members.push({ charId: characterIdHex(charId), name, location, state: { appearance: packet, pose, object: item === undefined ? null : { ownerCharId: String(charId), objectId: String(item.id), state: object } } });
        }
        this._villageTopic.init(members);
    }

    // binds the character, a passer-by of it leaves its place first; returns its sn, null = no session selected it
    async _bind2Async(villageSocket, charId) {
        const sn = this._worldTopic.snOfChar(charId);
        if (sn === null) {
            this._logger.logError(`village <- unexpected register of ${charId}, which no session selected -> no answer`);
            return null;
        }
        const { name, packet } = await this._appearance2Async(charId);
        if (this._hasCharLeft(charId, sn, "register")) return null;
        const passerBy = this._villageTopic.member(charId);
        if (passerBy?.isPasserBy) this._villageTopic.leave(charId, this._removal2(passerBy));
        this._villageTopic.bindVillageChar(villageSocket, charId, { name, state: { appearance: packet, pose: null, object: null } });
        return sn;
    }

    _hasCharLeft(charId, sn, request) {
        if (this._worldTopic.snOfChar(charId) === sn) return false;
        this._logger.log(`village <- ${request} of ${charId}: the char left sn=${sn} meanwhile -> dropped`);
        return true;
    }

    // the char's own appearance as the tables hold it now, to the members around it and to itself on the village lane
    async _publishOwnAppearanceAsync(session, charId) {
        const member = this._villageTopic.member(session.charId);
        if (member === null || member.villageSocket === null) return;
        const { packet } = await CharHandler.charAppearanceAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, this._runtime.nowUnixMs());
        this._villageTopic.publishOwnEvent(member.charId, { statePatch: { appearance: packet }, frame: packet, label: String(TagManager.tagOf(TagManager.CharAppearance)) });
    }

    // the look of a character as the tables hold it now, and its name
    async _appearance2Async(charId) {
        return await CharHandler.charAppearanceAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, tableCharId(charId), this._runtime.nowUnixMs());
    }

    // one member as the others see it: its last 813 (read at its bind and its own joins, renewed by CharService), then 814
    // when its pose is known
    _presence2(member) {
        const Tag = TagManager.Pose;
        return member.state.pose === null ? [member.state.appearance] : [member.state.appearance, Tag.serialize(member.charId, member.state.pose)];
    }

    // the joiner first, then every other member in partition order, then every member's object, then every object placed in the channel
    _snapshot2(location, joinerCharId) {
        const Tag = TagManager.ObjectState;
        const members = this._villageTopic.locationMembers(location);
        const joiner = members.find(member => member.charId === joinerCharId);
        const others = members.filter(member => member.charId !== joinerCharId);
        const presences = [joiner, ...others].flatMap(member => this._presence2(member));
        const objects = members.filter(member => member.state.object).map(member => Tag.serialize(member.state.object, Tag.NOT_FRESH.UPDATE));
        const placed = this._placedObjectsOfChannelOf(joinerCharId).map(object => Tag.serialize(object, Tag.NOT_FRESH.UPDATE));
        return [...presences, ...objects, ...placed];
    }

    // the snapshot of a village entry: two identical passes
    _writeVillageEntrySnapshot2(villageSocket, location, joinerCharId) {
        const packets = [...this._snapshot2(location, joinerCharId), ...this._snapshot2(location, joinerCharId)];
        for (const packet of packets) this._villageTopic.writeToVillage(villageSocket, packet);
    }

    // the leaver leaves; returns what it gets: 812 of itself, of every other member, 820 of every member's object and of every object placed in the channel
    _leave2(member) {
        const CharLeave = TagManager.CharLeave;
        const ObjectRemoved = TagManager.ObjectRemoved;
        if (member.location === null) return [];
        const others = this._villageTopic.locationMembers(member.location).filter(other => other.charId !== member.charId);
        const ordered = [member, ...others];
        const packets = [
            ...ordered.map(({ charId }) => CharLeave.serialize(charId)),
            ...ordered.filter(({ state }) => state.object).map(({ state }) => ObjectRemoved.serialize(state.object, ObjectRemoved.TAKEN_BACK.LEFT_VIEW)),
            ...this._placedObjectsOfChannelOf(member.charId).map(object => ObjectRemoved.serialize(object, ObjectRemoved.TAKEN_BACK.LEFT_VIEW)),
        ];
        this._villageTopic.leave(member.charId, this._removal2(member));
        return packets;
    }

    /** the sn's character leaves its partition: the others get its removal, the leaver gets nothing @param {string} sn */
    async pushLeaveAsync(sn) {
        try {
            VillageHandler.leaveOfSn(this._worldTopic, this._villageTopic, sn);
        } catch (error) {
            this._logger.logError(`leave of sn=${sn} failed`, error);
        }
    }

    /** the village connection is gone: its character leaves, the socket is forgotten @param {object} villageSocket */
    async pushVillageClosedAsync(villageSocket) {
        try {
            const charId = this._villageTopic.villageCharId(villageSocket);
            const member = charId === null ? null : this._villageTopic.member(charId);
            if (member?.villageSocket === villageSocket) this._villageTopic.leave(charId, this._removal2(member));
        } catch (error) {
            this._logger.logError("leave of a closed village connection failed", error);
        }
        this._villageTopic.detachVillage(villageSocket);
    }

    // the leave frame, then the removal of the member's own object
    _removal2(member) {
        return VillageHandler.removalOf(member);
    }

    _placedObjectsOfChannelOf(charId) {
        return this._placedObjectTopic.objectsOfChannel(this._villageTopic.villageChannelOfChar(charId));
    }

    /** a chat line to every player of the sender's village location @param {object} villageSocket @param {string} message @param {number} sayWord */
    async pushSayAsync(villageSocket, message, sayWord) {
        const code = TagManager.tagOf(TagManager.Say);
        try {
            const sender = this._registeredMember(villageSocket, "say");
            if (sender === null) return;
            await VillageHandler.sayAsync({ charRepo: this._charRepo, userRepo: this._userRepo, villageTopic: this._villageTopic }, tableCharId(sender.charId), sender.location, message, sayWord);
        } catch (error) {
            this._logger.logError(`${code} of char ${this._villageTopic.villageCharId(villageSocket)} failed`, error);
        }
    }

    /** an emote text to every player of the actor's village location @param {object} villageSocket @param {string} text */
    async pushEmotionTextAsync(villageSocket, text) {
        const Tag = TagManager.EmotionText;
        const code = TagManager.tagOf(Tag);
        try {
            const actor = this._registeredMember(villageSocket, "emotion text");
            if (actor === null) return;
            const packet = Tag.serialize(actor.name, text);

            this._villageTopic.broadcastToLocation(actor.location, [packet], String(code), true);
        } catch (error) {
            this._logger.logError(`${code} of char ${this._villageTopic.villageCharId(villageSocket)} failed`, error);
        }
    }

    /** an emote voice to every player of the actor's village location @param {object} villageSocket @param {string} voice */
    async pushVoiceAsync(villageSocket, voice) {
        const Tag = TagManager.Voice;
        const code = TagManager.tagOf(Tag);
        try {
            const actor = this._registeredMember(villageSocket, "voice");
            if (actor === null) return;
            const packet = Tag.serialize(actor.charId, voice);

            this._villageTopic.broadcastToLocation(actor.location, [packet], String(code), true);
        } catch (error) {
            this._logger.logError(`${code} of char ${this._villageTopic.villageCharId(villageSocket)} failed`, error);
        }
    }

    /** @param {string} sn @param {{ receiverName: string | null, message: string | null, word: number }} whisper */
    async pushWhisperAsync(sn, whisper) {
        const Whisper = TagManager.Whisper;
        const WhisperFailed = TagManager.WhisperFailed;
        const { REASON } = WhisperFailed;
        try {
            const charId = this._worldTopic.session(sn)?.charId ?? null;
            if (charId === null) {
                this._logger.debug?.(`world <- whisper before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const receiver = whisper.receiverName === null ? null : await this._charRepo.selectCharOfNameAsync(whisper.receiverName);
            const receiverSn = receiver === null ? null : this._worldTopic.snOfChar(characterIdHex(receiver.id));
            const reason = receiver === null ? REASON.NO_SUCH_CHAR : receiverSn === null ? REASON.NOT_ONLINE : receiverSn === sn ? REASON.LOGICAL_ERROR : null;
            if (receiver !== null && this._dev !== null && await this._dev.onWhisperAsync(tableCharId(charId), receiver.id, whisper.message)) return;
            if (reason !== null) {
                this._worldTopic.pushWorld(sn, [WhisperFailed.serialize(whisper.receiverName, reason)], String(TagManager.tagOf(WhisperFailed)));
                return;
            }
            await VillageHandler.whisperAsync({ charRepo: this._charRepo, userRepo: this._userRepo, worldTopic: this._worldTopic }, tableCharId(charId), receiverSn, whisper.message, whisper.word);
        } catch (error) {
            this._logger.logError(`whisper of sn=${sn} failed`, error);
        }
    }

    /** @param {string} sn @param {{ itemId: bigint, isBlessphone: number, isChannel: number, message: string | null, word: number }} line */
    async pushMegaphoneAsync(sn, line) {
        const Megaphone = TagManager.Megaphone;
        const UpsertItems = TagManager.UpsertItems;
        try {
            const session = this._worldTopic.session(sn);
            if ((session?.charId ?? null) === null) {
                this._logger.debug?.(`world <- megaphone before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const now = this._runtime.nowUnixMs();
            const isUsableClass = itemClass => Megaphones.isUsableClass(itemClass, line.isBlessphone, line.isChannel);
            const held = line.itemId === SocialRequests.NO_ITEM
                ? { itemClasses: (await this._db3Repo.selectItemClassesAsync()).map(row => row.item_class_key).filter(isUsableClass) }
                : { itemId: line.itemId };
            const use = await ItemHandler.planItemUseAsync(this._charRepo, this._itemRepo, this._db3Repo, charId, { kind: ItemUse.KIND.MEGAPHONE, ...held, isUsableClass, now: BigInt(now) });
            if (use.refusal !== undefined && line.itemId === SocialRequests.NO_ITEM) {
                throw new Error(`typed megaphone: no held ${Megaphones.classOf(line.isBlessphone, line.isChannel)} (${use.refusal}) -> no answer`);
            }
            if (use.refusal !== undefined) {
                this._logger.logError(`world <- megaphone item ${line.itemId} refused (${use.refusal}) -> no answer (sn=${sn})`);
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
            const channel = this._villageTopic.villageChannelOfSn(sn);
            const titleAnswers = await CharHandler.titleAnswersAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, written.moved, now);

            this._worldTopic.pushWorld(sn, [await ItemHandler.itemUseRowsAnswerAsync(this._db3Repo, written, this._runtime.nowDotNetTicksText())], String(TagManager.tagOf(UpsertItems)));
            const megaphoneLine = await VillageHandler.megaphoneLineAsync({ charRepo: this._charRepo, userRepo: this._userRepo }, charId, line.isChannel, line.message, line.word);
            if (line.isChannel === 0) this._worldTopic.pushWorldAll(megaphoneLine.frames, megaphoneLine.label);
            else this._worldTopic.pushWorldChannel(channel, sn, megaphoneLine.frames, megaphoneLine.label);
            if (titleAnswers.length > 0) this._worldTopic.pushWorld(sn, titleAnswers);
        } catch (error) {
            this._logger.logError(`megaphone of sn=${sn} failed`, error);
        }
    }

    _registeredMember(villageSocket, what) {
        const charId = this._villageTopic.villageCharId(villageSocket);
        const member = charId === null ? null : this._villageTopic.member(charId);
        if (member === null) this._logger.logError(`village <- unexpected ${what} before register -> no answer`);
        return member;
    }

    /**
     * a talk: the step's NpcDialog, its talk line drawn from the NPC's pool of the entry; an NPC outside the table answers the inn welcome
     * @param {string} sn
     * @param {string} npcId
     * @param {string} command
     */
    async pushQueryTalkAsync(sn, npcId, command) {
        const NpcDialog = TagManager.NpcDialog;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- npc talk before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const randomPick = choices => this._runtime.randomPick(choices);
            const { entry, step: tableStep, isDefault } = DialogHandler.npcTalkStep(this._npcScripts, npcId, command, session.npcTalk.greeted, randomPick);
            const step = isDefault ? tableStep : await DialogHandler.npcTalkLineStepAsync({ charRepo: this._charRepo }, tableCharId(session.charId), npcId, entry, command, tableStep, randomPick);
            session.openNpcDialog({ dialogId: this._runtime.nowDotNetTicksText(), npcId, entry, serverCommand: step.serverCommand ?? null, buttons: step.buttons ?? null, storyline: null }, isDefault);

            this._worldTopic.pushWorld(sn, [this._dialog2(session, step.script, {})], String(TagManager.tagOf(NpcDialog)));
        } catch (error) {
            this._logger.logError(`npc talk ${npcId} of sn=${sn} failed`, error);
        }
    }

    /**
     * a companion talk at its bond place: a keyword's talk answers the companion's relationship, the keywords it knows and the keyword's
     * dialog; a greeting answers the first greeting when no talk with the companion is open, else the greeting of the open talk; another
     * topic answers its step. A keyword or topic not in the table = no answer
     * @param {string} sn @param {string} placeId @param {string} command the talk's topic @param {number} keywordId 0 = none
     */
    async pushBondTalkAsync(sn, placeId, command, keywordId) {
        const { CompanionBondProgress, CompanionKeywords, NpcDialog } = TagManager;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- companion talk before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const entry = DialogHandler.bondPlaceEntry(placeId);
            const isTalkOpen = session.npcTalk.dialog !== null && session.npcTalk.dialog.entry === entry;
            const step = DialogHandler.bondTalkStep(entry, isTalkOpen, command, keywordId);
            if (step === null) {
                this._logger.log(`world <- companion talk ${entry.companion} topic "${command}" keyword ${keywordId} not in the table -> no answer (sn=${sn})`);
                return;
            }
            if (command === DialogHandler.GREETING_TOPIC && keywordId === DialogHandler.NO_TALK_KEYWORD) {
                this._logger.log(`guessed: companion talk ${entry.companion} greeting ${isTalkOpen ? "in the open talk" : "with no talk open"} -> the ${isTalkOpen ? "greeting" : "first greeting"} (sn=${sn})`);
            }
            session.openNpcDialog({ dialogId: this._runtime.nowDotNetTicksText(), npcId: entry.companion, entry, serverCommand: step.serverCommand ?? null, buttons: null, storyline: null }, false);
            if (keywordId !== DialogHandler.NO_TALK_KEYWORD) {
                this._worldTopic.pushWorld(sn, [CompanionBondProgress.serialize(entry.companionClass)], String(TagManager.tagOf(CompanionBondProgress)));
                this._worldTopic.pushWorld(sn, [CompanionKeywords.serialize(entry.companionClass, step.keywords)], String(TagManager.tagOf(CompanionKeywords)));
            }
            this._worldTopic.pushWorld(sn, [this._dialog2(session, step.script, {})], String(TagManager.tagOf(NpcDialog)));
        } catch (error) {
            this._logger.logError(`companion talk at ${placeId} of sn=${sn} failed`, error);
        }
    }

    /**
     * a talk naming a storyline: the char's phase script of it at the NPC (DialogHandler dialog entry), its first step's answers;
     * a storyline the char is not at or a script not known = the NPC's own talk
     * @param {string} sn @param {string} npcId @param {string} storylineKey @param {string} command the talk's topic
     */
    async pushStorylineTalkAsync(sn, npcId, storylineKey, command) {
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- storyline talk before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const dialog = { ask: DialogHandler.DIALOG_ASK.OPEN, now: this._runtime.nowUnixMs(), storylineKey, npc: npcId, cursor: null, pick: null, guideId: null };
            const plan = await DialogHandler.planDialogAsync(charId, dialog, { db3Repo: this._db3Repo, charRepo: this._charRepo, itemRepo: this._itemRepo });
            this._logStoryIssues(sn, plan.issues);
            if (plan.hold !== null) {
                this._logger.log(`world <- storyline talk ${storylineKey} at ${npcId} held (${plan.hold}) -> the NPC's own talk (sn=${sn})`);
                await this.pushQueryTalkAsync(sn, npcId, command);
                return;
            }
            const entry = DialogHandler.npcEntry(this._npcScripts, npcId);
            session.openNpcDialog({ dialogId: this._runtime.nowDotNetTicksText(), npcId, entry, serverCommand: null, buttons: null, storyline: plan.cursor }, false);
            await this._pushStoryPlanAsync(sn, session, charId, plan, false);
        } catch (error) {
            this._logger.logError(`storyline talk ${storylineKey} at ${npcId} of sn=${sn} failed`, error);
        }
    }

    /**
     * a today mission's reward claimed (DialogHandler quest entry): MissionProgress at the goal and rewarded, UpsertItems with the
     * reward; a mission not finished or already rewarded = no answer
     * @param {string} sn @param {{ todayMissionId: number }} request
     */
    async pushTodayMissionClaimAsync(sn, { todayMissionId }) {
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- today mission claim before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const quest = { trigger: DialogHandler.QUEST_TRIGGER.TODAY_MISSION_CLAIM, now: this._runtime.nowUnixMs(), todayMissionId, questKey: null };
            const plan = await DialogHandler.planQuestAsync(charId, quest, { db3Repo: this._db3Repo, charRepo: this._charRepo, itemRepo: this._itemRepo, userRepo: this._userRepo });
            this._logStoryIssues(sn, plan.issues);
            if (plan.hold !== null) {
                this._logger.log(`world <- today mission ${todayMissionId} claim refused (${plan.hold}) -> no answer (sn=${sn})`);
                return;
            }
            await this._pushStoryPlanAsync(sn, session, charId, plan, false);
            this._evQueue.enqueue(new TodayMissionClaimedEv({ charId: session.charId, occurredAt: quest.now, todayMissionId }));
        } catch (error) {
            this._logger.logError(`today mission ${todayMissionId} claim of sn=${sn} failed`, error);
        }
    }

    /**
     * a quest-panel notify: the panel notify answer on the route lane with the ask's word echoed, then the interaction-start system message
     * @param {string} sn @param {number} word
     */
    async pushQuestPanelNotifyAsync(sn, word) {
        const { QuestPanelNotifyResult, SystemMessage } = TagManager;
        try {
            const session = this._worldTopic.session(sn);
            const interaction = (await this._db3Repo.selectInteractionsAsync()).find(row => row.interaction_id === word);
            if (session.charId !== null && interaction !== undefined) {
                const accepted = InteractionReward.accepted(interaction, InteractionReward.ACCEPTED_EMOTION_ID, this._runtime.nowUnixMs());
                this._logger.log(`open: the accepted interaction's emotion is ${InteractionReward.ACCEPTED_EMOTION_ID} (its pick is not known) (sn=${sn})`);
                await this._writeInTransactionAsync(async trans => await this._charRepo.updateCharInteractionAsync(trans, tableCharId(session.charId), accepted));
            }
            this._worldTopic.pushWorld(sn, [QuestPanelNotifyResult.serialize(word)], String(TagManager.tagOf(QuestPanelNotifyResult)));
            this._worldTopic.pushWorld(sn, [SystemMessage.serialize(SystemMessage.INTERACTION_START_SUCCESS, SystemMessage.NO_ARGS, SystemMessage.CHAT_KIND)], String(TagManager.tagOf(SystemMessage)));
        } catch (error) {
            this._logger.logError(`quest panel notify of sn=${sn} failed`, error);
        }
    }

    /** the char's town signboards by the signboard rules, the signed-board order kept in the session @param {object} session @param {bigint} charId @returns {Promise<Buffer>} */
    async _signboardsFrameAsync(session, charId) {
        const frames = await DialogHandler.storylineFramesAsync({ db3Repo: this._db3Repo, charRepo: this._charRepo, itemRepo: this._itemRepo }, charId, session.npcTalk.signedOrderByBuilding);
        session.npcTalk.signedOrderByBuilding = frames.signedOrderByBuilding;
        for (const issue of frames.issues) this._logger.log(`guessed: ${issue} (char ${charId})`);
        return frames.signboards;
    }

    _logStoryIssues(sn, issues) {
        for (const issue of issues) this._logger.log(`guessed: ${issue} (sn=${sn})`);
    }

    // the open storyline dialog's next step (an advance, a button), or, for a button its script does not have, the NPC table's step of
    // the button's topic
    async _pushStoryStepAsync(sn, session, ask, pick) {
        const charId = tableCharId(session.charId);
        const dialog = session.npcTalk.dialog;
        const cursor = dialog.storyline;
        const plan = await DialogHandler.planDialogAsync(charId, { ask, now: this._runtime.nowUnixMs(), storylineKey: null, npc: null, cursor, pick, guideId: null }, { db3Repo: this._db3Repo, charRepo: this._charRepo, itemRepo: this._itemRepo });
        this._logStoryIssues(sn, plan.issues);
        if (plan.hold === null) {
            dialog.storyline = plan.cursor;
            await this._pushStoryPlanAsync(sn, session, charId, plan, ask === DialogHandler.DIALOG_ASK.ADVANCE);
            return;
        }
        const topicStep = DialogHandler.npcTopicStepOfStoryButton(this._npcScripts, cursor, dialog.entry, ask, pick);
        if (topicStep === null && ask === DialogHandler.DIALOG_ASK.BUTTON) {
            await this._pushNpcFailoverAsync(sn, session, `storyline dialog button ${pick} held (${plan.hold})`);
            return;
        }
        if (topicStep === null) {
            this._logger.log(`world <- storyline dialog ${ask} ${pick} held (${plan.hold}) -> no answer (sn=${sn})`);
            return;
        }
        const step = dialog.entry === this._npcScripts.default
            ? topicStep.step
            : await DialogHandler.npcTalkLineStepAsync({ charRepo: this._charRepo }, charId, dialog.npcId, dialog.entry, topicStep.topic, topicStep.step, choices => this._runtime.randomPick(choices));
        dialog.storyline = null;
        dialog.serverCommand = Object.hasOwn(step, "serverCommand") ? step.serverCommand : null;
        dialog.buttons = Object.hasOwn(step, "buttons") ? step.buttons : null;
        this._worldTopic.pushWorld(sn, [this._dialog2(session, step.script, {})], String(TagManager.tagOf(TagManager.NpcDialog)));
    }

    /**
     * a story plan written and answered: its item gives placed and its item takes spent with the plan's writes in one transaction
     * (no room or too few held = no answer), then every answer in order; a storyline advance inside a finished UI tutorial's window
     * first carries the tutorial-guide board again while its re-sends last
     */
    async _pushStoryPlanAsync(sn, session, charId, plan, isAdvance) {
        const A = DialogHandler.ANSWER;
        const now = this._runtime.nowUnixMs();
        const { class_id: classId } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
        const itemClasses = await this._db3Repo.selectItemClassesAsync();
        const equipItems = await this._db3Repo.selectEquipItemsAsync();
        const prepared = [];
        for (const answer of plan.answers) {
            if (answer.answer === A.ITEMS_GIVEN) {
                const added = await ItemHandler.addCharItemsAsync(this._itemRepo, { charId, classId, now: BigInt(now), heldAfter: null }, GainedItems.grantsOf(answer.gained, itemClasses, equipItems));
                if (added.refusal !== null) {
                    this._logger.log(`world <- story step: no room for ${answer.gained.map(gained => `${gained.itemKey}x${gained.quantity}`).join(",")} -> no answer (sn=${sn})`);
                    return;
                }
                prepared.push(added);
            } else if (answer.answer === A.ITEMS_TAKEN) {
                const uses = [];
                let left = answer.count;
                for (const item of ItemRows.fromRows(await this._itemRepo.selectHeldItemsOfClassesAsync(charId, [answer.itemClass]))) {
                    if (left === 0) break;
                    const pieces = Math.min(left, item.val.quantity);
                    uses.push([item, pieces]);
                    left -= pieces;
                }
                if (left > 0) {
                    this._logger.log(`world <- story step: ${answer.itemClass} x${answer.count} not held -> no answer (sn=${sn})`);
                    return;
                }
                prepared.push(uses);
            } else {
                prepared.push(null);
            }
        }
        const resend = session.npcTalk.tutorialResend;
        const isResent = isAdvance && resend !== null && resend.remaining > 0
            && (await this._charRepo.selectCharStorylinesAsync(charId)).some(row => row.storyline_key === resend.storylineKey && row.phase !== null);
        const trans = await this._db.beginAsync();
        const written = [];
        try {
            for (const answer of plan.answers) {
                if (answer.answer === A.VOCATION_SET) await CharHandler.setVocationAsync(trans, this._charRepo, answer.char, answer.newVocation, answer.vocationSkillRanks);
            }
            await plan.writeAsync(trans);
            for (const [index, answer] of plan.answers.entries()) {
                if (answer.answer === A.ITEMS_GIVEN) written[index] = { rows: await prepared[index].writeAsync(trans), usedUp: [] };
                if (answer.answer === A.ITEMS_TAKEN) for (const [item, pieces] of prepared[index]) await this._itemRepo.updateConsumedItemAsync(trans, item.id, pieces);
            }
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        if (plan.tutorialStart !== null) session.npcTalk.tutorialStoryline = plan.cursor.storylineKey;
        if (isResent) {
            this._logger.log(`guessed: the tutorial-guide board sent again on a storyline advance (${resend.remaining} left; the advances that carry it are not known) (sn=${sn})`);
            resend.remaining -= 1;
            this._worldTopic.pushWorld(sn, [await DialogHandler.tutorialGuidesFrameAsync(this._charRepo, this._db3Repo, charId)], String(TagManager.tagOf(TagManager.TutorialGuides)));
        }
        const repos = { charRepo: this._charRepo, itemRepo: this._itemRepo, shareRepo: this._shareRepo, db3Repo: this._db3Repo, activityRepo: this._activityRepo };
        for (const [index, answer] of plan.answers.entries()) {
            if (answer.answer === A.VOCATION_SET) {
                for (const { frames, tags } of await CharHandler.vocationSetAnswersAsync(repos, charId, now)) this._worldTopic.pushWorld(sn, frames, tags);
                continue;
            }
            for (const { frame, Tag } of await this._storyAnswerFramesAsync(session, charId, answer, prepared[index], written[index], now)) {
                this._worldTopic.pushWorld(sn, [frame], String(TagManager.tagOf(Tag)));
            }
        }
    }

    // the frames of one story answer
    async _storyAnswerFramesAsync(session, charId, answer, prepared, written, now) {
        const A = DialogHandler.ANSWER;
        const { ActionPoints, AvatarSynthesis, CharRecord, CharStats, CharStorylines, CharTitleProgress, MissionProgress, NpcDialog, QuestRecords, StatRankScore, TownSignboards, TutorialGuides, UpsertItems } = TagManager;
        const record = async () => ({ frame: await CharHandler.charRecordAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, CharRecord.NO_REQUEST, now, 0), Tag: CharRecord });
        switch (answer.answer) {
            case A.TUTORIAL_GUIDES:
                return [{ frame: await DialogHandler.tutorialGuidesFrameAsync(this._charRepo, this._db3Repo, charId), Tag: TutorialGuides }];
            case A.MANUFACTURE_LEARNED:
                return [{ frame: TagManager.ManufactureLearned.serialize(answer.manufactureKey), Tag: TagManager.ManufactureLearned }];
            case A.CHAR_MANUFACTURES:
                return [{ frame: TagManager.CharManufactures.serialize(ManufactureLevels.charSchoolExpsOf(await this._db3Repo.selectManufactureGradesAsync())), Tag: TagManager.CharManufactures }];
            case A.ITEMS_GIVEN:
                return [{ frame: UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, written.rows), this._runtime.nowDotNetTicksText(), []), Tag: UpsertItems }];
            case A.ITEMS_TAKEN: {
                const usedUp = prepared.filter(([item, pieces]) => item.val.quantity <= pieces && AccountGold.isDeletedAtZero(item)).map(([item]) => item.id);
                const leftIds = prepared.filter(([item, pieces]) => item.val.quantity > pieces || !AccountGold.isDeletedAtZero(item)).map(([item]) => item.id);
                const rows = leftIds.length === 0 ? [] : ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync(leftIds));
                return [{ frame: UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, rows), this._runtime.nowDotNetTicksText(), usedUp), Tag: UpsertItems }];
            }
            case A.QUEST_RECORDS: {
                const quests = await PartyHandler.questRecordsAsync(this._charRepo, this._activityRepo, this._db3Repo, charId, now);
                const difficulties = await this._charRepo.selectQuestDifficultiesAsync(charId);
                const counters = await this._charRepo.selectQuestCountersAsync(charId);
                const todayKeys = CoreQuests.todayQuestKeys(await this._db3Repo.selectQuestsAsync(), now);
                return [{ frame: QuestRecords.serialize(quests, difficulties, counters, todayKeys, now, QuestRecords.COUNT_CLEARS, []), Tag: QuestRecords }];
            }
            case A.TITLE: {
                const titleRows = (await this._charRepo.selectCharTitlesAsync(charId)).filter(row => row.title_id === answer.titleId);
                const progress = titleRows.length === 0 ? [] : [{ frame: CharTitleProgress.serialize(titleRows, await CharHandler.titleGoalsAsync(this._db3Repo)), Tag: CharTitleProgress }];
                return [...progress, await record()];
            }
            case A.CHAR_RECORD:
                return [await record()];
            case A.ACTION_POINTS:
                return [{ frame: ActionPoints.serialize(answer.ap, TagManager.ActionPoints.FIXED_MEDITATION_TIME), Tag: ActionPoints }];
            case A.STORYLINES: {
                const frames = await DialogHandler.storylineFramesAsync({ db3Repo: this._db3Repo, charRepo: this._charRepo, itemRepo: this._itemRepo }, charId, session.npcTalk.signedOrderByBuilding);
                session.npcTalk.signedOrderByBuilding = frames.signedOrderByBuilding;
                for (const issue of frames.issues) this._logger.log(`guessed: ${issue} (char ${charId})`);
                const storylines = answer.soleStorylineKey === null ? frames.storylines : await DialogHandler.soleStorylineFrameAsync(this._charRepo, charId, answer.soleStorylineKey);
                return [{ frame: storylines, Tag: CharStorylines }, { frame: frames.signboards, Tag: TownSignboards }];
            }
            case A.DIALOG:
                if (answer.opensNewDialog) session.npcTalk.dialog.dialogId = this._runtime.nowDotNetTicksText();
                return [{ frame: this._dialog2(session, answer.script, {}), Tag: NpcDialog }];
            case A.TITLE_STATS: {
                const stats = await CharHandler.charStatsAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, charId);
                const rank = answer.withStatRank ? [{ frame: StatRankScore.serialize(stats.statRankScore(await this._charRepo.selectCharTitlesAsync(charId))), Tag: StatRankScore }] : [];
                return [
                    ...rank,
                    { frame: CharStats.serialize(stats.compute(await this._countedStatusEffectsAsync(charId, BigInt(now)))), Tag: CharStats },
                    { frame: AvatarSynthesis.serialize(), Tag: AvatarSynthesis },
                ];
            }
            case A.MISSION_PROGRESS:
                return [{ frame: MissionProgress.serialize({ todayMissionId: answer.todayMissionId, progress: answer.progress, rewarded: answer.rewarded }), Tag: MissionProgress }];
            case A.VOCATION_PICKED:
                return await this._vocationPickedFramesAsync(charId, answer.grants, now);
            case A.SKILL_REWARD: {
                const { CharSkills, SkillUnlockFlag } = TagManager;
                return [{ frame: await this._charSkillsFrameAsync(charId), Tag: CharSkills }, { frame: SkillUnlockFlag.serialize(), Tag: SkillUnlockFlag }];
            }
            case A.SKILL_RANK_CHANGED:
                return [{ frame: TagManager.SkillRankChanged.serialize(answer.skillKey, answer.rank), Tag: TagManager.SkillRankChanged }];
            case A.STORYLINE_LIST: {
                if (answer.soleStorylineKey !== null) return [{ frame: await DialogHandler.soleStorylineFrameAsync(this._charRepo, charId, answer.soleStorylineKey), Tag: CharStorylines }];
                const frames = await DialogHandler.storylineFramesAsync({ db3Repo: this._db3Repo, charRepo: this._charRepo, itemRepo: this._itemRepo }, charId, session.npcTalk.signedOrderByBuilding);
                return [{ frame: frames.storylines, Tag: CharStorylines }];
            }
            default:
                throw new Error(`story answer ${answer.answer} is not known`);
        }
    }

    // the char's skill list with its AP and skill enhances
    async _charSkillsFrameAsync(charId) {
        const { CharSkills } = TagManager;
        const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
        const tables = new SkillTables({ skillRanks: await this._db3Repo.selectSkillRanksAsync(), vocationSkillRanks: await this._db3Repo.selectVocationSkillRanksAsync() });
        const { skills } = CharSkillsModel.charSkillsOf(await this._charRepo.selectCharSkillsAsync(charId), char.char_level, tables);
        return CharSkills.serialize(char.ap, Object.entries(skills), await CharHandler.skillEnhancesBySkillAsync(this._charRepo, this._db3Repo, charId));
    }

    /**
     * a vocation picked in a dialog: the skill refresh, the char record, the quick slot refresh, the training points, the transform gauge,
     * the vocation ranks, the quick slot bar, then each auto-given vocation skill granted with its rank
     */
    async _vocationPickedFramesAsync(charId, grants, now) {
        const { SkillRefresh, CharRecord, QuickSlotRefresh, TrainingPoints, TransformGauge, VocationRanks, QuickSlotBar, VocationSkillGrant } = TagManager;
        const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
        const skillRows = await this._charRepo.selectCharSkillsAsync(charId);
        const vocationSkillRanks = await this._db3Repo.selectVocationSkillRanksAsync();
        const { vocationSkills } = CharSkillsModel.charSkillsOf(skillRows, char.char_level, new SkillTables({ skillRanks: await this._db3Repo.selectSkillRanksAsync(), vocationSkillRanks }));
        const bar = QuickSlots.bar(CharacterRows.fromRow(await this._charRepo.selectQuickSlotsAsync(charId)).quick_slots);
        return [
            { frame: SkillRefresh.serialize(), Tag: SkillRefresh },
            { frame: await CharHandler.charRecordAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, CharRecord.NO_REQUEST, now, 0), Tag: CharRecord },
            { frame: QuickSlotRefresh.serialize(bar), Tag: QuickSlotRefresh },
            { frame: TrainingPoints.serialize(char.vocation_tp, skillRows, vocationSkillRanks), Tag: TrainingPoints },
            { frame: TransformGauge.serialize(), Tag: TransformGauge },
            { frame: VocationRanks.serialize(Object.entries(vocationSkills)), Tag: VocationRanks },
            { frame: QuickSlotBar.serialize(bar), Tag: QuickSlotBar },
            ...grants.map(grant => ({ frame: VocationSkillGrant.serialize(grant.skill_key, grant.skill_rank), Tag: VocationSkillGrant })),
        ];
    }

    /**
     * an entry of a shop bought count times: ShopBuy and UpsertItems, then per periodic-mission batch the buy advanced
     * (PeriodicMissionGoals.advance) one PeriodicMissionProgress per mission; refused (unknown entry,
     * over the purchase limit, not enough to pay, no free slot) = ShopBuy failed. A limited entry adds count to the char's purchases of
     * the limit, and the missions their progress, in the same transaction.
     * @param {string} sn
     * @param {string} shop
     * @param {number} entryIndex
     * @param {number} count
     */
    async pushBuyAsync(sn, shop, entryIndex, count) {
        const ShopBuy = TagManager.ShopBuy;
        const UpsertItems = TagManager.UpsertItems;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- shop buy before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const buy = await planBuyAsync(this._charRepo, this._itemRepo, this._activityRepo, this._db3Repo, charId, shop, entryIndex, count, BigInt(this._runtime.nowUnixMs()));
            if (buy.refusal !== undefined) {
                this._logger.log(`world <- shop buy ${shop} entry ${entryIndex} x${count} refused (${buy.refusal}) (sn=${sn})`);
                this._worldTopic.pushWorld(sn, [ShopBuy.serialFailed(TagManager.tagOf(ShopBuy), entryIndex)], String(TagManager.tagOf(ShopBuy)));
                return;
            }
            const batches = await this._periodicMissionBatchesAsync(charId, buy.entry.item_class_key, buy.trade.itemCount);
            const periodTypeOf = new Map((await this._db3Repo.selectPeriodicMissionsAsync()).map(row => [row.mission_id, row.period_type]));
            const trans = await this._db.beginAsync();
            let rows;
            try {
                rows = await writeBuyAsync(trans, this._itemRepo, this._activityRepo, buy);
                for (const progress of batches.flat()) await this._charRepo.upsertPeriodicMissionAsync(trans, Activity.ofPeriodicMissionPeriodType(periodTypeOf.get(progress.mission_id)), charId, progress);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const { entry, trade, usedUp } = buy;
            this._evQueue.enqueue(new ItemBoughtEv({ charId: session.charId, occurredAt: this._runtime.nowUnixMs(), itemClass: trade.itemClass, count: trade.itemCount }));

            this._worldTopic.pushWorld(sn, [ShopBuy.serialize(trade.itemClass, trade.itemCount, entry.cost_item_class_key, trade.totalPrice, entryIndex, trade.purchasesLeft)], String(TagManager.tagOf(ShopBuy)));
            this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, rows), this._runtime.nowDotNetTicksText(), usedUp)], String(TagManager.tagOf(UpsertItems)));
            await this._pushPeriodicMissionBatchesAsync(sn, charId, batches);
        } catch (error) {
            this._logger.logError(`shop buy ${shop} entry ${entryIndex} of sn=${sn} failed`, error);
        }
    }

    /**
     * the trade board batch query: the rows of TradeBoardBatchQuery with the request sequence echoed; a failure = the empty list
     * @param {string} sn @param {{ options: string[], actionSeq: number, filtersA: { key: string, value: string }[], keywords: string[], filtersB: { key: string, value: string }[], chosenName: string }} request
     */
    async pushTradeBoardBatchQueryAsync(sn, { options, actionSeq, filtersA, keywords, filtersB, chosenName }) {
        const CategoryPage = TagManager.SearchItemResult;
        const label = `trade board batch query ${options.join(",")} name "${chosenName}" keywords ${keywords.join(",")} filters ${[...filtersA, ...filtersB].map(filter => `${filter.key}:${filter.value}`).join(",")}`;
        if (this._worldTopic.session(sn).charId === null) {
            this._logger.debug?.(`world <- ${label} before a character is picked -> no answer (sn=${sn})`);
            return;
        }
        let rows;
        try {
            rows = TradeBoardBatchQuery.rowsOf({
                options, chosenName, filters: [...filtersA, ...filtersB], tradeItems: await this._db3Repo.selectTradeBoardItemClassesAsync(), textByToken: this._gameText.selectTextByToken(),
                colourRules: { defaultColourByClass: await this._db3Repo.selectBaseLookColorByClassAsync(), equipInfosByClass: await this._db3Repo.selectEquipItemInfosByClassAsync(), materialClasses: await this._db3Repo.selectMaterialItemClassesAsync() },
            });
            this._logger.log(`world <- ${label} -> ${rows.map(row => row.itemClass).join(",") || "no row"} (sn=${sn})`);
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
            rows = [];
        }
        this._worldTopic.pushWorld(sn, [CategoryPage.serialPage(TagManager.tagOf(CategoryPage), rows, actionSeq)], String(TagManager.tagOf(CategoryPage)));
    }

    // the progress batches a buy of count items of the class makes on the char's running periodic missions
    async _periodicMissionBatchesAsync(charId, itemClass, count) {
        const now = this._runtime.nowUnixMs();
        const missions = await this._db3Repo.selectPeriodicMissionsAsync();
        const textByKey = this._gameText.selectTextByToken();
        const PeriodicMissions = TagManager.PeriodicMissions;
        return PeriodicMissionGoals.advance({
            running: [...PeriodicMissions.pickedOf(PeriodicMissions.WEEKLY, missions, now), ...PeriodicMissions.pickedOf(PeriodicMissions.MONTHLY, missions, now)],
            progress: await this._charRepo.selectPeriodicMissionsAsync(charId),
            purchaseIds: PeriodicMissionGoals.purchaseMissionIds(missions, textByKey, itemClass),
            completionIds: PeriodicMissionGoals.weeklyCompletionMissionIds(missions, textByKey),
            count,
        });
    }

    // every batch's PeriodicMissionProgress records
    async _pushPeriodicMissionBatchesAsync(sn, charId, batches) {
        const PeriodicMissionProgress = TagManager.PeriodicMissionProgress;
        for (const progress of batches.flat()) this._worldTopic.pushWorld(sn, [PeriodicMissionProgress.serialize(progress)], String(TagManager.tagOf(PeriodicMissionProgress)));
    }

    /**
     * count pieces of a bag item for ItemClassInfo.SellPrice each, paid into the char's gold: 727, 1051 and 1061; refused = no answer
     * @param {string} sn
     * @param {bigint} itemId
     * @param {number} count
     */
    async pushSellAsync(sn, itemId, count) {
        const ShopBuyback = TagManager.ShopBuyback;
        const SystemMessage = TagManager.SystemMessage;
        const UpsertItems = TagManager.UpsertItems;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- shop sell before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const sale = await planSellAsync(this._charRepo, this._itemRepo, this._db3Repo, tableCharId(session.charId), itemId, count);
            if (sale.refusal !== undefined) {
                this._logger.log(`world <- shop sell item ${itemId} x${count} refused (${sale.refusal}) (sn=${sn})`);
                return;
            }
            const trans = await this._db.beginAsync();
            let rows;
            try {
                rows = await writeSellAsync(trans, this._itemRepo, sale);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const { trade } = sale;

            this._worldTopic.pushWorld(sn, [ShopBuyback.serialize(itemId, trade.itemClass, count, GOLD_CLASS, trade.gold)], String(TagManager.tagOf(ShopBuyback)));
            this._worldTopic.pushWorld(sn, [SystemMessage.serialize(SystemMessage.SHOP_SELL, [trade.itemClass, String(count), String(trade.gold)], SystemMessage.CHAT_KIND)], String(TagManager.tagOf(SystemMessage)));
            this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, rows), this._runtime.nowDotNetTicksText(), trade.quantityLeft === 0 ? [itemId] : [])], String(TagManager.tagOf(UpsertItems)));
        } catch (error) {
            this._logger.logError(`shop sell item ${itemId} of sn=${sn} failed`, error);
        }
    }

    /**
     * the open dialog's pending server command: ask_repair 946 with the price, do_repair the repair below, any other 946; no pending
     * command or one the table does not have = no answer
     * @param {string} sn
     * @param {bigint} dialogId
     */
    async pushServerCommandAsync(sn, dialogId) {
        const code = TagManager.tagOf(TagManager.NpcDialog);
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- npc server command before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const dialog = session.npcTalk.dialog;
            if (dialog !== null && dialog.storyline) {
                await this._pushStoryStepAsync(sn, session, DialogHandler.DIALOG_ASK.ADVANCE, null);
                return;
            }
            if (dialog === null) {
                this._logger.debug?.(`world <- server command without an open dialog -> no answer (sn=${sn})`);
                return;
            }
            if (dialog.serverCommand === null) {
                await this._pushNpcFailoverAsync(sn, session, "server command without a pending command");
                return;
            }
            const name = dialog.serverCommand;
            const step = DialogHandler.serverCommandStep(dialog.entry, name);
            dialog.dialogId = String(dialogId);
            dialog.serverCommand = step?.serverCommand ?? null;
            dialog.buttons = step?.buttons ?? null;
            if (!step) {
                await this._pushNpcFailoverAsync(sn, session, `server command ${name} not in the table`);
                return;
            }
            const charId = tableCharId(session.charId);
            if (step.completesStoryline !== undefined) {
                await this._pushStorylineCompletedAsync(sn, session, charId, step);
                return;
            }
            if (step.learnsManufacture !== undefined) {
                await this._pushManufactureLearnedAsync(sn, session, charId, step);
                return;
            }
            if (name === "do_repair") {
                // every damaged worn item back to its maximum for the price in gold, in one transaction; less gold than the price = no answer.
                // A repair that changed worn items ends with the char's own appearance on the village lane
                const AvatarSynthesis = TagManager.AvatarSynthesis;
                const CharLook = TagManager.CharLook;
                const CharStats = TagManager.CharStats;
                const NpcDialog = TagManager.NpcDialog;
                const QuickSlotBar = TagManager.QuickSlotBar;
                const QuickSlotRefresh = TagManager.QuickSlotRefresh;
                const UpsertItems = TagManager.UpsertItems;
                const WornItems = TagManager.WornItems;
                const repairTime = BigInt(this._runtime.nowUnixMs());
                const repair = await CharHandler.planRepairWornAsync(this._charRepo, this._itemRepo, this._db3Repo, charId);
                if (repair.isRefused) {
                    this._logger.log(`world <- do_repair price ${repair.price} more than the gold held -> no answer (sn=${sn})`);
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
                if (repair.repairedCount === 0) {
                    this._worldTopic.pushWorld(sn, [this._dialog2(session, step.script, {})], String(TagManager.tagOf(NpcDialog)));
                    return;
                }
                const { rows, worn, char, items, quickSlots } = repair;

                this._worldTopic.pushWorld(sn, [this._dialog2(session, step.script, {})], String(TagManager.tagOf(NpcDialog)));
                this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, rows), this._runtime.nowDotNetTicksText(), [])], String(TagManager.tagOf(UpsertItems)));
                this._worldTopic.pushWorld(sn, [QuickSlotRefresh.serialize(QuickSlots.bar(quickSlots))], String(TagManager.tagOf(QuickSlotRefresh)));
                this._worldTopic.pushWorld(sn, [WornItems.serialize(worn, worn.filter(row => row.equipped_tab !== null))], String(TagManager.tagOf(WornItems)));
                this._worldTopic.pushWorld(sn, [CharLook.serialize(char, items, await this._weaponEffectBasisAsync(charId), await this._crystalStateAsync(charId))], String(TagManager.tagOf(CharLook)));
                this._worldTopic.pushWorld(sn, [QuickSlotBar.serialize(QuickSlots.bar(quickSlots))], String(TagManager.tagOf(QuickSlotBar)));
                this._worldTopic.pushWorld(sn, [CharStats.serialize(stats)], String(TagManager.tagOf(CharStats)));
                this._worldTopic.pushWorld(sn, [AvatarSynthesis.serialize()], String(TagManager.tagOf(AvatarSynthesis)));
                await this._publishOwnAppearanceAsync(session, charId);
                return;
            }
            const values = {};
            if (name === "ask_repair") values.price = String(await CharHandler.repairPriceAsync(this._itemRepo, this._db3Repo, charId));
            if (step.answersBefore !== undefined) {
                const frames = await DialogHandler.bondAnswerFramesAsync({ charRepo: this._charRepo }, dialog.entry, step.answersBefore, charId, this._runtime.nowUnixMs(), BigInt(this._runtime.nowDotNetTicksText()));
                for (const frame of frames) this._worldTopic.pushWorld(sn, [frame]);
            }
            this._worldTopic.pushWorld(sn, [this._dialog2(session, step.script, values)], String(code));
        } catch (error) {
            this._logger.logError(`npc server command of sn=${sn} failed`, error);
        }
    }

    /**
     * a server command step that completes a storyline: the storyline completed, then the step's dialog, the char's storyline list
     * without it, and the town signboards of the world load
     * @param {string} sn @param {object} session @param {bigint} charId @param {{script: Array, completesStoryline: string}} step
     */
    async _pushStorylineCompletedAsync(sn, session, charId, step) {
        const CharStorylines = TagManager.CharStorylines;
        const NpcDialog = TagManager.NpcDialog;
        const TownSignboards = TagManager.TownSignboards;
        const trans = await this._db.beginAsync();
        try {
            await DialogHandler.writeStorylineCompletedAsync(trans, this._charRepo, charId, step.completesStoryline, this._runtime.nowUnixMs());
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        const storylines = ShortcutStorylines.withShortcutsFinished(await this._charRepo.selectCharStorylinesAsync(charId), await this._db3Repo.selectShortcutStorylinesAsync());
        this._worldTopic.pushWorld(sn, [this._dialog2(session, step.script, {})], String(TagManager.tagOf(NpcDialog)));
        this._worldTopic.pushWorld(sn, [CharStorylines.serialize(storylines)], String(TagManager.tagOf(CharStorylines)));
        this._worldTopic.pushWorld(sn, [await this._signboardsFrameAsync(session, charId)], String(TagManager.tagOf(TownSignboards)));
        this._logger.log(`world <- server command completes storyline ${step.completesStoryline} (sn=${sn}, char ${charId})`);
    }

    /**
     * a server command step that teaches a manufacture: the learned manufacture, the char's manufactures with it, the step's dialog; the first
     * learn of a crafting teacher also the mission guide's reward notice and the mission guide
     * @param {string} sn @param {object} session @param {bigint} charId @param {{script: Array, learnsManufacture: string, noticesMissionGuide: boolean}} step
     */
    async _pushManufactureLearnedAsync(sn, session, charId, step) {
        const CharManufactures = TagManager.CharManufactures;
        const CharMissionGuide = TagManager.CharMissionGuide;
        const ManufactureLearned = TagManager.ManufactureLearned;
        const NoticeBoardEntry = TagManager.NoticeBoardEntry;
        const NpcDialog = TagManager.NpcDialog;
        const learnedAt = BigInt(this._runtime.nowUnixMs());
        const trans = await this._db.beginAsync();
        try {
            await DialogHandler.writeManufactureLearnedAsync(trans, this._charRepo, charId, step.learnsManufacture, learnedAt);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        const manufactures = ManufactureLevels.charSchoolExpsOf(await this._db3Repo.selectManufactureGradesAsync());
        const guide = step.noticesMissionGuide ? await DialogHandler.missionGuideFrameAsync(this._charRepo, this._db3Repo, charId) : null;
        this._logger.log(`world <- server command learns manufacture ${step.learnsManufacture} (sn=${sn}, char ${charId})`);

        this._worldTopic.pushWorld(sn, [ManufactureLearned.serialize(step.learnsManufacture)], String(TagManager.tagOf(ManufactureLearned)));
        this._worldTopic.pushWorld(sn, [CharManufactures.serialize(manufactures)], String(TagManager.tagOf(CharManufactures)));
        this._worldTopic.pushWorld(sn, [this._dialog2(session, step.script, {})], String(TagManager.tagOf(NpcDialog)));
        if (guide === null) return;
        this._logger.log(`open: the mission guide progress the manufacture learn makes is not written, the guide goes as held (sn=${sn})`);
        this._worldTopic.pushWorld(sn, [NoticeBoardEntry.serialCraftLearnPlayGuideReward(TagManager.tagOf(NoticeBoardEntry))], String(TagManager.tagOf(NoticeBoardEntry)));
        this._worldTopic.pushWorld(sn, [guide], String(TagManager.tagOf(CharMissionGuide)));
    }

    /** the button step of the last 946 @param {string} sn @param {number} buttonIndex */
    async pushSelectButtonAsync(sn, buttonIndex) {
        const code = TagManager.tagOf(TagManager.NpcDialog);
        try {
            const session = this._worldTopic.session(sn);
            const dialog = session.npcTalk.dialog;
            if (dialog !== null && dialog.storyline && session.charId !== null) {
                await this._pushStoryStepAsync(sn, session, DialogHandler.DIALOG_ASK.BUTTON, buttonIndex);
                return;
            }
            const button = DialogHandler.buttonStep(dialog?.buttons, buttonIndex, manufactureKey => session.charId !== null && ManufactureLevels.isHeld(manufactureKey));
            if (button === null && dialog === null) {
                this._logger.log(`world <- npc button ${buttonIndex} without an open dialog -> no answer (sn=${sn})`);
                return;
            }
            if (button === null) {
                await this._pushNpcFailoverAsync(sn, session, `npc button ${buttonIndex} without a step`);
                return;
            }
            dialog.buttons = button.buttons ?? null;
            dialog.serverCommand = button.serverCommand ?? null;
            this._worldTopic.pushWorld(sn, [this._dialog2(session, button.script, {})], String(code));
        } catch (error) {
            this._logger.logError(`npc button ${buttonIndex} of sn=${sn} failed`, error);
        }
    }

    // an ask of the open dialog the table has no step for: the dialog's failover step, its talk line drawn, so the talk never stalls
    async _pushNpcFailoverAsync(sn, session, what) {
        const dialog = session.npcTalk.dialog;
        const step = await DialogHandler.npcFailoverStepAsync({ charRepo: this._charRepo }, this._npcScripts, tableCharId(session.charId), dialog.npcId, dialog.entry, choices => this._runtime.randomPick(choices));
        dialog.storyline = null;
        dialog.serverCommand = step.serverCommand ?? null;
        dialog.buttons = step.buttons ?? null;
        this._logger.log(`world <- ${what} -> the NPC's failover step (sn=${sn})`);
        this._worldTopic.pushWorld(sn, [this._dialog2(session, step.script, {})], String(TagManager.tagOf(TagManager.NpcDialog)));
    }

    // the step's NpcDialog; counts the 946
    _dialog2(session, script, values) {
        session.npcTalk.dialogCount += 1;
        return DialogHandler.npcDialogFrame(script, values, session.npcTalk.dialog.dialogId, session.npcTalk.dialogCount, choices => this._runtime.randomPick(choices));
    }

    /** the answer of a take from the char box (893) @param {string} sn @param {bigint} mailId */
    async pushTakeCharMailAsync(sn, mailId) {
        await this._pushTakeAsync(sn, mailId, MailTake.BOX.CHAR, TagManager.TakeCharMail, charId => this._charRepo.selectCharMailToTakeAsync(charId, mailId));
    }

    /** the answer of a take from the account box (199) @param {string} sn @param {bigint} mailId */
    async pushTakeUserMailAsync(sn, mailId) {
        await this._pushTakeAsync(sn, mailId, MailTake.BOX.ACCOUNT, TagManager.TakeUserMail, charId => this._userRepo.selectUserMailToTakeAsync(charId, mailId));
    }

    /** the prepaid fund into the wallet balance @param {string} sn @param {bigint} amount */
    async pushWalletDepositAsync(sn, amount) {
        await this._moveWalletAsync(sn, amount, TagManager.SystemMessage.PUT_FUND_SUCCESS);
    }

    /** the wallet balance back into the prepaid fund @param {string} sn @param {bigint} amount */
    async pushWalletWithdrawAsync(sn, amount) {
        await this._moveWalletAsync(sn, -amount, TagManager.SystemMessage.TAKE_OUT_FUND_SUCCESS);
    }

    async _moveWalletAsync(sn, delta, toastKey) {
        const AccountFund = TagManager.AccountFund;
        const UpsertItems = TagManager.UpsertItems;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- wallet move before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const user = await this._userRepo.selectUserBySnAsync(sn);
            if (user === null) throw new Error(`no user of sn ${sn}`);
            const gold = AccountGold.of(ItemRows.fromRows(await this._itemRepo.selectHeldItemsOfClassesAsync(charId, [AccountGold.ITEM_CLASS])));
            const before = user.wallet_gold;
            const after = before + delta;
            const goldQuantity = BigInt(gold.val.quantity) - delta;
            if (after < 0n || goldQuantity < 0n) {
                this._logger.log(`world <- wallet move by ${delta} below zero (wallet ${before}, gold ${gold.val.quantity}) -> no answer (sn=${sn})`);
                return;
            }
            if (goldQuantity > BigInt(AccountGold.MAX)) {
                this._logger.log(`world <- wallet move by ${delta} past the account gold max (wallet ${before}, gold ${gold.val.quantity}) -> no answer (sn=${sn})`);
                return;
            }
            const goldChanged = { ...gold, val: { ...gold.val, quantity: Number(goldQuantity) } };
            const trans = await this._db.beginAsync();
            try {
                await this._userRepo.updateUserAsync(trans, { ...user, wallet_gold: after });
                await this._itemRepo.updateItemAsync(trans, ItemRows.toRow(goldChanged));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const goldRows = InventoryRows.withVals(ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync([goldChanged.id])), [goldChanged]);
            this._worldTopic.pushWorld(sn, [AccountFund.serialize(after)], String(TagManager.tagOf(AccountFund)));
            this._worldTopic.pushWorld(sn, [TagManager.SystemMessage.serialize(toastKey, [before.toString(), after.toString()], TagManager.SystemMessage.NOTICE_KIND)], String(TagManager.tagOf(TagManager.SystemMessage)));
            this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, goldRows), this._runtime.nowDotNetTicksText(), [])], String(TagManager.tagOf(UpsertItems)));
        } catch (error) {
            this._logger.logError(`wallet move of sn=${sn} failed`, error);
        }
    }

    /**
     * the gold market table (simulated, GoldMarketSimulation): the one offer; after a sell the seller's gold row goes first, after a
     * buy the mailbox and the wallet follow (sent on the client's next table ask)
     * @param {string} sn
     */
    async pushGoldMarketOpenAsync(sn) {
        const GoldOffers = TagManager.GoldOffers;
        const UpsertItems = TagManager.UpsertItems;
        const CharMails = TagManager.CharMails;
        try {
            const session = this._worldTopic.session(sn);
            const sold = session.goldMarketSoldRows;
            const isBought = session.isGoldMarketBought;
            session.goldMarketSoldRows = null;
            session.isGoldMarketBought = false;
            if (sold !== null) {
                this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, sold), this._runtime.nowDotNetTicksText(), [])], String(TagManager.tagOf(UpsertItems)));
            }
            this._worldTopic.pushWorld(sn, [GoldOffers.serialize(GoldMarketSimulation.offers())], String(TagManager.tagOf(GoldOffers)));
            if (!isBought) return;
            const charId = tableCharId(session.charId);
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const entries = await MailHandler.charMailsAsync(this._charRepo, this._itemRepo, charId);
            this._worldTopic.pushWorld(sn, [CharMails.serialize(entries, char.char_name, this._runtime.nowUnixMs())], String(TagManager.tagOf(CharMails)));
            await this._pushWalletAsync(sn);
        } catch (error) {
            this._logger.logError(`gold market table of sn=${sn} failed`, error);
        }
    }

    /**
     * a buy from the simulated table: 30 hero coins a lot paid and a type-46 mail of the lots' gold sent to the char, answered by 28 alone
     * (the mailbox and the wallet ride the next table ask); a cart the table or the wallet cannot fill: 28 with no lots, nothing written
     * @param {string} sn @param {{offerId: bigint, lots: number}[]} asks
     */
    async pushGoldMarketBuyAsync(sn, asks) {
        const GoldBuyAck = TagManager.GoldBuyAck;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- gold market buy before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const user = await this._userRepo.selectUserBySnAsync(sn);
            const buy = GoldMarketSimulation.buyOf(asks);
            if (buy === null || BigInt(user.gold_2nd) < buy.cost) {
                this._logger.log(`world <- gold market buy refused (${buy === null ? "not the listed offer" : `gold_2nd ${user.gold_2nd} short of ${buy.cost}`}) (sn=${sn})`);
                this._worldTopic.pushWorld(sn, [GoldBuyAck.serialize(GoldBuyAck.NOTHING_BOUGHT)], String(TagManager.tagOf(GoldBuyAck)));
                return;
            }
            const gold = await this._mailItemAsync(GoldMarketSimulation.GOLD_ITEM_CLASS, GoldMarketSimulation.goldOf(buy.lots));
            const mail = {
                mail_type: MailType.AUCTION_BUY_GIVE, from_char_id: null, mail_title: WorldService.GOLD_BUY_MAIL_TITLE, mail_body: "",
                charge_gold: 0, sent_at: BigInt(this._runtime.nowUnixMs()), expires_at: null, is_read: false, is_received: false,
            };
            await this._writeInTransactionAsync(async trans => {
                await UserHandler.sendMailAsync(trans, this._charRepo, this._itemRepo, charId, mail, [gold]);
                await this._userRepo.updateUserAsync(trans, { ...user, gold_2nd: BigInt(user.gold_2nd) - buy.cost });
            });
            session.isGoldMarketBought = true;
            this._worldTopic.pushWorld(sn, [GoldBuyAck.serialize(BigInt(buy.lots))], String(TagManager.tagOf(GoldBuyAck)));
        } catch (error) {
            this._logger.logError(`gold market buy of sn=${sn} failed`, error);
        }
    }

    /**
     * a sell posting: the lots' gold (and the registration fee) taken from the seller's gold row at once, answered by 32 alone (the
     * row rides the next table ask); SALE_COMPLETION_MS later the sale completes (_completeGoldSaleAsync). Too little gold: 32 with
     * the refusal, nothing written
     * @param {string} sn @param {{price: number, durationMinutes: number, lots: number}} posting
     */
    async pushGoldMarketSellAsync(sn, { price, lots }) {
        const GoldSellAck = TagManager.GoldSellAck;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- gold market sell before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const gold = AccountGold.of(ItemRows.fromRows(await this._itemRepo.selectHeldItemsOfClassesAsync(charId, [GOLD_CLASS])));
            const cost = GoldMarketSimulation.sellGoldOf(lots);
            if (lots < 1 || gold.val.quantity < cost) {
                this._logger.log(`world <- gold market sell of ${lots} lot(s) refused (gold ${gold.val.quantity} short of ${cost}) (sn=${sn})`);
                this._worldTopic.pushWorld(sn, [GoldSellAck.serialize(GoldSellAck.REFUSED, GoldSellAck.REFUSED_MESSAGE)], String(TagManager.tagOf(GoldSellAck)));
                return;
            }
            const goldLeft = { ...gold, val: { ...gold.val, quantity: gold.val.quantity - cost } };
            await this._writeInTransactionAsync(async trans => await this._itemRepo.updateItemAsync(trans, ItemRows.toRow(goldLeft)));
            session.goldMarketSoldRows = InventoryRows.withVals(ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync([goldLeft.id])), [goldLeft]);
            this._worldTopic.pushWorld(sn, [GoldSellAck.serialize(GoldSellAck.SUCCESS, GoldSellAck.SUCCESS_MESSAGE)], String(TagManager.tagOf(GoldSellAck)));
            this._runtime.after(GoldMarketSimulation.SALE_COMPLETION_MS, async () => await this._completeGoldSaleAsync(sn, charId, GoldMarketSimulation.proceedsOf(price, lots)));
        } catch (error) {
            this._logger.logError(`gold market sell of sn=${sn} failed`, error);
        }
    }

    /** the simulated sale completed: a type-47 mail carrying the proceeds as a hero coin item into the seller's box, then the mailbox to the seller when online */
    async _completeGoldSaleAsync(sn, charId, proceeds) {
        const CharMails = TagManager.CharMails;
        try {
            const coins = await this._mailItemAsync(GoldMarketSimulation.saleAttachmentKeyOf(proceeds), 1);
            const mail = {
                mail_type: MailType.AUCTION_SOLD, from_char_id: null, mail_title: WorldService.GOLD_SALE_MAIL_TITLE, mail_body: "",
                charge_gold: 0, sent_at: BigInt(this._runtime.nowUnixMs()), expires_at: null, is_read: false, is_received: false,
            };
            await this._writeInTransactionAsync(async trans => await UserHandler.sendMailAsync(trans, this._charRepo, this._itemRepo, charId, mail, [coins]));
            this._logger.log(`world -> gold market sale completed: ${proceeds} 英雄幣 mailed (sn=${sn})`);
            const session = this._worldTopic.session(sn);
            if (session === null || session.charId === null || tableCharId(session.charId) !== charId) return;
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const entries = await MailHandler.charMailsAsync(this._charRepo, this._itemRepo, charId);
            this._worldTopic.pushWorld(sn, [CharMails.serialize(entries, char.char_name, this._runtime.nowUnixMs())], String(TagManager.tagOf(CharMails)));
        } catch (error) {
            this._logger.logError(`gold market sale of sn=${sn} failed`, error);
        }
    }

    /** a mail attachment item of the key @param {string} itemKey @param {number} quantity @returns {Promise<{ category: string, val: object }>} */
    async _mailItemAsync(itemKey, quantity) {
        const gained = { itemKey, quantity, isBound: false, colours: null, expiresAt: null };
        const { category, val } = GainedItems.grantOf(gained, await this._db3Repo.selectItemClassesAsync(), await this._db3Repo.selectEquipItemsAsync());
        return { category, val };
    }

    /** my sell orders: none (the simulated market keeps no orders) @param {string} sn */
    async pushGoldMarketMySellOrdersAsync(sn) {
        const NoGoldSellOrders = TagManager.NoGoldSellOrders;
        try {
            this._worldTopic.pushWorld(sn, [NoGoldSellOrders.serialize()], String(TagManager.tagOf(NoGoldSellOrders)));
        } catch (error) {
            this._logger.logError(`gold market sell orders of sn=${sn} failed`, error);
        }
    }

    /**
     * every attachment of the mail into the picked char's items, the mail read and received, in one transaction; a currency item
     * attachment (AccountCurrencies, hero coins) is charged into the account currency at once: its VALUE x count added, the item used up.
     * The packets one by one: per attachment 1055 receive (gold: the gold toast), for a currency item also 1065 its new row and the
     * charge notice; then the ack; then 1065 the used-up currency items and the other new rows; then the wallet when charged
     */
    async _pushTakeAsync(sn, mailId, box, result, selectMailAsync) {
        const SystemMessage = TagManager.SystemMessage;
        const UpsertItems = TagManager.UpsertItems;
        const label = `take ${box} mail ${mailId}`;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- ${label} before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const mail = await selectMailAsync(charId);
            const take = await planTakeMailAsync(this._charRepo, this._itemRepo, this._db3Repo, charId, mail, mailId, this._runtime.nowUnixMs());
            if (take.refusal !== undefined) {
                this._logger.log(`world <- ${label} refused (${take.refusal}) (sn=${sn})`);
                await this._worldTopic.pushWorld(sn, [result.serial(TagManager.tagOf(result), mailId, MailTake.resultOf(box, take.refusal))], String(TagManager.tagOf(result)));
                return;
            }
            const { grants } = take;
            const charges = MailTake.chargesOf(grants, take.stackedCurrencyItems);
            const user = charges.size === 0 ? null : await this._userRepo.selectUserBySnAsync(sn);
            const { rows, chargedRows } = await this._writeInTransactionAsync(async trans => await writeTakeMailAsync(trans, this._charRepo, this._itemRepo, this._userRepo, take, user, charges));
            const isChargedRow = row => chargedRows.includes(row);
            const keptRows = rows.filter(row => !isChargedRow(row));
            const itemsFrame = async (frameRows, usedUp) => UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, frameRows), this._runtime.nowDotNetTicksText(), usedUp);

            const packets = [];
            for (const grant of grants) {
                const isGold = grant.val.item_class_key === GOLD_CLASS;
                const receiveArgs = isGold ? MailTake.goldToastArgsOf(grant.quantity) : [ItemAttributes.classWithExpiry(grant.val), String(grant.quantity)];
                packets.push([TagManager.tagOf(SystemMessage), SystemMessage.serialize(isGold ? SystemMessage.RECEIVE_GOLD : SystemMessage.RECEIVE_ITEM, receiveArgs, SystemMessage.CHAT_KIND)]);
                if (MailTake.currencyColumnOf(grant) === null) continue;
                packets.push([TagManager.tagOf(UpsertItems), await itemsFrame(chargedRows.filter(row => row.val.item_class_key === grant.val.item_class_key), [])]);
                packets.push([TagManager.tagOf(SystemMessage), SystemMessage.serialize(SystemMessage.GAMECOIN_CHARGE_SUCCESS, MailTake.CHARGE_NOTICE_ARGS, SystemMessage.NOTICE_KIND)]);
            }
            packets.push([TagManager.tagOf(result), result.serial(TagManager.tagOf(result), mailId, MailTake.resultOf(box, null))]);
            if (keptRows.length + chargedRows.length > 0) packets.push([TagManager.tagOf(UpsertItems), await itemsFrame(keptRows, chargedRows.map(row => row.id))]);
            if (charges.size > 0) packets.push([TagManager.tagOf(TagManager.CharWallet), TagManager.CharWallet.serialize(await this._userRepo.selectUserBySnAsync(sn))]);
            if (take.charge !== null) this._logger.log(`guessed: ${label} paid its cash-on-delivery ${take.mail.charge_gold} gold from the wallet gold${take.charge.paymentMail === null ? " (no sender: no payment mail)" : " and mailed it to the sender"}; the charged take is assumed: its answers are the normal take's with the gold row; the charge-pay mail is from the taker with the letter's title and the empty-content body (sn=${sn})`);
            this._logger.log(`world <- ${label} -> ${packets.length} packet(s) (sn=${sn})`);
            for (const [code, packet] of packets) await this._worldTopic.pushWorld(sn, [packet], String(code));
        } catch (error) {
            this._logger.logError(`${label} of sn=${sn} failed`, error);
        }
    }

    /**
     * a mail opened: marked read when it is in the picked char's box or its account's box, answered with its id; a mail in neither box
     * gets no answer
     * @param {string} sn @param {bigint} mailId
     */
    async pushMailOpenAsync(sn, mailId) {
        const MailOpened = TagManager.MailOpened;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- open mail ${mailId} before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const charBoxMail = await this._charRepo.selectCharMailToTakeAsync(charId, mailId);
            const mail = charBoxMail === null ? await this._userRepo.selectUserMailToTakeAsync(charId, mailId) : charBoxMail;
            if (mail === null) {
                this._logger.log(`world <- open mail ${mailId}: in neither box -> no answer (sn=${sn})`);
                return;
            }
            await this._writeInTransactionAsync(async trans => await this._charRepo.updateMailTakenAsync(trans, { id: mail.id, is_read: true, is_received: mail.is_received }));
            this._worldTopic.pushWorld(sn, [MailOpened.serialize(mailId)], String(TagManager.tagOf(MailOpened)));
        } catch (error) {
            this._logger.logError(`open mail of sn=${sn} failed`, error);
        }
    }

    /**
     * one mail of the picked char's mailbox opened in full: CharMailDetail of the stored mail, the mail marked read; a mail not in the
     * char's mailbox gets no answer
     * @param {string} sn @param {bigint} mailId
     */
    async pushMailDetailAsync(sn, mailId) {
        const CharMailDetail = TagManager.CharMailDetail;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- mail detail ${mailId} before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const entry = (await MailHandler.charMailsAsync(this._charRepo, this._itemRepo, charId)).find(each => BigInt(each.mail.id) === mailId) ?? null;
            if (entry === null) {
                this._logger.log(`world <- mail detail ${mailId}: not in the char's mailbox -> no answer (sn=${sn})`);
                return;
            }
            if (!entry.mail.is_read) await this._writeInTransactionAsync(async trans => await this._charRepo.updateMailTakenAsync(trans, { id: entry.mail.id, is_read: true, is_received: entry.mail.is_received }));
            this._worldTopic.pushWorld(sn, [CharMailDetail.serialize(entry, this._runtime.nowUnixMs())], String(TagManager.tagOf(CharMailDetail)));
        } catch (error) {
            this._logger.logError(`mail detail of sn=${sn} failed`, error);
        }
    }

    /** the compose window's recipient query: the char of the name found -> its name, class and level @param {string} sn @param {string | null} recipientName */
    async pushMailRecipientAsync(sn, recipientName) {
        const MailRecipient = TagManager.MailRecipient;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- mail recipient query before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const recipient = recipientName === null ? null : await this._charRepo.selectCharOfNameAsync(recipientName);
            if (recipient === null) {
                this._logger.log(`guessed: a mail recipient query of no char gets no answer (sn=${sn})`);
                return;
            }
            this._worldTopic.pushWorld(sn, [MailRecipient.serialize(recipient)], String(TagManager.tagOf(MailRecipient)));
        } catch (error) {
            this._logger.logError(`mail recipient query of sn=${sn} failed`, error);
        }
    }

    /**
     * a mail sent to a char: the attached item's count, the gold it carries and the MailTypeInfo fee taken off the sender, the mail into the
     * receiver's box; the sender's changed rows wait for the client's send completion
     * @param {string} sn @param {object} send MailRequests.send2
     */
    async pushMailSendAsync(sn, send) {
        const MailSendAck = TagManager.MailSendAck;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- mail send before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const plan = await planSendMailAsync(this._charRepo, this._itemRepo, this._db3Repo, charId, send, this._runtime.nowUnixMs());
            if (plan.refusal !== undefined) {
                this._logger.log(`guessed: a refused mail send gets no answer: ${plan.refusal} (sn=${sn})`);
                return;
            }
            const stored = await this._writeInTransactionAsync(async trans => await writeSendMailAsync(trans, this._charRepo, this._itemRepo, plan));
            session.sentMailDebit = { rows: plan.changedRows, usedUpItemIds: plan.usedUpItemIds };
            this._logger.log(`world <- mail ${stored.id} of type ${plan.mailType.mail_type} sent to char ${plan.recipient.id}, fee ${plan.fee} (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [MailSendAck.serialize()], String(TagManager.tagOf(MailSendAck)));
        } catch (error) {
            this._logger.logError(`mail send of sn=${sn} failed`, error);
        }
    }

    /** the client's send completion: the sender's changed item rows of the mail just sent, then its mailbox with the sent folder @param {string} sn */
    async pushMailSendCompletedAsync(sn) {
        const UpsertItems = TagManager.UpsertItems;
        const CharMails = TagManager.CharMails;
        try {
            const session = this._worldTopic.session(sn);
            const debit = session.sentMailDebit;
            session.sentMailDebit = null;
            if (session.charId === null || debit === null) {
                this._logger.log(`world <- mail send completed with no mail sent -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, debit.rows), this._runtime.nowDotNetTicksText(), debit.usedUpItemIds)], String(TagManager.tagOf(UpsertItems)));
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const entries = await MailHandler.charMailsAsync(this._charRepo, this._itemRepo, charId);
            const sentEntries = await MailHandler.charSentMailsAsync(this._charRepo, this._itemRepo, charId);
            this._worldTopic.pushWorld(sn, [CharMails.serialWithSentMails(TagManager.tagOf(CharMails), entries, sentEntries, char.char_name, this._runtime.nowUnixMs())], String(TagManager.tagOf(CharMails)));
        } catch (error) {
            this._logger.logError(`mail send completion of sn=${sn} failed`, error);
        }
    }

    /**
     * place / sit / stand / take back: the object state or removal to every player of the char's channel, then the ack to the requester
     * @param {string} sn
     * @param {number} op WorldService.OP
     * @param {bigint} objectId
     * @param {object} state the request's OBJECT_STATE
     */
    async pushObjectRequestAsync(sn, op, objectId, state) {
        const { OP } = WorldService;
        const ObjectAck = TagManager.ObjectAck;
        const ObjectRemoved = TagManager.ObjectRemoved;
        const ObjectState = TagManager.ObjectState;
        const id = String(objectId);
        try {
            const charId = this._worldTopic.session(sn).charId;
            const channel = charId === null ? null : this._villageTopic.villageChannelOfChar(charId);
            const placed = channel === null ? null : this._placedObjectTopic.placedInChannel(channel);
            const known = placed?.get(id) ?? null;
            const ok = placed !== null && (op === OP.PLACE || known !== null);
            this._logger.log(`world <- object request op ${op} object ${id} -> ${ok ? "ok" : "failed"} (sn=${sn})`);
            if (!ok) {
                this._worldTopic.pushWorld(sn, [ObjectAck.serialize(op, ObjectAck.RESULT.FAILED)], String(TagManager.tagOf(ObjectAck)));
                return;
            }
            if (op === OP.TAKE_BACK || op === OP.STAND) this._cancelUseReward(charId, `op ${op}`);
            const objectKey = PlacedObjectTopic.objectKey(channel, id);
            if (op === OP.STAND && this._placedObjectTopic.sitOf(objectKey)?.sitterCharId === charId) this._releaseSit(objectKey);
            if (op === OP.TAKE_BACK) {
                this._releaseOwnerLeave(objectKey);
                this._releaseSit(objectKey);
                placed.delete(id);
                const placedLocation = this._placedObjectTopic.placedLocationOf(objectKey);
                this._placedObjectTopic.deletePlacedLocation(objectKey);
                this._villageTopic.broadcastToLocation(placedLocation, [ObjectRemoved.serialize(known, ObjectRemoved.TAKEN_BACK.BY_OWNER)], String(TagManager.tagOf(ObjectRemoved)));
            } else {
                if (op === OP.SIT) this._startUseReward2(charId, id);
                if (op === OP.SIT) this._keepStandOnSitterLeave(charId, channel, id, known.state);
                if (op === OP.PLACE && known === null) this._keepRemoveOnOwnerLeave(charId, channel, id);
                if (op === OP.PLACE) this._placedObjectTopic.setPlacedLocation(objectKey, this._villageTopic.locationOfChar(charId));
                // using another player's object keeps its owner
                const object = { ownerCharId: known?.ownerCharId ?? WorldService.wireIdOf(charId), objectId: id, state: structuredClone(state) };
                placed.set(id, object);
                const notFresh = op === OP.PLACE ? ObjectState.NOT_FRESH.JUST_PLACED : ObjectState.NOT_FRESH.UPDATE;
                this._villageTopic.broadcastToLocation(this._placedObjectTopic.placedLocationOf(objectKey), [ObjectState.serialize(object, notFresh)], String(TagManager.tagOf(ObjectState)));
            }
            this._worldTopic.pushWorld(sn, [ObjectAck.serialize(op, ObjectAck.RESULT.OK)], String(TagManager.tagOf(ObjectAck)));
        } catch (error) {
            this._logger.logError(`object request op ${op} of ${id} (sn=${sn}) failed`, error);
        }
    }

    _keepRemoveOnOwnerLeave(ownerCharId, channel, objectId) {
        const ownerLeave = { ownerCharId, release: null };
        this._placedObjectTopic.setOwnerLeave(PlacedObjectTopic.objectKey(channel, objectId), ownerLeave);
        ownerLeave.release = this._worldTopic.keepUntilCharLeaves(ownerCharId, () => this._removePlacedOfLeftOwner(channel, objectId, ownerLeave));
    }

    _keepStandOnSitterLeave(sitterCharId, channel, objectId, knownState) {
        const objectKey = PlacedObjectTopic.objectKey(channel, objectId);
        const sameSit = this._placedObjectTopic.sitOf(objectKey);
        const stateBeforeSit = sameSit?.sitterCharId === sitterCharId ? sameSit.stateBeforeSit : structuredClone(knownState);
        const previousObjectKey = this._placedObjectTopic.sitObjectKeyOf(sitterCharId);
        if (previousObjectKey !== null) this._releaseSit(previousObjectKey);
        this._releaseSit(objectKey);
        const sit = { sitterCharId, stateBeforeSit, release: null };
        this._placedObjectTopic.setSit(objectKey, sit);
        sit.release = this._worldTopic.keepUntilCharLeaves(sitterCharId, () => this._standUpLeftSitter(channel, objectId, sit));
    }

    _releaseOwnerLeave(objectKey) {
        const ownerLeave = this._placedObjectTopic.ownerLeaveOf(objectKey);
        if (ownerLeave === null) return;
        this._placedObjectTopic.deleteOwnerLeave(objectKey);
        ownerLeave.release();
    }

    _releaseSit(objectKey) {
        const sit = this._placedObjectTopic.sitOf(objectKey);
        if (sit === null) return;
        this._placedObjectTopic.deleteSit(objectKey);
        sit.release();
    }

    _removePlacedOfLeftOwner(channel, objectId, ownerLeave) {
        const ObjectRemoved = TagManager.ObjectRemoved;
        const objectKey = PlacedObjectTopic.objectKey(channel, objectId);
        if (this._placedObjectTopic.ownerLeaveOf(objectKey) !== ownerLeave) return;
        this._placedObjectTopic.deleteOwnerLeave(objectKey);
        this._releaseSit(objectKey);
        const placed = this._placedObjectTopic.placedInChannel(channel);
        const object = placed.get(objectId) ?? null;
        if (object === null) return;
        placed.delete(objectId);
        const placedLocation = this._placedObjectTopic.placedLocationOf(objectKey);
        this._placedObjectTopic.deletePlacedLocation(objectKey);
        this._logger.log(`state: object ${objectId} of ${ownerLeave.ownerCharId} removed from channel ${channel} (owner left)`);
        this._villageTopic.broadcastToLocationExcept(placedLocation, ownerLeave.ownerCharId,
            [ObjectRemoved.serialize(object, ObjectRemoved.TAKEN_BACK.BY_OWNER)], String(TagManager.tagOf(ObjectRemoved)));
    }

    _standUpLeftSitter(channel, objectId, sit) {
        const ObjectState = TagManager.ObjectState;
        const objectKey = PlacedObjectTopic.objectKey(channel, objectId);
        if (this._placedObjectTopic.sitOf(objectKey) !== sit) return;
        this._placedObjectTopic.deleteSit(objectKey);
        const object = this._placedObjectTopic.placedInChannel(channel).get(objectId) ?? null;
        if (object === null) return;
        if (this._placedObjectTopic.ownerLeaveOf(objectKey)?.ownerCharId === sit.sitterCharId) return;
        object.state = structuredClone(sit.stateBeforeSit);
        this._logger.log(`state: ${sit.sitterCharId} left object ${objectId} in channel ${channel} -> stands up`);
        this._villageTopic.broadcastToLocationExcept(this._placedObjectTopic.placedLocationOf(objectKey), sit.sitterCharId,
            [ObjectState.serialize(object, ObjectState.NOT_FRESH.UPDATE)], String(TagManager.tagOf(ObjectState)));
    }

    /**
     * a placed object's action to every player of the location it was placed in; not a placed object = no answer
     * @param {object} villageSocket
     * @param {bigint} objectId
     * @param {number} action
     * @param {number} actionActive
     */
    async pushObjectActionAsync(villageSocket, objectId, action, actionActive) {
        const Tag = TagManager.ObjectState;
        const code = TagManager.tagOf(Tag);
        try {
            const charId = this._villageTopic.villageCharId(villageSocket);
            const channel = charId === null ? null : this._villageTopic.villageChannelOfChar(charId);
            const object = channel === null ? null : this._placedObjectTopic.placedInChannel(channel).get(String(objectId)) ?? null;
            if (object === null) {
                this._logger.log(`village <- object action of ${objectId}, not a placed object -> no answer`);
                return;
            }
            object.state.action = action;
            object.state.actionActive = actionActive;
            const packet = Tag.serialize(object, Tag.NOT_FRESH.UPDATE);

            this._villageTopic.broadcastToLocation(this._placedObjectTopic.placedLocationOf(PlacedObjectTopic.objectKey(channel, String(objectId))), [packet], String(code), true);
        } catch (error) {
            this._logger.logError(`${code} of object ${objectId} failed`, error);
        }
    }

    /** the guild dialog list of a guild member: no entries; a char outside a guild gets no answer @param {string} sn */
    async pushGuildDialogListAsync(sn) {
        const NoGuildDialogEntries = TagManager.NoGuildDialogEntries;
        try {
            const charId = this._worldTopic.session(sn)?.charId ?? null;
            if (charId === null) {
                this._logger.debug?.(`world <- guild dialog list before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const guild = await this._charRepo.selectGuildOfCharAsync(tableCharId(charId));
            if (guild === null) {
                this._logger.debug?.(`world <- guild dialog list outside a guild -> no answer (sn=${sn})`);
                return;
            }
            this._worldTopic.pushWorld(sn, [NoGuildDialogEntries.serialize()], String(TagManager.tagOf(NoGuildDialogEntries)));
        } catch (error) {
            this._logger.logError(`guild dialog list failed (sn=${sn})`, error);
        }
    }

    /** guild chat: every online member gets the line, the sender included @param {string} sn @param {{ text: string | null, tail: number }} line */
    async pushGuildChatAsync(sn, line) {
        const GuildChat = TagManager.GuildChat;
        try {
            const charId = this._worldTopic.session(sn)?.charId ?? null;
            if (charId === null) {
                this._logger.debug?.(`world <- guild chat before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const guild = await this._charRepo.selectGuildOfCharAsync(tableCharId(charId));
            if (guild === null) {
                this._logger.log(`world <- guild chat outside a guild -> no answer (sn=${sn})`);
                return;
            }
            const members = await this._charRepo.selectGuildMembersAsync(guild.id);
            const sender = members.find(member => BigInt(member.char_id) === tableCharId(charId));
            const family = await this._userRepo.selectUserFamilyAsync(tableCharId(charId));
            const chatLine = GuildChat.serialize({ senderName: sender.char_name, text: line.text, tail: GuildChat.TAIL_PLAIN }, family);
            this._worldTopic.pushGuildMembersOnline(guild.id, () => [{ frames: [chatLine], label: String(TagManager.tagOf(GuildChat)) }]);
        } catch (error) {
            this._logger.logError(`guild chat of sn=${sn} failed`, error);
        }
    }

    /** the guild board: the first page of guilds @param {string} sn */
    async pushGuildBoardAsync(sn) {
        const GuildBoard = TagManager.GuildBoard;
        try {
            const guilds = await this._charRepo.selectGuildBoardAsync(TagManager.GuildMemberUpdate.RANK_MASTER, GuildBoard.PAGE_SIZE);
            this._worldTopic.pushWorld(sn, [GuildBoard.serialize(guilds)], String(TagManager.tagOf(GuildBoard)));
        } catch (error) {
            this._logger.logError(`guild board of sn=${sn} failed`, error);
        }
    }

    /** a guild's profile; no such guild = no answer @param {string} sn @param {bigint} guildId */
    async pushGuildProfileAsync(sn, guildId) {
        const GuildProfile = TagManager.GuildProfile;
        try {
            const guild = await this._charRepo.selectGuildProfileAsync(guildId, TagManager.GuildMemberUpdate.RANK_MASTER);
            if (guild === null) {
                this._logger.log(`world <- guild profile of guild ${guildId}: no such guild -> no answer (sn=${sn})`);
                return;
            }
            this._worldTopic.pushWorld(sn, [GuildProfile.serialize(guild)], String(TagManager.tagOf(GuildProfile)));
        } catch (error) {
            this._logger.logError(`guild profile of sn=${sn} failed`, error);
        }
    }

    /** a guild member's guild connection: the guild result of the connection; another guild than the char's = no answer @param {string} sn @param {bigint} guildId */
    async pushGuildConnectAsync(sn, guildId) {
        const NoGuildResult = TagManager.NoGuildResult;
        try {
            const charId = this._worldTopic.session(sn)?.charId ?? null;
            if (charId === null) {
                this._logger.debug?.(`world <- guild connect before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const guild = await this._charRepo.selectGuildOfCharAsync(tableCharId(charId));
            if (guild === null || BigInt(guild.id) !== guildId) {
                this._logger.log(`world <- guild connect to guild ${guildId} outside it -> no answer (sn=${sn})`);
                return;
            }
            this._worldTopic.pushWorld(sn, [NoGuildResult.serialGuildConnected(TagManager.tagOf(NoGuildResult), BigInt(guild.id))], String(TagManager.tagOf(NoGuildResult)));
            const session = this._worldTopic.session(sn);
            const isJoin = session.guildJoinPendingId === BigInt(guild.id);
            session.guildJoinPendingId = null;
            const daily = await this._guildDailyItemsAsync(sn, tableCharId(charId), true);
            const isAttended = await this._guildAttendanceAsync(tableCharId(charId), BigInt(guild.id));
            if (isJoin) {
                await this._pushGuildJoinFlushAsync(sn, tableCharId(charId), guild, daily);
                return;
            }
            const memberGpFrames = isAttended ? await this._memberGpFramesAsync(tableCharId(charId), BigInt(guild.id)) : [];
            this._pushGuildDailyFrames(sn, daily.notices, daily.informs, memberGpFrames, daily.itemRows);
            const GuildMissions = TagManager.GuildMissions;
            const now = this._runtime.nowUnixMs();
            const missions = GuildMissionBoard.missionsOf(await this._db3Repo.selectGuildMissionsAsync());
            this._logger.log(`unchecked: guild connect -> the guild missions (${missions.map(mission => mission.mission_id).join(", ")}) after the daily guild frames, every mission at progress ${GuildMissionBoard.NO_PROGRESS} (no guild mission progress kept) (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [GuildMissions.serialize(missions, TimeUtil.remainingSeconds(MissionPeriods.nextDailyReset(now), now))], String(TagManager.tagOf(GuildMissions)));
        } catch (error) {
            this._logger.logError(`guild connect of sn=${sn} failed`, error);
        }
    }

    /**
     * the char's daily guild items (GuildHandler.planGuildDailyItemsAsync), written, then their frames; none at all while
     * GuildDailyItems is off or the char has no guild
     * @returns {Promise<{ notices: Buffer[], informs: Buffer[], itemRows: Buffer | null }>}
     */
    async _guildDailyItemsAsync(sn, charId, hasGuild) {
        const plan = await GuildHandler.planGuildDailyItemsAsync({ charRepo: this._charRepo, itemRepo: this._itemRepo, db3Repo: this._db3Repo }, charId, hasGuild, this._runtime.nowUnixMs());
        if (plan === null) return GuildHandler.NO_GUILD_DAILY_FRAMES;
        if (plan.refusal !== null) {
            this._logger.log(`world <- guild daily items refused (${plan.refusal}) -> none given (sn=${sn})`);
            return GuildHandler.NO_GUILD_DAILY_FRAMES;
        }
        let addedRows;
        const trans = await this._db.beginAsync();
        try {
            addedRows = await plan.writeAsync(trans);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        return await GuildHandler.guildDailyFramesAsync(this._db3Repo, plan.topUps, addedRows, this._runtime.nowDotNetTicksText());
    }

    /**
     * the member's guild attendance (GuildHandler.planGuildAttendanceAsync), written
     * @param {bigint} charId @param {bigint} guildId @returns {Promise<boolean>} false = the attendance GP given already (activity_day guild_attendance_gp not null)
     */
    async _guildAttendanceAsync(charId, guildId) {
        const plan = await GuildHandler.planGuildAttendanceAsync({ charRepo: this._charRepo, activityRepo: this._activityRepo, db3Repo: this._db3Repo }, charId, guildId);
        if (plan === null) return false;
        const trans = await this._db.beginAsync();
        try {
            await plan.writeAsync(trans);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        return true;
    }

    /**
     * the member's own record after its GP grew, then the guild's GP
     * @param {bigint} charId @param {bigint} guildId @returns {Promise<{ Message: Function, frame: Buffer }[]>}
     */
    async _memberGpFramesAsync(charId, guildId) {
        const T = TagManager;
        const members = await GuildHandler.memberViewsAsync({ charRepo: this._charRepo, worldTopic: this._worldTopic }, guildId, this._runtime.nowUnixMs());
        const own = members.filter(member => BigInt(member.char_id) === charId);
        const guild = await this._charRepo.selectGuildAsync(guildId);
        return [
            { Message: T.GuildMemberUpdate, frame: T.GuildMemberUpdate.serialGpAwarded(T.tagOf(T.GuildMemberUpdate), own) },
            { Message: T.GuildSnapshotValueA, frame: T.GuildSnapshotValueA.serialize(BigInt(guild.guild_gp)) },
        ];
    }

    // the daily guild items' frames outside a join: the notices, the informs, the member's GP frames, then the item rows
    _pushGuildDailyFrames(sn, notices, informs, memberGpFrames, itemRows) {
        const T = TagManager;
        for (const notice of notices) this._worldTopic.pushWorld(sn, [notice], String(T.tagOf(T.SystemMessage)));
        for (const inform of informs) this._worldTopic.pushWorld(sn, [inform], String(T.tagOf(T.MessengerInform)));
        for (const { Message, frame } of memberGpFrames) this._worldTopic.pushWorld(sn, [frame], String(T.tagOf(Message)));
        if (itemRows !== null) this._worldTopic.pushWorld(sn, [itemRows], String(T.tagOf(T.UpsertItems)));
    }

    // a joined char's first guild connect: the daily guild item notices, the char record, its player info and effects, the
    // medal informs, the connect completion, the pet manager, the invites, the member's own record, the crescent guild
    // quest, the guild's GP, then the daily guild items' rows
    async _pushGuildJoinFlushAsync(sn, charId, guild, daily) {
        const T = TagManager;
        const now = this._runtime.nowUnixMs();
        const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
        const record = await CharHandler.charRecordAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, T.CharRecord.NO_REQUEST, now, 0);
        const dossierTables = await CharHandler.battleDossierTablesAsync({ charRepo: this._charRepo, itemRepo: this._itemRepo, shareRepo: this._shareRepo, db3Repo: this._db3Repo }, charId, now);
        const dossier = T.LaunchShip.dossier({ slot: GuildJoinFlush.DOSSIER_SLOT, key: GuildJoinFlush.DOSSIER_BOARDING_KEY }, ...dossierTables);
        const expeditionBuffLevel = await CharHandler.expeditionBuffLevelAsync(this._charRepo, this._db3Repo, charId);
        const petManager = await CharHandler.petManagerFrameAsync(this._charRepo, charId, now);
        const members = await GuildHandler.memberViewsAsync({ charRepo: this._charRepo, worldTopic: this._worldTopic }, guild.id, now);
        const own = members.filter(member => String(member.char_id) === String(charId));
        const crescentQuest = await PartyHandler.questUpdateAsync(this._charRepo, this._activityRepo, this._db3Repo, charId, T.CrescentGuildQuest.QUEST_KEY, now);
        const difficulties = await this._charRepo.selectQuestDifficultiesAsync(charId);
        const counters = await this._charRepo.selectQuestCountersAsync(charId);
        const guildGp = BigInt((await this._charRepo.selectGuildAsync(BigInt(guild.id))).guild_gp);

        const push = (Message, frame) => this._worldTopic.pushWorld(sn, [frame], String(T.tagOf(Message)));
        for (const notice of daily.notices) push(T.SystemMessage, notice);
        push(T.CharRecord, record);
        push(T.MemberDossier, T.MemberDossier.serialize(GuildJoinFlush.DOSSIER_UNKNOWN1, dossier));
        push(T.ExpeditionEffects, T.ExpeditionEffects.serialGuildJoin(T.tagOf(T.ExpeditionEffects), char.char_name, GuildJoinFlush.DOSSIER_SLOT, expeditionBuffLevel));
        for (const inform of daily.informs) push(T.MessengerInform, inform);
        push(T.GuildConnectComplete, T.GuildConnectComplete.serialize());
        push(T.PetManager, petManager);
        push(T.NoGuildInvites, T.NoGuildInvites.serialize());
        push(T.GuildMemberUpdate, T.GuildMemberUpdate.serialGuildJoin(T.tagOf(T.GuildMemberUpdate), own));
        push(T.CrescentGuildQuest, T.CrescentGuildQuest.serialize(crescentQuest, difficulties, counters));
        push(T.GuildSnapshotValueA, T.GuildSnapshotValueA.serialize(guildGp));
        if (daily.itemRows !== null) push(T.UpsertItems, daily.itemRows);
    }

    /** the guild dialog's presence ask: its acknowledgement @param {string} sn */
    async pushGuildDialogPresenceAsync(sn) {
        const GuildDialogPresenceAck = TagManager.GuildDialogPresenceAck;
        try {
            if (this._worldTopic.session(sn)?.charId == null) {
                this._logger.debug?.(`world <- guild dialog presence before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            this._worldTopic.pushWorld(sn, [GuildDialogPresenceAck.serialize()], String(TagManager.tagOf(GuildDialogPresenceAck)));
        } catch (error) {
            this._logger.logError(`guild dialog presence of sn=${sn} failed`, error);
        }
    }

    /** a candidate guild name checked: Success, or DuplicatedName when a guild has it @param {string} sn @param {string | null} guildName */
    async pushGuildNameCheckAsync(sn, guildName) {
        const GuildNameCheckResult = TagManager.GuildNameCheckResult;
        try {
            if (this._worldTopic.session(sn)?.charId == null) {
                this._logger.debug?.(`world <- guild name check before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            if (guildName === null) {
                this._logger.log(`world <- guild name check without a name -> no answer (sn=${sn})`);
                return;
            }
            const isTaken = await this._charRepo.selectGuildByNameAsync(guildName) !== null;
            const checkResult = isTaken ? GuildNameCheckResult.DUPLICATED_NAME : GuildNameCheckResult.SUCCESS;
            this._worldTopic.pushWorld(sn, [GuildNameCheckResult.serialize(checkResult)], String(TagManager.tagOf(GuildNameCheckResult)));
        } catch (error) {
            this._logger.logError(`guild name check of sn=${sn} failed`, error);
        }
    }

    /**
     * a guildless char creates a guild: a taken name = the create failure; otherwise the guild with the char as its master, then
     * the create result, the storylines, the signboards, the guild result, the char record, the house upgrade state, the guild
     * state, the roster, the snapshot lists, the GP and fund, the master's record before and after its attendance reward, the
     * connect completion, the pet manager, the invites and the crescent guild quest; in a guild already = no answer
     * @param {string} sn @param {string | null} guildName
     */
    async pushGuildCreateAsync(sn, guildName) {
        const T = TagManager;
        try {
            const session = this._worldTopic.session(sn);
            if (session?.charId == null) {
                this._logger.debug?.(`world <- guild create before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            if (guildName === null) {
                this._logger.log(`world <- guild create without a name -> no answer (sn=${sn})`);
                return;
            }
            if (await this._charRepo.selectGuildOfCharAsync(charId) !== null) {
                this._logger.log(`world <- guild create of ${guildName} in a guild already -> no answer (sn=${sn})`);
                return;
            }
            if (await this._charRepo.selectGuildByNameAsync(guildName) !== null) {
                this._worldTopic.pushWorld(sn, [T.NoGuildResult.serialCreateFailed(T.tagOf(T.NoGuildResult), T.NoGuildResult.CREATE_FAIL_DUPLICATED_NAME)], String(T.tagOf(T.NoGuildResult)));
                return;
            }
            const now = this._runtime.nowUnixMs();
            let guildId;
            const trans = await this._db.beginAsync();
            try {
                guildId = await this._charRepo.insertGuildAsync(trans, GuildCreation.newGuild(guildName, now));
                await this._charRepo.insertGuildMemberAsync(trans, GuildCreation.master(charId, guildId));
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._worldTopic.joinGuildOnline(characterIdHex(charId), guildId);
            const guild = await this._charRepo.selectGuildAsync(guildId);
            const members = await GuildHandler.memberViewsAsync({ charRepo: this._charRepo, worldTopic: this._worldTopic }, guildId, now);
            const own = members.filter(member => BigInt(member.char_id) === charId);
            const storylines = ShortcutStorylines.withShortcutsFinished(await this._charRepo.selectCharStorylinesAsync(charId), await this._db3Repo.selectShortcutStorylinesAsync());
            const record = await CharHandler.charRecordAsync(this._charRepo, this._itemRepo, this._shareRepo, this._db3Repo, this._activityRepo, charId, T.CharRecord.NO_REQUEST, now, 0);
            const petManager = await CharHandler.petManagerFrameAsync(this._charRepo, charId, now);
            const crescentQuest = await PartyHandler.questUpdateAsync(this._charRepo, this._activityRepo, this._db3Repo, charId, T.CrescentGuildQuest.QUEST_KEY, now);
            const difficulties = await this._charRepo.selectQuestDifficultiesAsync(charId);
            const counters = await this._charRepo.selectQuestCountersAsync(charId);
            const daily = await this._guildDailyItemsAsync(sn, charId, true);
            await this._guildAttendanceAsync(charId, guildId);
            const guildGpAfterAttendance = BigInt((await this._charRepo.selectGuildAsync(guildId)).guild_gp);
            const ownAfterAttendance = (await GuildHandler.memberViewsAsync({ charRepo: this._charRepo, worldTopic: this._worldTopic }, guildId, now))
                .filter(member => BigInt(member.char_id) === charId);
            const fund = BigInt(guild.fund);

            const push = (Message, frame) => this._worldTopic.pushWorld(sn, [frame], String(T.tagOf(Message)));
            push(T.NoGuildResult, T.NoGuildResult.serialCreated(T.tagOf(T.NoGuildResult), guildId));
            const signboards = await this._signboardsFrameAsync(this._worldTopic.session(sn), charId);
            push(T.CharStorylines, T.CharStorylines.serialize(storylines));
            push(T.TownSignboards, signboards);
            push(T.NoGuildResult, T.NoGuildResult.serialOfGuild(T.tagOf(T.NoGuildResult), guildId));
            push(T.CharRecord, record);
            push(T.GuildHouseUpgradeState, T.GuildHouseUpgradeState.serialize());
            push(T.GuildState, T.GuildState.serialize(guild, members[0], members.length, own[0].member_rank));
            push(T.GuildRoster, T.GuildRoster.serialize(members));
            push(T.NoGuildSnapshotListB, T.NoGuildSnapshotListB.serialize());
            push(T.NoGuildSnapshotListC, T.NoGuildSnapshotListC.serialize());
            push(T.NoGuildStateEntries, T.NoGuildStateEntries.serialize());
            push(T.GuildSnapshotValueA, T.GuildSnapshotValueA.serialize(BigInt(guild.guild_gp)));
            push(T.GuildSnapshotEntries, T.GuildSnapshotEntries.serialize(T.GuildSnapshotEntries.NO_ENTRIES));
            push(T.GuildSnapshotValueB, T.GuildSnapshotValueB.serialize(fund));
            push(T.GuildMemberUpdate, T.GuildMemberUpdate.serialize(own));
            push(T.GuildSnapshotValueA, T.GuildSnapshotValueA.serialize(BigInt(guild.guild_gp)));
            push(T.GuildSnapshotValueB, T.GuildSnapshotValueB.serialize(fund));
            for (const notice of daily.notices) push(T.SystemMessage, notice);
            for (const inform of daily.informs) push(T.MessengerInform, inform);
            push(T.GuildMemberUpdate, T.GuildMemberUpdate.serialGuildJoin(T.tagOf(T.GuildMemberUpdate), ownAfterAttendance));
            push(T.GuildSnapshotValueA, T.GuildSnapshotValueA.serialize(guildGpAfterAttendance));
            push(T.GuildConnectComplete, T.GuildConnectComplete.serialize());
            push(T.PetManager, petManager);
            push(T.NoGuildInvites, T.NoGuildInvites.serialize());
            push(T.CrescentGuildQuest, T.CrescentGuildQuest.serialize(crescentQuest, difficulties, counters));
            if (daily.itemRows !== null) push(T.UpsertItems, daily.itemRows);
            this._logger.log(`guild ${guildId} created by char ${charId}: the mission guide HasGuild reward notice and the mission guide, and the watering can token row, are not sent (sn=${sn})`);
        } catch (error) {
            this._logger.logError(`guild create of sn=${sn} failed`, error);
        }
    }

    /**
     * the guild dialog's mission panel opened: the storylines, the guild state, the signboards, the invites; a guild member's guild
     * state is its guild's
     * @param {string} sn
     */
    async pushGuildMissionPanelAsync(sn) {
        const T = TagManager;
        try {
            const session = this._worldTopic.session(sn);
            if (session?.charId == null) {
                this._logger.debug?.(`world <- guild mission panel before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const storylines = ShortcutStorylines.withShortcutsFinished(await this._charRepo.selectCharStorylinesAsync(charId), await this._db3Repo.selectShortcutStorylinesAsync());
            const guildState = await this._guildStateFrameAsync(charId);
            if (await this._charRepo.selectGuildOfCharAsync(charId) !== null) this._logger.log(`guessed: a guild member's mission panel gets its guild's state in the guildless answer's place (sn=${sn})`);
            const signboards = await this._signboardsFrameAsync(session, charId);
            const push = (Message, frame) => this._worldTopic.pushWorld(sn, [frame], String(T.tagOf(Message)));
            push(T.CharStorylines, T.CharStorylines.serialize(storylines));
            push(T.GuildState, guildState);
            push(T.TownSignboards, signboards);
            push(T.NoGuildInvites, T.NoGuildInvites.serialize());
        } catch (error) {
            this._logger.logError(`guild mission panel of sn=${sn} failed`, error);
        }
    }

    /** the char's guild state frame: guildless, or its guild with the master, the member count and the char's rank @param {bigint} charId */
    async _guildStateFrameAsync(charId) {
        const GuildState = TagManager.GuildState;
        const guild = await this._charRepo.selectGuildOfCharAsync(charId);
        if (guild === null) return GuildState.serialNoGuild(TagManager.tagOf(GuildState));
        const members = await GuildHandler.memberViewsAsync({ charRepo: this._charRepo, worldTopic: this._worldTopic }, guild.id, this._runtime.nowUnixMs());
        const own = members.find(member => BigInt(member.char_id) === charId);
        return GuildState.serialize(guild, members[0], members.length, own.member_rank);
    }

    /** a guild GP shop purchase: the guild has too little GP @param {string} sn */
    async pushGuildGpShopBuyAsync(sn) {
        const SystemMessage = TagManager.SystemMessage;
        try {
            const session = this._worldTopic.session(sn);
            if (session?.charId == null) {
                this._logger.debug?.(`world <- guild GP shop buy before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            if (await this._charRepo.selectGuildOfCharAsync(tableCharId(session.charId)) === null) {
                this._logger.log(`world <- guild GP shop buy outside a guild -> no answer (sn=${sn})`);
                return;
            }
            this._logger.log(`guild GP shop buying is not wired: every guild GP shop purchase is refused as too little GP (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [SystemMessage.serialize(SystemMessage.GUILD_CAN_NOT_BUY_GP, SystemMessage.NO_ARGS, SystemMessage.NOTICE_KIND)], String(TagManager.tagOf(SystemMessage)));
        } catch (error) {
            this._logger.logError(`guild GP shop buy of sn=${sn} failed`, error);
        }
    }

    /** a guild member writes the guild notice @param {string} sn @param {string} notice */
    async pushGuildNoticeWriteAsync(sn, notice) {
        await this._pushGuildTextWriteAsync(sn, notice, TagManager.GuildHistoryAdded.NOTICE_CHANGED);
    }

    /** a guild member writes the guild introduction @param {string} sn @param {string} introduction */
    async pushGuildIntroductionWriteAsync(sn, introduction) {
        await this._pushGuildTextWriteAsync(sn, introduction, TagManager.GuildHistoryAdded.INTRODUCTION_CHANGED);
    }

    /**
     * a guild member writes the guild notice or introduction: the text and a history entry kept, then the guild state with the text
     * and the history entry; outside a guild = no answer
     * @param {string} sn @param {string} text @param {number} historyFieldId GuildHistoryAdded.NOTICE_CHANGED or INTRODUCTION_CHANGED
     */
    async _pushGuildTextWriteAsync(sn, text, historyFieldId) {
        const GuildHistoryAdded = TagManager.GuildHistoryAdded;
        const GuildState = TagManager.GuildState;
        try {
            const session = this._worldTopic.session(sn);
            if (session?.charId == null) {
                this._logger.debug?.(`world <- guild text write before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const guild = await this._charRepo.selectGuildOfCharAsync(charId);
            if (guild === null) {
                this._logger.log(`world <- guild text write outside a guild -> no answer (sn=${sn})`);
                return;
            }
            const writer = (await this._charRepo.selectGuildMembersAsync(guild.id)).find(member => BigInt(member.char_id) === charId);
            const history = { guild_id: guild.id, unknown2: historyFieldId, unknown3: writer.char_name, unknown4: GuildHistoryAdded.NO_SECOND_STRING, unknown5: BigInt(this._runtime.nowDotNetTicksText()) };
            const now = BigInt(this._runtime.nowUnixMs());
            const trans = await this._db.beginAsync();
            try {
                if (historyFieldId === GuildHistoryAdded.NOTICE_CHANGED) await this._charRepo.updateGuildNoticeAsync(trans, guild.id, text, now);
                else await this._charRepo.updateGuildIntroductionAsync(trans, guild.id, text, now);
                await this._charRepo.insertGuildHistoryAsync(trans, history);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            this._logger.log(`guessed: only the writer gets the new guild state and history entry, the other online members are not told (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [await this._guildStateFrameAsync(charId)], String(TagManager.tagOf(GuildState)));
            this._worldTopic.pushWorld(sn, [GuildHistoryAdded.serialize([history], GuildHistoryAdded.HISTORY_PARAM_NOT_APPLICABLE)], String(TagManager.tagOf(GuildHistoryAdded)));
        } catch (error) {
            this._logger.logError(`guild text write of sn=${sn} failed`, error);
        }
    }

    /** a guild house object (the box, the cooking table): the box storage, then the object records, full and short @param {string} sn */
    async pushGuildHouseObjectAsync(sn) {
        const GuildBoxStorage = TagManager.GuildBoxStorage;
        const GuildHouseObjectRecords = TagManager.GuildHouseObjectRecords;
        const routedTag = TagManager.tagOf(GuildHouseObjectRecords);
        try {
            const session = this._worldTopic.session(sn);
            if (session?.charId == null || session.guildHouseVisit === null) {
                this._logger.log(`world <- guild house object outside the house -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const guild = await this._charRepo.selectGuildOfCharAsync(charId);
            if (guild === null) {
                this._logger.log(`world <- guild house object without a guild -> no answer (sn=${sn})`);
                return;
            }
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const boxItems = ItemRows.fromRows(await this._itemRepo.selectGuildItemsAsync(BigInt(guild.id)))
                .map(item => InventoryRows.ofNew({ ...item, tab_no: GuildBoxStorage.BOX_TAB }, char.class_id));
            const boxRows = await ItemHandler.withEnchantLinesAsync(this._db3Repo, boxItems);
            this._worldTopic.pushWorld(sn, [GuildBoxStorage.serialize(boxRows, this._runtime.nowDotNetTicksText())], String(TagManager.tagOf(GuildBoxStorage)));
            this._worldTopic.pushWorld(sn, [GuildHouseObjectRecords.serialize()], String(routedTag));
            this._worldTopic.pushWorld(sn, [GuildHouseObjectRecords.serialShort(routedTag)], String(routedTag));
        } catch (error) {
            this._logger.logError(`guild house object of sn=${sn} failed`, error);
        }
    }

    /**
     * a guild supper used in the guild house: the item used and its timed effects on the char, then the use result, the served supper on the
     * char's house lane and the item;
     * outside the house = NOT_USABLE_CHANNEL, no such item = NO_ITEM, not a supper = NO_POTION_INFO
     * @param {string} sn @param {bigint} itemId
     */
    async pushGuildSupperUseAsync(sn, itemId) {
        const GuildSupperServed = TagManager.GuildSupperServed;
        const GuildSupperUseResult = TagManager.GuildSupperUseResult;
        const UpsertItems = TagManager.UpsertItems;
        const refuse = (result, why) => {
            this._logger.log(`world <- guild supper use ${itemId} refused (${why}) -> result ${result} (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [GuildSupperUseResult.serialize(result)], String(TagManager.tagOf(GuildSupperUseResult)));
        };
        try {
            const session = this._worldTopic.session(sn);
            if (session?.charId == null) {
                this._logger.debug?.(`world <- guild supper use before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            if (session.guildHouseVisit === null) return refuse(GuildSupperUseResult.RESULT_FAIL_NOT_USABLE_CHANNEL, "outside the guild house");
            const charId = tableCharId(session.charId);
            const now = this._runtime.nowUnixMs();
            const use = await ItemHandler.planItemUseAsync(this._charRepo, this._itemRepo, this._db3Repo, charId, { kind: ItemUse.KIND.GUILD_SUPPER, itemId, now: BigInt(now) });
            if (use.refusal !== undefined) return refuse(GuildSupperUseResult.RESULT_FAIL_NO_ITEM, use.refusal);
            const food = GuildSupper.foodOf(await this._db3Repo.selectGuildSupperFoodsAsync(), use.itemClass);
            if (food === null) return refuse(GuildSupperUseResult.RESULT_FAIL_NO_POTION_INFO, use.itemClass);
            const effects = GuildSupper.effectsOf(await this._db3Repo.selectGuildSupperEffectsAsync(), use.itemClass);
            let written;
            const trans = await this._db.beginAsync();
            try {
                written = await ItemHandler.writeItemUseAsync(trans, this._charRepo, this._itemRepo, use, BigInt(now));
                for (const effect of effects) {
                    await this._charRepo.upsertStatusEffectAsync(trans, charId, effect.status_effect_key, effect.effect_level, GuildSupper.endsAt(effect.duration_sec, now));
                }
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const { bathTimeEndsAt, overlapMinEndsAt } = GuildSupper.servedWindowsOf(food, now);
            const served = GuildSupperServed.serialize(use.itemClass, CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId)).char_name, bathTimeEndsAt, overlapMinEndsAt);
            const member = this._villageTopic.member(session.charId);
            this._worldTopic.pushWorld(sn, [GuildSupperUseResult.serialize(GuildSupperUseResult.RESULT_OK)], String(TagManager.tagOf(GuildSupperUseResult)));
            if (member !== null && member.villageSocket !== null) {
                this._logger.log(`open: the served supper goes on the char's own house lane with its two unix-second shaped values as one pair, the other members not told (sn=${sn})`);
                this._villageTopic.writeToVillage(member.villageSocket, served);
            }
            this._worldTopic.pushWorld(sn, [await ItemHandler.itemUseRowsAnswerAsync(this._db3Repo, written, this._runtime.nowDotNetTicksText())], String(TagManager.tagOf(UpsertItems)));
        } catch (error) {
            this._logger.logError(`guild supper use ${itemId} of sn=${sn} failed`, error);
        }
    }

    /** the supper buff asked: the char's status effects @param {string} sn */
    async pushGuildSupperBuffAsync(sn) {
        const CharBuffs = TagManager.CharBuffs;
        try {
            const session = this._worldTopic.session(sn);
            if (session?.charId == null) {
                this._logger.debug?.(`world <- guild supper buff before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const now = this._runtime.nowUnixMs();
            const { char_name: charName } = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const timedEffects = await this._charRepo.selectTimedEffectsAsync(charId, BigInt(now));
            this._worldTopic.pushWorld(sn, [await this._charBuffsAsync(charId, charName, CharBuffs.EXPEDITION_BUFF, timedEffects, now, await CharHandler.expeditionBuffLevelAsync(this._charRepo, this._db3Repo, charId))], String(TagManager.tagOf(CharBuffs)));
        } catch (error) {
            this._logger.logError(`guild supper buff of sn=${sn} failed`, error);
        }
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
     * a guild house object dispense: the vending machine sells its item for gold — the notice, the house result, the item shown,
     * the gold and the item; outside the house or short of gold = the house result's failure; another slot = no answer
     * @param {string} sn @param {number} slot
     */
    async pushGuildHouseDispenseAsync(sn, slot) {
        const GuildHouseResult = TagManager.GuildHouseResult;
        const RandomItemAcquire = TagManager.RandomItemAcquire;
        const SystemMessage = TagManager.SystemMessage;
        const UpsertItems = TagManager.UpsertItems;
        try {
            const session = this._worldTopic.session(sn);
            if (session?.charId == null) {
                this._logger.debug?.(`world <- guild house dispense before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            if (slot === GuildVending.FORTUNE_SLOT) {
                await this._pushFortuneVendingAsync(sn, session, slot);
                return;
            }
            if (slot !== GuildVending.SLOT) {
                this._logger.log(`world <- guild house dispense of slot ${slot} -> no answer (sn=${sn})`);
                return;
            }
            const refuse = (result, reason) => {
                this._logger.log(`world <- guild house vending refused (${reason}) (sn=${sn})`);
                this._worldTopic.pushWorld(sn, [GuildHouseResult.serialize(result)], String(TagManager.tagOf(GuildHouseResult)));
            };
            if (session.guildHouseVisit === null) return refuse(GuildHouseResult.RESULT_STATE_NOT_IN_HOUSE, "outside the house");
            const charId = tableCharId(session.charId);
            const now = BigInt(this._runtime.nowUnixMs());
            const held = ItemRows.fromRows(await this._itemRepo.selectHeldItemsAsync(charId));
            const gold = ShopTrade.goldOf(held);
            if (gold.val.quantity < GuildVending.GOLD_PRICE) return refuse(GuildHouseResult.RESULT_VENDING_FAIL, "short of gold");
            // gold after = gold before - the price
            const paid = { ...gold, val: { ...gold.val, quantity: gold.val.quantity - GuildVending.GOLD_PRICE } };
            const heldAfter = held.map(item => (item.id === gold.id ? paid : item));
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const grants = GainedItems.grantsOf([GainedItems.plain({ itemClass: GuildVending.ITEM_CLASS, quantity: GuildVending.ITEM_QUANTITY, isBound: GuildVending.IS_BOUND })],
                await this._db3Repo.selectItemClassesAsync(), await this._db3Repo.selectEquipItemsAsync());
            const added = await ItemHandler.addCharItemsAsync(this._itemRepo, { charId, classId: char.class_id, now, heldAfter }, grants);
            if (added.refusal !== null) return refuse(GuildHouseResult.RESULT_VENDING_FAIL, added.refusal);
            const goldRows = InventoryRows.withVals(ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync([gold.id])), [paid]);
            let addedRows;
            const trans = await this._db.beginAsync();
            try {
                await this._itemRepo.updateItemAsync(trans, ItemRows.toRow(paid));
                addedRows = await added.writeAsync(trans);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }
            const items = [{ itemClass: GuildVending.ITEM_CLASS, count: GuildVending.ITEM_QUANTITY }];
            this._worldTopic.pushWorld(sn, [SystemMessage.serialize(GuildVending.NOTICE_KEY, [GuildVending.ITEM_CLASS, String(GuildVending.ITEM_QUANTITY)], SystemMessage.CHAT_KIND)], String(TagManager.tagOf(SystemMessage)));
            this._worldTopic.pushWorld(sn, [GuildHouseResult.serialize(GuildHouseResult.RESULT_OK)], String(TagManager.tagOf(GuildHouseResult)));
            this._worldTopic.pushWorld(sn, [RandomItemAcquire.serialVending(TagManager.tagOf(RandomItemAcquire), items)], String(TagManager.tagOf(RandomItemAcquire)));
            this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, [...goldRows, ...addedRows]), this._runtime.nowDotNetTicksText(), [])], String(TagManager.tagOf(UpsertItems)));
        } catch (error) {
            this._logger.logError(`guild house dispense of sn=${sn} failed`, error);
        }
    }

    /**
     * the guild house fortune machine: its GuildHouseVendingObject price paid in gold, one item drawn from its random item (a uniform
     * pick of its pick rows) with its ItemClassInfo ExpireIn; the notice, the items shown, the expiry warning of an expiring item, the
     * gold and the item, the house result. Outside the house, short of gold or no room = the house result's failure
     * @param {string} sn @param {object} session @param {number} slot
     */
    async _pushFortuneVendingAsync(sn, session, slot) {
        const { GuildHouseResult, NoticeBoardEntry, RandomItemAcquire, SystemMessage, UpsertItems } = TagManager;
        const refuse = (result, reason) => {
            this._logger.log(`world <- guild house fortune vending refused (${reason}) (sn=${sn})`);
            this._worldTopic.pushWorld(sn, [GuildHouseResult.serialize(result)], String(TagManager.tagOf(GuildHouseResult)));
        };
        const machine = (await this._db3Repo.selectGuildHouseVendingObjectsAsync()).find(row => row.object_id === slot);
        if (machine === undefined) throw new Error(`GuildHouseVendingObject has no object ${slot}`);
        if (session.guildHouseVisit === null) return refuse(GuildHouseResult.RESULT_STATE_NOT_IN_HOUSE, "outside the house");
        const charId = tableCharId(session.charId);
        const now = this._runtime.nowUnixMs();
        const held = ItemRows.fromRows(await this._itemRepo.selectHeldItemsAsync(charId));
        const gold = ShopTrade.goldOf(held);
        if (gold.val.quantity < machine.price_gold) return refuse(GuildHouseResult.RESULT_VENDING_FAIL, "short of gold");
        // gold after = gold before - PriceGold
        const paid = { ...gold, val: { ...gold.val, quantity: gold.val.quantity - machine.price_gold } };
        const heldAfter = held.map(item => (item.id === gold.id ? paid : item));
        const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
        const contents = (await this._db3Repo.selectPackageContentsAsync()).get(machine.random_item_class);
        if (contents === undefined) throw new Error(`random item ${machine.random_item_class} has no recipe`);
        const itemClasses = await this._db3Repo.selectItemClassesAsync();
        const [drawn] = GainedItems.ofRecipeRows(contents.rows, { classId: char.class_id, now, pickOne: list => this._runtime.randomPick(list), itemClasses });
        if (drawn === undefined) return refuse(GuildHouseResult.RESULT_VENDING_FAIL, `nothing of ${machine.random_item_class} for the class`);
        this._logger.log(`open: the fortune machine's item is a uniform pick of ${machine.random_item_class}'s rows (sn=${sn})`);
        const drawnClass = itemClasses.find(row => row.item_class_key === ItemKey.parse(drawn.itemKey).itemClass);
        const gained = { ...drawn, expiresAt: GuildVending.expiresAtOf(drawnClass, now) };
        const added = await ItemHandler.addCharItemsAsync(this._itemRepo, { charId, classId: char.class_id, now: BigInt(now), heldAfter }, GainedItems.grantsOf([gained], itemClasses, await this._db3Repo.selectEquipItemsAsync()));
        if (added.refusal !== null) return refuse(GuildHouseResult.RESULT_VENDING_FAIL, added.refusal);
        const goldRows = InventoryRows.withVals(ItemRows.fromRows(await this._itemRepo.selectInventoryRowsAsync([gold.id])), [paid]);
        let addedRows;
        const trans = await this._db.beginAsync();
        try {
            await this._itemRepo.updateItemAsync(trans, ItemRows.toRow(paid));
            addedRows = await added.writeAsync(trans);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        const drawnItemClass = drawnClass.item_class_key;
        this._worldTopic.pushWorld(sn, [SystemMessage.serialize(GuildVending.NOTICE_KEY, [drawnItemClass, String(drawn.quantity)], SystemMessage.CHAT_KIND)], String(TagManager.tagOf(SystemMessage)));
        this._worldTopic.pushWorld(sn, [RandomItemAcquire.serialVending(TagManager.tagOf(RandomItemAcquire), [{ itemClass: drawnItemClass, count: drawn.quantity }])], String(TagManager.tagOf(RandomItemAcquire)));
        if (gained.expiresAt !== null) {
            this._worldTopic.pushWorld(sn, [NoticeBoardEntry.serialExpireWarningHours(TagManager.tagOf(NoticeBoardEntry), GuildVending.warningHoursOf(drawnClass))], String(TagManager.tagOf(NoticeBoardEntry)));
        }
        this._worldTopic.pushWorld(sn, [UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, [...goldRows, ...addedRows]), this._runtime.nowDotNetTicksText(), [])], String(TagManager.tagOf(UpsertItems)));
        this._worldTopic.pushWorld(sn, [GuildHouseResult.serialize(GuildHouseResult.RESULT_OK)], String(TagManager.tagOf(GuildHouseResult)));
    }

    /** the guild house ranking statue: the boards of the char's guild, whatever board was asked @param {string} sn @param {number} board */
    async pushGuildRankingAsync(sn, board) {
        const GuildRanking = TagManager.GuildRanking;
        try {
            const charId = this._worldTopic.session(sn)?.charId ?? null;
            if (charId === null) {
                this._logger.debug?.(`world <- guild ranking before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const guild = await this._charRepo.selectGuildOfCharAsync(tableCharId(charId));
            if (guild === null) {
                this._logger.log(`world <- guild ranking board ${board} outside a guild -> no answer (sn=${sn})`);
                return;
            }
            const boards = GuildRankingBoards.of(await this._charRepo.selectGuildMembersAsync(guild.id));
            this._worldTopic.pushWorld(sn, [GuildRanking.serialize(boards)], String(TagManager.tagOf(GuildRanking)));
        } catch (error) {
            this._logger.logError(`guild ranking of sn=${sn} failed`, error);
        }
    }

    /** the guild house enter: the enter ack, the member's record in the house, then the house's village endpoint @param {string} sn */
    async pushGuildHouseEnterAsync(sn) {
        const GuildEnterAck = TagManager.GuildEnterAck;
        const Endpoint = TagManager.VillageEndpoint;
        try {
            const session = this._worldTopic.session(sn);
            if (session.charId === null) {
                this._logger.debug?.(`world <- guild house enter before a character is picked -> no answer (sn=${sn})`);
                return;
            }
            const charId = tableCharId(session.charId);
            const guild = await this._charRepo.selectGuildOfCharAsync(charId);
            if (guild === null || session.guildHouseVisit !== null) {
                this._logger.log(`world <- guild house enter ${guild === null ? "outside a guild" : "inside the house"} -> no answer (sn=${sn})`);
                return;
            }
            const place = this._villageTopic.placeOfSn(sn);
            const back = { channel: place.channel, partitionId: place.partitionId, cell: place.cell, pose: place.pose };
            if (back.channel === null) throw new Error("guild house enter outside a village channel");

            this._worldTopic.pushWorld(sn, [GuildEnterAck.serialize()], String(TagManager.tagOf(GuildEnterAck)));
            session.guildHouseVisit = { guildId: guild.id, isArrived: false, back };
            await GuildHandler.pushMemberStateAsync({ charRepo: this._charRepo, worldTopic: this._worldTopic }, charId, { isOnline: GuildHandler.IS_ONLINE, isInHouse: GuildHandler.IS_IN_HOUSE, isOwnRecordSent: true, isOnlineNoticeSent: false });
            await this.pushLeaveAsync(sn);
            const oldVillageSocket = this._villageTopic.memberBySn(sn)?.villageSocket ?? null;
            this._villageTopic.enterChannel(sn, GuildHouse.endpointIdOf(guild.id), this._runtime.randomInt(1, Endpoint.CREDENTIAL_LIMIT), GuildHouse.NO_PARTITION, GuildHouse.NO_CELL, GuildHouse.NO_POSE);
            session.startVillageEntry();
            const housePlace = this._villageTopic.placeOfSn(sn);
            this._worldTopic.pushWorld(sn, [Endpoint.serialize(housePlace.channel, this._runtime.bootHost(), Endpoint.PORT, housePlace.credential)], String(TagManager.tagOf(Endpoint)));
            if (oldVillageSocket !== null) this._villageTopic.resetVillage(oldVillageSocket);
        } catch (error) {
            this._logger.logError(`guild house enter of sn=${sn} failed`, error);
        }
    }

    /** the first zone arrival after a guild house enter: the house's guild state @param {string} sn @returns {Promise<boolean>} false = not a house arrival */
    async pushGuildHouseArrivedAsync(sn) {
        const session = this._worldTopic.session(sn);
        const visit = session?.guildHouseVisit ?? null;
        if (visit === null || visit.isArrived) return false;
        visit.isArrived = true;
        try {
            const guild = await this._charRepo.selectGuildOfCharAsync(tableCharId(session.charId));
            const houseObjects = await this._charRepo.selectGuildHouseObjectsAsync(guild.id);
            const farmPlots = await this._charRepo.selectGuildFarmPlotsAsync(guild.id);
            for (const [Tag, packet] of [
                [TagManager.GuildHouseArrived, TagManager.GuildHouseArrived.serialize()],
                [TagManager.GuildInfo, TagManager.GuildInfo.serialize(guild)],
                [TagManager.GuildHouseObjects, TagManager.GuildHouseObjects.serialize(houseObjects)],
                [TagManager.NoGuildHouseObjectStates, TagManager.NoGuildHouseObjectStates.serialize()],
                [TagManager.GuildHistory, TagManager.GuildHistory.serialize(await this._charRepo.selectGuildHistoriesAsync(guild.id, TagManager.GuildHistory.HISTORY_MAX))],
                [TagManager.GuildFarmPlots, TagManager.GuildFarmPlots.serialize(farmPlots.map(plot => GuildFarm.shown(plot, this._runtime.nowUnixMs())))],
            ]) this._worldTopic.pushWorld(sn, [packet], String(TagManager.tagOf(Tag)));
        } catch (error) {
            this._logger.logError(`guild house arrival of sn=${sn} failed`, error);
        }
        return true;
    }

    /** the guild house leave: the village endpoint of the channel the char came from, then its record out of the house @param {string} sn */
    async pushGuildHouseLeaveAsync(sn) {
        const Endpoint = TagManager.VillageEndpoint;
        try {
            const session = this._worldTopic.session(sn);
            const visit = session?.guildHouseVisit ?? null;
            if (session?.charId == null || visit === null) {
                this._logger.log(`world <- guild house leave outside the house -> no answer (sn=${sn})`);
                return;
            }
            const { back } = visit;
            await this.pushLeaveAsync(sn);
            const oldVillageSocket = this._villageTopic.memberBySn(sn)?.villageSocket ?? null;
            this._villageTopic.enterChannel(sn, back.channel, this._runtime.randomInt(1, Endpoint.CREDENTIAL_LIMIT), back.partitionId, back.cell, back.pose);
            session.startVillageEntry();
            session.guildHouseVisit = null;
            await GuildHandler.pushMemberStateAsync({ charRepo: this._charRepo, worldTopic: this._worldTopic }, tableCharId(session.charId), { isOnline: GuildHandler.IS_ONLINE, isInHouse: GuildHandler.IS_OUT_OF_HOUSE, isOwnRecordSent: true, isOnlineNoticeSent: false });
            const place = this._villageTopic.placeOfSn(sn);
            this._worldTopic.pushWorld(sn, [Endpoint.serialize(place.channel, this._runtime.bootHost(), Endpoint.PORT, place.credential)], String(TagManager.tagOf(Endpoint)));
            if (oldVillageSocket !== null) this._villageTopic.resetVillage(oldVillageSocket);
        } catch (error) {
            this._logger.logError(`guild house leave of sn=${sn} failed`, error);
        }
    }

    /** a ready plot of the char's guild farm harvested: the crop into the bag, the plot growing again @param {string} sn @param {number} plotId */
    async pushGuildFarmHarvestAsync(sn, plotId) {
        const GuildFarmPlot = TagManager.GuildFarmPlot;
        const GuildFarmAck = TagManager.GuildFarmAck;
        const GuildFarmCrop = TagManager.GuildFarmCrop;
        const UpsertItems = TagManager.UpsertItems;
        try {
            const sessionCharId = this._worldTopic.session(sn)?.charId ?? null;
            if (sessionCharId === null) return;
            const charId = tableCharId(sessionCharId);
            const guild = await this._charRepo.selectGuildOfCharAsync(charId);
            const plot = guild === null ? null : await this._charRepo.selectGuildFarmPlotAsync(guild.id, plotId);
            const nowMs = this._runtime.nowUnixMs();
            if (plot === null || !GuildFarm.isReady(plot, nowMs)) {
                this._logger.log(`world <- guild farm harvest of plot ${plotId}: ${plot === null ? "no such plot" : "not ripe"} -> no answer (sn=${sn})`);
                return;
            }
            const crop = GuildFarm.cropOf(plot, await this._db3Repo.selectGuildFarmCropsAsync());
            if (crop === null) {
                this._logger.logError(`world <- guild farm harvest of plot ${plotId}: crop ${plot.plot_type} not in GuildFarmCropInfo -> no answer (sn=${sn})`);
                return;
            }
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const now = BigInt(nowMs);
            const grants = GainedItems.grantsOf([GainedItems.plain({ itemClass: GuildFarm.CROP_CLASS, quantity: GuildFarm.CROP_QUANTITY, isBound: GuildFarm.IS_BOUND })],
                await this._db3Repo.selectItemClassesAsync(), await this._db3Repo.selectEquipItemsAsync());
            const added = await ItemHandler.addCharItemsAsync(this._itemRepo, { charId, classId: char.class_id, now, heldAfter: null }, grants);
            if (added.refusal !== null) {
                this._logger.log(`world <- guild farm harvest of plot ${plotId}: ${added.refusal} -> no answer (sn=${sn})`);
                return;
            }
            const harvested = GuildFarm.harvested(plot, crop, nowMs);
            let rows;
            const trans = await this._db.beginAsync();
            try {
                rows = await added.writeAsync(trans);
                await this._charRepo.updateGuildFarmPlotAsync(trans, harvested);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }

            this._worldTopic.pushWorld(sn, [await ItemHandler.itemUseRowsAnswerAsync(this._db3Repo, { rows, usedUp: [] }, this._runtime.nowDotNetTicksText())], String(TagManager.tagOf(UpsertItems)));
            this._worldTopic.pushWorld(sn, [GuildFarmPlot.serialize(GuildFarm.shown(harvested, nowMs))], String(TagManager.tagOf(GuildFarmPlot)));
            this._worldTopic.pushWorld(sn, [GuildFarmAck.serialize()], String(TagManager.tagOf(GuildFarmAck)));
            this._worldTopic.pushWorld(sn, [GuildFarmCrop.serialize(GuildFarm.CROP_CLASS, GuildFarm.CROP_QUANTITY)], String(TagManager.tagOf(GuildFarmCrop)));
        } catch (error) {
            this._logger.logError(`guild farm harvest of sn=${sn} failed`, error);
        }
    }

    /**
     * a plot of the char's guild farm watered: one watering item spent, the helper's rewards into the bag, the plot's growth
     * shortened, the char's farm-water contribution counted; answered with the plot, the ack, the notices and the items
     * @param {string} sn @param {{ plotId: number, itemClass: string | null }} water
     */
    async pushGuildFarmWaterAsync(sn, { plotId, itemClass }) {
        const GuildFarmPlot = TagManager.GuildFarmPlot;
        const GuildFarmAck = TagManager.GuildFarmAck;
        const SystemMessage = TagManager.SystemMessage;
        const UpsertItems = TagManager.UpsertItems;
        try {
            const sessionCharId = this._worldTopic.session(sn)?.charId ?? null;
            if (sessionCharId === null) return;
            const charId = tableCharId(sessionCharId);
            const guild = await this._charRepo.selectGuildOfCharAsync(charId);
            const plot = guild === null ? null : await this._charRepo.selectGuildFarmPlotAsync(guild.id, plotId);
            const nowMs = this._runtime.nowUnixMs();
            const help = itemClass === null ? null : (await this._db3Repo.selectGuildFarmHelpsAsync()).find(row => row.item_class === itemClass) ?? null;
            if (plot === null || help === null || GuildFarm.isReady(plot, nowMs)) {
                this._logger.log(`world <- guild farm water of plot ${plotId} with ${itemClass}: ${plot === null ? "no such plot" : help === null ? "not a watering item" : "already ripe"} -> no answer (sn=${sn})`);
                return;
            }
            const now = BigInt(nowMs);
            const use = await ItemHandler.planItemUseAsync(this._charRepo, this._itemRepo, this._db3Repo, charId, { kind: ItemUse.KIND.FARM_WATER, itemClasses: [itemClass], count: GuildFarm.WATER_ITEM_COUNT, now });
            if (use.refusal !== undefined) {
                this._logger.log(`world <- guild farm water with ${itemClass} refused (${use.refusal}) -> no answer (sn=${sn})`);
                return;
            }
            const char = CharacterRows.fromRow(await this._charRepo.selectCharAsync(null, charId));
            const heldAfter = (ItemRows.fromRows(await this._itemRepo.selectHeldItemsAsync(charId)))
                .map(item => (item.id === use.used.id ? { ...item, val: use.used.val } : item))
                .filter(item => item.id !== use.used.id || use.used.val.quantity > 0);
            const grants = GainedItems.grantsOf(GuildFarm.HELP_REWARDS.map(reward => GainedItems.plain({ ...reward, isBound: GuildFarm.IS_BOUND })),
                await this._db3Repo.selectItemClassesAsync(), await this._db3Repo.selectEquipItemsAsync());
            const rewards = await ItemHandler.addCharItemsAsync(this._itemRepo, { charId, classId: char.class_id, now, heldAfter }, grants);
            if (rewards.refusal !== null) {
                this._logger.log(`world <- guild farm water rewards: ${rewards.refusal} -> no answer (sn=${sn})`);
                return;
            }
            const member = (await this._charRepo.selectGuildMembersAsync(guild.id)).find(row => BigInt(row.char_id) === charId);
            // farm-water contribution after = before + one watering
            const contribution = BigInt(member.farm_water_contribution) + GuildFarm.WATER_CONTRIBUTION;
            const watered = GuildFarm.watered(plot, help);
            let written;
            let rewardRows;
            const trans = await this._db.beginAsync();
            try {
                written = await ItemHandler.writeItemUseAsync(trans, this._charRepo, this._itemRepo, use, now);
                rewardRows = await rewards.writeAsync(trans);
                await this._charRepo.updateGuildFarmPlotAsync(trans, watered);
                await this._charRepo.updateGuildMemberFarmWaterContributionAsync(trans, charId, contribution);
                await trans.commitAsync();
            } catch (error) {
                await trans.rollbackAsync();
                throw error;
            }

            const answer = { rows: [...written.rows, ...rewardRows], usedUp: written.usedUp };
            const rewardNotices = GuildFarm.HELP_REWARDS.map(reward => SystemMessage.serialize(GuildFarm.HELP_REWARD_KEY, [reward.itemClass, String(reward.quantity)], SystemMessage.CHAT_KIND));
            this._worldTopic.pushWorld(sn, [GuildFarmPlot.serialize(GuildFarm.shown(watered, nowMs))], String(TagManager.tagOf(GuildFarmPlot)));
            this._worldTopic.pushWorld(sn, [GuildFarmAck.serialize()], String(TagManager.tagOf(GuildFarmAck)));
            this._worldTopic.pushWorld(sn, [rewardNotices[0]], String(TagManager.tagOf(SystemMessage)));
            this._worldTopic.pushWorld(sn, [await ItemHandler.itemUseRowsAnswerAsync(this._db3Repo, answer, this._runtime.nowDotNetTicksText())], String(TagManager.tagOf(UpsertItems)));
            for (const notice of rewardNotices.slice(1)) this._worldTopic.pushWorld(sn, [notice], String(TagManager.tagOf(SystemMessage)));
        } catch (error) {
            this._logger.logError(`guild farm water of sn=${sn} failed`, error);
        }
    }

    /** a char leaving the world: its guild's online members see it offline @param {string} sn */
    async pushGuildMemberOfflineAsync(sn) {
        const charId = this._worldTopic.session(sn)?.charId ?? null;
        if (charId === null) return;
        try {
            await GuildHandler.pushMemberStateAsync({ charRepo: this._charRepo, worldTopic: this._worldTopic }, tableCharId(charId), { isOnline: GuildHandler.IS_OFFLINE, isInHouse: GuildHandler.IS_OUT_OF_HOUSE, isOwnRecordSent: false, isOnlineNoticeSent: true });
        } catch (error) {
            this._logger.logError(`guild offline of ${charId} failed`, error);
        }
    }

    async handleWorldOffline(sn) {
        const charId = this._worldTopic.session(sn)?.charId ?? null;
        if (charId === null) return;
        await this.pushGuildMemberOfflineAsync(sn);
        try {
            await this._charRepo.updateLastLogoutAsync(tableCharId(charId), BigInt(this._runtime.nowUnixMs()));
        } catch (error) {
            this._logger.logError(`last logout of ${charId} failed`, error);
        }
    }

    /** @param {string} charId */
    handleCharOffline(charId) {
        this._cancelUseReward(charId, "offline");
    }

    _cancelUseReward(charId, reason) {
        const pending = this._furnitureUseTopic.cancelPending(charId);
        if (pending !== null) this._logger.log(`state: furniture use reward of ${charId} on ${pending.objectId} cancelled (${reason})`);
    }

    _startUseReward2(charId, objectId) {
        this._cancelUseReward(charId, "sit again");
        const cancel = this._runtime.after(WorldService.USE_REWARD_DELAY_MS, () => {
            this._furnitureUseTopic.endPending(charId);
            this.pushUseRewardAsync(charId, objectId);
        });
        this._furnitureUseTopic.startPending(charId, objectId, cancel);
    }

    /**
     * the use reward of a sit, once a day: 1051, 231, then the fatigue_bonus_point row with the bonus shown, nothing written
     * @param {string} charId the topic form
     * @param {string} objectId
     */
    async pushUseRewardAsync(charId, objectId) {
        const { FATIGUE_POINT_CLASS, FATIGUE_BONUS_POINT_CLASS, USE_REWARD_PERCENT } = WorldService;
        const FatigueBonus = TagManager.FatigueBonus;
        const SystemMessage = TagManager.SystemMessage;
        const UpsertItems = TagManager.UpsertItems;
        try {
            const sn = this._worldTopic.snOfChar(charId);
            if (sn === null) return;
            const today = this._runtime.nowLocalDateText();
            if (this._furnitureUseTopic.isRewardedOn(charId, today)) {
                this._logger.log(`furniture use of ${charId} on ${objectId}: rewarded today already -> no reward`);
                return;
            }
            const rows = ItemRows.fromRows(await this._itemRepo.selectHeldItemsOfClassesAsync(tableCharId(charId), [FATIGUE_POINT_CLASS, FATIGUE_BONUS_POINT_CLASS]));
            const fatigueRow = rows.find(row => row.val.item_class_key === FATIGUE_POINT_CLASS);
            const bonusRow = rows.find(row => row.val.item_class_key === FATIGUE_BONUS_POINT_CLASS);
            const fatiguePoint = fatigueRow?.val.quantity ?? 0;
            if (fatiguePoint === 0 || bonusRow === undefined) {
                this._logger.logError(`furniture use of ${charId} on ${objectId}: fatigue_point ${fatiguePoint}, fatigue_bonus_point row ${bonusRow === undefined ? "missing" : "present"} -> no reward`);
                return;
            }
            const bonus = Math.floor(fatiguePoint * USE_REWARD_PERCENT / 100);
            const bonusAfter = bonusRow.val.quantity + bonus;
            const shownRow = { ...bonusRow, val: { ...bonusRow.val, quantity: bonusAfter } };
            const totalPercent = Math.floor((fatiguePoint + bonusAfter) * 100 / fatiguePoint);
            const packets = [
                [TagManager.tagOf(SystemMessage), SystemMessage.serialize(SystemMessage.FATIGUE_REWARD, [String(USE_REWARD_PERCENT), String(totalPercent)], SystemMessage.CHAT_KIND)],
                [TagManager.tagOf(FatigueBonus), FatigueBonus.serialize(bonus)],
                [TagManager.tagOf(UpsertItems), UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(this._db3Repo, [shownRow]), this._runtime.nowDotNetTicksText(), [])],
            ];
            this._furnitureUseTopic.markRewarded(charId, today);
            for (const [code, packet] of packets) this._worldTopic.pushWorld(sn, [packet], String(code));
        } catch (error) {
            this._logger.logError(`furniture use reward of ${charId} failed`, error);
        }
    }

    // topic charId = the 14 hex digits after the leading 08 byte; the wire id = the u64
    static wireIdOf(charId) {
        return tableCharId(charId).toString();
    }
}

/**
 * an entry of a shop bought count times; a limited entry counts the char's purchases of the limit in the activity schema of
 * its period
 * @param {CharRepo} charRepo @param {ItemRepo} itemRepo @param {ActivityRepo} activityRepo @param {Db3Repo} db3Repo @param {bigint} charId
 * @param {string} shop @param {number} entryIndex @param {number} count @param {bigint} now unix ms
 * @returns {Promise<{ refusal: string } | { charId: bigint, entry: object, trade: object, limit: object | null, kept: object[], usedUp: bigint[], keptRows: InventoryRowTable[], classId: number }>}
 */
async function planBuyAsync(charRepo, itemRepo, activityRepo, db3Repo, charId, shop, entryIndex, count, now) {
    // the shop word of a request matches a ShopInfo.ShopID ignoring case
    const isEntry = row => row.shop_key.toUpperCase() === shop.toUpperCase() && row.sort_order === entryIndex;
    const entry = (await db3Repo.selectNpcShopItemsAsync()).find(isEntry) ?? null;
    if (entry === null || count < 1) return { refusal: "no such entry" };
    const limit = entry.shop_info_id === null ? null : (await db3Repo.selectNpcShopLimitsAsync()).find(row => row.shop_info_id === entry.shop_info_id) ?? null;
    const purchase = limit === null ? null : await activityRepo.selectCharShopInfoAsync(Activity.ofPeriodDays(limit.period_days), charId, limit.shop_info_id);
    const held = ItemRows.fromRows(await itemRepo.selectHeldItemsAsync(charId));
    const equipItems = await db3Repo.selectEquipItemsAsync();
    const trade = ShopTrade.buy({
        entry, attributes: (await db3Repo.selectNpcShopItemAttributesAsync()).filter(isEntry), limit, boughtCount: purchase?.bought_count ?? 0, count, held,
        wornItemIds: new Set((await itemRepo.selectWornPartsAsync(charId)).map(row => String(row.item_id))),
        openTabNos: (await itemRepo.selectOpenItemTabsAsync(charId, now)).map(tab => tab.tab_no),
        items: await db3Repo.selectItemClassesAsync(),
        equipItems,
        placementOf: ItemPlacement.placementOf,
    });
    if (trade.refusal !== undefined) return { refusal: trade.refusal };
    const newItems = trade.newItems.map(item => ({ ...item, val: CraftedWeaponAbility.valOf(item.val, item.val.item_class_key, equipItems) }));
    const itemById = new Map(held.map(item => [item.id, item]));
    const usedUp = trade.changes.filter(change => change.quantity === 0 && AccountGold.isDeletedAtZero(itemById.get(change.itemId))).map(change => change.itemId);
    const kept = trade.changes.filter(change => change.quantity > 0 || !AccountGold.isDeletedAtZero(itemById.get(change.itemId))).map(({ itemId, quantity }) => ({ ...itemById.get(itemId), val: { ...itemById.get(itemId).val, quantity } }));
    const keptRows = InventoryRows.withVals(ItemRows.fromRows(await itemRepo.selectInventoryRowsAsync(kept.map(item => item.id))), kept);
    const { class_id: classId } = CharacterRows.fromRow(await charRepo.selectCharAsync(null, charId));
    return { charId, entry, trade: { ...trade, newItems }, limit, kept, usedUp, keptRows, classId };
}

/** @param {Trans} trans @param {ItemRepo} itemRepo @param {ActivityRepo} activityRepo @param {object} buy planBuyAsync @returns {Promise<InventoryRowTable[]>} */
async function writeBuyAsync(trans, itemRepo, activityRepo, { charId, trade, limit, kept, usedUp, keptRows, classId }) {
    for (const item of kept) await itemRepo.updateItemAsync(trans, ItemRows.toRow(item));
    for (const itemId of usedUp) await itemRepo.deleteItemAsync(trans, itemId);
    const added = await ItemHandler.writePlacedItemsAsync(trans, itemRepo, { charId, classId, stacks: [], stackRows: [], newItems: trade.newItems });
    if (limit !== null) {
        const bought = { char_id: charId, shop_info_id: limit.shop_info_id, bought_count: trade.boughtCount };
        await activityRepo.insertCharShopInfoAsync(trans, Activity.ofPeriodDays(limit.period_days), bought);
    }
    return [...keptRows, ...added];
}

/**
 * count pieces of a bag item sold, paid into the char's gold
 * @param {CharRepo} charRepo @param {ItemRepo} itemRepo @param {Db3Repo} db3Repo @param {bigint} charId
 * @param {bigint} itemId @param {number} count
 * @returns {Promise<{ refusal: string } | { charId: bigint, itemId: bigint, trade: object, changed: object[], changedRows: InventoryRowTable[] }>}
 */
async function planSellAsync(charRepo, itemRepo, db3Repo, charId, itemId, count) {
    const held = ItemRows.fromRows(await itemRepo.selectHeldItemsAsync(charId));
    const worn = await itemRepo.selectWornPartsAsync(charId);
    const items = await db3Repo.selectItemClassesAsync();
    const trade = ShopTrade.sell({ itemId, count, held, wornItemIds: new Set(worn.map(row => String(row.item_id))), items });
    if (trade.refusal !== undefined) return { refusal: trade.refusal };
    const sold = held.find(item => item.id === itemId);
    const goldItem = held.find(item => item.id === trade.goldItemId);
    const changed = [
        ...(trade.quantityLeft === 0 ? [] : [{ ...sold, val: { ...sold.val, quantity: trade.quantityLeft } }]),
        ...(trade.gold > 0 ? [{ ...goldItem, val: { ...goldItem.val, quantity: trade.goldQuantity } }] : []),
    ];
    const changedRows = InventoryRows.withVals(ItemRows.fromRows(await itemRepo.selectInventoryRowsAsync(changed.map(item => item.id))), changed);
    return { charId, itemId, trade, changed, changedRows };
}

/** @param {Trans} trans @param {ItemRepo} itemRepo @param {object} sale planSellAsync @returns {Promise<InventoryRowTable[]>} */
async function writeSellAsync(trans, itemRepo, { itemId, trade, changed, changedRows }) {
    for (const item of changed) await itemRepo.updateItemAsync(trans, ItemRows.toRow(item));
    if (trade.quantityLeft === 0) await itemRepo.deleteItemAsync(trans, itemId);
    return changedRows;
}

/**
 * a char's mail to the char of the name: its MailTypeInfo row, the attached item's count (a bag item, not worn) and the fee, all paid
 * from what the sender holds; the letter's cash-on-delivery amount is the mail's charge_gold
 * @param {CharRepo} charRepo @param {ItemRepo} itemRepo @param {Db3Repo} db3Repo @param {bigint} charId
 * @param {object} send MailRequests.send2 @param {number} now unix ms
 * @returns {Promise<{ refusal: string } | { recipient: object, mailType: object, fee: number, mail: object, attachments: { category: string, val: object }[],
 *   kept: object[], usedUpItemIds: bigint[], changedRows: InventoryRowTable[] }>} kept = the sender's items with their new quantity
 */
async function planSendMailAsync(charRepo, itemRepo, db3Repo, charId, send, now) {
    if (send.recipientName === null || send.title === null || send.content === null) return { refusal: "a null recipient, title or content" };
    const recipient = await charRepo.selectCharOfNameAsync(send.recipientName);
    if (recipient === null) return { refusal: `no char named ${send.recipientName}` };
    const mailType = MailSend.mailTypeOf(await db3Repo.selectMailTypesAsync(), send.mailType);
    if (mailType === null) return { refusal: `mail type ${send.mailType} is not one a char sends` };
    const held = ItemRows.fromRows(await itemRepo.selectHeldItemsAsync(charId));
    const gold = ShopTrade.goldOf(held);
    const paid = [];
    const attachments = [];
    let itemCount = 0;
    if (send.attachment !== null) {
        const { itemId, amount } = send.attachment;
        const item = held.find(each => each.id === itemId) ?? null;
        if (item === null) return { refusal: `item ${itemId} is not the char's` };
        const worn = await itemRepo.selectWornPartsAsync(charId);
        if (item.tab_no === ItemTab.charTab101.no || item.tab_no === AccountGold.TAB_NO || worn.some(row => String(row.item_id) === String(itemId))) return { refusal: `item ${itemId} cannot be mailed from tab ${item.tab_no}` };
        const quantity = item.val.quantity ?? 1; // an item without quantity counts as one
        if (amount < 1 || amount > quantity) return { refusal: `amount ${amount} of ${quantity}` };
        itemCount = amount;
        paid.push({ item, quantityLeft: quantity - amount });
        attachments.push({ category: item.category, val: item.val.quantity === undefined ? item.val : { ...item.val, quantity: amount } });
    }
    const fee = MailSend.feeOf(mailType, itemCount, send.goldAmount);
    // debit = the gold the letter carries + the fee
    const goldDebit = send.goldAmount + fee;
    if (gold.val.quantity < goldDebit) return { refusal: `gold ${gold.val.quantity} for ${send.goldAmount} + fee ${fee}` };
    if (send.goldAmount > 0) {
        const { category, val } = GainedItems.grantOf(GainedItems.plain({ itemClass: MailSend.GOLD_ITEM_CLASS, quantity: send.goldAmount, isBound: false }), await db3Repo.selectItemClassesAsync(), await db3Repo.selectEquipItemsAsync());
        attachments.push({ category, val });
    }
    paid.push({ item: gold, quantityLeft: gold.val.quantity - goldDebit });
    const kept = paid.filter(each => each.quantityLeft > 0 || !AccountGold.isDeletedAtZero(each.item)).map(({ item, quantityLeft }) => ({ ...item, val: { ...item.val, quantity: quantityLeft } }));
    const usedUpItemIds = paid.filter(each => each.quantityLeft === 0 && AccountGold.isDeletedAtZero(each.item)).map(({ item }) => item.id);
    const changedRows = InventoryRows.withVals(ItemRows.fromRows(await itemRepo.selectInventoryRowsAsync(kept.map(item => item.id))), kept);
    const mail = {
        mail_type: mailType.mail_type, from_char_id: charId, mail_title: send.title, mail_body: MailSend.bodyOf(send.content), charge_gold: send.codAmount,
        sent_at: BigInt(now), expires_at: BigInt(MailSend.expiresAtOf(mailType, now)), is_read: false, is_received: attachments.length === 0,
    };
    return { recipient, mailType, fee, mail, attachments, kept, usedUpItemIds, changedRows };
}

/** @param {Trans} trans @param {CharRepo} charRepo @param {ItemRepo} itemRepo @param {object} plan planSendMailAsync @returns {Promise<object>} the stored mail */
async function writeSendMailAsync(trans, charRepo, itemRepo, { recipient, mail, attachments, kept, usedUpItemIds }) {
    for (const item of kept) await itemRepo.updateItemAsync(trans, ItemRows.toRow(item));
    for (const itemId of usedUpItemIds) await itemRepo.deleteItemAsync(trans, itemId);
    return await UserHandler.sendMailAsync(trans, charRepo, itemRepo, recipient.id, mail, attachments);
}

/**
 * every attachment of the mail into the picked char's items, the mail read and received
 * @param {CharRepo} charRepo @param {ItemRepo} itemRepo @param {Db3Repo} db3Repo @param {bigint} charId
 * @param {object | null} mail @param {bigint} mailId @param {number} now unix ms
 * @returns {Promise<{ refusal: string } | { charId: bigint, mail: object, grants: object[], added: object, stackedCurrencyItems: object[] }>}
 *   added = ItemHandler.addCharItemsAsync, stackedCurrencyItems = MailTake.stackedCurrencyItemsOf
 */
async function planTakeMailAsync(charRepo, itemRepo, db3Repo, charId, mail, mailId, now) {
    const refusal = MailTake.refusalOf(mail, now);
    if (refusal !== null) return { refusal };
    const grants = MailTake.grantsOf(ItemRows.fromRows(await itemRepo.selectMailAttachmentsAsync([mailId])), {
        items: await db3Repo.selectItemClassesAsync(),
        equipItems: await db3Repo.selectEquipItemsAsync(),
    });
    const held = ItemRows.fromRows(await itemRepo.selectHeldItemsAsync(charId));
    const charge = mail.charge_gold > 0 ? await planMailChargeAsync(itemRepo, db3Repo, charId, mail, held, now) : null;
    if (charge !== null && charge.refusal !== undefined) return { refusal: charge.refusal };
    const heldAfter = charge === null ? held : held.map(item => (item.id === charge.paidGold.id ? charge.paidGold : item));
    const { class_id: classId } = CharacterRows.fromRow(await charRepo.selectCharAsync(null, charId));
    const added = await ItemHandler.addCharItemsAsync(itemRepo, { charId, classId, now: BigInt(now), heldAfter }, grants);
    if (added.refusal !== null) return { refusal: MailTake.REFUSAL.NO_ROOM };
    const isGoldStacked = charge !== null && added.stacks.some(item => item.id === charge.paidGold.id);
    const paidGoldRows = charge === null || isGoldStacked ? [] : InventoryRows.withVals(ItemRows.fromRows(await itemRepo.selectInventoryRowsAsync([charge.paidGold.id])), [charge.paidGold]);
    return { charId, mail, grants, added, stackedCurrencyItems: MailTake.stackedCurrencyItemsOf(held, added.stacks), charge, paidGoldRows };
}

/**
 * the cash-on-delivery charge of a letter taken: the taker's wallet gold pays charge_gold, the paid gold goes to the letter's sender
 * as a charge-pay mail (MailType CHARGE_PAY, its MailTypeInfo expiry, from the taker, the letter's title, the empty-content body)
 * @param {ItemRepo} itemRepo @param {Db3Repo} db3Repo @param {bigint} charId the taker @param {object} mail the letter
 * @param {object[]} held what the taker holds @param {number} now unix ms
 * @returns {Promise<{ refusal: string } | { paidGold: object, paymentMail: object | null, paymentAttachment: object }>} paymentMail null = no sender
 */
async function planMailChargeAsync(itemRepo, db3Repo, charId, mail, held, now) {
    const paidGold = MailTake.goldAfterChargeOf(ShopTrade.goldOf(held), mail.charge_gold);
    if (paidGold === null) return { refusal: MailTake.REFUSAL.CHARGED };
    const mailType = (await db3Repo.selectMailTypesAsync()).find(row => row.mail_type === MailType.CHARGE_PAY);
    const { category, val } = GainedItems.grantOf(GainedItems.plain({ itemClass: MailSend.GOLD_ITEM_CLASS, quantity: mail.charge_gold, isBound: false }), await db3Repo.selectItemClassesAsync(), await db3Repo.selectEquipItemsAsync());
    const paymentMail = mail.from_char_id === null ? null : {
        mail_type: mailType.mail_type, from_char_id: charId, mail_title: mail.mail_title, mail_body: MailSend.EMPTY_CONTENT_BODY, charge_gold: 0,
        sent_at: BigInt(now), expires_at: BigInt(MailSend.expiresAtOf(mailType, now)), is_read: false, is_received: false,
    };
    return { paidGold, paymentMail, paymentAttachment: { category, val } };
}

/**
 * the planned take written: the attachments placed, the currency items among them used up and their charges added to the account,
 * the mail read and received
 * @param {Trans} trans @param {CharRepo} charRepo @param {ItemRepo} itemRepo @param {UserRepo} userRepo @param {object} take planTakeMailAsync
 * @param {UsersTable | null} user the account, null = nothing charged @param {Map<string, bigint>} charges MailTake.chargesOf
 * @returns {Promise<{ rows: InventoryRowTable[], chargedRows: InventoryRowTable[] }>} rows = every written row, chargedRows = the currency items' rows (used up)
 */
async function writeTakeMailAsync(trans, charRepo, itemRepo, userRepo, { mail, added, charge, paidGoldRows }, user, charges) {
    if (paidGoldRows.length > 0) await itemRepo.updateItemAsync(trans, ItemRows.toRow(charge.paidGold));
    if (charge !== null && charge.paymentMail !== null) await UserHandler.sendMailAsync(trans, charRepo, itemRepo, mail.from_char_id, charge.paymentMail, [charge.paymentAttachment]);
    const rows = [...paidGoldRows, ...await ItemHandler.writePlacedItemsAsync(trans, itemRepo, added)];
    const chargedRows = rows.filter(row => AccountCurrencies.columnOfItemClass(row.val.item_class_key) !== null);
    for (const row of chargedRows) await itemRepo.deleteItemAsync(trans, row.id);
    if (charges.size > 0) {
        const charged = { ...user };
        for (const [column, amount] of charges) charged[column] = BigInt(charged[column]) + amount;
        await userRepo.updateUserAsync(trans, charged);
    }
    await charRepo.updateMailTakenAsync(trans, MailTake.takenMail(mail));
    return { rows, chargedRows };
}
