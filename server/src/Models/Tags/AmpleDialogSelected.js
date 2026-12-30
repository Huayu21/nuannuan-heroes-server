import { Tag } from "./Tag.js";

// (the dress-room ample dialog's selected box: the box echoed, its colour list type, four rolled words, the closing flag)
export class AmpleDialogSelected extends Tag {
    static GUID = "518A6FB0F8DE3B249C97228275714B0C";
    static PRESENT = 1;
    static CLOSING_FLAG = 1;

    /**
     * [01][u64 box uid][str colour list type][4 x u32 rolled words][01]
     * @param {number} tag the packet's wire code @param {bigint} boxUid @param {string} colourListType @param {number[]} rolledWords
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, boxUid, colourListType, rolledWords) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u64(boxUid),
            this._str(colourListType),
            ...rolledWords.map(word => this._u32(word)),
            this._u8(this.CLOSING_FLAG),
        ]));
    }
}
