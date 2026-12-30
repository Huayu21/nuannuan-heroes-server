import { Tag } from "./Tag.js";

// (a village emote text, sent verbatim)
export class EmotionText extends Tag {
    static GUID = "635D9F8941A63938BA096D34DDC76CA0";
    static PRESENT = Buffer.from([1]);

    /** @param {number} tag the packet's wire code @param {string} actorName @param {string} text @returns {Buffer} the frame bytes */
    static serial(tag, actorName, text) {
        return this._frame(tag, Buffer.concat([this.PRESENT, this._str(actorName), this._str(text)]));
    }
}
