// one RecipeMaterialInfo Type 0 row: the item a craft shop recipe makes per craft, with its InheritMaterialBind
export class CraftShopProductTable {
    /** @type {string} */ recipe_key;
    /** @type {string} */ item_class_key;
    /** @type {number} */ count;
    /** @type {boolean} */ inherits_material_bind;
}
