import { Tag } from "./Tag.js";

// (the quest ranking subscribe ack: the request's category and server)
export class RankingSubscribed extends Tag {
    static GUID = "99AB3C76B8B33127A28C111BC68D1091";
    static PRESENT = 1;
    static UNKNOWN_ACK = 1;

    /** @param {number} tag the packet's wire code @param {number} category @param {string | null} serverName @returns {Buffer} the frame bytes */
    static serial(tag, category, serverName) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(category), this._str(serverName), this._u8(this.UNKNOWN_ACK)]));
    }
}
