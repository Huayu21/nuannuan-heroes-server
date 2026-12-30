/** @import { PackageRecipeRowTable } from "./PackageRecipeRowTable.js" */

// a QuickBulkRandomItemInfo box of the boot language with its QuickBulkRandomItemRecipeInfo_Client rows
export class QuickBulkBoxTable {
    /** @type {string} */ item_class;
    /** @type {number} */ random_item_id;
    /** @type {number} */ max_use_count;
    /** @type {PackageRecipeRowTable[]} */ rows;
}
