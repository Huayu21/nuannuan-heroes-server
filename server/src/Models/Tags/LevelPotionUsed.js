import { Tag } from "./Tag.js";

// (the level potion used or applied: its item)
export class LevelPotionUsed extends Tag {
    static GUID = "737D258F415736C593DE8DB932E5A455";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {bigint} itemId @returns {Buffer} the frame bytes */
    static serial(tag, itemId) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u64(itemId)]));
    }
}
