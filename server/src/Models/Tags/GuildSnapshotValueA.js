import { Tag } from "./Tag.js";

// (the guild's accumulated GP, sent with the guild state)
export class GuildSnapshotValueA extends Tag {
    static GUID = "FDF7185D2BDF346C87E680A7180FB9C8";
    static PRESENT = 1;

    /** [01][u64 guildGP] @param {number} tag the packet's wire code @param {bigint} guildGP the guild's GP total @returns {Buffer} the frame bytes */
    static serial(tag, guildGP) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u64(guildGP)]));
    }
}
