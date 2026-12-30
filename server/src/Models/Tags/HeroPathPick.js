import { Tag } from "./Tag.js";

// (the new char's pick of the main story or the hero path)
export class HeroPathPick extends Tag {
    static GUID = "60D4BE1EA43930719F0EC8609EFBAF75";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT)]));
    }
}
