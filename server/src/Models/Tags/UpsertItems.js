import { CharHandler } from "../../Handlers/CharHandler.js";
import { ItemTag } from "./ItemTag.js";
import { ItemAttributes } from "../Item/ItemAttributes.js";
/** @import { InventoryRowTable } from "../../Repos/Item/Tables/InventoryRowTable.js" */

// (the changed and new rows of a char's items)
export class UpsertItems extends ItemTag {
    static GUID = "65551ED9ACC33C6B9436897567379643";
    static SHOW_NEW_ITEM_MARK = 0;
    // a level potion's row while its applies run
    static LEVEL_POTION_ROWS = 1;
    static LEVEL_POTION_ITEM_CLASS = "level_jumping_potion_125lv_kokr_cash";
    static LEVEL_POTION_QUANTITY = 1;
    static LEVEL_POTION_TAB = 100;
    static LEVEL_POTION_SLOT = 1;
    static LEVEL_POTION_DURABILITY = 0;
    static LEVEL_POTION_VALUE_ATTRIBUTE = "VALUE";
    static LEVEL_POTION_SEQ_ATTRIBUTE = "JUMPING_POTION_SEQ";
    static LEVEL_POTION_ATTRIBUTE_META = 0;
    static LEVEL_POTION_LINE_COUNT = 0;

    /**
     * @param {number} tag the packet's wire code
     * @param {InventoryRowTable[]} rows ItemHandler.withEnchantLinesAsync in frame order
     * @param {string} nowTicks the server clock in .NET ticks (the time left of an expiring item)
     * @param {bigint[]} usedUpItemIds the items the char no longer has, before the rows
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, rows, nowTicks, usedUpItemIds) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(this.SHOW_NEW_ITEM_MARK),
            this._cp(usedUpItemIds.length + rows.length + 1),
            ...usedUpItemIds.flatMap(itemId => [this._u8(this.PRESENT), this._usedUpItem(itemId)]),
            ...rows.flatMap(row => [this._u8(this.PRESENT), this._item(row, nowTicks)]),
        ]));
    }

    /**
     * the rows first, then the items the char no longer has (a dye commit: the dyed item, then the used-up ampoule)
     * @param {number} tag the packet's wire code
     * @param {InventoryRowTable[]} rows ItemHandler.withEnchantLinesAsync in frame order
     * @param {string} nowTicks the server clock in .NET ticks (the time left of an expiring item)
     * @param {bigint[]} usedUpItemIds the items the char no longer has, after the rows
     * @returns {Buffer} the frame bytes
     */
    /**
     * the level potion's row with its target level and apply sequence
     * @param {number} tag the packet's wire code @param {bigint} itemId @param {number} targetLevel @param {string} seq
     * @returns {Buffer} the frame bytes
     */
    static serialLevelPotionProgress(tag, itemId, targetLevel, seq) {
        const colours = ItemAttributes.wireColours();
        const attributes = [[this.LEVEL_POTION_VALUE_ATTRIBUTE, String(targetLevel)], [this.LEVEL_POTION_SEQ_ATTRIBUTE, seq]];
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(this.SHOW_NEW_ITEM_MARK),
            this._cp(this.LEVEL_POTION_ROWS + 1),
            this._u8(this.PRESENT),
            this._u64(itemId),
            this._str(this.LEVEL_POTION_ITEM_CLASS),
            this._u32(this.LEVEL_POTION_QUANTITY),
            this._u32(this.LEVEL_POTION_TAB),
            this._u32(this.LEVEL_POTION_SLOT),
            this._u32(this.UNKNOWN_FIELD_34),
            this._u8(this.NEVER_EXPIRES),
            this._u64(this.ALL_ONES_U64),
            this._u64(this.ALL_ONES_U64),
            this._cp(colours.length + 1),
            ...colours.map(colour => this._u32(colour)),
            this._u32(this.LEVEL_POTION_DURABILITY),
            this._u32(this.LEVEL_POTION_DURABILITY),
            this._u32(this.UNKNOWN_FIELD_70),
            this._u8(this.NOT_BOUND),
            this._str(this.CASH_PRODUCT_KEY),
            this._cp(attributes.length + 1),
            ...attributes.flatMap(([name, value]) => [
                this._u8(this.PRESENT), this._str(name), this._str(value), this._u32(this.LEVEL_POTION_ATTRIBUTE_META), this._u32(this.LEVEL_POTION_ATTRIBUTE_META),
            ]),
            this._enchantLineFlags(this.LEVEL_POTION_LINE_COUNT),
            this._enchantLineFlags(this.LEVEL_POTION_LINE_COUNT),
            this._u64(this.UNKNOWN_FIELD_D0),
        ]));
    }

    static serialRowsBeforeUsedUp(tag, rows, nowTicks, usedUpItemIds) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(this.SHOW_NEW_ITEM_MARK),
            this._cp(usedUpItemIds.length + rows.length + 1),
            ...rows.flatMap(row => [this._u8(this.PRESENT), this._item(row, nowTicks)]),
            ...usedUpItemIds.flatMap(itemId => [this._u8(this.PRESENT), this._usedUpItem(itemId)]),
        ]));
    }

    /**
     * the records in the given order, each a row or an item the char no longer has (a craft: each paid stack, then the made item)
     * @param {number} tag the packet's wire code
     * @param {({ usedUpItemId: bigint } | { row: InventoryRowTable })[]} entries rows by ItemHandler.withEnchantLinesAsync
     * @param {string} nowTicks the server clock in .NET ticks (the time left of an expiring item)
     * @returns {Buffer} the frame bytes
     */
    static serialEntries(tag, entries, nowTicks) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(this.SHOW_NEW_ITEM_MARK),
            this._cp(entries.length + 1),
            ...entries.flatMap(entry => [this._u8(this.PRESENT), Object.hasOwn(entry, "usedUpItemId") ? this._usedUpItem(entry.usedUpItemId) : this._item(entry.row, nowTicks)]),
        ]));
    }
}
