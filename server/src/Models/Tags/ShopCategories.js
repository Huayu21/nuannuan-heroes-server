import { Tag } from "./Tag.js";
import { UnknownTag364C402 } from "./Unknowns/UnknownTag364C402.js";

// the inn's shop categories, the route-guid form (after the inn the list comes empty); the cash shop's tree is CashShopCategories
export class ShopCategories extends Tag {
    static LEAVE_INN_ROUTE = Buffer.from(UnknownTag364C402.GUID, "hex");
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this.LEAVE_INN_ROUTE, this._u8(this.PRESENT), this._cp(1)]));
    }
}
