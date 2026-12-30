import { Tag } from "./Tag.js";

// (the answer of an object request to the requester)
export class ObjectAck extends Tag {
    static GUID = "BA45A1F650EB3121A75310283AABDD3C";
    static PRESENT = 1;
    static RESULT = Object.freeze({ FAILED: 0, OK: 1 });

    /** @param {number} tag the packet's wire code @param {number} op the request's op @param {number} result RESULT @returns {Buffer} the frame bytes */
    static serial(tag, op, result) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u8(op), this._u8(result)]));
    }
}
