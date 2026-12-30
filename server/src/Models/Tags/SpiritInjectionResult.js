import { Tag } from "./Tag.js";

// (a spirit injection's result: the stat the slot took, up or down, and what the slot held before)
export class SpiritInjectionResult extends Tag {
    static GUID = "82D29B31D1F2331EAFC57F21F218FEF6";
    static PRESENT = 1;
    static RAISED = 1;
    static LOWERED = 2;
    static NOT_PROTECTED = 0;
    static UNKNOWN_WORD = 0;

    /**
     * [01][u32 1 raised / 2 lowered][str stat][u32 |amount|][str the slot's stat before][u32 its amount before][u8 0][u64 target uid][u32 0]
     * @param {number} tag the packet's wire code @param {string} stat @param {number} amount signed
     * @param {string} statBefore "" for a slot that held nothing @param {number} amountBefore signed @param {bigint} targetUid
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, stat, amount, statBefore, amountBefore, targetUid) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT), this._u32(amount < 0 ? this.LOWERED : this.RAISED), this._str(stat), this._u32(Math.abs(amount)),
            this._str(statBefore), this._u32(amountBefore >>> 0), this._u8(this.NOT_PROTECTED), this._u64(targetUid), this._u32(this.UNKNOWN_WORD),
        ]));
    }
}
