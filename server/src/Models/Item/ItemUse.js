import { ReviveEffectsModel } from "./ReviveEffectsModel.js";
import { EXPEDITION_STAGE } from "../Expedition/ExpeditionStage.js";
/** @import { ItemClassTable } from "../../Repos/Db3/Tables/ItemClassTable.js" */
/** @import { ConsumableClassTable } from "../../Repos/Db3/Tables/ConsumableClassTable.js" */

export class ItemUse {
    static GRANT = Object.freeze({ itemClass: "life_potion_lvl4", quantity: 1, isBound: false });
    static IN_TOWN = Object.freeze({ NO: 0, SELF: 1, ON_ITEM: 2 });
    static FEATHER_CATEGORY = "FEATHER";
    static THROWN_CATEGORY = "SUBWEAPON";
    static REPAIR_KIT_PREFIX = "repair_kit_";

    static KIND = Object.freeze({
        BAG: "BAG",
        QUICK_BULK: "QUICK_BULK",
        SELECT_PACKAGE: "SELECT_PACKAGE",
        QUICK_SLOT: "QUICK_SLOT",
        PARTY_FEATHER: "PARTY_FEATHER",
        GUILD_FEATHER: "GUILD_FEATHER",
        REVIVE: "REVIVE",
        GODDESS: "GODDESS",
        MEGAPHONE: "MEGAPHONE",
        HOT_SPRING: "HOT_SPRING",
        FARM_WATER: "FARM_WATER",
        BLESS_STONE: "BLESS_STONE",
        VOCATION_COUPON: "VOCATION_COUPON",
        PET_CREATE: "PET_CREATE",
        GUILD_SUPPER: "GUILD_SUPPER",
        LEVEL_POTION: "LEVEL_POTION",
    });

    static REFUSAL = Object.freeze({
        NOT_ITEM: "NOT_ITEM",
        NOT_HELD: "NOT_HELD",
        NOT_USABLE: "NOT_USABLE",
        TOWN_ONLY: "TOWN_ONLY",
        NOT_CONSUMED: "NOT_CONSUMED",
        COUNT: "COUNT",
        NO_ROOM: "NO_ROOM",
    });

    static FAILURE_KEYS = Object.freeze({
        NOT_ITEM: "GameUI_Heroes_UseItemFail_NotUseableItem",
        NOT_HELD: "GameUI_Heroes_UseItemFail_NotUseableItem",
        NOT_USABLE: "GameUI_Heroes_UseItemFail_NotUseableItem",
        TOWN_ONLY: "GameUI_Heroes_UseItemFail_NotInTown",
        NOT_CONSUMED: "GameUI_Heroes_UseItemFail_NotUseableItem",
        COUNT: "GameUI_Heroes_UseItemFail_Invalid_ItemCount",
        NO_ROOM: "GameUI_Heroes_UseItemFail_System",
    });

    static QUEST_STAGES = Object.freeze([EXPEDITION_STAGE.FIGHTING, EXPEDITION_STAGE.WON, EXPEDITION_STAGE.PARTY_WON, EXPEDITION_STAGE.REJOINING, EXPEDITION_STAGE.ABANDONED]);

    /** @param {{ stage: string } | null} expedition @returns {boolean} */
    static isInQuest(expedition) {
        return expedition !== null && expedition !== undefined && ItemUse.QUEST_STAGES.includes(expedition.stage);
    }

    /** ItemClassInfo.UseInTown > 0 @param {ItemClassTable | undefined} itemClass @returns {boolean} */
    static isUsable(itemClass) {
        return (itemClass?.use_in_town ?? ItemUse.IN_TOWN.NO) > ItemUse.IN_TOWN.NO;
    }

    /** ItemClassInfo.UseInQuest > 0 @param {ItemClassTable | undefined} itemClass @returns {boolean} */
    static isUsableInQuest(itemClass) {
        return (itemClass?.use_in_quest ?? 0) > 0;
    }

