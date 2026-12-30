import { Tag } from "./Tag.js";

// (the dress room's favourite colours: the result of the ask or the save, and the colours)
export class FavoriteColours extends Tag {
    static GUID = "F416D7AC443D37BBBC587DB9757A7882";
    static PRESENT = 1;
    static RESULT = Object.freeze({ QUERIED: "Success", SAVED: "Success_SaveFavoriteColor" });

    /**
     * [01][str result][cp n+1] n x [u32 0x00RRGGBB]
     * @param {number} tag the packet's wire code @param {string} result RESULT @param {number[]} colours
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, result, colours) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._str(result), this._cp(colours.length + 1), ...colours.map(colour => this._u32(colour))]));
    }
}
