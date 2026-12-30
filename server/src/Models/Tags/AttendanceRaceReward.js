import { Tag } from "./Tag.js";

// (the reward of the race cell just claimed: the item key and count of the account mail that carries it)
export class AttendanceRaceReward extends Tag {
    static GUID = "1C051626974C3832BEF051476D317A1A";
    static PRESENT = 1;
    static REWARD_PRESENT = 1;

    /**
     * @param {number} tag the packet's wire code
     * @param {{ reward_item_key: string, reward_count: number }} reward the cell's AttendanceRaceReward row
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, reward) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(this.REWARD_PRESENT),
            this._str(reward.reward_item_key),
            this._u32(reward.reward_count),
        ]));
    }
}
