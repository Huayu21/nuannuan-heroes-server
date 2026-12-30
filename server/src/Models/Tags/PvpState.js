import { Tag } from "./Tag.js";

// (the state of a mode a dialog asked about: its open byte drives the dialog's register button)
export class PvpState extends Tag {
    static GUID = "E1FA2C86793B31CCA2B008C3F19D00C3";
    static PRESENT = 1;

    /**
     * @param {number} tag the packet's wire code
     * @param {string} modeKey the key the dialog asked
     * @param {boolean} isOpen
     * @param {number} winnerRewardId
     * @param {number} loserRewardId
     * @param {string} rewardItem
     * @param {number} winCount
     * @param {number} loseCount
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, modeKey, isOpen, winnerRewardId, loserRewardId, rewardItem, winCount, loseCount) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._str(modeKey),
            this._u8(isOpen ? 1 : 0),
            this._u32(winnerRewardId),
            this._u32(loserRewardId),
            this._str(rewardItem),
            this._u32(winCount),
            this._u32(loseCount),
        ]));
    }
}
