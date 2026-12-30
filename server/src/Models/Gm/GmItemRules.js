import { isDeepStrictEqual } from "node:util";
import { BadRequestError } from "../Errors/BadRequestError.js";
import { NewItem } from "../Item/NewItem.js";
import { ItemAttributes } from "../Item/ItemAttributes.js";
/** @import { GmItemClassTable } from "../../Repos/Item/Tables/GmItemClassTable.js" */
/** @import { EnhanceStatTable } from "../../Repos/Db3/Tables/EnhanceStatTable.js" */
/** @import { EnhanceRecipeTable } from "../../Repos/Db3/Tables/EnhanceRecipeTable.js" */

const ITEM_RECORD_U32_MAX = 0xFFFFFFFF;
const SPIRIT_AMOUNT_I32_MIN = -0x80000000;
const SPIRIT_AMOUNT_I32_MAX = 0x7FFFFFFF;
const FORM_COLOURS_PER_SET = 5;
const ENCHANT_SIDES = Object.freeze({ prefix_slots: true, suffix_slots: false });
const SLOTS_OF_IDX = Object.freeze({ prefix_idx: "prefix_slots", suffix_idx: "suffix_slots", spirit_idx: "spirit_slots" });
const EDITABLE_ITEM_KEYS = Object.freeze(["quantity", "is_bound"]);
const COLOUR_SET_IDX_KEY = "color_set_idx";

const isObject = value => value !== null && typeof value === "object" && !Array.isArray(value);
const isWholeIn = (value, min, max) => Number.isInteger(value) && value >= min && value <= max;
const isCount = value => Number.isSafeInteger(value) && value >= 0;

export class GmItemRules {
    /**
     * @param {{ enhanceRecipes: EnhanceRecipeTable[], enhanceStats: EnhanceStatTable[], enchants: { enchant_key: string, is_prefix: boolean }[],
     *   equipItems: { item_class_key: string, quality_type_key: string | null, tuning_group_key: string | null }[],
     *   qualityStats: { quality_type_key: string, quality_grade: number }[], gemstones: { gemstone_id: number }[],
     *   tuningStats: { tuning_group_key: string, sort_order: number, stat_key: string, increase_value_max: number }[] }} rows
     */
    constructor({ enhanceRecipes, enhanceStats, enchants, equipItems, qualityStats, gemstones, tuningStats }) {
        this._enhanceStats = enhanceStats;
        this._maxEnhanceLevelByType = new Map();
        for (const recipe of enhanceRecipes) {
            this._maxEnhanceLevelByType.set(recipe.enhance_type_key, Math.max(this._maxEnhanceLevelByType.get(recipe.enhance_type_key) ?? 0, recipe.enhance_level));
        }
        this._isPrefixByEnchant = new Map(enchants.map(enchant => [enchant.enchant_key, enchant.is_prefix]));
        this._equipByClass = new Map(equipItems.map(row => [row.item_class_key, row]));
        this._qualityGradesByType = new Map();
        for (const row of qualityStats) this._qualityGradesByType.set(row.quality_type_key, [...new Set([...(this._qualityGradesByType.get(row.quality_type_key) ?? []), row.quality_grade])].toSorted((a, b) => a - b));
        this._gemstoneIds = new Set(gemstones.map(row => row.gemstone_id));
        this._tuningByGroup = new Map();
        for (const row of tuningStats) {
            const tuning = this._tuningByGroup.get(row.tuning_group_key) ?? { orders: new Set(), maxByStat: new Map() };
            tuning.orders.add(row.sort_order);
            tuning.maxByStat.set(row.stat_key, Math.max(tuning.maxByStat.get(row.stat_key) ?? 0, row.increase_value_max));
            this._tuningByGroup.set(row.tuning_group_key, tuning);
        }
    }

    /** the choices every item shares, for the GM page */
    choices() {
        const enchantKeys = [...this._isPrefixByEnchant.keys()].toSorted();
        return {
            prefixes: enchantKeys.filter(key => this._isPrefixByEnchant.get(key)),
            suffixes: enchantKeys.filter(key => !this._isPrefixByEnchant.get(key)),
            emptySlot: ItemAttributes.EMPTY_SLOT,
            gemTypes: Object.keys(ItemAttributes.GEM_TYPES),
            gemStats: Object.keys(ItemAttributes.GEM_STATS),
            gemstoneIds: [...this._gemstoneIds].toSorted((a, b) => a - b),
            spiritAmountRange: { min: SPIRIT_AMOUNT_I32_MIN, max: SPIRIT_AMOUNT_I32_MAX },
        };
    }

