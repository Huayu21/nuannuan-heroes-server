import { Tag } from "./Tag.js";
/** @import { CharsHasPatternsTable } from "../../Repos/Char/Tables/CharsHasPatternsTable.js" */

// (the patterns the char owns)
export class CharPatterns extends Tag {
    static GUID = "6523B05C33DD30528BCE660834AC6635";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {CharsHasPatternsTable[]} patterns by pattern @returns {Buffer} the frame bytes */
    static serial(tag, patterns) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(patterns.length + 1),
            ...patterns.map(pattern => this._u32(pattern.pattern_id)),
        ]));
    }
}
