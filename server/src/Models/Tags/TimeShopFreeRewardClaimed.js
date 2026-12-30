import { Tag } from "./Tag.js";
import { TimeShop } from "./TimeShop.js";

// (the time shop after a product's free reward is claimed: the same products and period, that product's free reward claimed)
export class TimeShopFreeRewardClaimed extends Tag {
    static GUID = "BDF47A553AC631CFAA32B82D305F743B";
    static ROUTE = Buffer.from(this.GUID, "hex");

    /** @param {number} tag the packet's wire code @param {number} productId the claimed product @returns {Buffer} the frame bytes */
    static serial(tag, productId) {
        return this._frame(tag, Buffer.concat([this.ROUTE, TimeShop.offerStateOf(TimeShop.productsWithFreeRewardClaimed(productId))]));
    }
}
