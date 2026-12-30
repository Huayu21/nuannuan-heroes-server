import { Tag } from "./Tag.js";

// (the dye colour slots: COUNT, plus the colour extensions granted - DressSkillReward.colorSlotCountOf)
export class DyeColorSlots extends Tag {
    static GUID = "34C3B007E58B34CAB35CF55FE6AE8EA0";
    static PRESENT = 1;
    static COUNT = 1;

    /** @param {number} tag the packet's wire code @param {number} count the usable slots @returns {Buffer} the frame bytes */
    static serial(tag, count) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(count)]));
    }
}
