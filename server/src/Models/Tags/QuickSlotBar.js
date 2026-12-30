import { Tag } from "./Tag.js";

// (the whole quick slot bar of the set in use)
export class QuickSlotBar extends Tag {
    static GUID = "5A1C370565003787A020DBDA2EFFBEC7";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {Record<string, string>} bar slot no -> shortcut, "" = empty @returns {Buffer} the frame bytes */
    static serial(tag, bar) {
        const slots = Object.entries(bar);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(this.PRESENT),
            this._cp(slots.length + 1),
            ...slots.flatMap(([slot, shortcut]) => [this._i32(Number(slot)), this._str(shortcut)]),
        ]));
    }
}
