import { isDeepStrictEqual } from "node:util";
import { ItemGrants } from "./ItemGrants.js";
import { GivenEquipmentColours } from "./GivenEquipmentColours.js";
import { ItemKey } from "./ItemKey.js";
/** @import { ItemClassTable } from "../../Repos/Db3/Tables/ItemClassTable.js" */
/** @import { EquipItemTable } from "../../Repos/Db3/Tables/EquipItemTable.js" */
/** @import { PackageRecipeRowTable } from "../../Repos/Db3/Tables/PackageRecipeRowTable.js" */
/** @import { ItemGrant } from "./ItemPlacement.js" */

const MINUTE_MS = 60_000;
const SECOND_MS = 1_000;

/**
 * @typedef {object} GainedItem what a char gains before it is placed
 * @property {string} itemKey the class with optional [NAME:value] attributes, as db3 writes it
 * @property {number} quantity pieces
 * @property {boolean} isBound
 * @property {number[] | null} colours Color1..6 as db3 stores them, null = none
 * @property {number | null} expiresAt unix ms, null = never
 */

/*
 * The gained items of a source (a box's recipe rows, a bought or rewarded class) and the item grants they make
 * (ItemHandler.addCharItemsAsync places the grants). Attributes of the key: BIND:1 = bound, VALUE = items.val stored_value,
 * EXPIRE = the expiry; every other one stays in items.val class_attributes.
 */
export class GainedItems {
    static RECIPE_TYPE = Object.freeze({ FIXED: 0, PICK: 1 });
    static BIND_ATTRIBUTE = "BIND";
    static BOUND_VALUE = "1";
    static VALUE_ATTRIBUTE = "VALUE";
    static EXPIRE_ATTRIBUTE = "EXPIRE";

    /** @param {{ itemClass: string, quantity: number, isBound: boolean }} grant @returns {GainedItem} no colours, no expiry */
    static plain({ itemClass, quantity, isBound }) {
        return { itemKey: itemClass, quantity, isBound, colours: null, expiresAt: null };
    }

    /** @param {{ class_mask: bigint | null }} row @param {number} classId @returns {boolean} null = any class */
    static isForClass({ class_mask: classMask }, classId) {
        return classMask === null || ((classMask >> BigInt(classId)) & 1n) === 1n;
    }

    /** @param {{ expire_minutes: number | null, expire_seconds: number | null }} row @param {number} now unix ms @returns {number | null} */
    static expiresAtOf({ expire_minutes: expireMinutes, expire_seconds: expireSeconds }, now) {
        // now + minutes * 60,000, or now + seconds * 1,000
        if (expireMinutes !== null) return now + expireMinutes * MINUTE_MS;
        if (expireSeconds !== null) return now + expireSeconds * SECOND_MS;
        return null;
    }

    /**
     * what one opener gets from a recipe: rows of another class left out, every FIXED row, one PICK row (pickOne, from the rows
     * left), a row naming a recipe (nested) that recipe resolved in place quantity times; any other recipe type gives nothing
     * @param {PackageRecipeRowTable[]} rows in recipe order
     * @param {{ classId: number, now: number, pickOne: <T>(list: T[]) => T, itemClasses: ItemClassTable[] }} opener
     * @returns {GainedItem[]} in recipe order
     */
    static ofRecipeRows(rows, opener) {
        const { FIXED, PICK } = GainedItems.RECIPE_TYPE;
        const fits = rows.filter(row => GainedItems.isForClass(row, opener.classId));
        const picks = fits.filter(row => row.recipe_type === PICK);
        const picked = picks.length === 0 ? null : opener.pickOne(picks);
        return fits.filter(row => row.recipe_type === FIXED || row === picked).flatMap(row => GainedItems._ofRecipeRow(row, opener));
    }

    /** count boxes opened one after the other, equal gains summed @param {PackageRecipeRowTable[]} rows @param {object} opener ofRecipeRows @param {number} count */
    static ofBoxes(rows, opener, count) {
        return GainedItems.merged(Array.from({ length: count }, () => GainedItems.ofRecipeRows(rows, opener)).flat());
    }

    /** @param {GainedItem[]} gainedItems @returns {GainedItem[]} equal key, bind, colours and expiry summed, first-seen order */
    static merged(gainedItems) {
        const merged = [];
        for (const gained of gainedItems) {
            const same = merged.find(entry => isDeepStrictEqual({ ...entry, quantity: 0 }, { ...gained, quantity: 0 }));
            if (same === undefined) merged.push({ ...gained });
            else same.quantity += gained.quantity;
        }
        return merged;
    }

