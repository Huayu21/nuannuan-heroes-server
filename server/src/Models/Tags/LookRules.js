import { Tag } from "./Tag.js";

// (the char's battle look rules: uploaded by the client, sent back as it uploaded them)
export class LookRules extends Tag {
    static GUID = "1399818565CC340FAEAA4F7E1394DE1B";
    static PRESENT = 1;
    // a char that never uploaded them
    static DEFAULT_RULE = Object.freeze({ apply_order: 0, change_triggers: [], look_slot_nos: [] });

    /** @param {number} tag the packet's wire code @param {{ apply_order: number, change_triggers: number[], look_slot_nos: number[] } | null} rule null = never uploaded @returns {Buffer} the frame bytes */
    static serial(tag, rule) {
        const { apply_order: applyOrder, change_triggers: checks, look_slot_nos: slots } = rule ?? this.DEFAULT_RULE;
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(applyOrder),
            this._cp(checks.length + 1),
            ...checks.map(check => this._u8(check)),
            this._cp(slots.length + 1),
            ...slots.map(slot => this._u32(slot)),
        ]));
    }
}
