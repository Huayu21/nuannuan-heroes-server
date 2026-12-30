import { ItemAttributes } from "./ItemAttributes.js";
import { GearSelectSlots } from "./GearSelectSlots.js";

const PREFIX = "prefix";
const SUFFIX = "suffix";
const SLOTS_KEY = Object.freeze({ [PREFIX]: "prefix_slots", [SUFFIX]: "suffix_slots" });
const SCROLL_ATTRIBUTE = Object.freeze({ [PREFIX]: "PREFIX", [SUFFIX]: "SUFFIX" });
const SECOND_SLOT = 1;

// An item's enchant lines (items.val prefix_slots / suffix_slots: slot 1, slot 2): the line an enchant scroll carries, the line a
// scroll writes into a slot (its EnchantClass as the scroll names it), slot 2 opened empty. Every enchant succeeds.
export class ItemEnchant {
    static PREFIX = PREFIX;
    static SUFFIX = SUFFIX;
    static SECOND_SLOT = SECOND_SLOT;

    /**
     * the line an enchant scroll carries: its prefix_slots / suffix_slots slot 1, or its PREFIX / SUFFIX class attribute (a scroll
     * bought or granted as enchant_scroll[PREFIX:x]); null when it carries none
     * @param {object} scrollVal items.val @returns {{ side: string, enchantClass: string } | null}
     */
    static lineOfScroll(scrollVal) {
        for (const side of [PREFIX, SUFFIX]) {
            const enchantClass = scrollVal[SLOTS_KEY[side]]?.[0] ?? scrollVal.class_attributes?.[SCROLL_ATTRIBUTE[side]] ?? null;
            if (enchantClass !== null && enchantClass !== ItemAttributes.EMPTY_SLOT) return { side, enchantClass };
        }
        return null;
    }

    /** the slot takes a line: slot 1 always, slot 2 once opened (it holds EMPTY or a line) @param {object} val items.val */
    static isSlotOpen(val, side, slotIndex) {
        if (slotIndex === 0) return true;
        if (slotIndex !== SECOND_SLOT) return false;
        const slot = val[SLOTS_KEY[side]]?.[SECOND_SLOT];
        return slot !== undefined && slot !== null;
    }

    /** the val with the line written into the side's slot, the other slot kept, slot 1 selected where none is @param {object} val items.val @returns {object} */
    static enchantedVal(val, side, slotIndex, enchantClass) {
        return GearSelectSlots.withSelection({ ...val, [SLOTS_KEY[side]]: ItemEnchant._slotsWith(val[SLOTS_KEY[side]], slotIndex, enchantClass) });
    }

    /** the val with the side's slot 2 opened empty, slot 1 kept (null when it held none) @param {object} val items.val @returns {object} */
    static secondSlotOpenedVal(val, side) {
        return GearSelectSlots.withSelection({ ...val, [SLOTS_KEY[side]]: ItemEnchant._slotsWith(val[SLOTS_KEY[side]], SECOND_SLOT, ItemAttributes.EMPTY_SLOT) });
    }

    static _slotsWith(slots, slotIndex, value) {
        const next = [slots?.[0] ?? null, slots?.[SECOND_SLOT] ?? null];
        next[slotIndex] = value;
        return next[SECOND_SLOT] === null ? [next[0]] : next;
    }
}
