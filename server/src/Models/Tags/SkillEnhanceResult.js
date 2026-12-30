import { Tag } from "./Tag.js";

export class SkillEnhanceResult extends Tag {
    static GUID = "623F4B42574634ADBCC94587C7D3DB6E";
    static PRESENT = 1;
    static NO_RUNE = "";
    static UNKNOWN_FLAG = 0;
    static UNKNOWN_U32 = 0;

    /**
     * [01][str skill key][str stone item class][u32 ratio limit][str rune ""][bool success][bool 0][bool 0][bool 0]
     * [lst(opt([u32 enhance group][u32 enhance key][bool activated][u32 0][u32 0]))]
     * @param {number} tag the packet's wire code @param {string} skillKey @param {string} stoneItemClass @param {number} ratioLimit
     * @param {boolean} isSuccess @param {{ enhanceGroup: number, enhanceKey: number, isActivated: boolean }} enhance
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, skillKey, stoneItemClass, ratioLimit, isSuccess, enhance) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT), this._str(skillKey), this._str(stoneItemClass), this._u32(ratioLimit), this._str(this.NO_RUNE),
            this._u8(isSuccess ? 1 : 0), this._u8(this.UNKNOWN_FLAG), this._u8(this.UNKNOWN_FLAG), this._u8(this.UNKNOWN_FLAG),
            this._cp([enhance].length + 1), this.enhanceEntry(enhance),
        ]));
    }

    /** the per-skill awakening element 643 and 1036 share @param {{ enhanceGroup: number, enhanceKey: number, isActivated: boolean }} enhance @returns {Buffer} */
    static enhanceEntry({ enhanceGroup, enhanceKey, isActivated }) {
        return Buffer.concat([
            this._u8(this.PRESENT), this._u32(enhanceGroup), this._u32(enhanceKey), this._u8(isActivated ? 1 : 0),
            this._u32(this.UNKNOWN_U32), this._u32(this.UNKNOWN_U32),
        ]);
    }
}
