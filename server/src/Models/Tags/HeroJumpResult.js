import { Tag } from "./Tag.js";

// (the hero jump result by the char's level)
export class HeroJumpResult extends Tag {
    static GUID = "86115CC6038E3FB5B7018D5C1B18F12A";
    static PRESENT = 1;
    static NO_STATE = 0;
    static NO_MAP = 0;
    static UNKNOWN_38 = 0;
    static JUMP_LEVEL = 115;
    static RESULT_OPEN = 6;
    static RESULT_CLOSED = 5;

    /** @param {number} tag the packet's wire code @param {number} level @returns {Buffer} the frame bytes */
    static serial(tag, level) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u8(this.NO_STATE), this._cp(this.NO_MAP), this._cp(this.NO_MAP), this._cp(this.NO_MAP), this._u32(this.UNKNOWN_38), this._u32(level >= this.JUMP_LEVEL ? this.RESULT_OPEN : this.RESULT_CLOSED)]));
    }
}
