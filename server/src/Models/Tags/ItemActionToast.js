import { Tag } from "./Tag.js";

export class ItemActionToast extends Tag {
    static GUID = "72943A018E2D38A0A266C2817524AA72";
    static PRESENT = 1;
    static SUCCESS = "GameUI_Heroes_Success";
    static NO_VALUES = 1;

    /** [01][01][str key][cp 1] @param {number} tag the packet's wire code @param {string} key the result's UI key @returns {Buffer} the frame bytes */
    static serial(tag, key) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(this.PRESENT),
            this._str(key),
            this._cp(this.NO_VALUES),
        ]));
    }
}
