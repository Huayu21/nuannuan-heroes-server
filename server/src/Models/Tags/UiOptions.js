import { Tag } from "./Tag.js";

// (the client's UI options as its last upload left them; none = an absent record)
export class UiOptions extends Tag {
    static GUID = "4D19407224BC33B78CD8A54B1F5A6F14";
    static PRESENT = 1;
    static ABSENT = 0;

    /** @param {number} tag the packet's wire code @param {string | null} uiOption the JSON text verbatim @returns {Buffer} the frame bytes */
    static serial(tag, uiOption) {
        if (uiOption === null) return this._frame(tag, this._u8(this.ABSENT));
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._str(uiOption)]));
    }
}
