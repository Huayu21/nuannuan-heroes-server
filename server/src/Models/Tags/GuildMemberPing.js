import { Tag } from "./Tag.js";

// (a guild member came online or went offline: the members see "<name> is online / offline")
export class GuildMemberPing extends Tag {
    static GUID = "36BED24E726E3725B5FADC7AC612AE16";
    static PRESENT = 1;
    static ONLINE = 1;
    static OFFLINE = 0;

    /** @param {number} tag the packet's wire code @param {string} charName @param {boolean} isOnline @returns {Buffer} the frame bytes */
    static serial(tag, charName, isOnline) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._str(charName), this._u8(isOnline ? this.ONLINE : this.OFFLINE)]));
    }
}
