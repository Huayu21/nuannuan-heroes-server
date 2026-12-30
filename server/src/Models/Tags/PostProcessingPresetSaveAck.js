import { Tag } from "./Tag.js";

// (a post processing preset saved: the result, 0 = saved, and every preset the char has saved, by slot)
export class PostProcessingPresetSaveAck extends Tag {
    static GUID = "E04BD45F4DDE34C9BE59BAB297D4F43B";
    static PRESENT = 1;
    static RESULT_SAVED = 0;

    /**
     * [01][u32 result][cp slots + 1] slots x ([u32 slotIndex][01][u32 unknown1 = slotIndex][str configJson])
     * @param {number} tag the packet's wire code @param {number} result @param {{ slot_idx: number, preset_text: string }[]} settings by slot
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, result, settings) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(result),
            this._cp(settings.length + 1),
            ...settings.flatMap(setting => [this._u32(setting.slot_idx), this._u8(this.PRESENT), this._u32(setting.slot_idx), this._str(setting.preset_text)]),
        ]));
    }
}
