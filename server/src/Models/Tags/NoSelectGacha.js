import { Tag } from "./Tag.js";

// (the select gacha state: no result list, no setting); serialDraws = the drawn slots of a
// draw not yet taken
export class NoSelectGacha extends Tag {
    static GUID = "A787D70371C339FD9FF6E1521EB202C8";
    static PRESENT = 1;
    static NO_LIST = 0;
    static EMPTY_LIST = 1;
    // the nine u32 after a drawn item: its quantity (the recipe row's Count), seven no-values, then 2; the row's closing
    // flag 0
    static NO_VALUE = 0xFFFFFFFF;
    static NO_VALUE_WORDS = 7;
    static DRAW_TAIL_WORD = 2;
    static DRAW_ROW_FLAG = 0;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._cp(this.NO_LIST), this._cp(this.EMPTY_LIST)]));
    }

    /**
     * [01] L([01][str voucher][u32 drawNo][u32 slotNo][str item][u32 quantity][u32 x 8][u8 0]) [cp 1]
     * @param {number} tag the packet's wire code
     * @param {{ voucherKey: string, drawNo: number, slotNo: number, itemKey: string, quantity: number }[]} rows per draw its product slot, then its alternative slot
     * @returns {Buffer} the frame bytes
     */
    static serialDraws(tag, rows) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(rows.length + 1),
            ...rows.flatMap(({ voucherKey, drawNo, slotNo, itemKey, quantity }) => [
                this._u8(this.PRESENT),
                this._str(voucherKey),
                this._u32(drawNo),
                this._u32(slotNo),
                this._str(itemKey),
                this._u32(quantity),
                ...Array.from({ length: this.NO_VALUE_WORDS }, () => this._u32(this.NO_VALUE)),
                this._u32(this.DRAW_TAIL_WORD),
                this._u8(this.DRAW_ROW_FLAG),
            ]),
            this._cp(this.EMPTY_LIST),
        ]));
    }
}
