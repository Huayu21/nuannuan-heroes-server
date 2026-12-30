// The enchant / spirit lines a gear item shows as selected (items.val prefix_idx / suffix_idx / spirit_idx, on the wire
// SELECT_SLOT_PRE / SELECT_SLOT_SUF / SELECT_SLOT_SI). Gear carries all three (slot 1 = 0) even without a line; the item
// popup reads a missing one as -1, so gear the server makes or tunes gets slot 1 wherever one is missing.
export class GearSelectSlots {
    static FIRST_SLOT = 0;

    /** the val with slot 1 selected for each of prefix / suffix / spirit that has no selection @param {object} val items.val @returns {object} */
    static withSelection(val) {
        return {
            ...val,
            prefix_idx: val.prefix_idx ?? GearSelectSlots.FIRST_SLOT,
            suffix_idx: val.suffix_idx ?? GearSelectSlots.FIRST_SLOT,
            spirit_idx: val.spirit_idx ?? GearSelectSlots.FIRST_SLOT,
        };
    }

    /**
     * the val with the slot board's selections, or null when they select what the item already shows
     * @param {object} val items.val @param {number | null} spiritSlot SELECT_SLOT_SI submitted, null = not on the board
     * @param {number | null} prefixSlot SELECT_SLOT_PRE submitted, null = not on the board
     * @param {number | null} suffixSlot SELECT_SLOT_SUF submitted, null = not on the board @returns {object | null}
     */
    static boardSelectedValOrNull(val, spiritSlot, prefixSlot, suffixSlot) {
        const selected = GearSelectSlots.withSelection(val);
        const spiritChanges = spiritSlot !== null && spiritSlot !== selected.spirit_idx;
        const prefixChanges = prefixSlot !== null && prefixSlot !== selected.prefix_idx;
        const suffixChanges = suffixSlot !== null && suffixSlot !== selected.suffix_idx;
        if (!spiritChanges && !prefixChanges && !suffixChanges) return null;
        return {
            ...selected,
            spirit_idx: spiritChanges ? spiritSlot : selected.spirit_idx,
            prefix_idx: prefixChanges ? prefixSlot : selected.prefix_idx,
            suffix_idx: suffixChanges ? suffixSlot : selected.suffix_idx,
        };
    }
}
