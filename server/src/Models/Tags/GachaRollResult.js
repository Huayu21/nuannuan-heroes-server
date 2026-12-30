import { Tag } from "./Tag.js";

export class GachaRollResult extends Tag {
    static GUID = "3F082155214D3308ABD1CF8273F6E2A0";
    static PRESENT = 1;
    static NONE = 0xFFFFFFFFFFFFFFFFn;
    // the u64 after the no-values of a select gacha prize row: the drawn main item 2, the sub item (the coupon)
    // 0xFFFFFFFF; meaning unread (placeholders)
    static MAIN_PRIZE_WORD = 2n;
    static SUB_PRIZE_WORD = 0xFFFFFFFFn;

    /**
     * [01][01][cp rows+1] rows x [01][str voucherKey][str itemKey][u32 drawNo][u64 -1 x3][u64 gained][00] [01] (drawNo 1
     * for a single draw; a later draw's number assumed)
     * @param {number} tag the packet's wire code
     * @param {{ voucherKey: string, itemKey: string, drawNo: number, gained: bigint }}[] rows
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, rows) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(this.PRESENT),
            this._cp(rows.length + 1),
            ...rows.flatMap(row => [
                this._u8(this.PRESENT),
                this._str(row.voucherKey),
                this._str(row.itemKey),
                this._u32(row.drawNo),
                this._u64(this.NONE),
                this._u64(this.NONE),
                this._u64(this.NONE),
                this._u64(row.gained),
                this._u8(0),
            ]),
            this._u8(this.PRESENT),
        ]));
    }
}
