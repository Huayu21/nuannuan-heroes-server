import { CharacterRows } from "../Models/Char/CharacterRows.js";
import { DressCart } from "../Models/Char/DressCart.js";
/** @import { DressCartRow } from "../Models/Char/DressCart.js" */
/** @import { GachaDrawn } from "../Models/Item/SelectGachaDraw.js" */
import { CharStatsModel } from "../Models/Char/CharStatsModel.js";
import { StatTables } from "../Models/Char/StatTables.js";
import { QuickSlots } from "../Models/Char/QuickSlots.js";
import { CharSkillsModel } from "../Models/Char/CharSkillsModel.js";
import { SkillTables } from "../Models/Char/SkillTables.js";
import { countedTitleIds } from "../Models/Title/TitleCount.js";
import { ItemRows } from "../Models/Item/ItemRows.js";
import { TagManager } from "../Models/TagManager.js";
import { ExpeditionBonus } from "../Models/Expedition/ExpeditionBonus.js";
import { OwnedMates } from "../Models/Mates/OwnedMates.js";
import { titleCount as titleCountOf } from "../Models/Title/TitleCount.js";
import { Activity } from "../Models/Activity/Activity.js";
import { CoreBoost } from "../Models/Expedition/CoreBoost.js";
import { OwnedPets } from "../Models/Pets/OwnedPets.js";
import { CareMark } from "../Models/User/CareMark.js";
import { EquipPart } from "../Models/Names.js";
/** @import { CharRepo } from "../Repos/Char/CharRepo.js" */
/** @import { ItemRepo } from "../Repos/Item/ItemRepo.js" */
/** @import { ActivityRepo } from "../Repos/Activity/ActivityRepo.js" */
/** @import { ShareRepo } from "../Repos/Share/ShareRepo.js" */
/** @import { CharsHasTitlesTable } from "../Repos/Char/Tables/CharsHasTitlesTable.js" */
import { TitleProgressRule } from "../Models/Title/TitleProgressRule.js";
/** @import { Trans } from "../Repos/Db/Db.js" */
import { EquipmentSetState } from "../Models/Equipment/EquipmentSetState.js";
import { ReviveEffectsModel } from "../Models/Item/ReviveEffectsModel.js";
import { CharLookModel } from "../Models/Char/CharLookModel.js";
import { InventoryRows } from "../Models/Item/InventoryRows.js";
import { repairPriceOf } from "../Models/Item/RepairPrice.js";
import { WornRepair } from "../Models/Item/WornRepair.js";
import { ShopTrade } from "../Models/Shop/ShopTrade.js";
import { AccountGold } from "../Models/Wallet/AccountGold.js";
import { ItemUse } from "../Models/Item/ItemUse.js";
import { Db3Repo } from "../Repos/Db3/Db3Repo.js";
import { ItemHandler } from "./ItemHandler.js";
import { DressPoints } from "../Models/Dress/DressPoints.js";
import { NewCharacter } from "../Models/Char/NewCharacter.js";
import { NewCharacterDefaults } from "../Models/Char/NewCharacterDefaults.js";
import { VocationSwitch } from "../Models/Char/VocationSwitch.js";
/** @import { InventoryRowTable } from "../Repos/Item/Tables/InventoryRowTable.js" */

const dressPointsByRepo = new WeakMap();
const baseLooksByRepo = new WeakMap();
const statTablesByRepo = new WeakMap();
const statRankExcludedTitleIdsByRepo = new WeakMap();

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

export class CharHandler {
    /** the chars that stand in town taking craft commissions since this server started: their ad balloon and the recipes they take */
    static townCraftByCharId = new Map();

    /**
     * the craft commissions ordered since this server started and not yet collected, by commission id: who ordered it from which
     * crafter, the recipe, the stacks the collect pays, whether its craft has finished
     * @type {Map<bigint, { ordererCharId: bigint, crafterCharId: bigint, recipeKey: string, materials: { uid: bigint, pieces: number }[], extraItems: { uid: bigint, pieces: number }[], finishesAtMs: number, isFinished: boolean }>}
     */
    static craftCommissionById = new Map();

    /** the id the next craft commission order opens */
    static nextCraftCommissionId = 1n;

    static GROWTH_BLESS_STATUS_EFFECT = "buff_player_support_bless";
    // the growth blessing's level by char level: from each band's lowest level up to the next band; at GROWTH_BLESS_LAST_LEVEL + 1 and up, none
    static GROWTH_BLESS_LEVEL_BANDS = Object.freeze([
        Object.freeze({ fromCharLevel: 1, effectLevel: 1 }),
        Object.freeze({ fromCharLevel: 30, effectLevel: 2 }),
        Object.freeze({ fromCharLevel: 60, effectLevel: 3 }),
        Object.freeze({ fromCharLevel: 100, effectLevel: 4 }),
    ]);
    static GROWTH_BLESS_LAST_LEVEL = 114;

    /**
     * the growth blessing status effect a char of the level carries, derived and never stored (none from GROWTH_BLESS_LAST_LEVEL + 1)
     * @param {number} charLevel @returns {{ type: string, level: number }[]}
     */
    static growthBlessStatusEffectsOf(charLevel) {
        if (charLevel > CharHandler.GROWTH_BLESS_LAST_LEVEL) return [];
        const band = CharHandler.GROWTH_BLESS_LEVEL_BANDS.findLast(candidate => candidate.fromCharLevel <= charLevel);
        if (band === undefined) return [];
        return [{ type: CharHandler.GROWTH_BLESS_STATUS_EFFECT, level: band.effectLevel }];
    }

    /** the growth blessing the char carries now (growthBlessStatusEffectsOf at its level) @param {CharRepo} charRepo @param {bigint} charId */
    static async growthBlessStatusEffectsAsync(charRepo, charId) {
        return CharHandler.growthBlessStatusEffectsOf(CharacterRows.fromRow(await charRepo.selectCharAsync(null, charId)).char_level);
    }

    /**
     * a vocation set, from no vocation or from the other side (the coupon's swap, the Hero's Path dialog pick, the GM edit; the coupon
     * itself is spent by writeItemUseAsync): the char in the vocation, every vocation skill washed, every skill of the new vocation at
     * its top rank (none for NO_VOCATION)
     * @param {Trans} trans @param {CharRepo} charRepo @param {CharsTable} char @param {number} newVocation
     * @param {{ skill_key: string, skill_rank: number }[]} vocationSkillRanks db3 rows
     */
    static async setVocationAsync(trans, charRepo, char, newVocation, vocationSkillRanks) {
        await charRepo.updateCharAsync(trans, CharacterRows.toCharRow({ ...char, vocation: newVocation }));
        await charRepo.deleteCharSkillsStartingWithAsync(trans, char.id, VocationSwitch.VOCATION_SKILL_PREFIX);
        await charRepo.upsertCharSkillsAsync(trans, char.id, VocationSwitch.maxSkillsOf(vocationSkillRanks, newVocation));
    }

