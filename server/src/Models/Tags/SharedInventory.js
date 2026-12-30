import { CharHandler } from "../../Handlers/CharHandler.js";
import { ItemTab } from "../Item/ItemTab.js";
import { ItemTag } from "./ItemTag.js";
/** @import { InventoryRowTable } from "../../Repos/Item/Tables/InventoryRowTable.js" */
/** @import { UsersHasItemTabsTable } from "../../Repos/User/Tables/UsersHasItemTabsTable.js" */

// (the account's shared storage: its tabs in ItemTab order, then its items)
export class SharedInventory extends ItemTag {
    static GUID = "B0DD16A8CD7837E1BC98EBD247E4C3B9";
    static TAB_ENABLED = 1;
    static TAB_NO_NAME = "";
    static TAB_TAG = 1;
    static TAB_FIELD_12 = 0;
    static TAB_FIELD_16 = 0;
    static PERMANENT_TAB = 0xFFFFFFFF;
    static TAB_ORDER = Object.entries(ItemTab).filter(([name, tab]) => name.startsWith("userTab") && tab.isAccountGold !== true).map(([, tab]) => tab.no);

    /**
     * @param {number} tag the packet's wire code
     * @param {UsersHasItemTabsTable[]} tabs
     * @param {InventoryRowTable[]} rows ItemHandler.withEnchantLinesAsync by item id
     * @param {string} nowTicks the server clock in .NET ticks (the time left of an expiring item)
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, tabs, rows, nowTicks) {
        const sorted = tabs.toSorted((a, b) => this.TAB_ORDER.indexOf(a.tab_no) - this.TAB_ORDER.indexOf(b.tab_no));
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(sorted.length + 1),
            ...sorted.flatMap(tab => [
                this._u8(this.PRESENT),
                this._u8(tab.tab_no),
                this._u8(this.TAB_ENABLED),
                this._u32(tab.expires_at === null ? this.PERMANENT_TAB : Number(BigInt(tab.expires_at) / 1000n)),
                this._str(this.TAB_NO_NAME),
                this._u32(this.TAB_TAG),
                this._u32(this.TAB_FIELD_12),
                this._u32(this.TAB_FIELD_16),
            ]),
            this._cp(rows.length + 1),
            ...rows.flatMap(row => [this._u8(this.PRESENT), this._item(row, nowTicks)]),
        ]));
    }
}
