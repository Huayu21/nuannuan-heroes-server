import { Tag } from "./Tag.js";

// (the pattern favourites set and cleared, echoed: [01][set list][clear list], each entry [01][u32 patternId][u32 favoriteSlotIdx])
export class PatternFavoritesEcho extends Tag {
    static GUID = "93AA3D006FBA3CA4BFD21CFFD32262AE";

    /** @param {number} tag the packet's wire code @param {Buffer} askPayload the ask's bytes after its guid @returns {Buffer} the frame bytes */
    static serial(tag, askPayload) {
        return this._frame(tag, askPayload);
    }
}
