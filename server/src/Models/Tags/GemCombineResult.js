import { Tag } from "./Tag.js";

// (a bracelet gem combined, changed or rolled back: the socket's stats before and after)
export class GemCombineResult extends Tag {
    static GUID = "4895D7AC180E3068B36C084D1337C7F2";
    static PRESENT = 1;
    static COMBINED = 0;
    static CHANGED = 1;
    static ROLLED_BACK = 2;
    static TEXT = Object.freeze({ 0: "CombinationSuccess", 1: "ChangingSuccess", 2: "ChangingSuccess_Rollback" });
    static NO_GEM = 0xFFFFFFFFFFFFFFFFn;
    // an empty stat list is the single byte 00, a filled one cp(n + 1)
    static EMPTY_STAT_LIST = 0;
    // the order the lists name the stats in
    static STAT_ORDER = Object.freeze(["HP", "ATK", "DEF", "MATK"]);

    /**
     * [01][u64 bracelet uid][u64 gem uid, all ones on a rollback][u32 kind][str text][stat list before][stat list after]
     * @param {number} tag the packet's wire code @param {bigint} braceletUid @param {bigint} gemUid @param {number} kind COMBINED / CHANGED / ROLLED_BACK
     * @param {{ stat: string, amount: number }[]} statsBefore @param {{ stat: string, amount: number }[]} statsAfter
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, braceletUid, gemUid, kind, statsBefore, statsAfter) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT), this._u64(braceletUid), this._u64(gemUid), this._u32(kind), this._str(this.TEXT[kind]),
            this._gemStatList(statsBefore), this._gemStatList(statsAfter),
        ]));
    }

    static _gemStatList(stats) {
        const ordered = this.STAT_ORDER.map(stat => stats.find(entry => entry.stat === stat)).filter(entry => entry !== undefined);
        if (ordered.length === 0) return this._u8(this.EMPTY_STAT_LIST);
        return Buffer.concat([this._cp(ordered.length + 1), ...ordered.flatMap(({ stat, amount }) => [this._str(stat), this._u32(amount)])]);
    }
}
