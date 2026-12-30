/** @import { PackageRecipeRowTable } from "./PackageRecipeRowTable.js" */

// a SelectGacha voucher of the boot language with its SelectGachaRecipe_Client choices: each product row (no ParentID) with its child
// row (ParentID = the product's ProductID: what the product can be taken as instead, the voucher's coupons x Count)
export class SelectGachaTable {
    /** @type {string} */ item_class; // the voucher
    /** @type {string} */ select_gacha_id;
    /** @type {string | null} */ movie_clip;
    /** @type {{ product: PackageRecipeRowTable, alternative: PackageRecipeRowTable }[]} */ choices;
}
