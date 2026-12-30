import { Tag } from "./Tag.js";

export class ItemUseAnnounce extends Tag {
    static GUID = "1F770CD3FE4D3DF1B057708E91465ABB";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code [01][str itemClass] @param {string} itemClass the used item @returns {Buffer} the frame bytes */
    static serial(tag, itemClass) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._str(itemClass),
        ]));
    }
}
