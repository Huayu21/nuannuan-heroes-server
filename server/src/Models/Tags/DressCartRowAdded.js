import { Tag } from "./Tag.js";

// (a dress cart row added or updated: its cart index, the row echoed, and whether it is a new row)
export class DressCartRowAdded extends Tag {
    static GUID = "9398D67220D73AF98F708AAB869BB44D";
    static PRESENT = 1;

    /**
     * [01][01][u32 cartIndex][str productKey][bool unknownFlag][str serialization][bool isNewRow]
     * @param {number} tag the packet's wire code @param {number} cartIndex @param {{ product_key: string, unknown_flag: boolean, serialization: string }} row
     * @param {boolean} isNewRow
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, cartIndex, row, isNewRow) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(this.PRESENT),
            this._u32(cartIndex),
            this._str(row.product_key),
            this._u8(row.unknown_flag ? 1 : 0),
            this._str(row.serialization),
            this._u8(isNewRow ? 1 : 0),
        ]));
    }
}
