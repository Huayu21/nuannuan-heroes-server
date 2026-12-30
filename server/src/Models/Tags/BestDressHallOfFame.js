import { Tag } from "./Tag.js";
/** @import { DressPointTable } from "../../Repos/Db3/Tables/DressPointTable.js" */
/** @import { DressItemTable } from "../../Repos/Char/Tables/DressItemTable.js" */

// (per class the top 20 chars by dress points; equal totals share a rank; no points = not ranked)
export class BestDressHallOfFame extends Tag {
    static GUID = "AC8AF444A19439D6BFD0D9B0E71449EF";
    static PRESENT = 1;
    static RANKERS_PER_CLASS = 20;
    static NO_PREVIOUS_RANK = -1;

    /**
     * @param {number} tag the packet's wire code
     * @param {DressItemTable[]} dressItems
     * @param {DressPointTable[]} dressPoints
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, dressItems, dressPoints) {
        const pointsOf = new Map(dressPoints.map(row => [row.item_class_key, row.dress_point]));
        const rankerById = new Map();
        for (const item of dressItems) {
            const points = pointsOf.get(item.item_class_key) ?? 0;
            if (points === 0) continue;
            const ranker = rankerById.get(item.id) ?? { id: item.id, name: item.char_name, classId: item.class_id, total: 0 };
            ranker.total += points;
            rankerById.set(item.id, ranker);
        }
        const byTotal = (a, b) => b.total - a.total || (a.id < b.id ? -1 : 1);
        const classes = Map.groupBy([...rankerById.values()].toSorted(byTotal), ranker => ranker.classId);
        const rows = [...classes.keys()].toSorted((a, b) => a - b).flatMap(classId => {
            const rankers = classes.get(classId);
            return rankers.slice(0, this.RANKERS_PER_CLASS).map(ranker => Buffer.concat([
                this._u8(this.PRESENT),
                this._u64(ranker.id),
                this._str(ranker.name),
                this._u8(classId),
                this._u32(1 + rankers.filter(other => other.total > ranker.total).length),
                this._i32(this.NO_PREVIOUS_RANK),
                this._u32(ranker.total),
                this._i32(this.NO_PREVIOUS_RANK),
            ]));
        });
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._cp(rows.length + 1), ...rows]));
    }
}
