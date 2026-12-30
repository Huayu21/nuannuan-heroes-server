import { Tag } from "./Tag.js";

export class RandomDyeResult extends Tag {
    static GUID = "5B593D934D273BDB9BACC1DDFAB973F7";
    static PRESENT = 1;
    static ZERO_WORDS = 3;
    static COLOUR_WORDS = 3;
    static NO_COLOUR = Object.freeze([0, 0, 0]);
    static TAIL_ZEROS = 14;

    /**
     * @param {number} tag the packet's wire code
     * @param {number} seq the roll's sequence byte (07 on the first roll, 08 on its retries)
     * @param {string} itemKey the rolled item's key
     * @param {([number, number, number] | null)[]} colours one RGB colour for each of the item's first three parts (0..255 per component), null = the part takes no dye
     * @param {number} charges the dye's charges left after the roll
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, seq, itemKey, colours, charges) {
        if (colours.length > this.COLOUR_WORDS) throw new Error(`random dye result: ${colours.length} colours`);
        const words = Array.from({ length: this.COLOUR_WORDS }, (none, part) => colours[part] ?? this.NO_COLOUR);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            ...Array.from({ length: this.ZERO_WORDS }, () => this._u8(0)),
            this._u8(seq),
            this._str(itemKey),
            this._u8(0),
            ...words.flatMap(([r, g, b]) => [this._u8(r), this._u8(g), this._u8(b), this._u8(0)]),
            Buffer.alloc(this.TAIL_ZEROS),
            this._u8(charges),
        ]));
    }
}