    /**
     * the class's own limits, for the GM page: null max enhance level = the class has no enhance; no qualities = no QualityType;
     * no refine orders = no TuningGroup
     * @param {GmItemClassTable} itemClass
     */
    limitsOf(itemClass) {
        const tuning = this._tuningOf(itemClass);
        return {
            maxEnhanceLevel: this._maxEnhanceLevelOf(itemClass),
            qualities: this._qualityGradesOf(itemClass),
            refineOrders: tuning === null ? [] : [...tuning.orders].toSorted((a, b) => a - b),
            refineStats: tuning === null ? {} : Object.fromEntries(tuning.maxByStat),
            maxQuantity: NewItem.maxQuantityOf(itemClass),
        };
    }

    /** refuses a new item's val that breaks a rule @param {GmItemClassTable} itemClass @param {object} val @param {number} nowUnixMs */
    checkNewVal(itemClass, val, nowUnixMs) {
        this._check(itemClass, val, new Set(Object.keys(val)), nowUnixMs);
    }

    /**
     * the val an edit stores: the requested val, the max durability following a changed enhance level unless the edit sets it
     * (durability moving with it unless the edit sets it), an enhance level 0 left out; refused when it breaks a rule
     * @param {GmItemClassTable} itemClass @param {object} storedVal @param {unknown} requestedVal @param {number} nowUnixMs
     * @returns {object}
     */
    editedValOf(itemClass, storedVal, requestedVal, nowUnixMs) {
        const name = itemClass.item_class;
        if (!isObject(requestedVal)) throw new BadRequestError("val must be a JSON object");
        if (requestedVal.item_class_key !== storedVal.item_class_key) throw new BadRequestError(`${name}: item_class_key cannot change, the item keeps the category and place of its class`);
        const kindName = NewItem.kindOf(itemClass);
        const fieldByKey = new Map(NewItem.fieldsOf(kindName, itemClass.category).map(field => [field.key, field]));
        const isEditable = key => fieldByKey.has(key) || EDITABLE_ITEM_KEYS.includes(key) || (key === COLOUR_SET_IDX_KEY && fieldByKey.has("color_sets"));
        const keys = new Set([...Object.keys(storedVal), ...Object.keys(requestedVal)]);
        const changed = new Set([...keys].filter(key => !isDeepStrictEqual(storedVal[key], requestedVal[key])));
        for (const key of changed) {
            if (!isEditable(key)) throw new BadRequestError(`${name}: ${key} is not a field the GM edits on kind ${kindName}; keep it as stored`);
            if (!Object.hasOwn(requestedVal, key) || key === "color_sets") continue;
            const field = fieldByKey.get(key);
            if (field !== undefined && !NewItem.isValidValue(field, requestedVal[key])) throw new BadRequestError(`${name}: ${key} is not a valid ${field.type}`);
        }
        const val = { ...requestedVal };
        if (changed.has("enhance_level")) {
            const level = val.enhance_level ?? 0;
            this._checkEnhanceLevel(itemClass, level);
            delete val.enhance_level;
            if (level > 0) val.enhance_level = level;
            const maxDurability = NewItem.maxDurabilityOf(itemClass, level, this._enhanceStats);
            if (!changed.has("durability_max") && storedVal.durability_max !== undefined && maxDurability !== undefined) {
                // durability = durability + (new max - old max)
                if (!changed.has("durability")) val.durability = (storedVal.durability ?? storedVal.durability_max) + maxDurability - storedVal.durability_max;
                if (val.durability < 0) throw new BadRequestError(`${name}: at enhance level ${level} the max durability is ${maxDurability} and the durability would fall below 0; set durability too`);
                val.durability_max = maxDurability;
                changed.add("durability").add("durability_max");
            }
        }
        this._check(itemClass, val, changed, nowUnixMs);
        return val;
    }

