import { Tag } from "./Tag.js";

export class TirCoinBalances extends Tag {
    static GUID = "7C5A1AA5CC603723B4CD6FD6A94808C3";
    static PRESENT = 1;
    static BOUND_TIR_COIN_KIND = 0;
    static TRADABLE_TIR_COIN_KIND = 1;
    static BALANCE_WHILE_TIR_COIN_IS_OFF_IN_TW = 0;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        const kinds = [this.BOUND_TIR_COIN_KIND, this.TRADABLE_TIR_COIN_KIND];
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(kinds.length + 1),
            ...kinds.flatMap(kind => [this._u8(kind), this._u32(this.BALANCE_WHILE_TIR_COIN_IS_OFF_IN_TW)]),
        ]));
    }
}
