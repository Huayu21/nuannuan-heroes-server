import { Tag } from "./Tag.js";

// (the battle item basket)
export class ItemBasket extends Tag {
    static GUID = "371CF2F9E156345EB7BBCD388D382CCC";
    static PRESENT = 1;
    static BASKET_STATE = 0;
    static CLOSED_STATE = 1;
    // the answer to any basket update names this item; what really dropped is not known
    static UPDATE_ITEMS = [["magic_powder", 1]];

    /** @param {number} tag the packet's wire code @param {[string, number][]} items item class, count @param {number} state @returns {Buffer} the frame bytes */
    static serial(tag, items, state) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(state),
            this._cp(items.length + 1),
            ...items.flatMap(([itemClass, count]) => [this._str(itemClass), this._u32(count)]),
        ]));
    }
}
