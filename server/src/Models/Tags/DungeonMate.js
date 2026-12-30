import { Tag } from "./Tag.js";

// (the mate of the day of the farming dungeon)
export class DungeonMate extends Tag {
    static GUID = "3DA1B59D3C803E8997A995065A9C1A2B";
    static PRESENT = 1;
    static HAS_MATE = 1;
    static MATE_ID = 5;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u8(this.HAS_MATE), this._u32(this.MATE_ID)]));
    }
}
