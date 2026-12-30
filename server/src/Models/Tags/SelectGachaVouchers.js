import { Tag } from "./Tag.js";

// the select gacha vouchers the char holds (the gacha window's list)
export class SelectGachaVouchers extends Tag {
    static GUID = "3126266F7CBB32A48354F3D2B9549745";
    static PRESENT = 1;
    // the entry's second string and its u32: "" and 0x80000000 on every entry, meaning unread (placeholders)
    static UNKNOWN_TEXT = "";
    static UNKNOWN_WORD = 0x80000000;

    /**
     * [01] L([01][str voucher][str][u32][str movieClip])
     * @param {number} tag the packet's wire code
     * @param {{ voucherKey: string, movieClip: string | null }[]} vouchers voucherKey = a held SelectGacha ItemClass, movieClip = its SelectGacha.MovieClip
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, vouchers) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(vouchers.length + 1),
            ...vouchers.flatMap(({ voucherKey, movieClip }) => [
                this._u8(this.PRESENT),
                this._str(voucherKey),
                this._str(this.UNKNOWN_TEXT),
                this._u32(this.UNKNOWN_WORD),
                this._str(movieClip),
            ]),
        ]));
    }
}
