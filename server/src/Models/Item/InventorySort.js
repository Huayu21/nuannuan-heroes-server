/** @import { ItemClassTable } from "../../Repos/Db3/Tables/ItemClassTable.js" */

const INVENTORY_FILTER_ORDER = ["AVATAR", "EQUIPMENT", "AVATAR_ETC", "HAIR", "INNERARMOR", "COSMETIC", "PACKAGE", "GOODS", "SCROLL", "MATERIAL", "RUNE", "AMPLE", "ETC"];
const UNKNOWN_FILTER_RANK = INVENTORY_FILTER_ORDER.length;
const UNKNOWN_REQUIRED_LEVEL = 0;

export class InventorySort {

    /**
     * the rows of a tab: worn items first, then by their item class's inventory filter (ItemClassInfo.InventoryFilterName,
     * in INVENTORY_FILTER_ORDER), then by required character level (ItemClassInfo.RequiredLevel, high first), then by item
     * class key, then by item id
     * @param {Array<{id: bigint, val: {item_class_key: string}}>} items @param {Map<string, ItemClassTable>} classByKey
     * @param {Set<string>} wornItemIds
     */
    static byWornThenFilterThenLevelThenClassKey(items, classByKey, wornItemIds) {
        const keyOf = item => {
            const itemClass = classByKey.get(item.val.item_class_key) ?? null;
            const rank = INVENTORY_FILTER_ORDER.indexOf(itemClass?.inventory_filter_name ?? "");
            return {
                worn: wornItemIds.has(String(item.id)) ? 0 : 1,
                filterRank: rank < 0 ? UNKNOWN_FILTER_RANK : rank,
                requiredLevel: itemClass?.required_level ?? UNKNOWN_REQUIRED_LEVEL,
                classKey: item.val.item_class_key,
            };
        };
        const keys = new Map(items.map(item => [item, keyOf(item)]));
        return items.toSorted((a, b) => {
            const ka = keys.get(a);
            const kb = keys.get(b);
            return ka.worn - kb.worn || ka.filterRank - kb.filterRank || kb.requiredLevel - ka.requiredLevel
                || (ka.classKey < kb.classKey ? -1 : ka.classKey > kb.classKey ? 1 : 0) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
        });
    }

    /**
     * The grid re-lay of already-sorted rows: each item stays in its own tab, re-laid from slot 0.
     * @param {Array<{id: bigint, tab_no: number}>} sortedRows
     * @returns {Array<{itemId: bigint, tabNo: number, slotIdx: number}>}
     */
    static relayout(sortedRows) {
        const places = [];
        for (const [index, item] of sortedRows.entries()) {
            const firstOfTab = index === 0 || sortedRows[index - 1].tab_no !== item.tab_no;
            places.push({ itemId: item.id, tabNo: item.tab_no, slotIdx: firstOfTab ? 0 : places[places.length - 1].slotIdx + 1 });
        }
        return places;
    }
}
