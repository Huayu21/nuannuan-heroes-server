import { Tag } from "./Tag.js";

// (a customize purchase applied: the bought items' cart indices, then those not bought)
export class CustomizePurchaseAck extends Tag {
    static GUID = "80957B60691E3F8DB874AC448A2D010E";
    static PRESENT = 1;
    static UNKNOWN_WORD = 0;

    /**
     * [01][u32 0][cp n+1][u32 bought cart index x n][cp m+1][u32 not bought cart index x m]; the second list empty on a
     * buy where all are bought, read as the items not bought (assumption)
     * @param {number} tag the packet's wire code
     * @param {number[]} boughtIndices the bought items' cart indices, as the purchase ask named them
     * @param {number[]} refusedIndices the cart indices of the items not bought
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, boughtIndices, refusedIndices) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(this.UNKNOWN_WORD),
            this._cp(boughtIndices.length + 1),
            ...boughtIndices.map(cartIndex => this._u32(cartIndex)),
            this._cp(refusedIndices.length + 1),
            ...refusedIndices.map(cartIndex => this._u32(cartIndex)),
        ]));
    }
}
