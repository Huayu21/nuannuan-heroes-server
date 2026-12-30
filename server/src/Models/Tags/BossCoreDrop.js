import { Tag } from "./Tag.js";

// (the boss core drop order: the same target and core for every quest)
export class BossCoreDrop extends Tag {
    static GUID = "142ED20892923121ADFA89C4FE0CA430";
    static PRESENT = 1;
    static TARGET = "16684/Target";
    static CORE_TYPE = 3;
    static OWNER_CL_TAG = 0;
    static NO_VALUES = 1;
    static SPAWN_NOW = 0;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._str(this.TARGET),
            this._cp(2),
            this._u8(this.PRESENT),
            this._str(this.TARGET),
            this._u32(this.CORE_TYPE),
            this._u32(this.OWNER_CL_TAG),
            this._cp(this.NO_VALUES),
            this._u32(this.SPAWN_NOW),
        ]));
    }
}
