import { Tag } from "./Tag.js";

// (a photo mode preset saved: the result, 0 = saved, and the saved preset)
export class PhotoPresetSaveAck extends Tag {
    static GUID = "F0BF7F48EFB738F89413AAFE266C4306";
    static PRESENT = 1;
    static RESULT_SAVED = 0;

    /** @param {number} tag the packet's wire code @param {number} result @param {{ slot_idx: number, preset_text: string }[]} settings @returns {Buffer} the frame bytes */
    static serial(tag, result, settings) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(result),
            this._cp(settings.length + 1),
            ...settings.flatMap(setting => [this._u32(setting.slot_idx), this._u8(this.PRESENT), this._u32(setting.slot_idx), this._str(setting.preset_text)]),
        ]));
    }
}
