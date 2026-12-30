import { Tag } from "./Tag.js";

// (the userDS login is taken: ClientTunnel EstablishAck)
export class UserDsEstablished extends Tag {
    static GUID = "0FD057B156E438A99363E07C68E8C74D";
    static PRESENT = 1;
    static ESTABLISHED = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u8(this.ESTABLISHED)]));
    }
}
