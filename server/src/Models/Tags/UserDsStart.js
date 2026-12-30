import { Tag } from "./Tag.js";

// (the leader's client starts its own game server: the relay it dials, the id it will own on the coordination service)
export class UserDsStart extends Tag {
    static GUID = "A57A880B0C963BBD98983240E7E86C50";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {string} host @param {number} port @param {bigint} entityId @returns {Buffer} the frame bytes */
    static serial(tag, host, port, entityId) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._str(host), this._u32(port), this._u64(entityId)]));
    }
}