    /**
     * the pushes after a vocation set, in order: the world load's vocation pushes (skill refresh, transform gauge, training points,
     * char record, vocation ranks, quick slot bar), then a skill rank-up's window refresh (skills, char record, quick slot refresh, a
     * rank change per vocation skill), the AP, the char stats, the avatar synthesis
     * @param {{ charRepo: CharRepo, itemRepo: ItemRepo, shareRepo: ShareRepo, db3Repo: Db3Repo, activityRepo: ActivityRepo }} repos
     * @param {bigint} charId @param {number} now unix ms
     * @returns {Promise<{ frames: Buffer[], tags: string }[]>}
     */
    static async vocationSetAnswersAsync({ charRepo, itemRepo, shareRepo, db3Repo, activityRepo }, charId, now) {
        const { SkillRefresh, TransformGauge, CharSkills, TrainingPoints, VocationRanks, CharRecord, QuickSlotBar, QuickSlotRefresh, SkillRankChanged, ActionPoints, CharStats, AvatarSynthesis } = TagManager;
        const tagOf = Tag => String(TagManager.tagOf(Tag));
        const char = CharacterRows.fromRow(await charRepo.selectCharAsync(null, charId));
        const skillRows = await charRepo.selectCharSkillsAsync(charId);
        const vocationSkillRanks = await db3Repo.selectVocationSkillRanksAsync();
        const { skills, vocationSkills } = CharSkillsModel.charSkillsOf(skillRows, char.char_level, new SkillTables({ skillRanks: await db3Repo.selectSkillRanksAsync(), vocationSkillRanks }));
        const list = CharSkills.serialize(char.ap, Object.entries(skills), await CharHandler.skillEnhancesBySkillAsync(charRepo, db3Repo, charId));
        const record = await CharHandler.charRecordAsync(charRepo, itemRepo, shareRepo, db3Repo, activityRepo, charId, CharRecord.NO_REQUEST, now, 0);
        const { quick_slots: quickSlots } = CharacterRows.fromRow(await charRepo.selectQuickSlotsAsync(charId));
        const rankChanges = Object.entries(vocationSkills).map(([skillKey, rank]) => SkillRankChanged.serialize(skillKey, rank));
        const stats = await CharHandler.charStatsAsync(charRepo, itemRepo, shareRepo, db3Repo, charId);
        return [
            { frames: [SkillRefresh.serialize()], tags: tagOf(SkillRefresh) },
            { frames: [TransformGauge.serialize()], tags: tagOf(TransformGauge) },
            { frames: [TrainingPoints.serialize(char.vocation_tp, skillRows, vocationSkillRanks)], tags: tagOf(TrainingPoints) },
            { frames: [record], tags: tagOf(CharRecord) },
            { frames: [VocationRanks.serialize(Object.entries(vocationSkills))], tags: tagOf(VocationRanks) },
            { frames: [QuickSlotBar.serialize(QuickSlots.bar(quickSlots))], tags: tagOf(QuickSlotBar) },
            {
                frames: [list, record, QuickSlotRefresh.serialize(QuickSlots.bar(quickSlots)), ...rankChanges],
                tags: [tagOf(CharSkills), tagOf(CharRecord), tagOf(QuickSlotRefresh), ...rankChanges.map(() => tagOf(SkillRankChanged))].join(" "),
            },
            { frames: [ActionPoints.serialize(char.ap, TagManager.ActionPoints.FIXED_MEDITATION_TIME)], tags: tagOf(ActionPoints) },
            { frames: [CharStats.serialize(stats.compute(await charRepo.selectActiveEffectsAsync(charId, BigInt(now))))], tags: tagOf(CharStats) },
            { frames: [AvatarSynthesis.serialize()], tags: tagOf(AvatarSynthesis) },
        ];
    }

    /**
     * the town arrival's awakening member of a char holding an awakened skill: the charge notice while its enhance point pool is empty,
     * else its held awakenings (637); none without an awakened skill
     * @param {CharRepo} charRepo @param {Db3Repo} db3Repo @param {bigint} charId @returns {Promise<Buffer[]>}
     */
    static async arrivalSkillEnhanceFramesAsync(charRepo, db3Repo, charId) {
        const SystemMessage = TagManager.SystemMessage;
        if ((await CharHandler.skillEnhancesBySkillAsync(charRepo, db3Repo, charId)).size === 0) return [];
        const { skill_enhance_points: pool } = CharacterRows.fromRow(await charRepo.selectCharAsync(null, charId));
        if (pool === 0) return [SystemMessage.serialize(SystemMessage.SKILL_ENHANCE, SystemMessage.SKILL_ENHANCE_NEED_CHARGE_ARGS, SystemMessage.CHAT_KIND)];
        return [await CharHandler.heldSkillEnhancesFrameAsync(charRepo, db3Repo, charId)];
    }

    /** the char's skill enhances by skill key (the db3 stones it has set) @param {CharRepo} charRepo @param {Db3Repo} db3Repo @param {bigint} charId */
    static async skillEnhancesBySkillAsync(charRepo, db3Repo, charId) {
        const stonesByClass = new Map((await db3Repo.selectSkillEnhancesAsync()).map(row => [row.item_class_key, row]));
        return new Map((await charRepo.selectCharSkillEnhancesAsync(charId)).filter(row => stonesByClass.has(row.skill_enhance_key)).map(row => [row.skill_key, {
            enhanceGroup: stonesByClass.get(row.skill_enhance_key).skill_enhance_group, enhanceKey: stonesByClass.get(row.skill_enhance_key).skill_enhance_key, isActivated: row.is_activated,
        }]));
    }

    /**
     * the char's held awakenings (637) around a fight's end and the way back; null when it has none (no frame is sent then)
     * @param {CharRepo} charRepo @param {Db3Repo} db3Repo @param {bigint} charId @returns {Promise<Buffer | null>}
     */
    static async heldSkillEnhancesFrameAsync(charRepo, db3Repo, charId) {
        const SkillEnhances = TagManager.SkillEnhances;
        const enhances = [...(await CharHandler.skillEnhancesBySkillAsync(charRepo, db3Repo, charId)).entries()]
            .map(([skillKey, { enhanceGroup, enhanceKey }]) => ({ skillKey, enhanceGroup, enhanceKey }));
        return enhances.length === 0 ? null : SkillEnhances.serialHeld(TagManager.tagOf(SkillEnhances), enhances);
    }

    /**
     * the equal quest flags: the equal quests that have a difficulty (the login wave's and a solo win's reward phase)
     * @param {Db3Repo} db3Repo @returns {Promise<Buffer>}
     */
    static async equalQuestFlagsFrameAsync(db3Repo) {
        const EqualQuestFlags = TagManager.EqualQuestFlags;
        const difficultyQuestKeys = new Set((await db3Repo.selectEqualQuestDifficultyQuestsAsync()).map(row => row.quest_key));
        const equalQuests = (await db3Repo.selectEqualQuestsAsync()).filter(equalQuest => difficultyQuestKeys.has(equalQuest.quest_key));
        return EqualQuestFlags.serialize(equalQuests);
    }

