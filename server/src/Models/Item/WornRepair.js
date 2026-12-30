/** @import { WornItemTable } from "../../Repos/Item/Tables/WornItemTable.js" */

// what a repair of the worn equipment touches
export class WornRepair {
    /** one row per item below its durability maximum, by item id @param {WornItemTable[]} wornItems @returns {WornItemTable[]} */
    static damaged(wornItems) {
        const damaged = new Map(wornItems.filter(({ val }) => val.durability < val.durability_max).map(item => [item.id, item]));
        return [...damaged.values()].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
    }
}
