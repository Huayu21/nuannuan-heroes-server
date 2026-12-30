/** @import { InventoryRowTable } from "../../Repos/Item/Tables/InventoryRowTable.js" */

// the quick slot bar of the set in use and the state of its filled slots

export const QUICK_SLOT_CONSTANTS = Object.freeze({
    // layout: slot 3, then 100..164
    slotNos: Object.freeze([3, ...Array.from({ length: 65 }, (_, index) => 100 + index)]),
    // count of a skill or mate skill shortcut has no cap
    noMaxCount: 0x7FFFFFFF,
    // max stack of an item class without a quick slot stack (quick_slot_max_stack 0 or not an item class; assumption)
    defaultMaxStack: 1,
    mateSkillMark: "@",
    baseSuffix: "_base",
});

const K = QUICK_SLOT_CONSTANTS;

export class QuickSlots {
    /** the item classes a shortcut counts: the shortcut itself, a "_base" shortcut also its class without the suffix @param {string} shortcut */
    static itemClassesOfShortcut(shortcut) {
        return shortcut.endsWith(K.baseSuffix) ? [shortcut, shortcut.slice(0, -K.baseSuffix.length)] : [shortcut];
    }

    /** { "<slot no>": shortcut } of every slot of the layout, "" where the set has none @param {Record<string, string>} quickSlots equip_sets.quick_slots */
    static bar(quickSlots) {
        return Object.fromEntries(K.slotNos.map(slotNo => [String(slotNo), quickSlots?.[String(slotNo)] ?? ""]));
    }

    /** the filled slots of a bar, its stored form @param {Record<string, string>} bar @returns {Record<string, string>} */
    static filled(bar) {
        return Object.fromEntries(Object.entries(bar).filter(([, shortcut]) => shortcut !== ""));
    }

    /**
     * { "<slot no>": { count, maxCount, stackable } } of the filled slots: a skill = its rank, no cap; a mate skill ("@") = 1,
     * no cap; an item class = the held quantity capped at its max stack
     * @param {Record<string, string>} bar
     * @param {Map<string, number>} skillRanks skill key -> rank (the char's chars_has_skills)
     * @param {Map<string, number>} heldQuantities item class -> summed quantity of the char's items
     * @param {Map<string, number>} maxStacks item class -> its quick_slot_max_stack
     */
    static counts(bar, skillRanks, heldQuantities, maxStacks) {
        const entries = Object.entries(bar).filter(([, shortcut]) => shortcut !== "").map(([slotNo, shortcut]) => {
            if (shortcut.includes(K.mateSkillMark)) return [slotNo, { count: 1, maxCount: K.noMaxCount, stackable: 0 }];
            if (skillRanks.has(shortcut)) return [slotNo, { count: skillRanks.get(shortcut), maxCount: K.noMaxCount, stackable: 0 }];
            const classes = QuickSlots.itemClassesOfShortcut(shortcut);
            const maxCount = classes.map(itemClass => maxStacks.get(itemClass)).find(maxStack => maxStack !== undefined) ?? K.defaultMaxStack;
            const held = classes.reduce((sum, itemClass) => sum + (heldQuantities.get(itemClass) ?? 0), 0);
            return [slotNo, { count: Math.min(held, maxCount), maxCount, stackable: 1 }];
        });
        return Object.fromEntries(entries);
    }

    /**
     * the filled slots of the bar: the shortcut, the state of counts() and the held items of its classes (901)
     * @param {Record<string, string>} bar
     * @param {Map<string, number>} skillRanks skill key -> rank
     * @param {InventoryRowTable[]} heldItems the char's items of itemClassesOf(bar), by id; a quantity not kept = 1
     * @param {Map<string, number>} maxStacks item class -> its quick_slot_max_stack
     */
    static filledSlots(bar, skillRanks, heldItems, maxStacks) {
        const heldQuantities = new Map();
        for (const { val } of heldItems) heldQuantities.set(val.item_class_key, (heldQuantities.get(val.item_class_key) ?? 0) + (val.quantity ?? 1));
        return Object.entries(QuickSlots.counts(bar, skillRanks, heldQuantities, maxStacks)).map(([slotNo, state]) => ({
            slotNo: Number(slotNo),
            shortcut: bar[slotNo],
            ...state,
            itemIds: heldItems.filter(item => QuickSlots.itemClassesOfShortcut(bar[slotNo]).includes(item.val.item_class_key)).map(item => item.id),
        }));
    }

    /** the item classes whose quantity / max stack counts() may ask for @param {Record<string, string>} bar */
    static itemClassesOf(bar) {
        return [...new Set(Object.values(bar).filter(shortcut => shortcut !== "" && !shortcut.includes(K.mateSkillMark)).flatMap(QuickSlots.itemClassesOfShortcut))];
    }
}
