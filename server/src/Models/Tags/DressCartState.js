import { Tag } from "./Tag.js";

// (the char's dress cart: its rows by cart index)
export class DressCartState extends Tag {
    static GUID = "A83D2B2FEAEF32AABB15589B1020B06F";
    static PRESENT = 1;

    /**
     * [01][cp n+1] n x [u32 cartIndex][01][u32 cartIndex][str productKey][bool unknownFlag][str serialization]
     * @param {number} tag the packet's wire code
     * @param {{ cartIndex: number, row: { product_key: string, unknown_flag: boolean, serialization: string } }[]} entries
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, entries) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(entries.length + 1),
            ...entries.flatMap(({ cartIndex, row }) => [
                this._u32(cartIndex),
                this._u8(this.PRESENT),
                this._u32(cartIndex),
                this._str(row.product_key),
                this._u8(row.unknown_flag ? 1 : 0),
                this._str(row.serialization),
            ]),
        ]));
    }
}
