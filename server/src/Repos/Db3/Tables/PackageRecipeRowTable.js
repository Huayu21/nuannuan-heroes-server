// one row of a box's recipe (RandomItemRecipe_Client, RandomItemV2Recipe_Client, SelectPackageRecipe,
// QuickBulkRandomItemRecipeInfo_Client, SelectGachaRecipe_Client) of the boot language
export class PackageRecipeRowTable {
    /** @type {number | null} */ item_no; // SelectPackageRecipe.ItemNo (the choice), SelectGachaRecipe_Client.Order; null = none
    /** @type {string} */ item_key; // the class with its [NAME:value] attributes
    /** @type {number} */ quantity;
    /** @type {number} */ recipe_type; // 0 = always given, 1 = one of the type-1 rows picked (GainedItems.RECIPE_TYPE)
    /** @type {bigint | null} */ class_mask; // CharacterRestrictionInfo.CharacterRestriction of the row's class condition, null = any class
    /** @type {number[] | null} */ colours; // Color1..6, null = none
    /** @type {number | null} */ expire_minutes;
    /** @type {number | null} */ expire_seconds;
    /** @type {boolean} */ is_bound;
    /** @type {PackageRecipeRowTable[] | null} */ nested; // a "#name" row: the rows of recipe name; null = an item row
}