    static REFUSAL = Object.freeze({ NO_NAME: "NO_NAME", NO_TEMPLATE: "NO_TEMPLATE", NAME_TAKEN: "NAME_TAKEN" });
    static NO_STATUS_EFFECTS = Object.freeze([]);

    /**
     * the char's dress room: whether its row exists, its cart rows and favourite colours (no row = [] and [])
     * @param {CharRepo} charRepo @param {bigint} charId
     * @returns {Promise<{ hasRoom: boolean, cart: DressCartRow[], favoriteColours: number[] }>}
     */
    static async dressRoomAsync(charRepo, charId) {
        const room = await charRepo.selectDressRoomAsync(charId);
        if (room === null) return { hasRoom: false, cart: [], favoriteColours: [] };
        return { hasRoom: true, cart: JSON.parse(room.cart_json), favoriteColours: JSON.parse(room.favorite_colours_json) };
    }

    /**
     * the char's whole dress cart written: no room yet = the room made with no favourite colours, else its cart updated
     * @param {Trans} trans @param {CharRepo} charRepo @param {bigint} charId @param {boolean} hasRoom dressRoomAsync, read before the transaction
     * @param {DressCartRow[]} cart
     */
    static async writeDressCartAsync(trans, charRepo, charId, hasRoom, cart) {
        if (hasRoom) await charRepo.updateDressRoomCartAsync(trans, charId, JSON.stringify(cart));
        else await charRepo.insertDressRoomAsync(trans, charId, JSON.stringify(cart), JSON.stringify(DressCart.NO_FAVORITE_COLOURS));
    }

    /**
     * the char's gacha draws not taken yet (the select gacha draw and take), numbered 1.. in their order (the draw list's draw numbers)
     * @param {CharRepo} charRepo @param {bigint} charId @returns {Promise<GachaDrawn[]>}
     */
    static async gachaDrawsAsync(charRepo, charId) {
        return (await charRepo.selectGachaDrawsAsync(charId)).map((row, at) => {
            const { source_key: sourceKey, product, alternative } = JSON.parse(row.data_json);
            return { id: row.id, drawNo: at + 1, sourceKey, product, alternative };
        });
    }

    static async refusalOfAsync(charRepo, db3Repo, { name, classId }) {
        if (typeof name !== "string" || name.trim() === "") return CharHandler.REFUSAL.NO_NAME;
        if (!NewCharacterDefaults.classIds(await CharHandler.classBaseLooksAsync(db3Repo)).includes(classId)) return CharHandler.REFUSAL.NO_TEMPLATE;
        if (await charRepo.selectNameExistsAsync(name)) return CharHandler.REFUSAL.NAME_TAKEN;
        return null;
    }

    static async classBaseLooksAsync(db3Repo) {
        if (!baseLooksByRepo.has(db3Repo)) {
            const rows = NewCharacterDefaults.baseLookRows({
                items: await db3Repo.selectBaseLookItemsAsync(),
                costumeTypes: await db3Repo.selectCostumeTypesAsync(),
                colors: await db3Repo.selectBaseLookColorsAsync(),
                costumes: await db3Repo.selectBaseCostumesAsync(),
            });
            baseLooksByRepo.set(db3Repo, rows);
        }
        return baseLooksByRepo.get(db3Repo);
    }

    static async baseLooksAsync(db3Repo, classId) {
        const looks = NewCharacterDefaults.looks(classId, await CharHandler.classBaseLooksAsync(db3Repo), await db3Repo.selectNewCharBodyColorsAsync());
        if (looks === null) throw new Error(`class ${classId} has no base looks`);
        return looks;
    }

    static async addCharAsync(trans, { charRepo, userRepo, itemRepo, db3Repo }, user, { classId, charName, createdAt, looks }) {
        const sortOrder = await userRepo.nextCharSortOrderAsync(trans, user.id);
        const skills = NewCharacterDefaults.skills(classId, NewCharacter.LEVEL, await db3Repo.selectClassSkillsAsync(), await db3Repo.selectSkillRanksAsync());
        const baseItemIds = {};
        for (const [part, item] of Object.entries(NewCharacter.baseItems(classId, looks))) baseItemIds[part] = (await itemRepo.insertItemAsync(trans, ItemRows.toRow(item))).id;
        const equipSets = NewCharacterDefaults.equipSets();
        const equipSetIds = [];
        for (const equipSet of equipSets) equipSetIds.push((await charRepo.insertEquipSetAsync(trans, CharacterRows.toEquipSetRow(equipSet))).id);
        const newChar = NewCharacter.char(classId, charName, createdAt, baseItemIds, equipSetIds[0], equipSets[0].look_options);
        const char = CharacterRows.fromRow(await charRepo.insertCharAsync(trans, CharacterRows.toCharRow(newChar)));
        await userRepo.insertUserCharAsync(trans, NewCharacter.userChar(user.id, char.id, sortOrder));
        for (const equipSet of NewCharacter.charEquipSets(char.id, equipSetIds)) await charRepo.insertCharEquipSetAsync(trans, equipSet);
        for (const tab of NewCharacter.charItemTabs(char.id)) await charRepo.insertCharItemTabAsync(trans, tab);
        await charRepo.insertCharSkillsAsync(trans, skills.map(skill => ({ ...skill, char_id: char.id })));
        await userRepo.updateFamilyNameIfUnsetAsync(trans, user.id, charName);
        return char;
    }

    static async dressPointsAsync(db3Repo) {
        if (!dressPointsByRepo.has(db3Repo)) {
            const items = await db3Repo.selectItemClassesAsync();
            const points = await db3Repo.selectDressPointValuesAsync();
            dressPointsByRepo.set(db3Repo, DressPoints.withCategories(points, items));
        }
        return dressPointsByRepo.get(db3Repo);
    }

    /**
     * the titles of the char's account that db3 has, with their required level (TitleCount)
     * @param {CharRepo} charRepo @param {Db3Repo} db3Repo @param {bigint} charId @returns {Promise<{ title_id: number, required_level: number }[]>}
     */
    static async accountTitlesAsync(charRepo, db3Repo, charId) {
        const titleById = new Map((await db3Repo.selectTitlesAsync()).map(title => [title.title_id, title]));
        return (await charRepo.selectCharUserTitlesAsync(charId)).filter(title => titleById.has(title.title_id))
            .map(title => ({ title_id: title.title_id, required_level: titleById.get(title.title_id).required_level }));
    }

