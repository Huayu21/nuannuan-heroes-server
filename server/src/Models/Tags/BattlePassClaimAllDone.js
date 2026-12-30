import { Tag } from "./Tag.js";

// (the end of a battle pass claim of every reward: its route, then presence alone)
export class BattlePassClaimAllDone extends Tag {
    static GUID = "595C22D511253F30BCD4C979FA1D14A1";
    static ROUTE = Buffer.from(this.GUID, "hex");
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this.ROUTE, this._u8(this.PRESENT)]));
    }
}
