import { Tag } from "./Tag.js";
/** @import { FriendTable } from "../../Repos/Char/Tables/FriendTable.js" */
/** @import { FriendInviteTable } from "../../Repos/Char/Tables/FriendInviteTable.js" */

// what the friend packets write alike: a friend's record (offline, the repo knows no session) and the invite list
export class FriendTag extends Tag {
    static PRESENT = 1;
    static OFFLINE = 0;
    static LOCATION_KEY = "";
    static LOCATION_KIND = 3;

    /** @param {FriendTable | FriendInviteTable} friend @returns {Buffer[]} */
    static _char(friend) {
        return [
            this._u8(this.PRESENT),
            this._u32(friend.user_id),
            this._u64(friend.friend_char_id),
            this._str(friend.char_name),
            this._familyName(friend.family_name),
            this._familyId(friend.family_id),
            this._u32(friend.char_level),
            this._u64(friend.last_logout_at === null ? 0n : friend.last_logout_at / 1000n),
            this._u8(this.OFFLINE),
            this._str(this.LOCATION_KEY),
            this._u32(this.LOCATION_KIND),
        ];
    }

    /** @param {number} tag the packet's wire code @param {FriendInviteTable[]} invites oldest first @returns {Buffer} the frame bytes */
    static serial(tag, invites) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(invites.length + 1),
            ...invites.flatMap(invite => [
                this._u64(invite.friend_char_id),
                this._u8(this.PRESENT),
                ...this._char(invite),
                this._str(invite.invite_message),
                this._u32(Number(invite.invited_at / 1000n)),
            ]),
        ]));
    }
}
