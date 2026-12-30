import ITEM_TEMPLATES from "./itemTemplates.json" with { type: "json" };
import { BodyShape } from "../Char/BodyShape.js";
import { BadRequestError } from "../Errors/BadRequestError.js";
import { ItemAttributes } from "./ItemAttributes.js";
import { ItemsTable } from "../../Repos/Item/Tables/ItemsTable.js";
/** @import { GmItemClassTable } from "../../Repos/Item/Tables/GmItemClassTable.js" */
/** @import { EnhanceStatTable } from "../../Repos/Db3/Tables/EnhanceStatTable.js" */

const CURRENCY_STORAGE = 3;
const FORM_COLOURS_PER_SET = 5;
// furniture has no EquipItemInfo row
const OBJECT_DURABILITY = 3000;
const PAINT_KEYS = Object.freeze(["x", "y", "rotation", "scale", "surface", "clip", "blend"]);
const SLOT_GROUPS = Object.freeze(["prefix", "suffix", "spirit"]);
const BODY_SHAPE_KIND = "bodyshape";
const OBJECT_KIND = "object";
const OTHER_KIND = "material";
const MAX_DURABILITY_STAT = "MaxDurability";

const isText = value => typeof value === "string";
const isObject = value => value !== null && typeof value === "object" && !Array.isArray(value);
const isColour = value => Number.isInteger(value) && value >= 0 && value <= 0xFFFFFFFF;
const isColourSet = value => Array.isArray(value) && [FORM_COLOURS_PER_SET, ItemAttributes.WIRE_COLOURS].includes(value.length) && value.every(isColour);
const isStatMap = value => isObject(value) && Object.values(value).every(Number.isFinite);
const VALUE_CHECKS = Object.freeze({
    int: Number.isSafeInteger,
    datetime: Number.isSafeInteger,
    bool: value => typeof value === "boolean",
    text: isText,
    colour: isColour,
    colourSets: (value, field) => Array.isArray(value) && value.length <= field.maxSets && value.every(isColourSet),
    enchantList: (value, field) => Array.isArray(value) && value.length <= field.maxEntries && value.every(isText),
    spiritList: (value, field) => Array.isArray(value) && value.length <= field.maxEntries && value.every(entry => isObject(entry) && isText(entry.stat) && Number.isFinite(entry.amount)),
    gemKindList: value => Array.isArray(value) && value.every(isObject),
    gemStoneList: value => Array.isArray(value) && value.every(isObject),
    statMap: isStatMap,
    classSliders: isStatMap,
});
const isLeftOut = value => value === null || value === "" || (Array.isArray(value) ? value.length === 0 : isObject(value) && Object.keys(value).length === 0);

/*
 * An item made from the template form of its kind: the kind of a class (db3 Storage, class name, Category), the fields of a kind,
 * the default values of a class, and the items row of a filled form. Field keys are the items.val keys.
 */
export class NewItem {
    static itemsPerMail = ITEM_TEMPLATES.itemsPerMail;
    static kinds = ITEM_TEMPLATES.kinds;
    static fieldTemplates = ITEM_TEMPLATES.groups;

    /** @param {GmItemClassTable} itemClass @returns {string} */
    static kindOf({ item_class: itemClass, category, storage }) {
        if (storage === CURRENCY_STORAGE) return "currency";
        if (itemClass.startsWith("pet_") || itemClass.startsWith("mate_")) return "pet_item";
        if (itemClass.startsWith("capsule_")) return "capsule";
        return ITEM_TEMPLATES.categoryToKind[category] ?? OTHER_KIND;
    }

    /** the fields of a kind for a Category @param {string} kindName @param {string} category */
    static fieldsOf(kindName, category) {
        const kind = ITEM_TEMPLATES.kinds[kindName];
        return [...kind.groups.flatMap(group => ITEM_TEMPLATES.groups[group]), ...(kind.extra ?? [])].filter(field => field.categories?.includes(category) ?? true);
    }

    /**
     * the values of a class before the form changes them: look, paint place, durability at level 0. No colours: a GM-made item
     * carries colour sets only when the GM sets them (none = every colour "no colour" on the wire, as a shop or drop item)
     * @param {GmItemClassTable} itemClass
     * @returns {object} items.val keys
     */
    static defaultsOf(itemClass) {
        const { category, equip, customize } = itemClass;
        const kindName = NewItem.kindOf(itemClass);
        const defaults = {};
        if (equip !== null && equip.costume_type !== null) defaults.look = equip.costume_type;
        const fieldKeys = new Set(NewItem.fieldsOf(kindName, category).map(field => field.key));
        for (const key of PAINT_KEYS) {
            if (fieldKeys.has(key) && (customize?.[key] ?? null) !== null) defaults[key] = customize[key];
        }
        const durability = kindName === OBJECT_KIND ? OBJECT_DURABILITY : equip?.max_durability ?? 0;
        if (durability > 0) Object.assign(defaults, { durability, durability_max: durability });
        return defaults;
    }

