/** @import { PackageRecipeRowTable } from "./PackageRecipeRowTable.js" */

// what a box item gives: its V1 / V2 recipe (opened by the item use) or its select package choices (one ItemNo picked)
export class PackageContentsTable {
    /** @type {string} */ item_class;
    /** @type {string} */ kind; // Db3Repo.PACKAGE_KIND
    /** @type {PackageRecipeRowTable[]} */ rows;
}
