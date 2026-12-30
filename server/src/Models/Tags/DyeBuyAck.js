import { Tag } from "./Tag.js";

export class DyeBuyAck extends Tag {
    static GUID = "ADC529BCC5993E2988804C92C9B6E8BE";
    static PRESENT = 1;
    static UNKNOWN1 = 0;

    /**
     * [01][u64 listing uid][u32 unknown1]
     * @param {number} tag the packet's wire code @param {bigint} listingUid the bought listing, echoed @returns {Buffer} the frame bytes
     */
    static serial(tag, listingUid) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u64(listingUid), this._u32(this.UNKNOWN1)]));
    }
}
