import { Tag } from "./Tag.js";

// (the char's control mode and key bindings as it uploaded them)
export class KeyBindings extends Tag {
    static GUID = "6CA7F4EF0D1A3556B949AE46FF6F5E4E";
    static PRESENT = 1;
    // a char that never uploaded them
    static DEFAULT_BINDING = Object.freeze({
        control_mode: -1,
        bindings: [
            ...["10", "1", "2", "3", "4", "5", "6", "7", "8", "9"].map((tab, index) => ({ button_code: 201 + index, bound_command: `cc_select_chat_tab ${tab}` })),
            { button_code: 257, bound_command: "cc_select_chat_tab" },
        ],
    });

    /** @param {number} tag the packet's wire code @param {{ control_mode: number, bindings: { button_code: number, bound_command: string }[] } | null} keyBinding null = never uploaded @returns {Buffer} the frame bytes */
    static serial(tag, keyBinding) {
        const { control_mode: controlMode, bindings } = keyBinding ?? this.DEFAULT_BINDING;
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._i32(controlMode),
            this._cp(bindings.length + 1),
            ...bindings.flatMap(binding => [this._i32(binding.button_code), this._str(binding.bound_command)]),
        ]));
    }
}
