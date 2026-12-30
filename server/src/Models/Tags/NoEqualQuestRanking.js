import { Tag } from "./Tag.js";

// (the Elach ranking: this server keeps no scores)
export class NoEqualQuestRanking extends Tag {
    static GUID = "AB757AB95DB532D28788D7096CAF8BED";
    static PRESENT = 1;
    static EMPTY_LIST = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._cp(this.EMPTY_LIST), this._cp(this.EMPTY_LIST)]));
    }
}
