import { GuildMemberTag } from "./GuildMemberTag.js";
/** @import { GuildMemberView } from "../Guild/GuildMemberView.js" */

// (guild members whose state changed)
export class GuildMemberUpdate extends GuildMemberTag {
    static GUID = "48EF7EBA83DF3267B1FD9C96B747E2E0";
    static UNKNOWN_SLOT_TRAILING = 2;
    static GUILD_JOIN_UNKNOWN_SLOT_TRAILING = 4;
    static GP_AWARD_UNKNOWN_SLOT_TRAILING = 4;

    /** @param {number} tag the packet's wire code @param {GuildMemberView[]} members @returns {Buffer} the frame bytes */
    static serial(tag, members) {
        return this._serialOf(tag, members, this.UNKNOWN_SLOT_TRAILING);
    }

    /** the member's own record after a guild join's connect @param {number} tag @param {GuildMemberView[]} members @returns {Buffer} */
    static serialGuildJoin(tag, members) {
        return this._serialOf(tag, members, this.GUILD_JOIN_UNKNOWN_SLOT_TRAILING);
    }

    /** the member's own record after its GP grew @param {number} tag @param {GuildMemberView[]} members @returns {Buffer} */
    static serialGpAwarded(tag, members) {
        return this._serialOf(tag, members, this.GP_AWARD_UNKNOWN_SLOT_TRAILING);
    }

    static _serialOf(tag, members, unknownSlotTrailing) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(members.length + 1),
            ...members.flatMap(member => [this._u8(this.PRESENT), this._u8(this.PRESENT), this._memberRecord(member), this._u32(unknownSlotTrailing)]),
        ]));
    }
}
