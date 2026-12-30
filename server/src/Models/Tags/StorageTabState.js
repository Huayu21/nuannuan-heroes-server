import { ItemTab } from "../Item/ItemTab.js";
import { Tag } from "./Tag.js";

export class StorageTabState extends Tag {
    static GUID = "255C6A4E3C0C3DADA676198F5173CED3";
    static PRESENT = 1;
    static UNLOCKED = 1;
    static UNKNOWN_A = 0xFFFFFFFF;
    static UNKNOWN_B = "";
    static UNKNOWN_C = 0;
    static TAB_ORDER = [100, 80, 0, 1, 10, 40];

    static _records(charItemTabs) {
        const rank = tabNo => (this.TAB_ORDER.includes(tabNo) ? this.TAB_ORDER.indexOf(tabNo) : this.TAB_ORDER.length + tabNo);
        return charItemTabs.map(row => row.tab_no).sort((a, b) => rank(a) - rank(b))
            .flatMap(tabId => ItemTab.gridRowsOf(tabId).map(([unknownD, unknownE]) => ({ tabId, unknownD, unknownE })));
    }

    /**
     * @param {number} tag the packet's wire code
     * @param {{ tab_no: number }[]} charItemTabs
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, charItemTabs) {
        const records = this._records(charItemTabs);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(records.length + 1),
            ...records.flatMap(({ tabId, unknownD, unknownE }) => [
                this._u8(this.PRESENT),
                this._u8(tabId),
                this._u8(this.UNLOCKED),
                this._u32(this.UNKNOWN_A),
                this._str(this.UNKNOWN_B),
                this._u32(this.UNKNOWN_C),
                this._u32(unknownD),
                this._u32(unknownE),
            ]),
        ]));
    }
}
