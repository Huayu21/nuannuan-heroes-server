import { Tag } from "./Tag.js";

// (the closing record of a completed village support; every field unknown)
export class VillageSupportCompletion extends Tag {
    static GUID = "CAC98142642F34B58AADC826646980E5";
    static UNKNOWN_BODY = Buffer.from("010201000000130000000100000100", "hex");

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, this.UNKNOWN_BODY);
    }
}
