import { Tag } from "./Tag.js";

// (the client version matches)
export class ClientVersion extends Tag {
    static GUID = "7A00347F42663239A01AA1DB37D32FC0";
    static PRESENT = 1;
    static MATCH = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u8(this.MATCH)]));
    }
}
