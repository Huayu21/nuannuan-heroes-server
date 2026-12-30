import { Tag } from "./Tag.js";

// (the char's quick quest filter as it uploaded it)
export class QuickQuestFilter extends Tag {
    static GUID = "B1357796137D38848D81D56966B7857A";
    static PRESENT = 1;
    static NEVER_UPLOADED = Object.freeze({ filter_options: [], current_tab: 0 });

    /** @param {number} tag the packet's wire code @param {{ filter_options: { option: number, value: number }[], current_tab: number } | null} setting null = never uploaded @returns {Buffer} the frame bytes */
    static serial(tag, setting) {
        const { filter_options: options, current_tab: currentTab } = setting ?? this.NEVER_UPLOADED;
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(options.length + 1),
            ...options.flatMap(option => [this._u32(option.option), this._u32(option.value)]),
            this._u32(currentTab),
        ]));
    }
}
