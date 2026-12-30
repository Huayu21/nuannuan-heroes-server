import { Tag } from "./Tag.js";

// the first answer of the select gacha window: the voucher states, an
// empty list
export class SelectGachaVoucherStates extends Tag {
    static GUID = "260731C2F7DB3EE5AF60326BDD063B6F";
    static PRESENT = 1;
    static EMPTY_LIST = 1;

    /** [01][cp 1] @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._cp(this.EMPTY_LIST)]));
    }
}
