import { Tag } from "./Tag.js";
/** @import { NamedCharTable } from "../../Repos/Char/Tables/NamedCharTable.js" */

// (a search found a char of this server)
export class FoundChar extends Tag {
    static GUID = "2B9D489D76583D158B207E6E1A44E7EB";
    static PRESENT = 1;
    static NEVER_LOGGED_OUT = 0n;

    /**
     * @param {number} tag the packet's wire code
     * @param {NamedCharTable} char
     * @param {boolean} isOnline
     * @param {number} now unix ms
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, char, isOnline, now) {
        const seconds = char.last_logout_at === null ? this.NEVER_LOGGED_OUT : (BigInt(now) - char.last_logout_at) / 1000n;
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(2),
            this._u8(this.PRESENT),
            this._str(char.char_name),
            this._u8(isOnline ? 1 : 0),
            this._u32(char.char_level),
            this._u8(char.class_id),
            this._u64(seconds),
        ]));
    }
}