    /** the titles with a goal (the progress Tags) @param {Db3Repo} db3Repo */
    /**
     * the tables a char's battle dossier (LaunchShip.dossier) is built from, after the boarding
     * @param {{ charRepo: CharRepo, itemRepo: ItemRepo, shareRepo: ShareRepo, db3Repo: Db3Repo }} repos @param {bigint} charId @param {number} now
     * @returns {Promise<any[]>}
     */
    static async battleDossierTablesAsync({ charRepo, itemRepo, shareRepo, db3Repo }, charId, now) {
        const char = CharacterRows.fromRow(await charRepo.selectCharAppearanceAsync(charId));
        const items = ItemRows.fromRows(await itemRepo.selectItemsAsync(TagManager.LaunchShip.itemIds(char)));
        const charTitles = await charRepo.selectCharTitlesAsync(charId);
        const userTitles = await CharHandler.accountTitlesAsync(charRepo, db3Repo, charId);
        const stats = await CharHandler.charStatsAsync(charRepo, itemRepo, shareRepo, db3Repo, charId);
        const effects = await charRepo.selectActiveEffectsAsync(charId, BigInt(now));
        const { quick_slots: quickSlots } = CharacterRows.fromRow(await charRepo.selectQuickSlotsAsync(charId));
        const filled = await CharHandler.battleQuickSlotsAsync(charRepo, itemRepo, db3Repo, charId, QuickSlots.bar(quickSlots));
        const skillRows = await charRepo.selectCharSkillsAsync(charId);
        const { sp_skill_slots: spSkillSlots, summoned_pet_id: petId } = CharacterRows.fromRow(await charRepo.selectCharAsync(null, charId));
        const petRow = petId === null ? null : (await charRepo.selectOwnerPetsAsync(charId)).find(row => String(row.id) === String(petId)) ?? null;
        const pet = petRow === null ? null : OwnedPets.of(petRow, await db3Repo.selectPetsAsync(), await db3Repo.selectPetLevelsAsync());
        const { skills, vocationSkills } = CharSkillsModel.charSkillsOf(skillRows, char.char_level, new SkillTables({ skillRanks: await db3Repo.selectSkillRanksAsync(), vocationSkillRanks: await db3Repo.selectVocationSkillRanksAsync() }));
        const computed = stats.compute(effects);
        const selectedMate = (await CharHandler.ownedMatesAsync(charRepo, db3Repo, charId)).find(mate => mate.is_selected) ?? null;
        const mate = selectedMate === null ? null : TagManager.LaunchShip.mateWithOwnerShare(selectedMate, computed.mainAttack, computed.total.Critical);
        return [
            char, items, await CharHandler.weaponEffectBasisAsync(charRepo, itemRepo, shareRepo, db3Repo, charId), titleCountOf(charTitles, userTitles, char.char_level), computed.total, stats.armor(), filled,
            Object.entries(skills).map(([skillKey, skill]) => [skillKey, skill.rank]), spSkillSlots, Object.entries(vocationSkills), stats.wornItems, pet, mate, now,
            await CharHandler.expeditionBuffLevelAsync(charRepo, db3Repo, charId),
            TagManager.CharBuffs.homeServicesOf(await charRepo.selectTimedEffectsAsync(charId, BigInt(now)), now),
        ];
    }

    /**
     * the pet manager (253) of the char: the account's pet staying at the preschool under the char's guild name, or the
     * empty pet manager when no pet stays or the char has no guild to show it under
     * @param {CharRepo} charRepo @param {bigint} charId @param {number} nowMs @returns {Promise<Buffer>}
     */
    static async petManagerFrameAsync(charRepo, charId, nowMs) {
        const PetManager = TagManager.PetManager;
        const stay = await charRepo.selectAccountPetPreschoolStayAsync(charId);
        if (stay === null) return PetManager.serialize();
        const guild = await charRepo.selectGuildOfCharAsync(charId);
        if (guild === null) return PetManager.serialize();
        return PetManager.serialStabled(TagManager.tagOf(PetManager), guild.guild_name, BigInt(stay.pet_id), stay.pet_level, PetManager.innStaySecondsRemaining(Number(stay.deposited_at), nowMs));
    }

    /**
     * the account's pet staying at the preschool, NO_PET = none, as the pet list's tail carries it
     * @param {CharRepo} charRepo @param {bigint} charId @returns {Promise<bigint>}
     */
    static async preschoolPetIdAsync(charRepo, charId) {
        const stay = await charRepo.selectAccountPetPreschoolStayAsync(charId);
        return stay === null ? TagManager.CharPets.NO_PET : BigInt(stay.pet_id);
    }

    /**
     * the expedition buff's level of the char's account: the db3 member bonus of its chars at the expedition's required level
     * @param {CharRepo} charRepo @param {Db3Repo} db3Repo @param {bigint} charId @returns {Promise<number | null>}
     */
    static async expeditionBuffLevelAsync(charRepo, db3Repo, charId) {
        const qualifiedCount = TagManager.AccountExpedition.qualifiedCountOf(await charRepo.selectAccountCharLevelsOfCharAsync(charId));
        return ExpeditionBonus.buffLevelOf(await db3Repo.selectExpeditionMemberBonusesAsync(), qualifiedCount);
    }

    static async titleGoalsAsync(db3Repo) {
        return (await db3Repo.selectTitlesAsync()).filter(title => title.goal_id !== null);
    }

    /**
     * what a CHARACTER record reads; the char with today's plays (quest_clear_count)
     * @param {CharRepo} charRepo @param {ItemRepo} itemRepo @param {ShareRepo} shareRepo @param {Db3Repo} db3Repo @param {ActivityRepo} activityRepo @param {{ itemIds: Function }} Tag the record's Tag @param {bigint} charId
     */
    static async recordTablesAsync(charRepo, itemRepo, shareRepo, db3Repo, activityRepo, Tag, charId, now) {
        const row = CharacterRows.fromRow(await charRepo.selectCharAppearanceAsync(charId));
        const char = row === null ? null : { ...CareMark.ofChar(await db3Repo.selectFeaturesAsync(), row, now), quest_clear_count: Activity.todayPlayCount(await activityRepo.selectCharQuestsAsync(Activity.DAY, charId)), town_craft: CharHandler.townCraftByCharId.get(charId) };
        const items = ItemRows.fromRows(await itemRepo.selectItemsAsync(Tag.itemIds(char)));
        const charTitles = await charRepo.selectCharTitlesAsync(charId);
        const userTitles = await CharHandler.accountTitlesAsync(charRepo, db3Repo, charId);
        const pet = OwnedPets.of(await charRepo.selectCharPetAsync(charId, char.summoned_pet_id), await db3Repo.selectPetsAsync(), await db3Repo.selectPetLevelsAsync());
        const selected = (await CharHandler.ownedMatesAsync(charRepo, db3Repo, charId)).find(mate => mate.is_selected) ?? null;
        const mate = selected === null ? null : await CharHandler.mateWithOwnerShareAsync(charRepo, itemRepo, shareRepo, db3Repo, selected, charId, now);
        const weaponEffectBasis = await CharHandler.weaponEffectBasisAsync(charRepo, itemRepo, shareRepo, db3Repo, charId);
        return { char, items, weaponEffectBasis, titleCount: titleCountOf(charTitles, userTitles, char.char_level), pet, mate };
    }

