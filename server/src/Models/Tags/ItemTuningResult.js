import { Tag } from "./Tag.js";

// (an item tuning's outcome per tuned line: every try a basic success)
export class ItemTuningResult extends Tag {
    static GUID = "494381BA797D3E2087B72D662C509F79";
    static PRESENT = 1;
    static SUCCESS = 0;

    /**
     * [01][u64 session uid][u32 0][lst(u32 tuning id, 01, lst(u32, u32))] — each tuned line with one (count, count) pair
     * @param {number} tag the packet's wire code @param {bigint} sessionUid @param {{ tuningId: number, count: number }[]} outcomes
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, sessionUid, outcomes) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT), this._u64(sessionUid), this._u32(this.SUCCESS), this._cp(outcomes.length + 1),
            ...outcomes.flatMap(({ tuningId, count }) => [this._u32(tuningId), this._u8(this.PRESENT), this._cp([count].length + 1), this._u32(count), this._u32(count)]),
        ]));
    }
}