    /**
     * @param {GainedItem[]} gainedItems @param {ItemClassTable[]} items @param {EquipItemTable[]} equipItems
     * @returns {ItemGrant[]}
     */
    static grantsOf(gainedItems, items, equipItems) {
        return gainedItems.map(gained => GainedItems.grantOf(gained, items, equipItems));
    }

    /**
     * the item text of a gained item's get notice: its key, then, for equipment, the first five colours of its colour set as 24-bit
     * values (key.c1.c2.c3/c4/c5 and the closing 0.0)
     * @param {GainedItem} gained @param {ItemClassTable[]} items @param {EquipItemTable[]} equipItems @returns {string}
     */
    static noticeTextOf(gained, items, equipItems) {
        const colourSet = GainedItems.grantOf(gained, items, equipItems).val.color_sets?.[0] ?? null;
        if (colourSet === null) return gained.itemKey;
        const [c1, c2, c3, c4, c5] = colourSet.map(colour => colour & 0xFFFFFF);
        return `${gained.itemKey}.${c1}.${c2}.${c3}/${c4}/${c5}0.0`;
    }

    /**
     * the grant of a gained item with its items.val: the look of equipment (EquipItemInfo.CostumeType), the one colour set of
     * equipment (GivenEquipmentColours), the expiry, the key's attributes
     * @param {GainedItem} gained @param {ItemClassTable[]} items @param {EquipItemTable[]} equipItems
     * @returns {ItemGrant}
     */
    static grantOf({ itemKey, quantity, isBound, colours, expiresAt }, items, equipItems) {
        const { itemClass, attributes } = ItemKey.parse(itemKey);
        const info = items.find(row => row.item_class_key === itemClass);
        if (info === undefined) throw new Error(`gained item ${itemKey} is not in ItemClassInfo`);
        const equipment = equipItems.find(row => row.item_class_key === itemClass);
        const attributeOf = new Map(attributes);
        const isBoundItem = isBound || attributeOf.get(GainedItems.BIND_ATTRIBUTE) === GainedItems.BOUND_VALUE;
        const expiry = expiresAt ?? (attributeOf.has(GainedItems.EXPIRE_ATTRIBUTE) ? ItemKey.expiryOf(attributeOf.get(GainedItems.EXPIRE_ATTRIBUTE)) : null);
        const modelled = [GainedItems.BIND_ATTRIBUTE, GainedItems.VALUE_ATTRIBUTE, GainedItems.EXPIRE_ATTRIBUTE];
        const classAttributes = attributes.filter(([name]) => !modelled.includes(name));
        const grant = ItemGrants.ofClass({ itemClass, quantity, isBound: isBoundItem }, info, equipment);
        const setColours = equipment === undefined ? null : GivenEquipmentColours.setOf(info.category, colours);
        const val = {
            item_class_key: itemClass, quantity, is_bound: isBoundItem,
            ...(grant.durability === null ? {} : { durability: grant.durability, durability_max: grant.durability }),
            ...((equipment?.costume_type ?? null) === null ? {} : { look: equipment.costume_type }),
            ...(setColours === null ? {} : { color_sets: [setColours.map(colour => colour >>> 0)], color_set_idx: 0 }),
            ...(expiry === null ? {} : { expires_at: expiry }),
            ...(attributeOf.has(GainedItems.VALUE_ATTRIBUTE) ? { stored_value: attributeOf.get(GainedItems.VALUE_ATTRIBUTE) } : {}),
            ...(classAttributes.length === 0 ? {} : { class_attributes: Object.fromEntries(classAttributes) }),
        };
        return { ...grant, val };
    }

    static _ofRecipeRow(row, opener) {
        if (row.nested !== null) return Array.from({ length: row.quantity }, () => GainedItems.ofRecipeRows(row.nested, opener)).flat();
        const { itemClass } = ItemKey.parse(row.item_key);
        const info = opener.itemClasses.find(item => item.item_class_key === itemClass);
        if (info === undefined) throw new Error(`recipe item ${row.item_key} is not in ItemClassInfo`);
        const colours = GivenEquipmentColours.ofRandomBoxRow(info.category, row.colours);
        return [{ itemKey: row.item_key, quantity: row.quantity, isBound: row.is_bound, colours, expiresAt: GainedItems.expiresAtOf(row, opener.now) }];
    }
}