    /** the mate with its owner's total main attack and Critical (what the mate record's share reads) */
    static async mateWithOwnerShareAsync(charRepo, itemRepo, shareRepo, db3Repo, mate, charId, now) {
        const stats = await CharHandler.charStatsAsync(charRepo, itemRepo, shareRepo, db3Repo, charId);
        const computed = stats.compute(await charRepo.selectActiveEffectsAsync(charId, BigInt(now)));
        return TagManager.CharRecord.mateWithOwnerShare(mate, computed.mainAttack, computed.total.Critical);
    }

    /**
     * a char's name and its 813 from the tables
     * @param {CharRepo} charRepo @param {ItemRepo} itemRepo @param {ShareRepo} shareRepo @param {Db3Repo} db3Repo @param {ActivityRepo} activityRepo @param {bigint} charId @param {number} now unix ms
     * @returns {Promise<{ name: string, packet: Buffer }>}
     */
    static async charAppearanceAsync(charRepo, itemRepo, shareRepo, db3Repo, activityRepo, charId, now) {
        const Tag = TagManager.CharAppearance;
        const { char, items, weaponEffectBasis, titleCount, pet, mate } = await CharHandler.recordTablesAsync(charRepo, itemRepo, shareRepo, db3Repo, activityRepo, Tag, charId, now);
        const crystalState = await CharHandler.crystalStateAsync(itemRepo, db3Repo, charId);
        return { name: char.char_name, packet: Tag.serialize(char, items, weaponEffectBasis, titleCount, pet, mate, now, crystalState) };
    }

    /**
     * the OrnamentAcquireInfo index of the ornament crystal the char wears, CharAppearance.NO_CRYSTAL = none
     * @param {ItemRepo} itemRepo @param {Db3Repo} db3Repo @param {bigint} charId @returns {Promise<number>}
     */
    static async crystalStateAsync(itemRepo, db3Repo, charId) {
        const worn = ItemRows.fromRow(await itemRepo.selectEquippedOrnamentItemAsync(charId));
        if (worn === null) return TagManager.CharAppearance.NO_CRYSTAL;
        const ornament = (await db3Repo.selectOrnamentItemsAsync()).find(row => row.item_class_key === worn.val.item_class_key);
        if (ornament === undefined) throw new Error(`ornament item ${worn.id} of class ${worn.val.item_class_key} has no OrnamentAcquireInfo row`);
        return ornament.ornament_index;
    }

    /**
     * a char's 1053 from the tables, with exp won but not stored
     * @param {CharRepo} charRepo @param {ItemRepo} itemRepo @param {ShareRepo} shareRepo @param {Db3Repo} db3Repo @param {ActivityRepo} activityRepo @param {bigint} charId @param {bigint} requestKey @param {number} now unix ms
     * @param {number} expWon
     * @returns {Promise<Buffer>}
     */
    /**
     * every core boost's remaining count of the char (the login wave and a core boost win's settlement)
     * @param {ActivityRepo} activityRepo @param {Db3Repo} db3Repo @param {bigint} charId @returns {Promise<{ core_boost_id: number, daily_count: number }[]>}
     */
    static async coreBoostRemainingCountsAsync(activityRepo, db3Repo, charId) {
        const boosts = await db3Repo.selectCoreBoostsAsync();
        const countsOf = new Map();
        for (const activity of new Set(boosts.map(boost => CoreBoost.activityOf(boost)))) countsOf.set(activity, await activityRepo.selectCharCountsAsync(activity, charId));
        return CoreBoost.remainingCounts(boosts, countsOf);
    }

    static async charRecordAsync(charRepo, itemRepo, shareRepo, db3Repo, activityRepo, charId, requestKey, now, expWon) {
        const Tag = TagManager.CharRecord;
        const { char, items, weaponEffectBasis, titleCount, pet, mate } = await CharHandler.recordTablesAsync(charRepo, itemRepo, shareRepo, db3Repo, activityRepo, Tag, charId, now);
        return Tag.serialize(requestKey, { ...char, exp: char.exp + BigInt(expWon) }, items, weaponEffectBasis, titleCount, pet, mate, now);
    }

    /**
     * a char's 1053 from the tables with a given level and exp in place of the stored ones (a win's record before its exp was written)
     * @param {CharRepo} charRepo @param {ItemRepo} itemRepo @param {ShareRepo} shareRepo @param {Db3Repo} db3Repo @param {ActivityRepo} activityRepo @param {bigint} charId @param {bigint} requestKey @param {number} now unix ms
     * @param {{ charLevel: number, exp: bigint }} progress
     * @returns {Promise<Buffer>}
     */
    static async charRecordWithProgressAsync(charRepo, itemRepo, shareRepo, db3Repo, activityRepo, charId, requestKey, now, { charLevel, exp }) {
        const Tag = TagManager.CharRecord;
        const { char, items, weaponEffectBasis, titleCount, pet, mate } = await CharHandler.recordTablesAsync(charRepo, itemRepo, shareRepo, db3Repo, activityRepo, Tag, charId, now);
        return Tag.serialize(requestKey, { ...char, char_level: charLevel, exp }, items, weaponEffectBasis, titleCount, pet, mate, now);
    }

    /** the db3 rows the stat formula reads, indexed once per db3 and shared by every stat computation @param {Db3Repo} db3Repo @returns {Promise<StatTables>} */
    static async statTablesAsync(db3Repo) {
        if (!statTablesByRepo.has(db3Repo)) {
            const tables = new StatTables({
                equipItems: await db3Repo.selectEquipItemsAsync(),
                qualityStats: await db3Repo.selectQualityStatsAsync(),
                enhanceStats: await db3Repo.selectEnhanceStatsAsync(),
                enchantLines: await db3Repo.selectEnchantLinesAsync(),
                gemstones: await db3Repo.selectGemstonesAsync(),
                tuningStats: await db3Repo.selectTuningStatsAsync(),
                skillArguments: await db3Repo.selectSkillArgumentsAsync(),
                setEffects: await db3Repo.selectSetEffectsAsync(),
                suicideSquadQuests: await db3Repo.selectSuicideSquadQuestsAsync(),
                suicideSquadGoals: await db3Repo.selectSuicideSquadGoalsAsync(),
                suicideSquadGoalStats: await db3Repo.selectSuicideSquadGoalStatsAsync(),
                statusEffectStats: await db3Repo.selectStatusEffectStatsAsync(),
                vocationSkillRanks: await db3Repo.selectVocationSkillRanksAsync(),
                equipCostumeParts: await db3Repo.selectEquipCostumePartsAsync(),
                titles: await db3Repo.selectTitlesAsync(),
            });
            statTablesByRepo.set(db3Repo, tables);
        }
        return statTablesByRepo.get(db3Repo);
    }

    /** the titles TitleInfo leaves out of the stat rank, once per db3 @param {Db3Repo} db3Repo @returns {Promise<Set<number>>} */
    static async statRankExcludedTitleIdsAsync(db3Repo) {
        if (!statRankExcludedTitleIdsByRepo.has(db3Repo)) {
            const titles = await db3Repo.selectTitlesAsync();
            statRankExcludedTitleIdsByRepo.set(db3Repo, new Set(titles.filter(title => title.is_excluded_from_stat_rank).map(title => title.title_id)));
        }
        return statRankExcludedTitleIdsByRepo.get(db3Repo);
    }

