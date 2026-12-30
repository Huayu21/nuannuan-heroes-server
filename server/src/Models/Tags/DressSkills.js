import { Tag } from "./Tag.js";
/** @import { DressSkillTable } from "../../Repos/Db3/Tables/DressSkillTable.js" */

// (every dress skill, each unlocked, with the chars it was assigned to in grant order)
export class DressSkills extends Tag {
    static GUID = "6217AB1B4BA43DB5B99136CC75A793E0";
    static PRESENT = 1;
    static UNLOCKED = 1;

    /**
     * @param {number} tag the packet's wire code
     * @param {DressSkillTable[]} catalog by sort order
     * @param {Map<number, bigint[]>} owners catalog id -> the chars that granted it
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, catalog, owners) {
        const rows = catalog.toSorted((a, b) => a.sort_order - b.sort_order);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(rows.length + 1),
            ...rows.flatMap(row => {
                const granted = owners.get(row.dress_skill_id) ?? [];
                return [
                    this._u8(this.PRESENT),
                    this._u32(row.dress_skill_id),
                    this._u8(this.UNLOCKED),
                    this._cp(granted.length + 1),
                    ...granted.map(owner => this._u64(owner)),
                ];
            }),
        ]));
    }
}
