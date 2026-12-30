import { Tag } from "./Tag.js";

// what 112 and 115 write alike: a char's saved presets by slot
export class PresetTag extends Tag {
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {{ settings: { slot_idx: number, preset_text: string }[] } | null} preset null = none @returns {Buffer} the frame bytes */
    static serial(tag, preset) {
        const settings = (preset?.settings ?? []).toSorted((a, b) => a.slot_idx - b.slot_idx);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(settings.length + 1),
            ...settings.flatMap(setting => [this._u32(setting.slot_idx), this._u8(this.PRESENT), this._u32(setting.slot_idx), this._str(setting.preset_text)]),
        ]));
    }
}
