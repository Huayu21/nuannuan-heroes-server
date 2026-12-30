import { Tag } from "./Tag.js";
/** @import { HeroPathProgressTable } from "../../Repos/Db3/Tables/HeroPathProgressTable.js" */

// (the answer to a path pick: the path, its weapon and the progress it starts at)
export class HeroPathPicked extends Tag {
    static GUID = "93D5136D62D63F6C8FC77DAA1E7DE4B5";
    static ROUTE = Buffer.from(this.GUID, "hex");
    static PRESENT = 1;
    static KIND = 1;
    static NO_WEAPON = -1;
    static STEP = 0;
    static PROGRESS_STEP = 0;

    /** @param {number} tag the packet's wire code @param {number} path @param {number | null} weapon none = -1 @param {HeroPathProgressTable[]} progresses @returns {Buffer} the frame bytes */
    static serial(tag, path, weapon, progresses) {
        return this._frame(tag, Buffer.concat([
            this.ROUTE,
            this._u8(this.PRESENT),
            this._u32(this.KIND),
            this._u32(path),
            this._i32(weapon ?? this.NO_WEAPON),
            this._u32(this.STEP),
            this._cp(progresses.length + 1),
            ...progresses.flatMap(progress => [this._u8(this.PRESENT), this._u32(progress.season), this._u32(progress.progress_index), this._u32(this.PROGRESS_STEP)]),
        ]));
    }
}
