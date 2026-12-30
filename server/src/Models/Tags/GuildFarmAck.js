import { Tag } from "./Tag.js";

// (a guild farm plot interaction done)
export class GuildFarmAck extends Tag {
    static GUID = "5B6D6507F900371FA37CF690181DEE03";
    static PRESENT = 1;
    static ACK = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u8(this.ACK)]));
    }
}
