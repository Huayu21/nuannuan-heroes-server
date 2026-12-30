import { Tag } from "./Tag.js";

// (no avatar synthesis bead slots)
export class NoBeadSlots extends Tag {
    static GUID = "AE9CD4A14F2E3788A6C2A14A047EBC38";
    static ROUTE = Buffer.from(this.GUID, "hex");
    static PRESENT = 1;
    static EMPTY_LIST = 1;
    static PRESET = 0;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this.ROUTE, this._u8(this.PRESENT), this._u32(this.PRESET), this._cp(this.EMPTY_LIST), this._cp(this.EMPTY_LIST)]));
    }
}
