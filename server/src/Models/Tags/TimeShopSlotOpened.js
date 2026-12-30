import { Tag } from "./Tag.js";
import { TimeShop } from "./TimeShop.js";

// (the time shop after a slot of its slot group is opened: the same products and period, each product with its slot state)
export class TimeShopSlotOpened extends Tag {
    static GUID = "F80B8540EEE539A695FA734C2CBCF587";
    static ROUTE = Buffer.from(this.GUID, "hex");

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this.ROUTE, TimeShop.offerState()]));
    }
}