    _check(itemClass, val, changed, nowUnixMs) {
        const name = itemClass.item_class;
        const refuse = message => {
            throw new BadRequestError(`${name}: ${message}`);
        };
        if (!isWholeIn(val.quantity, 1, ITEM_RECORD_U32_MAX)) refuse(`quantity must be a whole number 1 to ${ITEM_RECORD_U32_MAX}`);
        for (const key of ["durability", "durability_max"]) {
            if (val[key] !== undefined && !isWholeIn(val[key], 0, ITEM_RECORD_U32_MAX)) refuse(`${key} must be a whole number 0 to ${ITEM_RECORD_U32_MAX}; leave it out for none`);
        }
        if (val.expires_at !== undefined && !Number.isSafeInteger(val.expires_at)) refuse("expires_at must be unix ms; leave it out for no expiry");
        if (val.gem_stones !== undefined && !(Array.isArray(val.gem_stones) && val.gem_stones.every(stone => isObject(stone) && Array.isArray(stone.stats)))) {
            refuse("gem_stones must be a list of stones, each with a stats list");
        }

        const fieldOf = key => NewItem.fieldsOf(NewItem.kindOf(itemClass), itemClass.category).find(field => field.key === key);
        const has = (...keys) => keys.some(key => changed.has(key));
        if (has("quantity") && val.quantity > NewItem.maxQuantityOf(itemClass)) refuse(`quantity ${val.quantity} is above the max stack ${NewItem.maxQuantityOf(itemClass)}`);
        if (has("is_bound") && val.is_bound !== undefined && typeof val.is_bound !== "boolean") refuse("is_bound must be true or false");
        if (has("durability", "durability_max") && val.durability !== undefined && val.durability_max !== undefined && val.durability > val.durability_max) {
            refuse(`durability ${val.durability} is above the max durability ${val.durability_max}`);
        }
        if (has("expires_at") && val.expires_at !== undefined && val.expires_at <= nowUnixMs) refuse("expires_at is not in the future, the expiry sweep would delete the item; leave it out for no expiry");
        if (has("enhance_level") && val.enhance_level !== undefined) this._checkEnhanceLevel(itemClass, val.enhance_level);
        if (has("quality") && val.quality !== undefined) {
            const grades = this._qualityGradesOf(itemClass);
            if (grades.length === 0) refuse("the class has no QualityType, it takes no quality");
            if (!grades.includes(val.quality)) refuse(`quality must be one of ${grades.join(", ")} (QualityStatInfo)`);
        }
        for (const [key, isPrefix] of Object.entries(ENCHANT_SIDES)) {
            if (!has(key) || val[key] === undefined) continue;
            const slots = val[key];
            const maxEntries = fieldOf(key)?.maxEntries ?? 0;
            if (!Array.isArray(slots) || slots.length > maxEntries) refuse(`${key} must be a list of at most ${maxEntries} enchants`);
            for (const enchant of slots) {
                if (enchant === ItemAttributes.EMPTY_SLOT) continue;
                if (!this._isPrefixByEnchant.has(enchant)) refuse(`${key}: ${enchant} is not an EnchantInfo EnchantClass`);
                if (this._isPrefixByEnchant.get(enchant) !== isPrefix) refuse(`${key}: ${enchant} is a ${isPrefix ? "suffix" : "prefix"}`);
            }
        }
        if (has("spirit_slots") && val.spirit_slots !== undefined) {
            const maxEntries = fieldOf("spirit_slots")?.maxEntries ?? 0;
            if (!Array.isArray(val.spirit_slots) || val.spirit_slots.length > maxEntries) refuse(`spirit_slots must be a list of at most ${maxEntries} stones`);
            for (const stone of val.spirit_slots) {
                if (!isObject(stone) || typeof stone.stat !== "string" || stone.stat.trim() === "") refuse("spirit_slots: every stone needs its stat");
                if (!isWholeIn(stone.amount, SPIRIT_AMOUNT_I32_MIN, SPIRIT_AMOUNT_I32_MAX)) refuse(`spirit_slots: ${stone.stat} amount must be a whole number ${SPIRIT_AMOUNT_I32_MIN} to ${SPIRIT_AMOUNT_I32_MAX}`);
            }
        }
        for (const [idxKey, slotsKey] of Object.entries(SLOTS_OF_IDX)) {
            if (!has(idxKey, slotsKey) || val[idxKey] === undefined) continue;
            const slotCount = val[slotsKey]?.length ?? 0;
            if (!isCount(val[idxKey]) || (slotCount === 0 ? val[idxKey] !== 0 : val[idxKey] >= slotCount)) refuse(`${idxKey} must point at one of the ${slotCount} ${slotsKey}`);
        }
        if (has("gem_kinds", "gem_stones")) this._checkGems(itemClass, val);
        if (has("refine_order", "refine_stats") && (val.refine_order !== undefined || val.refine_stats !== undefined)) this._checkRefine(itemClass, val);
        if (has("color_sets", COLOUR_SET_IDX_KEY) && (val.color_sets !== undefined || val.color_set_idx !== undefined)) {
            const maxSets = fieldOf("color_sets")?.maxSets ?? val.color_sets?.length ?? 0;
            const isSet = set => Array.isArray(set) && [FORM_COLOURS_PER_SET, ItemAttributes.WIRE_COLOURS].includes(set.length) && set.every(colour => isWholeIn(colour, 0, ITEM_RECORD_U32_MAX));
            if (!Array.isArray(val.color_sets) || val.color_sets.length === 0 || val.color_sets.length > maxSets || !val.color_sets.every(isSet)) {
                refuse(`color_sets must be 1 to ${maxSets} sets of ${FORM_COLOURS_PER_SET} or ${ItemAttributes.WIRE_COLOURS} colour ints`);
            }
            if (val.color_set_idx !== undefined && (!isCount(val.color_set_idx) || val.color_set_idx >= val.color_sets.length)) refuse(`color_set_idx must point at one of the ${val.color_sets.length} colour sets`);
        }
    }

