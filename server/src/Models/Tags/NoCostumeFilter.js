import { Tag } from "./Tag.js";

// (no costume filter)
export class NoCostumeFilter extends Tag {
    static GUID = "D85FB20C4ADB3505AC081CE128AA0DB8";
    static PRESENT = 1;
    static EMPTY_LIST = 1;
    static OPERATION = 0;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(this.OPERATION), this._cp(this.EMPTY_LIST)]));
    }
}
