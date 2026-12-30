import { Tag } from "./Tag.js";
/** @import { CfgCashShopCategoriesTable } from "../../Repos/Share/Tables/CfgCashShopCategoriesTable.js" */

// the cash shop's category tree, answered to the catalog ask (ShopCategories is the inn's route-guid form)
export class CashShopCategories extends Tag {
    static GUID = "C29562C5C06D3546AB97D5307D81C5C9";
    static PRESENT = 1;
    static NO_PARENT = 0xFFFFFFFF;

    /** @param {number} tag the packet's wire code @param {CfgCashShopCategoriesTable[]} categories @returns {Buffer} the frame bytes */
    static serial(tag, categories) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(categories.length + 1),
            ...categories.toSorted((a, b) => a.sort_order - b.sort_order).flatMap(category => [
                this._u8(this.PRESENT),
                this._u32(category.category_id),
                this._str(category.category_name),
                this._u32(category.parent_category_id ?? this.NO_PARENT),
                this._u32(category.sort_order),
            ]),
        ]));
    }
}
