import { Tag } from "./Tag.js";

// (the guild house upgrade state)
export class GuildHouseUpgradeState extends Tag {
    static GUID = "27A21AEE47213E65AD138663BC2045BF";
    static PRESENT = 1;
    static UNKNOWN1 = 0n;
    static UNKNOWN2 = 0n;
    static UNKNOWN3 = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u64(this.UNKNOWN1), this._u64(this.UNKNOWN2), this._u32(this.UNKNOWN3)]));
    }
}
