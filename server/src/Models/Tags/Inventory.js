import { CharHandler } from "../../Handlers/CharHandler.js";
import { ItemTab } from "../Item/ItemTab.js";
import { ItemTag } from "./ItemTag.js";
/** @import { InventoryRowTable } from "../../Repos/Item/Tables/InventoryRowTable.js" */
/** @import { WornPartTable } from "../../Repos/Item/Tables/WornPartTable.js" */

// (the char's whole inventory: its grid tabs as (page, subtab) rows, its items, what it wears, the worn items of its equipment sets, the quick slot bar)
export class Inventory extends ItemTag {
    static GUID = "40C6FB39A8683B4E900BC42250C508BE";
    static EMPTY_LIST = 1;
    static TAB_ENABLED = 1;
    static TAB_NO_TIME_LIMIT = 0xFFFFFFFF;
    static TAB_NO_NAME = "";
    static TAB_UNKNOWN_28 = 0;

    // the char's tabs in the tab list order (ItemTab), each laid out on its (page, subtab) grid rows; a slotless tab has none
    static _gridRows(charItemTabs) {
        const order = Object.entries(ItemTab).filter(([name]) => name.startsWith("charTab")).map(([, tab]) => tab.no);
        const rank = tabNo => (order.includes(tabNo) ? order.indexOf(tabNo) : order.length + tabNo);
        return charItemTabs.map(row => row.tab_no).sort((a, b) => rank(a) - rank(b)).flatMap(tab => ItemTab.gridRowsOf(tab).map(([page, subtab]) => ({ tab, page, subtab })));
    }

    /**
     * @param {number} tag the packet's wire code
     * @param {{ tab_no: number }[]} charItemTabs
     * @param {InventoryRowTable[]} rows ItemHandler.withEnchantLinesAsync in frame order
     * @param {WornPartTable[]} worn by part
     * @param {Record<string, string>} bar slot no -> shortcut, "" = empty
     * @param {string} nowTicks the server clock in .NET ticks (the time left of an expiring item)
     * @param {{ item_id: bigint, equipped_tab: number }[]} setItems the listed set items
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, charItemTabs, rows, worn, bar, nowTicks, setItems) {
        const gridRows = this._gridRows(charItemTabs);
        const setTabs = new Map(setItems.map(row => [row.item_id, row.equipped_tab]));
        const slots = Object.entries(bar);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(gridRows.length + 1),
            ...gridRows.flatMap(({ tab, page, subtab }) => [
                this._u8(this.PRESENT),
                this._u8(tab),
                this._u8(this.TAB_ENABLED),
                this._u32(this.TAB_NO_TIME_LIMIT),
                this._str(this.TAB_NO_NAME),
                this._u32(this.TAB_UNKNOWN_28),
                this._u32(page),
                this._u32(subtab),
            ]),
            this._cp(rows.length + 1),
            ...rows.flatMap(row => [this._u8(this.PRESENT), this._item(row, nowTicks)]),
            this._cp(worn.length + 1),
            ...worn.flatMap(row => [this._u32(row.part), this._u64(row.item_id)]),
            this._cp(setTabs.size + 1),
            ...[...setTabs].flatMap(([itemId, tab]) => [this._u64(itemId), this._u32(tab)]),
            this._u8(this.PRESENT),
            this._cp(slots.length + 1),
            ...slots.flatMap(([slot, shortcut]) => [this._u32(Number(slot)), this._str(shortcut)]),
            this._cp(this.EMPTY_LIST),
            this._cp(this.EMPTY_LIST),
        ]));
    }
}
