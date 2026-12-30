import { Tag } from "./Tag.js";

// (a member enters the battle)
export class BattleStart extends Tag {
    static GUID = "83E4DC56167C3CAD9AA8C90479E1DCCD";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, this._u8(this.PRESENT));
    }
}
