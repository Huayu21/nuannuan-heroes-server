import { Tag } from "./Tag.js";

export class CraftCommissionWaitingCount extends Tag {
    static GUID = "9000AA16A1653D869237EB7B4DC05E7C";
    static PRESENT = 1;

    /**
     * the commission queue ahead of an order just placed, 0 = its craft starts now: [01][u32 waitingCount]
     * @param {number} tag the packet's wire code
     * @param {number} waitingCount
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, waitingCount) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(waitingCount)]));
    }
}
