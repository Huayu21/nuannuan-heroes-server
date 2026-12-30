// one row of chars_has_items: slot_idx is the wire's flat cell index (0..479 across the tab's page grid, ItemTab),
// null only off-grid (the wallet tab, which the wire carries as slot -1)
export class CharsHasItemsTable {
    /** @type {bigint} */ item_id;
    /** @type {bigint} */ char_id;
    /** @type {number} */ tab_no;
    /** @type {number | null} */ slot_idx;
}
