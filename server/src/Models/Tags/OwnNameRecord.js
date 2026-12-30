import { Tag } from "./Tag.js";

// (the answer to a char asking about its own name: its name and fixed pairs, meaning unknown)
export class OwnNameRecord extends Tag {
    static GUID = "70F033C10F013900A840BE2FE0F2F698";
    static PRESENT = 1;
    static EMPTY_LIST = 1;
    static PAIRS = [[17, 1], [1, 1], [7, 1]];
    static FLOW_RESTART_PAIRS = [[17, 1]];

    /** @param {number} tag the packet's wire code @param {string} charName @returns {Buffer} the frame bytes */
    static serial(tag, charName) {
        return this._frame(tag, this._record(charName, this.PAIRS));
    }

    /** the record at the next flow of a battle whose flow ended: one pair @param {number} tag the packet's wire code @param {string} charName @returns {Buffer} the frame bytes */
    static serialFlowRestart(tag, charName) {
        return this._frame(tag, this._record(charName, this.FLOW_RESTART_PAIRS));
    }

    static _record(charName, pairs) {
        return Buffer.concat([
            this._u8(this.PRESENT),
            this._str(charName),
            this._cp(this.EMPTY_LIST),
            this._cp(pairs.length + 1),
            ...pairs.flatMap(([key, value]) => [this._u8(this.PRESENT), this._u32(key), this._u32(value)]),
            this._cp(this.EMPTY_LIST),
        ]);
    }
}
