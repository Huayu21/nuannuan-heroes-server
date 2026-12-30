// a boot-language SimulationSpiritInjectionInfo row: a stat a wash may move on an equip part, with one of its values
export class SpiritInjectionPoolTable {
    /** @type {number} */ equip_part;
    /** @type {string} */ stat_name;
    /** @type {number} */ stat_value;
    /** @type {string} */ class_restriction; // all, str (ATK classes), int (MATK classes)
}
