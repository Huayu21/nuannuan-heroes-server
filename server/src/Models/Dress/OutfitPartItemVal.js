import { ItemDye } from "../Dye/ItemDye.js";

// What an outfit part keeps of its item besides the item itself: the item val fields wearing the outfit writes back onto the
// item (chars_has_outfit_parts.item_val_json). Only the fields the outfit needs are kept, {} = none (a part without an item);
// today the colour slot the item used when the outfit was saved (the part's last u32 on the wire).
export class OutfitPartItemVal {
    static NONE = Object.freeze({});
    // the part's colour slot on the wire when it keeps none
    static NO_COLOR_SLOT = 0;

    /** what a saved part keeps @param {bigint | null} itemId null = no item @param {number} colorSlotIndex @returns {object} */
    static of(itemId, colorSlotIndex) {
        return itemId === null ? this.NONE : { color_set_idx: colorSlotIndex };
    }

    /** the part's colour slot on the wire @param {object} itemVal */
    static colorSlotOf(itemVal) {
        return itemVal.color_set_idx ?? this.NO_COLOR_SLOT;
    }

    /**
     * the item's val with the kept fields written over it; a colour slot the item does not have yet starts as the new set
     * @param {object} val items.val @param {object} itemVal @param {number[]} newSet ItemDye.newSetOf the item's defaults
     * @returns {object}
     */
    static writtenOver(val, itemVal, newSet) {
        const written = { ...val, ...itemVal };
        if (itemVal.color_set_idx !== undefined) written.color_sets = ItemDye.setsUpTo(val, itemVal.color_set_idx, newSet);
        return written;
    }

    /** the kept fields change the item (any field, compared by its JSON) @param {object} val items.val @param {object} itemVal */
    static changes(val, itemVal) {
        return Object.entries(itemVal).some(([key, value]) => JSON.stringify(val[key] ?? null) !== JSON.stringify(value))
            || (itemVal.color_set_idx !== undefined && (val.color_sets?.[itemVal.color_set_idx] ?? null) === null);
    }
}