    /**
     * a char's stats from the tables
     * @param {CharRepo} charRepo @param {ItemRepo} itemRepo @param {ShareRepo} shareRepo @param {Db3Repo} db3Repo @param {bigint} charId
     * @returns {Promise<CharStatsModel>}
     */
    static async charStatsAsync(charRepo, itemRepo, shareRepo, db3Repo, charId) {
        return await CharHandler.charStatsWithSkillsAsync(charRepo, itemRepo, shareRepo, db3Repo, charId, await charRepo.selectCharSkillsAsync(charId));
    }

    /**
     * the char's stats as charStatsAsync reads them, with these skills in place of its stored ones (skills about to be written)
     * @param {CharRepo} charRepo @param {ItemRepo} itemRepo @param {ShareRepo} shareRepo @param {Db3Repo} db3Repo @param {bigint} charId
     * @param {{ skill_key: string, skill_rank: number }[]} skills
     * @returns {Promise<CharStatsModel>}
     */
    static async charStatsWithSkillsAsync(charRepo, itemRepo, shareRepo, db3Repo, charId, skills) {
        const char = CharacterRows.fromRow(await charRepo.selectCharAsync(null, charId));
        const wornItems = ItemRows.fromRows(await itemRepo.selectWornItemsAsync(charId));
        const clears = await charRepo.selectSuicideSquadClearsAsync(charId);
        const levelStats = (await shareRepo.selectLevelStatsAsync()).find(row => row.char_level === char.char_level) ?? null;
        const statTables = await CharHandler.statTablesAsync(db3Repo);
        const accountTitles = (await charRepo.selectCharUserTitlesAsync(charId)).filter(title => statTables.title(title.title_id) !== null)
            .map(title => ({ title_id: title.title_id, required_level: statTables.title(title.title_id).required_level }));
        const titleIds = countedTitleIds(await charRepo.selectCharTitlesAsync(charId), accountTitles, char.char_level);
        return new CharStatsModel(statTables, levelStats, char, wornItems, skills, clears, await CharHandler.statRankExcludedTitleIdsAsync(db3Repo), titleIds);
    }

    /**
     * what the weapon's highest pickable effect comes from: the char's total ATK_LimitOver (no status effects) and its worn
     * weapon's ItemClassInfo.RequiredLevel (null without a weapon); and the costume part its left-hand item shows on (EquipPartInfo
     * of the item's category; null without one)
     * @param {CharRepo} charRepo @param {ItemRepo} itemRepo @param {ShareRepo} shareRepo @param {Db3Repo} db3Repo @param {bigint} charId
     * @returns {Promise<{ totalAtkLimitOver: number, weaponLevel: number | null, leftHandCostumePart: number | null }>}
     */
    static async weaponEffectBasisAsync(charRepo, itemRepo, shareRepo, db3Repo, charId) {
        const stats = await CharHandler.charStatsAsync(charRepo, itemRepo, shareRepo, db3Repo, charId);
        const worn = ItemRows.fromRows(await itemRepo.selectWornItemsAsync(charId));
        const weapon = worn.find(item => item.part === EquipPart.right_hand) ?? null;
        const weaponClass = weapon === null ? null : (await db3Repo.selectItemClassesAsync()).find(row => row.item_class_key === weapon.val.item_class_key) ?? null;
        const leftHand = worn.find(item => item.part === EquipPart.left_hand) ?? null;
        const leftHandPart = leftHand === null ? null
            : (await db3Repo.selectEquipCostumePartsAsync()).find(row => row.equip_part === EquipPart.left_hand && row.item_category === leftHand.category) ?? null;
        return {
            totalAtkLimitOver: stats.compute(CharHandler.NO_STATUS_EFFECTS).total.ATK_LimitOver,
            weaponLevel: weaponClass?.required_level ?? null,
            leftHandCostumePart: leftHandPart?.costume_part ?? null,
        };
    }

    /**
     * weaponEffectBasisAsync of several chars with a fixed number of batch queries: the chars' rows (skills, worn items,
     * squad clears, account titles, own titles) are read once for all char ids and grouped by char id in memory; each char's
     * basis is computed from the same inputs as the single-char path
     * @param {CharRepo} charRepo @param {ItemRepo} itemRepo @param {ShareRepo} shareRepo @param {Db3Repo} db3Repo @param {bigint[]} charIds
     * @returns {Promise<Map<bigint, { totalAtkLimitOver: number, weaponLevel: number | null, leftHandCostumePart: number | null }>>} by char id
     */
    static async weaponEffectBasesAsync(charRepo, itemRepo, shareRepo, db3Repo, charIds) {
        const bases = new Map();
        if (charIds.length === 0) return bases;
        const charsById = new Map(CharacterRows.fromRows(await charRepo.selectCharsAsync(charIds)).map(char => [char.id, char]));
        const skillsById = groupRowsByCharId(await charRepo.selectCharSkillsByCharIdsAsync(charIds));
        const wornById = groupRowsByCharId(ItemRows.fromRows(await itemRepo.selectWornItemsByCharIdsAsync(charIds)));
        const clearsById = groupRowsByCharId(await charRepo.selectSuicideSquadClearsByCharIdsAsync(charIds));
        const userTitlesById = groupRowsByCharId(await charRepo.selectCharUserTitlesByCharIdsAsync(charIds));
        const charTitlesById = groupRowsByCharId(await charRepo.selectCharTitlesByCharIdsAsync(charIds));
        const levelStats = await shareRepo.selectLevelStatsAsync();
        const statTables = await CharHandler.statTablesAsync(db3Repo);
        const statRankExcludedTitleIds = await CharHandler.statRankExcludedTitleIdsAsync(db3Repo);
        const itemClasses = await db3Repo.selectItemClassesAsync();
        const equipCostumeParts = await db3Repo.selectEquipCostumePartsAsync();
        for (const charId of charIds) {
            const char = charsById.get(charId);
            if (char === undefined) continue;
            const worn = wornById.get(charId) ?? [];
            const accountTitles = (userTitlesById.get(charId) ?? []).filter(title => statTables.title(title.title_id) !== null)
                .map(title => ({ title_id: title.title_id, required_level: statTables.title(title.title_id).required_level }));
            const titleIds = countedTitleIds(charTitlesById.get(charId) ?? [], accountTitles, char.char_level);
            const stats = new CharStatsModel(statTables, levelStats.find(row => row.char_level === char.char_level) ?? null, char, worn,
                skillsById.get(charId) ?? [], clearsById.get(charId) ?? [], statRankExcludedTitleIds, titleIds);
            const weapon = worn.find(item => item.part === EquipPart.right_hand) ?? null;
            const weaponClass = weapon === null ? null : itemClasses.find(row => row.item_class_key === weapon.val.item_class_key) ?? null;
            const leftHand = worn.find(item => item.part === EquipPart.left_hand) ?? null;
            const leftHandPart = leftHand === null ? null
                : equipCostumeParts.find(row => row.equip_part === EquipPart.left_hand && row.item_category === leftHand.category) ?? null;
            bases.set(charId, {
                totalAtkLimitOver: stats.compute(CharHandler.NO_STATUS_EFFECTS).total.ATK_LimitOver,
                weaponLevel: weaponClass?.required_level ?? null,
                leftHandCostumePart: leftHandPart?.costume_part ?? null,
            });
        }
        return bases;
    }

