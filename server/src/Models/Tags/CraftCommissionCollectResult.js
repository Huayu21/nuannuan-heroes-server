import { Tag } from "./Tag.js";

export class CraftCommissionCollectResult extends Tag {
    static GUID = "0FF06F54CB833B32B83D1416855D2566";
    static RECORD_PRESENT = 1;
    static SUCCESS = 1;
    static RESULT_SUCCESS = "Success";

    /**
     * a commission collect's result: [01][u8 isSuccess][u64 commissionId][str resultMessage]; a failure's message is the error shown
     * @param {number} tag the packet's wire code
     * @param {number} isSuccess
     * @param {bigint} commissionId the collected commission
     * @param {string} resultMessage
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, isSuccess, commissionId, resultMessage) {
        return this._frame(tag, Buffer.concat([this._u8(this.RECORD_PRESENT), this._u8(isSuccess), this._u64(commissionId), this._str(resultMessage)]));
    }
}
