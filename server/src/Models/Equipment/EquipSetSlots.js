import { isDeepStrictEqual } from "node:util";
import { EquipPart } from "../Names.js";
/** @import { EquipSetsTable } from "../../Repos/Char/Tables/EquipSetsTable.js" */
/** @import { ItemsTable } from "../../Repos/Item/Tables/ItemsTable.js" */

const SLOT_GROUPS = ["prefix", "suffix", "spirit"];

/*
 * The slots (prefix / suffix / spirit) an equipment set keeps for the items on its parts. Selecting a set applies its
 * slots onto those items; picking a slot on an item worn in the set in use also writes it into that set. Other sets keep
 * their own slots and apply them again when selected.
 */
export class EquipSetSlots {
    /** the item ids on the set's parts @param {EquipSetsTable} equipSet @returns {bigint[]} */
    static itemIds(equipSet) {
        return EquipPart.setNames.map(part => equipSet[part]?.item_id).filter(itemId => itemId !== undefined);
    }

    /**
     * the items whose slots change when equipSet is selected, with the set's slots applied
     * @param {EquipSetsTable} equipSet
     * @param {ItemsTable[]} items
     * @returns {ItemsTable[]}
     */
    static appliedItems(equipSet, items) {
        const itemById = Object.fromEntries(items.map(item => [item.id, item]));
        return EquipPart.setNames.flatMap(part => {
            const slot = equipSet[part];
            const item = slot && itemById[slot.item_id];
            if (!item) return [];
            const val = { ...item.val };
            for (const group of SLOT_GROUPS) if (slot[`${group}_idx`] !== null) val[`${group}_idx`] = slot[`${group}_idx`];
            return isDeepStrictEqual(val, item.val) ? [] : [Object.assign(new item.constructor(), item, { val })];
        });
    }
}
