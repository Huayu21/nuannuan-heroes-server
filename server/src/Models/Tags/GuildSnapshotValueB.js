import { Tag } from "./Tag.js";

// (a guild value sent with the guild state: the same value as the guild state record's unknown id)
export class GuildSnapshotValueB extends Tag {
    static GUID = "201C33C84E103A189D85072F96268CBC";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {bigint} unknownId the guild state record's unknown id @returns {Buffer} the frame bytes */
    static serial(tag, unknownId) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u64(unknownId)]));
    }
}