    /**
     * the item classes a quick slot shortcut uses: the ConsumableClassInfo classes of the ConsumableGroupInfo group whose
     * GroupItemClass is the shortcut; a shortcut that is itself a class of a group, only itself; any other shortcut, none
     * @param {string} shortcut @param {ConsumableClassTable[]} consumables
     * @returns {string[]}
     */
    static consumedClassesOf(shortcut, consumables) {
        const ofGroup = consumables.filter(row => row.group_item_class_key === shortcut).map(row => row.item_class_key);
        if (ofGroup.length > 0) return ofGroup;
        return consumables.some(row => row.item_class_key === shortcut) ? [shortcut] : [];
    }

    /**
     * QUICK_SLOT: a class of consumedClasses (consumedClassesOf), a thrown item or a repair kit, not a FEATHER (a feather's slot is used by its 1001)
     * @param {string} kind KIND @param {string} itemClassKey @param {ItemClassTable | undefined} itemClass @param {boolean} isInQuest
     * @param {string[]} consumedClasses
     * @returns {string | null} a REFUSAL
     */
    static refusalOf(kind, itemClassKey, itemClass, isInQuest, consumedClasses) {
        const { KIND, REFUSAL } = ItemUse;
        switch (kind) {
            case KIND.BAG:
            case KIND.QUICK_BULK:
                if (!isInQuest) return ItemUse.isUsable(itemClass) ? null : REFUSAL.NOT_USABLE;
                if (ItemUse.isUsableInQuest(itemClass)) return null;
                return ItemUse.isUsable(itemClass) ? REFUSAL.TOWN_ONLY : REFUSAL.NOT_USABLE;
            case KIND.QUICK_SLOT: return (consumedClasses.includes(itemClassKey) || itemClass?.category === ItemUse.THROWN_CATEGORY || itemClassKey.startsWith(ItemUse.REPAIR_KIT_PREFIX)) && itemClass?.category !== ItemUse.FEATHER_CATEGORY ? null : REFUSAL.NOT_CONSUMED;
            case KIND.PARTY_FEATHER: return ReviveEffectsModel.isPartyFeather(itemClassKey) ? null : REFUSAL.NOT_USABLE;
            case KIND.GUILD_FEATHER: return ReviveEffectsModel.isGuildFeather(itemClassKey) ? null : REFUSAL.NOT_USABLE;
            case KIND.REVIVE: return itemClass?.category === ItemUse.FEATHER_CATEGORY ? null : REFUSAL.NOT_USABLE;
            case KIND.GODDESS: return ItemUse.isUsableInQuest(itemClass) ? null : REFUSAL.NOT_USABLE;
            case KIND.MEGAPHONE: return null;
            case KIND.SELECT_PACKAGE: return null;
            case KIND.HOT_SPRING: return null;
            case KIND.FARM_WATER: return null;
            case KIND.BLESS_STONE: return null;
            case KIND.VOCATION_COUPON: return null;
            case KIND.PET_CREATE: return null;
            case KIND.GUILD_SUPPER: return null;
            case KIND.LEVEL_POTION: return null;
            default: throw new Error(`item use kind ${kind}`);
        }
    }

    /** @param {string} refusal @returns {boolean} */
    static isNoUse(refusal) {
        return refusal === ItemUse.REFUSAL.NOT_ITEM || refusal === ItemUse.REFUSAL.NOT_CONSUMED;
    }

    /**
     * BAG: GRANT.quantity * count
     * @param {string} kind KIND @param {string} itemClass @param {number} count
     * @returns {{ grants: { itemClass: string, quantity: number, isBound: boolean }[] }}
     */
    static effectOf(kind, itemClass, count) {
        if (kind !== ItemUse.KIND.BAG) return { grants: [] };
        const { itemClass: granted, quantity, isBound } = ItemUse.GRANT;
        return { grants: [{ itemClass: granted, quantity: quantity * count, isBound }] };
    }

}
