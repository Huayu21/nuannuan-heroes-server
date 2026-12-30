import { Tag } from "./Tag.js";

// (a search found nothing: the names as asked)
export class CharNotFound extends Tag {
    static GUID = "6696943C1CB132708E56C1003F0BE936";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {string[]} names @returns {Buffer} the frame bytes */
    static serial(tag, names) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(names.length + 1),
            ...names.map(name => this._str(name)),
        ]));
    }
}
