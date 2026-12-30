// one row of chars_has_item_tabs: the tabs the char has unlocked are its grid (a missing tab = that page locked; the
// (page, subtab) rows of each derive from ItemTab, they are not stored)
export class CharsHasItemTabsTable {
    /** @type {bigint} */ char_id;
    /** @type {number} */ tab_no;
    /** @type {bigint | null} */ expires_at;
}
