import { Tag } from "./Tag.js";

export class CraftCommissionFinished extends Tag {
    static GUID = "2B0E35CB8B7539BEB14BAB2DD547AD15";
    static PRESENT = 1;

    /**
     * the commission's craft finished, ready to collect: [01][u64 commissionId]
     * @param {number} tag the packet's wire code
     * @param {bigint} commissionId
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, commissionId) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u64(commissionId)]));
    }
}