    /** @param {CharRepo} charRepo @param {Db3Repo} db3Repo @param {bigint} charId @returns {Promise<ReturnType<typeof OwnedMates.of>>} by mate id */
    static async ownedMatesAsync(charRepo, db3Repo, charId) {
        return OwnedMates.ofRows(await charRepo.selectCharMatesAsync(charId), await charRepo.selectCharMateSkillsAsync(charId),
            await db3Repo.selectMatesAsync(), await db3Repo.selectMateSkillsAsync(), await db3Repo.selectMateSkillRanksAsync());
    }

    /**
     * ownedMatesAsync of several chars with one mates query and one mate skills query, grouped by char id; the db3 tables are read once
     * @param {CharRepo} charRepo @param {Db3Repo} db3Repo @param {bigint[]} charIds
     * @returns {Promise<Map<bigint, ReturnType<typeof OwnedMates.of>>>} by char id
     */
    static async ownedMatesByCharIdAsync(charRepo, db3Repo, charIds) {
        const matesByCharId = new Map();
        if (charIds.length === 0) return matesByCharId;
        const matesById = groupRowsByCharId(await charRepo.selectCharMatesByCharIdsAsync(charIds));
        const skillsById = groupRowsByCharId(await charRepo.selectCharMateSkillsByCharIdsAsync(charIds));
        const mateInfos = await db3Repo.selectMatesAsync();
        const mateSkillInfos = await db3Repo.selectMateSkillsAsync();
        const mateSkillRankInfos = await db3Repo.selectMateSkillRanksAsync();
        for (const charId of charIds) {
            matesByCharId.set(charId, OwnedMates.ofRows(matesById.get(charId) ?? [], skillsById.get(charId) ?? [], mateInfos, mateSkillInfos, mateSkillRankInfos));
        }
        return matesByCharId;
    }

    /** the filled slots of a bar with their held items */
    static async battleQuickSlotsAsync(charRepo, itemRepo, db3Repo, charId, bar) {
        const itemClasses = QuickSlots.itemClassesOf(bar);
        const heldItems = ItemRows.fromRows(await itemRepo.selectHeldItemsOfClassesAsync(charId, itemClasses));
        const skillRanks = new Map((await charRepo.selectCharSkillsAsync(charId)).map(row => [row.skill_key, row.skill_rank]));
        // item class -> quick_slot_max_stack of the classes that can sit in a quick slot (not 0)
        const itemRows = await db3Repo.selectItemClassesAsync();
        const stackedItems = itemClasses.map(itemClass => itemRows.find(row => row.item_class_key === itemClass) ?? null).filter(row => row !== null && row.quick_slot_max_stack > 0);
        return QuickSlots.filledSlots(bar, skillRanks, heldItems, new Map(stackedItems.map(row => [row.item_class_key, row.quick_slot_max_stack])));
    }

    /** the battle quick slots of a member @param {number} memberIndex @param {number} nexonSn @returns {Promise<Buffer>} */
    static async battleInventoryAsync(charRepo, itemRepo, db3Repo, charId, bar, memberIndex, nexonSn) {
        return TagManager.BattleInventory.serialize(memberIndex, nexonSn, await CharHandler.battleQuickSlotsAsync(charRepo, itemRepo, db3Repo, charId, bar));
    }

    /** @returns {Promise<Buffer[]>} */
    static async potionAnswersAsync(charRepo, itemRepo, shareRepo, db3Repo, activityRepo, charId, { bar }, written, now, itemRows) {
        const CharTitleProgress = TagManager.CharTitleProgress;
        const QuickSlotBar = TagManager.QuickSlotBar;
        const QuickSlotRefresh = TagManager.QuickSlotRefresh;
        const titleProgress = written.moved.length === 0 ? [] : [CharTitleProgress.serialize(written.moved.map(({ row }) => row), await CharHandler.titleGoalsAsync(db3Repo))];
        return [
            itemRows,
            QuickSlotBar.serialize(bar),
            ...titleProgress,
            QuickSlotRefresh.serialize(bar),
        ];
    }

    /**
     * the answers of the titles an event moved, after they are written: their progress frame (known, counted or acquired) and the
     * char's 1053 (its title count); none moved = []
     * @param {CharRepo} charRepo @param {ItemRepo} itemRepo @param {ShareRepo} shareRepo @param {Db3Repo} db3Repo @param {ActivityRepo} activityRepo @param {bigint} charId
     * @param {{ row: CharsHasTitlesTable }[]} moved @param {number} now unix ms
     * @returns {Promise<Buffer[]>}
     */
    static async titleAnswersAsync(charRepo, itemRepo, shareRepo, db3Repo, activityRepo, charId, moved, now) {
        if (moved.length === 0) return [];
        const CharRecord = TagManager.CharRecord;
        const CharTitleProgress = TagManager.CharTitleProgress;
        const frame = CharTitleProgress.serialize(moved.map(({ row }) => row), await CharHandler.titleGoalsAsync(db3Repo));
        return [frame, await CharHandler.charRecordAsync(charRepo, itemRepo, shareRepo, db3Repo, activityRepo, charId, CharRecord.NO_REQUEST, now, 0)];
    }

    static async titleEventAsync(charRepo, db3Repo, charId, event, questKey, count) {
        const matched = TitleProgressRule.matching(await db3Repo.selectTitlesAsync(), event);
        if (matched.length === 0) return { counts: [], questKey };
        const held = TitleProgressRule.heldBy(matched, CharacterRows.fromRow(await charRepo.selectCharAsync(null, charId)));
        return { counts: TitleProgressRule.countsOf(held, count), questKey };
    }

    /**
     * an event's titles counted in the service's Trans (one statement: clamp, state, upsert); the rows that say something
     * @param {Trans} trans @param {CharRepo} charRepo @param {bigint} charId @param {{ counts: object[], questKey: string | null }} event
     * @param {bigint} now unix ms
     * @returns {Promise<{ row: CharsHasTitlesTable, change: string }[]>} known, counted or acquired; a still hidden one stays out
     */
    static async writeTitlesAsync(trans, charRepo, charId, { counts, questKey }, now) {
        const written = await charRepo.addCharTitleCountsAsync(trans, charId, counts, now, questKey);
        return TitleProgressRule.changesOf(written);
    }

    /** @returns {Promise<Record<string, string>>} */
    static async barAsync(charRepo, charId) {
        const { quick_slots: quickSlots } = CharacterRows.fromRow(await charRepo.selectQuickSlotsAsync(charId));
        return QuickSlots.bar(quickSlots);
    }

