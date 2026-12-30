import { Tag } from "./Tag.js";

export class CraftCommissionOrderResult extends Tag {
    static GUID = "A7D778580B8E3E0589CD9D8F3502B5A2";
    static RECORD_PRESENT = 1;
    static SUCCESS = 1;
    static RESULT_SUCCESS = "Success";

    /**
     * a commission order's result: [01][u8 isSuccess][u64 commissionId][str resultMessage]; a failure's message is the error shown
     * @param {number} tag the packet's wire code
     * @param {number} isSuccess
     * @param {bigint} commissionId the commission the order opened
     * @param {string} resultMessage
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, isSuccess, commissionId, resultMessage) {
        return this._frame(tag, Buffer.concat([this._u8(this.RECORD_PRESENT), this._u8(isSuccess), this._u64(commissionId), this._str(resultMessage)]));
    }
}
