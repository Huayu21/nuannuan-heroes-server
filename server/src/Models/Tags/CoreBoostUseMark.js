import { Tag } from "./Tag.js";

// (a party member whose core boost use is on enters the battle)
export class CoreBoostUseMark extends Tag {
    static GUID = "5B0F4DB816183497BE7477340A78B7CA";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, this._u8(this.PRESENT));
    }
}
