/** @import { InventoryRowTable } from "../../Repos/Item/Tables/InventoryRowTable.js" */

// the rows of a change, made before or without a read of what the change writes
export class InventoryRows {
    /** @param {InventoryRowTable[]} rows @param {{ id: bigint, val: object }[]} changed @returns {InventoryRowTable[]} the rows with the changed items' vals */
    static withVals(rows, changed) {
        const valById = new Map(changed.map(({ id, val }) => [id, val]));
        return rows.map(row => (valById.has(row.id) ? { ...row, val: valById.get(row.id) } : row));
    }

    /** an item in none of the sets (new, or in the account's shared storage) @param {{ id: bigint, category: string, val: object, tab_no: number, slot_idx: number | null }} item @param {number} classId @returns {InventoryRowTable} */
    static ofNew({ id, category, val, tab_no: tabNo, slot_idx: slotIdx }, classId) {
        return { id, category, val, tab_no: tabNo, slot_idx: slotIdx, class_id: classId, equipped_tab: null };
    }
}
