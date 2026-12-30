/** @import { GmCustomizeTable } from "./GmCustomizeTable.js" */
/** @import { GmEquipTable } from "./GmEquipTable.js" */

export class GmItemClassTable {
    /** @type {string} */ item_class;
    /** @type {string} */ category;
    /** @type {string | null} */ name;
    /** @type {number} */ storage;
    /** @type {number} */ max_stack;
    /** @type {GmEquipTable | null} */ equip;
    /** @type {GmCustomizeTable | null} */ customize;
}
