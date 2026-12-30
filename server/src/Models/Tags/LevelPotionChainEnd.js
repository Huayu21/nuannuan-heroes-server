import { Tag } from "./Tag.js";

// (the end notice of the level potion's apply chain; the body is sent as is)
export class LevelPotionChainEnd extends Tag {
    static GUID = "198C6F611F023524B1326CEAEF1A3B09";
    static UNKNOWN_BODY = Buffer.from("010101", "hex");

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, this.UNKNOWN_BODY);
    }
}
