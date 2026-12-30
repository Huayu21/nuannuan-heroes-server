import { Tag } from "./Tag.js";

// (the stat ranges of the combine parts: a part at its first row, its stats in row order)
export class CombineParts extends Tag {
    static GUID = "50CFD4EFC17C38AFA1C52FB8266FBDDD";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {{ item_class_key: string, stat_key: string, stat_min: number, stat_max: number, sort_order: number }[]} rows @returns {Buffer} the frame bytes */
    static serial(tag, rows) {
        const parts = [...Map.groupBy(rows.toSorted((a, b) => a.sort_order - b.sort_order), row => row.item_class_key)];
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(parts.length + 1),
            ...parts.flatMap(([itemClass, stats]) => [
                this._str(itemClass),
                this._u8(this.PRESENT),
                this._str(itemClass),
                this._cp(stats.length + 1),
                ...stats.flatMap(stat => [this._str(stat.stat_key), this._u8(this.PRESENT), this._u32(stat.stat_min), this._u32(stat.stat_max)]),
            ]),
        ]));
    }
}
