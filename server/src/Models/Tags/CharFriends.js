import { FriendTag } from "./FriendTag.js";
/** @import { FriendTable } from "../../Repos/Char/Tables/FriendTable.js" */

// (the char's friends with their records, then its friend options)
export class CharFriends extends FriendTag {
    static GUID = "62C3531232CD32DB8F99347CED72DD37";
    // a char that never uploaded them
    static DEFAULT_OPTION = Object.freeze({ notify_to_friends: 1, notify_to_player: 1, do_not_disturb: 0 });

    /**
     * @param {number} tag the packet's wire code
     * @param {FriendTable[]} friends by friend id
     * @param {{ notify_to_friends: number, notify_to_player: number, do_not_disturb: number } | null} option null = never uploaded
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, friends, option) {
        const { notify_to_friends: toFriends, notify_to_player: toPlayer, do_not_disturb: doNotDisturb } = option ?? this.DEFAULT_OPTION;
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(friends.length + 1),
            ...friends.flatMap(friend => [
                this._u64(friend.friend_char_id),
                this._u8(this.PRESENT),
                ...this._char(friend),
                this._u64(BigInt(friend.friend_value ?? 0)),
                this._u32(Number(friend.friend_value_2 ?? 0)),
                this._str(friend.memo ?? ""),
            ]),
            this._u8(this.PRESENT),
            this._u8(toFriends),
            this._u8(toPlayer),
            this._u8(doNotDisturb),
        ]));
    }
}
