// one material row of a recipe: Type 1 of ManufactureMaterialInfo (a manufacture recipe) or RecipeMaterialInfo (a craft shop recipe),
// the pieces of the item class one craft takes
export class RecipeMaterialTable {
    /** @type {string} */ recipe_key;
    /** @type {string} */ item_class_key;
    /** @type {number} */ count;
}
