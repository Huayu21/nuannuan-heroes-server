// the first boot-language CombineCraftPartsInfo row of a combine part: its base stats by db3 column (ATK, DEF, Res_Critical, ...)
export class CombinePartTable {
    /** @type {string} */ item_class_key;
    /** @type {Record<string, number>} */ stats;
}
