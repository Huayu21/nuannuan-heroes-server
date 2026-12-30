/** @import { EnhanceRecipeTable } from "../../Repos/Db3/Tables/EnhanceRecipeTable.js" */
/** @import { ReplaceableMaterialTable } from "../../Repos/Db3/Tables/ReplaceableMaterialTable.js" */
/** @import { EnhanceStatTable } from "../../Repos/Db3/Tables/EnhanceStatTable.js" */

/*
 * One enhance of an item to its next level: the db3 recipe of the item's enhance type and level + 1 (EnhanceInfo for equipment,
 * EnhanceAccessoryInfo for accessories) names the materials, gold and AP it takes. A placed stack pays a material when its class is
 * the material or a ReplaceableMaterialInfo stand-in for it. The enhance always succeeds: the level goes up by one
 * and the item's max durability follows the EnhanceStatInfo MaxDurability lines of the new level.
 */
export class ItemEnhance {
    static SUCCESS_RATIO = 1;
    static EQUIPMENT_KIND = "ENHANCE";
    static ACCESSORY_KIND = "ENHANCE_ACC";
    static MAX_DURABILITY_STAT = "MaxDurability";
    // the item categories enhanced by EnhanceAccessoryInfo (db3: every RING, BELT and EARRING EnhanceType is an
    // EnhanceAccessoryInfo type, no other category's is)
    static ACCESSORY_CATEGORIES = Object.freeze(["RING", "BELT", "EARRING"]);
    static FAILURES = 0;
    static FAIL = Object.freeze({
        INVALID_MATERIAL: "GameUI_Heroes_EnhanceItemFail_InvalidMaterial",
        NOT_ENOUGH_MATERIAL: "GameUI_Heroes_EnhanceItemFail_NotEnoughMaterial",
        NO_ENHANCE_INFO: "GameUI_Heroes_EnhanceItemFail_NoEnhanceInfo",
    });

    /** the enhance attribute name of an item category: ENHANCE_ACC for an accessory, else ENHANCE @param {string} category @returns {string} */
    static kindOf(category) {
        return ItemEnhance.ACCESSORY_CATEGORIES.includes(category) ? ItemEnhance.ACCESSORY_KIND : ItemEnhance.EQUIPMENT_KIND;
    }

    /** @param {{ enhance_level?: number }} val @returns {number} */
    static levelOf(val) {
        return val.enhance_level ?? 0;
    }

    /** @param {EnhanceRecipeTable[]} recipes @param {string} typeKey @param {number} level @returns {EnhanceRecipeTable | null} */
    static recipeOf(recipes, typeKey, level) {
        return recipes.find(row => row.enhance_type_key === typeKey && row.enhance_level === level) ?? null;
    }

    /**
     * what the placed stacks pay for the recipe's materials, each stack used up to what it holds and what was placed
     * @param {EnhanceRecipeTable | null} recipe
     * @param {ReplaceableMaterialTable[]} replaceables
     * @param {{ uid: bigint, pieces: number }[]} placed
     * @param {{ id: bigint, val: { item_class_key: string, quantity: number } }[]} held
     * @returns {{ refusal: string } | { uses: { item: object, pieces: number }[] }}
     */
    static materialUsesOf(recipe, replaceables, placed, held) {
        if (recipe === null) return { refusal: ItemEnhance.FAIL.NO_ENHANCE_INFO };
        if (placed.length === 0) return { refusal: ItemEnhance.FAIL.INVALID_MATERIAL };
        const stacks = placed.map(entry => ({ entry, item: held.find(item => item.id === entry.uid) ?? null }));
        if (stacks.some(stack => stack.item === null)) return { refusal: ItemEnhance.FAIL.INVALID_MATERIAL };
        const uses = [];
        for (const material of recipe.materials) {
            const accepted = [material.item_class_key, ...replaceables.filter(row => row.item_class_key === material.item_class_key).map(row => row.replaceable_item_class_key)];
            const payers = stacks.filter(stack => accepted.includes(stack.item.val.item_class_key));
            if (payers.length === 0) return { refusal: ItemEnhance.FAIL.INVALID_MATERIAL };
            let due = material.quantity;
            for (const stack of payers) {
                const taken = Math.min(due, stack.entry.pieces, stack.item.val.quantity);
                if (taken > 0) uses.push({ item: stack.item, pieces: taken });
                due -= taken;
            }
            if (due > 0) return { refusal: ItemEnhance.FAIL.NOT_ENOUGH_MATERIAL };
        }
        return { uses };
    }

    /**
     * the item's val one level up; durability rises by what max durability gains
     * @param {object} val @param {number} baseMaxDurability EquipItemInfo.MaxDurability
     * @param {string} typeKey @param {EnhanceStatTable[]} enhanceStats @returns {object}
     */
    static enhancedVal(val, baseMaxDurability, typeKey, enhanceStats) {
        const level = ItemEnhance.levelOf(val) + 1;
        const next = { ...val, enhance_level: level };
        if (val.durability_max === undefined) return next;
        // max durability = base + the MaxDurability Add lines of the level
        const maxDurability = baseMaxDurability + enhanceStats
            .filter(line => line.enhance_type_key === typeKey && line.enhance_level === level && line.stat_key === ItemEnhance.MAX_DURABILITY_STAT && line.base_stat_key === null)
            .reduce((sum, line) => sum + line.stat_value, 0);
        // durability = durability + (new max - old max)
        return { ...next, durability_max: maxDurability, durability: (val.durability ?? val.durability_max) + maxDurability - val.durability_max };
    }
}
