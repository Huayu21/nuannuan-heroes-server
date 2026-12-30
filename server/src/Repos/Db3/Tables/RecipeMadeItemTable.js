// one ManufactureMaterialInfo Type 0 row: the item a recipe makes, with its ManufactureRecipeInfo InheritBind and ManufactureID
export class RecipeMadeItemTable {
    /** @type {string} */ recipe_key;
    /** @type {string} */ item_class_key;
    /** @type {number} */ count;
    /** @type {boolean} */ inherits_bind;
    /** @type {string} */ manufacture_key;
}
