import { Tag } from "./Tag.js";

// (the leader hears how its invitation was answered: turned down, or accepted)
export class InviteRejected extends Tag {
    static GUID = "759129F0A64C3439819B77381FCCEFE9";
    static PRESENT = 1;
    static REJECTED = 5;
    static ACCEPTED = 15;

    /** @param {number} tag the packet's wire code @param {string} charName who turned it down @returns {Buffer} the frame bytes */
    static serial(tag, charName) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._str(charName), this._u32(this.REJECTED)]));
    }

    /** @param {number} tag the packet's wire code @param {string} charName who accepted it @returns {Buffer} the frame bytes */
    static serialAccepted(tag, charName) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._str(charName), this._u32(this.ACCEPTED)]));
    }
}
