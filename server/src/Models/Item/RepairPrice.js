// Repair price of the worn equipment: the NPC repair (ask_repair / do_repair) and the repair between two fights.
// float32(3e-10) widened to double, the repair price scale
const REPAIR_PRICE_SCALE = 2.99999997066536e-10;
// FeatureMatrix RepairPriceRate (percent)
const REPAIR_PRICE_RATE_PERCENT = 100;
const ITEM_VALUE_BASE = 44;
const QUALITY_WITHOUT_GRADE = 2;
const EQUIP_CLASS_POINT_WITHOUT_ROW = 1;
// durability is shown in hundreds; an item whose shown maximum is this or less is priced as if 1000 points were missing
const SHOWN_DURABILITY_UNIT = 100;
const SMALL_SHOWN_MAX_DURABILITY = 10;
const SMALL_ITEM_MISSING_DURABILITY = 1000;

const shownDurability = durability => Math.trunc((durability + SHOWN_DURABILITY_UNIT - 1) / SHOWN_DURABILITY_UNIT);
const NO_ENCHANT_LEVEL = 0;
const slotInUse = (slots, index) => (slots === undefined ? null : slots[index ?? 0] ?? null);

/**
 * NPC repair price of items (items.val): the sum over every item whose shown durability is below its shown maximum of
 *   trunc(missing x ItemClassInfo.Price x itemValue x equipClassPoint x scale x rate / 100)
 *   missing = durability_max - durability (1000 when the shown maximum is 10 or less)
 *   itemValue = enhance point + quality point (grade 2 without one) + prefix point + suffix point (of the enchant level in
 *     use, level 0 without one) + 44
 * (db3 RepairEquipClassInfo / RepairEnhanceInfo / RepairQualityInfo / RepairEnchantInfo, EnchantGroupInfo.EnchantLevel,
 * ItemClassInfo.Price)
 * @param {object[]} itemVals
 * @param {{ items: { item_class_key: string, price: number }[], equipItems: { item_class_key: string, equip_class_key: string }[],
 *   repairEquipClasses: { equip_class_key: string, point: number }[], repairEnhances: { enhance_level: number, point: number }[],
 *   repairQualities: { quality: number, point: number }[], enchants: { enchant_key: string, enchant_level: number }[],
 *   repairEnchants: { enchant_level: number, prefix_point: number, suffix_point: number }[] }} tables the db3 rows it reads
 * @returns {number}
 */
export function repairPriceOf(itemVals, tables) {
    const itemByClass = new Map(tables.items.map(row => [row.item_class_key, row]));
    const equipItemByClass = new Map(tables.equipItems.map(row => [row.item_class_key, row]));
    const repairEquipClassByKey = new Map(tables.repairEquipClasses.map(row => [row.equip_class_key, row]));
    const repairEnhanceByLevel = new Map(tables.repairEnhances.map(row => [row.enhance_level, row]));
    const repairQualityByQuality = new Map(tables.repairQualities.map(row => [row.quality, row]));
    const enchantByKey = new Map(tables.enchants.map(row => [row.enchant_key, row]));
    const repairEnchantByLevel = new Map(tables.repairEnchants.map(row => [row.enchant_level, row]));
    let total = 0;
    for (const val of itemVals) {
        if (val.durability === undefined || val.durability >= val.durability_max) continue;
        const shownMax = shownDurability(val.durability_max);
        if (shownMax - shownDurability(val.durability) <= 0) continue;
        const missing = shownMax <= SMALL_SHOWN_MAX_DURABILITY ? SMALL_ITEM_MISSING_DURABILITY : val.durability_max - val.durability;
        const price = itemByClass.get(val.item_class_key)?.price ?? 0;
        const levelOf = enchant => (enchant === null ? NO_ENCHANT_LEVEL : enchantByKey.get(enchant)?.enchant_level ?? NO_ENCHANT_LEVEL);
        const prefixLevel = levelOf(slotInUse(val.prefix_slots, val.prefix_idx));
        const suffixLevel = levelOf(slotInUse(val.suffix_slots, val.suffix_idx));
        const itemValue = (repairEnhanceByLevel.get(val.enhance_level ?? 0)?.point ?? 0)
            + (repairQualityByQuality.get(val.quality ?? QUALITY_WITHOUT_GRADE)?.point ?? 0)
            + (repairEnchantByLevel.get(prefixLevel)?.prefix_point ?? 0)
            + (repairEnchantByLevel.get(suffixLevel)?.suffix_point ?? 0)
            + ITEM_VALUE_BASE;
        const equipClass = equipItemByClass.get(val.item_class_key)?.equip_class_key ?? null;
        const equipClassPoint = (equipClass === null ? null : repairEquipClassByKey.get(equipClass)?.point) ?? EQUIP_CLASS_POINT_WITHOUT_ROW;
        total += Math.trunc(missing * price * itemValue * equipClassPoint * REPAIR_PRICE_SCALE * REPAIR_PRICE_RATE_PERCENT / 100);
    }
    return total;
}
