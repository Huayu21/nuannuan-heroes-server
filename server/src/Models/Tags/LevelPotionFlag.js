import { Tag } from "./Tag.js";

// (the keyword notice: an empty record list, the form a level potion apply sends; or a keyword offered in a companion talk: the keyword,
// its state, the keyword again with a value of unknown meaning sent as it is, then the talk's dialog id)
export class LevelPotionFlag extends Tag {
    static GUID = "8D60BD0B265C339E8E244EF5AB2C83A4";
    static PRESENT = 1;
    static EMPTY_RECORD_LIST = 1;
    static OFFERED_UNKNOWN6 = 0xFFFFFFFF;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._cp(this.EMPTY_RECORD_LIST)]));
    }

    /** @param {number} tag the packet's wire code @param {number} keywordId @param {number} keywordState @param {bigint} dialogId @returns {Buffer} the frame bytes */
    static serialOffered(tag, keywordId, keywordState, dialogId) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(2),
            this._u8(this.PRESENT),
            this._u32(keywordId),
            this._u32(keywordState),
            this._cp(2),
            this._u32(keywordId),
            this._u32(this.OFFERED_UNKNOWN6),
            this._u64(dialogId),
        ]));
    }
}
