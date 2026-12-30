// The wire grid (the tab records): every char tab is a grid of pages x subtabs of 48 cells, the slot a flat
// cell index 0..slots-1 across the tab's rows. The equipment pages are the first tabs (UI page 1/2/3/4) with the
// unlockable fourth; the single-page shape also carries another tab; the fashion and shop tabs are five pages; the wallet is
// slotless (one row per item class, slot -1 on the wire); the client's own auto-sort emit is not a server grid.
export class ItemTab {
    static CELLS_PER_ROW = 48;
    static charTab0 = { no: 0, pages: 1, isAlwaysOpen: true };
    static charTab1 = { no: 1, pages: 1, isAlwaysOpen: true };
    static charTab2 = { no: 2, pages: 1 };
    static charTab3 = { no: 3, pages: 1 };
    static charTab4 = { no: 4, pages: 1 };
    static charTab5 = { no: 5, pages: 1 };
    static charTab6 = { no: 6, pages: 1 };
    static charTab7 = { no: 7, pages: 1 };
    static charTab8 = { no: 8, pages: 1 };
    static charTab10 = { no: 10, pages: 1, isAlwaysOpen: true };
    static charTab11 = { no: 11, pages: 1 };
    static charTab12 = { no: 12, pages: 1 };
    static charTab40 = { no: 40, pages: 1, isAlwaysOpen: true };
    static charTab80 = { no: 80, pages: 5, isAlwaysOpen: true };
    static charTab100 = { no: 100, pages: 5, isAlwaysOpen: true };
    static charTab101 = { no: 101, isSlotless: true };
    static charTab105 = { no: 105 };

    static SUBTABS_PER_PAGE = 2;

    static userTab30 = { no: 30, slots: 20 };
    static userTab20 = { no: 20, slots: 20 };
    static userTab21 = { no: 21, slots: 20 };
    static userTab22 = { no: 22, slots: 20 };
    static userTab23 = { no: 23, slots: 20 };
    static userTab24 = { no: 24, slots: 20 };
    // the account's gold: one row, slot 0, shared by every char of the account; no storage tab
    static userTab52 = { no: 52, slots: 1, isAccountGold: true };
    // max = min(gold amount, 2,100,000,000), the client's clamp of the signed 32-bit gold amount
    static ACCOUNT_GOLD_MAX = 2100000000;

    static get alwaysOpenNos() {
        return Object.values(ItemTab).filter(tab => tab.isAlwaysOpen).map(tab => tab.no);
    }

    /** the (page, subtab) grid rows a char tab is laid out on, page then subtab ascending */
    static gridRowsOf(tabNo) {
        const tab = Object.values(ItemTab).find(entry => entry.no === tabNo && entry.pages !== undefined);
        if (tab === undefined) return [];
        return Array.from({ length: tab.pages * ItemTab.SUBTABS_PER_PAGE }, (_, index) => [Math.floor(index / ItemTab.SUBTABS_PER_PAGE), index % ItemTab.SUBTABS_PER_PAGE]);
    }

    /** the cells a char tab's grid holds, 48 per row; 0 = slotless */
    static slotsOf(tabNo) {
        const rows = ItemTab.gridRowsOf(tabNo);
        return rows.length * ItemTab.CELLS_PER_ROW;
    }
}
