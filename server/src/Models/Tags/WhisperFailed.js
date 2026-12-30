import { Tag } from "./Tag.js";

export class WhisperFailed extends Tag {
    static GUID = "DB4D4A067C983D49AC2AE4E9F3F5C983";
    static PRESENT = 1;
    static REASON = Object.freeze({ LOGICAL_ERROR: 1, NOT_ONLINE: 2, NO_SUCH_CHAR: 3 });

    /** @param {number} tag the packet's wire code @param {string | null} receiverName @param {number} reason @returns {Buffer} the frame bytes */
    static serial(tag, receiverName, reason) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._str(receiverName),
            this._u32(reason),
        ]));
    }
}