    /**
     * the class's CustomizeDefaultInfo colours (the row of the class, or of the class without avatar_) as one colour set, for the GM
     * page to offer; never put on an item by itself. null = the class has no row or its kind takes no colour sets
     * @param {GmItemClassTable} itemClass
     * @returns {number[] | null}
     */
    static defaultColoursOf(itemClass) {
        const takesColours = NewItem.fieldsOf(NewItem.kindOf(itemClass), itemClass.category).some(field => field.key === "color_sets");
        return takesColours && itemClass.customize !== null ? itemClass.customize.colors.map(colour => colour >>> 0) : null;
    }

    /** the body value template of a class (bodyshape_custom only fits it): the values and the slider limits @param {number} classId */
    static bodyTemplateOf(classId) {
        const literal = ITEM_TEMPLATES.groups.body.filter(field => field.default !== undefined).map(field => [field.key, field.default]);
        return { classId, defaults: { ...Object.fromEntries(literal), body_shape: BodyShape.defaults(classId) }, limits: BodyShape.limits(classId) };
    }

    /**
     * the items row of a filled form: bound as the form says, a field left empty takes the class's default (colour sets have none),
     * durability_max follows enhance_level unless the form sets it. Quantity above the class's max stack and values of the wrong
     * type are refused; no other limit applies.
     * @param {GmItemClassTable} itemClass
     * @param {{ quantity: number, is_bound: boolean } & Record<string, unknown>} form is_bound and the fields of the kind's template
     * @param {{ receiverClassId: number, enhanceStats: EnhanceStatTable[] }} rules enhanceStats = the db3 enhance stat rows
     * @returns {ItemsTable}
     */
    static rowOf(itemClass, { quantity, is_bound: isBound, ...form }, { receiverClassId, enhanceStats }) {
        const kindName = NewItem.kindOf(itemClass);
        const name = itemClass.item_class;
        if (!Number.isSafeInteger(quantity) || quantity < 1) throw new BadRequestError(`${name}: quantity must be a positive integer`);
        const maxQuantity = NewItem.maxQuantityOf(itemClass);
        if (quantity > maxQuantity) throw new BadRequestError(`${name}: quantity ${quantity} is above the max stack ${maxQuantity}`);
        if (typeof isBound !== "boolean") throw new BadRequestError(`${name}: is_bound is required, true or false`);
        const fieldByKey = new Map(NewItem.fieldsOf(kindName, itemClass.category).map(field => [field.key, field]));
        const filled = {};
        for (const [key, value] of Object.entries(form)) {
            const field = fieldByKey.get(key);
            if (field === undefined) throw new BadRequestError(`${name}: ${key} is not a field of kind ${kindName}`);
            if (isLeftOut(value)) continue;
            if (!VALUE_CHECKS[field.type](value, field)) throw new BadRequestError(`${name}: ${key} is not a valid ${field.type}`);
            filled[key] = value;
        }
        const defaults = NewItem.defaultsOf(itemClass);
        const val = { item_class_key: name, quantity, is_bound: isBound, ...defaults, ...filled };
        if (kindName === BODY_SHAPE_KIND) {
            const body = NewItem.bodyTemplateOf(receiverClassId).defaults;
            Object.assign(val, body, filled, { body_shape: { ...body.body_shape, ...filled.body_shape } });
        }
        for (const slots of SLOT_GROUPS) {
            if (val[`${slots}_slots`] !== undefined) val[`${slots}_idx`] ??= 0;
        }
        const level = val.enhance_level ?? 0;
        delete val.enhance_level;
        if (level > 0) val.enhance_level = level;
        if (defaults.durability_max !== undefined && filled.durability_max === undefined) val.durability_max = NewItem.maxDurabilityOf(itemClass, level, enhanceStats);
        if (filled.durability === undefined && val.durability_max !== undefined) val.durability = val.durability_max;
        return Object.assign(new ItemsTable(), { category: itemClass.category, val });
    }

    /** the most pieces one item of the class holds: the kind's fixed quantity, else the class's max stack @param {GmItemClassTable} itemClass @returns {number} */
    static maxQuantityOf(itemClass) {
        return ITEM_TEMPLATES.kinds[NewItem.kindOf(itemClass)].quantityFixed ?? Math.max(1, itemClass.max_stack);
    }

    /**
     * the max durability of the class at an enhance level; undefined when the class has no durability
     * @param {GmItemClassTable} itemClass @param {number} level @param {EnhanceStatTable[]} enhanceStats
     * @returns {number | undefined}
     */
    static maxDurabilityOf(itemClass, level, enhanceStats) {
        const baseMaxDurability = NewItem.defaultsOf(itemClass).durability_max;
        if (baseMaxDurability === undefined) return undefined;
        const enhanceLines = level > 0 && itemClass.equip?.enhance_type
            ? enhanceStats.filter(line => line.enhance_type_key === itemClass.equip.enhance_type && line.enhance_level === level) : [];
        // max durability = base + the MaxDurability Add lines of the level
        return baseMaxDurability + enhanceLines.filter(line => line.stat_key === MAX_DURABILITY_STAT && line.base_stat_key === null).reduce((sum, line) => sum + line.stat_value, 0);
    }

    /** whether a value has the type of its template field @param {{ type: string }} field @param {unknown} value @returns {boolean} */
    static isValidValue(field, value) {
        return VALUE_CHECKS[field.type](value, field);
    }
}
