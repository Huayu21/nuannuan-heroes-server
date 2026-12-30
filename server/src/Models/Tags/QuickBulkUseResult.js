import { Tag } from "./Tag.js";

export class QuickBulkUseResult extends Tag {
    static GUID = "96F64E5C823134E99E1202C3C73C8A55";
    static PRESENT = 1;
    // 0 = the items in GetItemListDialog; 10 = GameUI_Heroes_MessageDialog_MultiItem_UseQuickBulk_Failed_LowLevel,
    // any other = GameUI_Heroes_MessageDialog_MultiItem_UseQuickBulk_Failed (also 0 with no items)
    static RESULT = Object.freeze({ SUCCESS: 0, FAILED: 1, LOW_LEVEL: 10 });
    // a refused use: the box's RandomItemID word of a refusal is not known (placeholder)
    static REFUSED_RANDOM_ITEM_ID = 0;

    /**
     * [01][u32 result][u32 RandomItemID] L([str itemKey][u32 count])
     * @param {number} tag the packet's wire code
     * @param {number} result RESULT @param {number} randomItemId db3 QuickBulkRandomItemInfo.RandomItemID of the used box
     * @param {{ itemClass: string, count: number }[]} items one per item key (the recipe's ItemClassEx), counts summed
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, result, randomItemId, items) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(result),
            this._u32(randomItemId),
            this._cp(items.length + 1),
            ...items.flatMap(({ itemClass, count }) => [this._str(itemClass), this._u32(count)]),
        ]));
    }
}
