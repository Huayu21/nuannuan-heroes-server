import { Tag } from "./Tag.js";

// (the quick slot refresh in town: only the shortcuts bound to a character, "<skill>@<characterId>")
export class QuickSlotRefresh extends Tag {
    static GUID = "B5FAED42CEDF3D78BD757F84FA0050A9";
    static PRESENT = 1;
    static EMPTY_LIST = 1;
    static BOUND_MARK = "@";
    static BOUND_COUNT = 1;
    static USED_COUNT = 0;
    static NOT_STACKABLE = 0;
    static NO_MAX_COUNT = 2147483647;

    /** @param {number} tag the packet's wire code @param {Record<string, string>} bar slot no -> shortcut, "" = empty @returns {Buffer} the frame bytes */
    static serial(tag, bar) {
        const bound = Object.entries(bar).filter(([, shortcut]) => shortcut.includes(this.BOUND_MARK));
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(this.PRESENT),
            this._cp(bound.length + 1),
            ...bound.flatMap(([slot, shortcut]) => [
                this._u32(Number(slot)),
                this._u8(this.PRESENT),
                this._str(shortcut),
                this._u32(this.BOUND_COUNT),
                this._u32(this.USED_COUNT),
                this._u32(this.NOT_STACKABLE),
                this._u32(this.NO_MAX_COUNT),
                this._cp(this.EMPTY_LIST),
                this._cp(this.EMPTY_LIST),
            ]),
        ]));
    }
}
