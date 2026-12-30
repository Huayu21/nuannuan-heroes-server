import { Tag } from "./Tag.js";

// (the char's market searches, the last one first)
export class SearchHistory extends Tag {
    static GUID = "0FF610FCB02437E2B3D2056D7FA1C7D9";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {string[]} searches @returns {Buffer} the frame bytes */
    static serial(tag, searches) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._cp(searches.length + 1), ...searches.map(search => this._str(search))]));
    }
}
