import { Tag } from "./Tag.js";

// (a spirit injection slot opened on an item)
export class SpiritSlotUnlockResult extends Tag {
    static GUID = "C4CC0C421FAD3F4F8D77575F497BF7B9";
    static PRESENT = 1;
    static OPENED = 1;

    /**
     * [01][u64 target uid][u32 slot index][01]
     * @param {number} tag the packet's wire code @param {bigint} targetUid @param {number} slotIndex
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, targetUid, slotIndex) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u64(targetUid), this._u32(slotIndex), this._u8(this.OPENED)]));
    }
}
