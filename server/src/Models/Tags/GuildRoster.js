import { GuildMemberTag } from "./GuildMemberTag.js";
/** @import { GuildMemberView } from "../Guild/GuildMemberView.js" */

// (the guild's members at world enter)
export class GuildRoster extends GuildMemberTag {
    static GUID = "221F62B6190637C5BF8ECC983509592E";

    /** @param {number} tag the packet's wire code @param {GuildMemberView[]} members @returns {Buffer} the frame bytes */
    static serial(tag, members) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(members.length + 1),
            ...members.flatMap(member => [this._u8(this.PRESENT), this._memberRecord(member)]),
        ]));
    }
}
