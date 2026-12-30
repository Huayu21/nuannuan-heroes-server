import { Tag } from "./Tag.js";

export class SkillEnhanceRatio extends Tag {
    static GUID = "425B0EFB7F3B3320A56D1F1D6EEA5043";
    static PRESENT = 1;
    static ERG_BUTTON_ENABLED = 1;

    /**
     * [01][01 erg button enabled][u32 success ratio][u32 ratio limit]
     * @param {number} tag the packet's wire code @param {number} successRatio @param {number} ratioLimit
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, successRatio, ratioLimit) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT), this._u8(this.ERG_BUTTON_ENABLED), this._u32(successRatio), this._u32(ratioLimit),
        ]));
    }
}
