import { Tag } from "./Tag.js";

// (the quest ranking rows: the request's values, no ranked rows, the char's own row unranked)
export class RankingRows extends Tag {
    static GUID = "40C7404DECEF3A9284387949D3967D3A";
    static PRESENT = 1;
    static UNKNOWN_C = 30;
    static NO_ROWS = 1;
    static UNKNOWN_SELF_1 = 0;
    static UNKNOWN_SELF_5 = 1;
    static UNRANKED = -1;
    static UNKNOWN_SELF_10 = 0n;

    /** @param {number} tag the packet's wire code @param {number} unknownA @param {number} category @param {string | null} serverName @returns {Buffer} the frame bytes */
    static serial(tag, unknownA, category, serverName) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u32(unknownA),
            this._u32(category),
            this._str(serverName),
            this._u32(this.UNKNOWN_C),
            this._cp(this.NO_ROWS),
            this._u8(this.PRESENT),
            this._u32(this.UNKNOWN_SELF_1),
            this._u8(this.UNKNOWN_SELF_5),
            this._i32(this.UNRANKED),
            this._u64(this.UNKNOWN_SELF_10),
        ]));
    }
}
