import { Tag } from "./Tag.js";

// (the channels of a PvP mode, each "<members>/<room size>"; the two strings echo the query, the client shows the list only on the
// tab of the key)
export class PvpChannelList extends Tag {
    static GUID = "8FAF0DE68EDE3C348E3247142865A21B";
    static PRESENT = 1;

    /**
     * @param {number} tag the packet's wire code
     * @param {string} pvpMode
     * @param {string} key
     * @param {number[]} memberCounts one per channel, the index is the channel id
     * @param {number} maxSize
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, pvpMode, key, memberCounts, maxSize) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(memberCounts.length + 1),
            ...memberCounts.flatMap((members, channelId) => [
                this._u8(this.PRESENT),
                this._str(`${members}/${maxSize}`),
                this._u32(channelId),
            ]),
            this._str(pvpMode),
            this._str(key),
        ]));
    }
}
