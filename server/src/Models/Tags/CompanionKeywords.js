import { Tag } from "./Tag.js";

// (the talk keywords a companion knows: the companion, then its keyword ids)
export class CompanionKeywords extends Tag {
    static GUID = "A3984BC3F6383330A41D7F621CA17089";
    static ROUTE = Buffer.from(this.GUID, "hex");
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {number} companionClass @param {number[]} keywordIds @returns {Buffer} the frame bytes */
    static serial(tag, companionClass, keywordIds) {
        return this._frame(tag, Buffer.concat([
            this.ROUTE,
            this._u8(this.PRESENT),
            this._cp(2),
            this._u32(companionClass),
            this._cp(keywordIds.length + 1),
            ...keywordIds.map(keywordId => this._u32(keywordId)),
        ]));
    }
}