    _checkEnhanceLevel(itemClass, level) {
        const name = itemClass.item_class;
        if (!Number.isSafeInteger(level) || level < 0) throw new BadRequestError(`${name}: enhance_level must be a whole number from 0`);
        if (level === 0) return;
        const maxLevel = this._maxEnhanceLevelOf(itemClass);
        if (maxLevel === null) throw new BadRequestError(`${name}: the class has no EnhanceType with enhance recipes, it takes no enhance level`);
        if (level > maxLevel) throw new BadRequestError(`${name}: enhance_level ${level} is above the max ${maxLevel} of ${itemClass.equip.enhance_type}`);
    }

    _checkGems(itemClass, val) {
        const refuse = message => {
            throw new BadRequestError(`${itemClass.item_class}: ${message}`);
        };
        const kinds = val.gem_kinds ?? [];
        const stones = val.gem_stones ?? [];
        const gemTypes = Object.keys(ItemAttributes.GEM_TYPES);
        const gemStats = Object.keys(ItemAttributes.GEM_STATS);
        if (!Array.isArray(kinds) || !kinds.every(kind => isObject(kind) && gemTypes.includes(kind.gem_type) && isCount(kind.grade))) {
            refuse(`gem_kinds must be a list of { gem_type: ${gemTypes.join(" | ")}, grade: a whole number from 0 }`);
        }
        const sockets = new Set();
        for (const stone of stones) {
            if (!isCount(stone.socket_idx) || stone.socket_idx >= kinds.length) refuse(`gem_stones: socket_idx must point at one of the ${kinds.length} gem_kinds`);
            if (sockets.has(stone.socket_idx)) refuse(`gem_stones: socket ${stone.socket_idx} holds two stones`);
            sockets.add(stone.socket_idx);
            if (stone.grade !== kinds[stone.socket_idx].grade) refuse(`gem_stones: the stone in socket ${stone.socket_idx} must have the socket's grade ${kinds[stone.socket_idx].grade}`);
            if (!this._gemstoneIds.has(stone.gemstone_info_id)) refuse(`gem_stones: gemstone_info_id ${stone.gemstone_info_id} is not a GemstoneInfo ID`);
            if (!stone.stats.every(line => isObject(line) && gemStats.includes(line.stat) && Number.isSafeInteger(line.amount))) {
                refuse(`gem_stones: stats must be a list of { stat: ${gemStats.join(" | ")}, amount: a whole number }`);
            }
        }
    }

    _checkRefine(itemClass, val) {
        const refuse = message => {
            throw new BadRequestError(`${itemClass.item_class}: ${message}`);
        };
        const tuning = this._tuningOf(itemClass);
        if (tuning === null) refuse("the class has no TuningGroup, it takes no refine");
        if (val.refine_order !== undefined && !tuning.orders.has(val.refine_order)) refuse(`refine_order must be one of ${[...tuning.orders].join(", ")} (ItemTuningInfo Order)`);
        for (const [stat, amount] of Object.entries(val.refine_stats ?? {})) {
            if (!tuning.maxByStat.has(stat)) refuse(`refine_stats: ${stat} is not an IndependenceType of ${this._equipByClass.get(itemClass.item_class).tuning_group_key}`);
            if (!isWholeIn(amount, 0, tuning.maxByStat.get(stat))) refuse(`refine_stats: ${stat} must be a whole number 0 to ${tuning.maxByStat.get(stat)} (IncreaseValueMax)`);
        }
    }

    _maxEnhanceLevelOf(itemClass) {
        const enhanceType = itemClass.equip?.enhance_type ?? null;
        return enhanceType === null ? null : this._maxEnhanceLevelByType.get(enhanceType) ?? null;
    }

    _qualityGradesOf(itemClass) {
        const qualityType = this._equipByClass.get(itemClass.item_class)?.quality_type_key ?? null;
        return qualityType === null ? [] : this._qualityGradesByType.get(qualityType) ?? [];
    }

    _tuningOf(itemClass) {
        const tuningGroup = this._equipByClass.get(itemClass.item_class)?.tuning_group_key ?? null;
        return tuningGroup === null ? null : this._tuningByGroup.get(tuningGroup) ?? null;
    }
}