    /**
     * a shortcut put on a slot of the set in use; isSame = the slot already held that shortcut
     * @returns {Promise<{ equipSetId: bigint, filled: Record<string, string>, bar: Record<string, string>, isSame: boolean }>}
     */
    static async planSetSlotAsync(charRepo, charId, slotIndex, shortcut) {
        const { equip_set_id: equipSetId, quick_slots: stored } = CharacterRows.fromRow(await charRepo.selectQuickSlotsAsync(charId));
        const before = QuickSlots.bar(stored);
        const { shortcut: put, bar } = EquipmentSetState.withQuickSlot(before, { shortcut, slotIndex });
        const filled = QuickSlots.filled(bar);
        return { equipSetId, filled, bar: QuickSlots.bar(filled), isSame: put !== "" && before[String(slotIndex)] === put };
    }

    /** @param {Trans} trans */
    static async writeSetSlotAsync(trans, charRepo, { equipSetId, filled }) {
        await charRepo.updateQuickSlotsAsync(trans, equipSetId, CharacterRows.toJson(filled));
    }

    /** the slot set @returns {Buffer[]} */
    static setSlotAnswers({ bar }) {
        const QuickSlotBar = TagManager.QuickSlotBar;
        const QuickSlotRefresh = TagManager.QuickSlotRefresh;
        return [QuickSlotBar.serialize(bar), QuickSlotRefresh.serialize(bar)];
    }

    static async vendingMissionByGroupAsync(db3Repo) {
        return new Map((await db3Repo.selectVendingMissionsAsync()).map(mission => [mission.mission_group_id, mission]));
    }

    static async repairPriceAsync(itemRepo, db3Repo, charId) {
        const damaged = WornRepair.damaged(ItemRows.fromRows(await itemRepo.selectWornItemsAsync(charId)));
        return repairPriceOf(damaged.map(item => item.val), await CharHandler._repairTablesAsync(db3Repo));
    }

    static async _repairTablesAsync(db3Repo) {
        return {
            items: await db3Repo.selectItemClassesAsync(), equipItems: await db3Repo.selectEquipItemsAsync(), repairEquipClasses: await db3Repo.selectNpcRepairEquipClassesAsync(),
            repairEnhances: await db3Repo.selectNpcRepairEnhancesAsync(), repairQualities: await db3Repo.selectNpcRepairQualitiesAsync(), enchants: await db3Repo.selectEnchantsAsync(),
            repairEnchants: await db3Repo.selectNpcRepairEnchantsAsync(),
        };
    }

    /**
     * every damaged worn item back to its maximum for the price in gold; less gold than the price = refused. The tables of the answer
     * come with it, read before the repair is written
     * @param {CharRepo} charRepo @param {ItemRepo} itemRepo @param {Db3Repo} db3Repo @param {bigint} charId
     * @returns {Promise<{ isRefused: true, price: number } | { isRefused: false, price: number, repairedCount: number, changed: object[], rows: InventoryRowTable[], worn: object[], char: object, items: object[], quickSlots: object }>}
     */
    static async planRepairWornAsync(charRepo, itemRepo, db3Repo, charId) {
        const damaged = WornRepair.damaged(ItemRows.fromRows(await itemRepo.selectWornItemsAsync(charId)));
        const gold = AccountGold.of(ItemRows.fromRows(await itemRepo.selectHeldItemsOfClassesAsync(charId, [ShopTrade.GOLD])));
        const price = repairPriceOf(damaged.map(item => item.val), await CharHandler._repairTablesAsync(db3Repo));
        if (price > gold.val.quantity) return { isRefused: true, price };

        const repaired = damaged.map(({ id, category, val }) => ({ id, category, val: { ...val, durability: val.durability_max } }));
        const paid = price > 0 ? [{ ...gold, val: { ...gold.val, quantity: gold.val.quantity - price } }] : [];
        const changed = [...repaired, ...paid];
        const rows = InventoryRows.withVals(ItemRows.fromRows(await itemRepo.selectInventoryRowsAsync([gold.id, ...damaged.map(item => item.id)])), changed);
        const worn = await itemRepo.selectWornPartsAsync(charId);
        const char = CharacterRows.fromRow(await charRepo.selectCharAppearanceAsync(charId));
        const items = ItemRows.fromRows(await itemRepo.selectItemsAsync(CharLookModel.itemIds(char)));
        const { quick_slots: quickSlots } = CharacterRows.fromRow(await charRepo.selectQuickSlotsAsync(charId));
        return { isRefused: false, price, repairedCount: damaged.length, changed, rows, worn, char, items, quickSlots };
    }

    /** @param {Trans} trans @param {ItemRepo} itemRepo @param {{ changed: object[] }} repair planRepairWornAsync, not refused */
    static async writeRepairWornAsync(trans, itemRepo, { changed }) {
        for (const item of changed) await itemRepo.updateItemAsync(trans, ItemRows.toRow(item));
    }

    /** @returns {Promise<Buffer[]>} */
    static async reviveItemAnswersAsync(db3Repo, bar, written, nowTicks) {
        const QuickSlotBar = TagManager.QuickSlotBar;
        const QuickSlotRefresh = TagManager.QuickSlotRefresh;
        return [
            await ItemHandler.itemUseRowsAnswerAsync(db3Repo, written, nowTicks),
            QuickSlotBar.serialize(bar),
            QuickSlotRefresh.serialize(bar),
        ];
    }

    /**
     * @param {{ isInParty: boolean, now: bigint, isPracticeMode: boolean }} context now unix ms
     * @returns {Promise<{ bar: Record<string, string>, itemClasses: string[], use: object }>}
     */
    static async planQuickSlotUseAsync(charRepo, itemRepo, db3Repo, charId, slotNo, { isInParty, now, isPracticeMode }) {
        const bar = QuickSlots.bar((CharacterRows.fromRow(await charRepo.selectQuickSlotsAsync(charId))).quick_slots);
        const shortcut = bar[slotNo] ?? "";
        const itemClasses = QuickSlots.itemClassesOfShortcut(shortcut);
        const { KIND } = ItemUse;
        const kind = isInParty && ReviveEffectsModel.isPartyFeather(itemClasses.at(-1)) ? KIND.PARTY_FEATHER : KIND.QUICK_SLOT;
        const consumedClasses = ItemUse.consumedClassesOf(shortcut, await db3Repo.selectConsumableClassesAsync());
        // a slot of a ConsumableGroupInfo group takes one of the group's classes; any other slot finds its own class, which it does not use
        const heldClasses = kind === KIND.QUICK_SLOT && consumedClasses.length > 0 ? consumedClasses : itemClasses;
        const use = await ItemHandler.planItemUseAsync(charRepo, itemRepo, db3Repo, charId, { kind, itemClasses: heldClasses, shownClasses: itemClasses, consumedClasses, now, isPracticeMode });
        return { bar, itemClasses, use };
    }
}
