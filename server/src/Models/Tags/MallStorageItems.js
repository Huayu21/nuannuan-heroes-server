import { Tag } from "./Tag.js";
import { ItemKey } from "../Item/ItemKey.js";
/** @import { UsersHasMallItemsTable } from "../../Repos/Item/Tables/UsersHasMallItemsTable.js" */

// the account's mall storage (products bought, not yet taken): [01][cp n+1] n x [01][u32 order][u32 product][str item key]
// [str item key, attributes comma separated][u16 quantity][str x3][u16][u8][str][u16][str purchase day yyyymmdd][u32 price][u32]
export class MallStorageItems extends Tag {
    static GUID = "D25D58A23BB438F68D76F122400BA5C4";
    static PRESENT = 1;
    // the row's fields of unknown meaning, as every row has them
    static UNKNOWN_TEXTS = Object.freeze(["-1", "-1", "-1"]);
    static UNKNOWN_WORD_A = 0xFFFF;
    static UNKNOWN_FLAG = 0;
    static UNKNOWN_TEXT = "";
    static UNKNOWN_WORD_B = 1;
    static UNKNOWN_TAIL = 0;

    /** @param {number} tag the packet's wire code @param {UsersHasMallItemsTable[]} mallItems in order number order @returns {Buffer} the frame bytes */
    static serial(tag, mallItems) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(mallItems.length + 1),
            ...mallItems.flatMap(row => [
                this._u8(this.PRESENT),
                this._u32(row.order_no),
                this._u32(row.product_no),
                this._str(row.item_class_key),
                this._str(this.commaKeyOf(row.item_class_key)),
                this._u16(row.quantity),
                ...this.UNKNOWN_TEXTS.map(text => this._str(text)),
                this._u16(this.UNKNOWN_WORD_A),
                this._u8(this.UNKNOWN_FLAG),
                this._str(this.UNKNOWN_TEXT),
                this._u16(this.UNKNOWN_WORD_B),
                this._str(this.dayTextOf(Number(row.purchased_at))),
                this._u32(row.price),
                this._u32(this.UNKNOWN_TAIL),
            ]),
        ]));
    }

    /** the key's attributes in one bracket, comma separated: a[X:1][Y:2] -> a[X:1,Y:2] @param {string} itemClassKey */
    static commaKeyOf(itemClassKey) {
        const { itemClass, attributes } = ItemKey.parse(itemClassKey);
        return attributes.length === 0 ? itemClass : `${itemClass}[${attributes.map(([name, value]) => `${name}:${value}`).join(",")}]`;
    }

    /** yyyymmdd of the server's local clock @param {number} unixMs */
    static dayTextOf(unixMs) {
        const date = new Date(unixMs);
        return `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, "0")}${String(date.getDate()).padStart(2, "0")}`;
    }
}
