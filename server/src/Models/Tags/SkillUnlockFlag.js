import { Tag } from "./Tag.js";

// (the flag a storyline's skill reward sets, sent before the dialog that completes it)
export class SkillUnlockFlag extends Tag {
    static GUID = "520F9EC5332E34269C05A9A525BA1AC5";
    static PRESENT = 1;
    static FLAG_SET = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(this.FLAG_SET)]));
    }
}
