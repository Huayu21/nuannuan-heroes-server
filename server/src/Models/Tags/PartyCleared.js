import { Tag } from "./Tag.js";

// (the party is over, back to the village)
export class PartyCleared extends Tag {
    static GUID = "00ECBD97B6053B71B66CA883E12298C0";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, this._u8(this.PRESENT));
    }
}
