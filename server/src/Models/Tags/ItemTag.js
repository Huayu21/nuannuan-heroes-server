import { CharHandler } from "../../Handlers/CharHandler.js";
import { ItemAttributes } from "../Item/ItemAttributes.js";
import { Tag } from "./Tag.js";
/** @import { InventoryRowTable } from "../../Repos/Item/Tables/InventoryRowTable.js" */

// what the packets with whole items share: the ITEM record
export class ItemTag extends Tag {
    static PRESENT = 1;
    static NOT_BOUND = 0;
    static BOUND = 1;
    static EXPIRES = 1;
    static NEVER_EXPIRES = 0;
    static ALL_ONES_U64 = 0xFFFFFFFFFFFFFFFFn;
    static NO_CLASS = "";
    static CASH_PRODUCT_KEY = "";
    static UNKNOWN_FIELD_34 = 0;
    static UNKNOWN_FIELD_70 = 0;
    static UNKNOWN_FIELD_D0 = 0n;
    static UNKNOWN_FIELD_D0_TABS = [105];
    static ENCHANT_LINE_FLAG = 1;
    static EMPTY_LIST = 1;
    static USED_UP_QUANTITY = 0;
    static NO_PLACE = 0;
    static NO_DURABILITY = 0;

    /**
     * @param {InventoryRowTable & { prefix_line_count: number, suffix_line_count: number }} row ItemHandler.withEnchantLinesAsync
     * @param {string} nowTicks the server clock in .NET ticks (the time left of an expiring item)
     * @returns {Buffer}
     */
    static _item(row, nowTicks) {
        const { val } = row;
        const expiry = val.expires_at === undefined ? null : ItemAttributes.expiryTicks(val.expires_at);
        const left = expiry === null ? null : expiry - BigInt(nowTicks);
        const inASet = row.equipped_tab !== null && row.equipped_tab !== undefined;
        const colours = ItemAttributes.coloursInUse(val);
        const attributes = ItemAttributes.of(val, row.category, row.class_id);
        return Buffer.concat([
            this._u64(row.id),
            this._str(val.item_class_key),
            this._u32(val.quantity),
            this._u32((row.tab_no ?? -1) >>> 0),
            this._u32((row.slot_idx ?? -1) >>> 0),
            this._u32(this.UNKNOWN_FIELD_34),
            this._u8(expiry === null ? this.NEVER_EXPIRES : this.EXPIRES),
            this._u64(left === null ? this.ALL_ONES_U64 : left > 0n ? left : 0n),
            this._u64(expiry === null ? this.ALL_ONES_U64 : expiry),
            this._cp(colours.length + 1),
            ...colours.map(colour => this._u32(colour)),
            this._u32(val.durability ?? this.NO_DURABILITY),
            this._u32(val.durability_max ?? this.NO_DURABILITY),
            this._u32(this.UNKNOWN_FIELD_70),
            this._u8(val.is_bound ? this.BOUND : this.NOT_BOUND),
            this._str(this.CASH_PRODUCT_KEY),
            this._cp(attributes.length + 1),
            ...attributes.flatMap(({ name, value, meta1, meta2 }) => [
                this._u8(this.PRESENT),
                this._str(name),
                this._str(value),
                this._u32(meta1 >>> 0),
                this._u32(meta2 >>> 0),
            ]),
            this._enchantLineFlags(row.prefix_line_count),
            this._enchantLineFlags(row.suffix_line_count),
            this._u64(inASet || this.UNKNOWN_FIELD_D0_TABS.includes(row.tab_no) ? this.ALL_ONES_U64 : this.UNKNOWN_FIELD_D0),
        ]);
    }

    // no class, quantity 0, no colours, no expiry
    static _usedUpItem(itemId) {
        const colours = ItemAttributes.wireColours();
        return Buffer.concat([
            this._u64(itemId),
            this._str(this.NO_CLASS),
            this._u32(this.USED_UP_QUANTITY),
            this._u32(this.NO_PLACE),
            this._u32(this.NO_PLACE),
            this._u32(this.UNKNOWN_FIELD_34),
            this._u8(this.NEVER_EXPIRES),
            this._u64(this.ALL_ONES_U64),
            this._u64(this.ALL_ONES_U64),
            this._cp(colours.length + 1),
            ...colours.map(colour => this._u32(colour)),
            this._u32(this.NO_DURABILITY),
            this._u32(this.NO_DURABILITY),
            this._u32(this.UNKNOWN_FIELD_70),
            this._u8(this.NOT_BOUND),
            this._str(this.CASH_PRODUCT_KEY),
            this._cp(this.EMPTY_LIST),
            this._cp(this.EMPTY_LIST),
            this._cp(this.EMPTY_LIST),
            this._u64(this.UNKNOWN_FIELD_D0),
        ]);
    }

    // L([u32 line, from 1][u8 flag])
    static _enchantLineFlags(lineCount) {
        return Buffer.concat([
            this._cp(lineCount + 1),
            ...Array.from({ length: lineCount }, (_, index) => [this._u32(index + 1), this._u8(this.ENCHANT_LINE_FLAG)]).flat(),
        ]);
    }
}
