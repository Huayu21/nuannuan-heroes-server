import { Tag } from "./Tag.js";

// (a level potion apply's stat rows at the reached level)
export class LevelPotionStatRows extends Tag {
    static GUID = "CA28CA8CC0353D5F80AE11D704C76C1B";
    static PRESENT = 1;
    static UNKNOWN_W1 = 125;
    static UNKNOWN_MARK = 6;
    // [text, unknownU16, unknownU8] per row
    static UNKNOWN_ROWS = Object.freeze([
        Object.freeze(["STR\0", 2, 0x28]),
        Object.freeze(["DEX\0", 2, 0x12]),
        Object.freeze(["INT\0", 2, 0x2E]),
        Object.freeze(["WILL\0", 2, 0x39]),
        Object.freeze(["HP\0", 0x17, 0x31]),
    ]);

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this.serialLevel(tag, this.UNKNOWN_W1);
    }

    /** the stat rows at a reached level, the rows as the level potion sends them @param {number} tag the packet's wire code @param {number} level @returns {Buffer} the frame bytes */
    static serialLevel(tag, level) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(level),
            this._u8(this.UNKNOWN_MARK),
            ...this.UNKNOWN_ROWS.flatMap(([text, unknownU16, unknownU8]) => {
                const bytes = Buffer.from(text, "latin1");
                return [this._u8(bytes.length), bytes, this._u16(unknownU16), this._u8(unknownU8)];
            }),
        ]));
    }
}
