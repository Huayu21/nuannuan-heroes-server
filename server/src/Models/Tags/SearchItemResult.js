import { Tag } from "./Tag.js";

export class SearchItemResult extends Tag {
    static GUID = "01AFDB3C5EC83DFC8EC69552B051FAEF";
    static TAIL_ZEROS = 14;
    static EMPTY_LIST = 1;
    static EMPTY_PAGE_TAIL = 0;
    static PRESENT = 1;
    static ROWS_FOUND = 0;
    static WIRE_COLOURS = 6;

    /**
     * the trade board category page with rows: [01][cp n+1] n x ROW [u32 page][u32 0 rows found], ROW = [01][str item class]
     * [str sub key][u32 required level][u32 listing count][u64 lowest unit price][u32 rarity][6 x u32 colours]
     * @param {number} tag the packet's wire code
     * @param {{ itemClass: string, subKey: string, requiredLevel: number, listingCount: number, minPrice: number, rarity: number, colours: number[] }[]} rows
     * @param {number} pageEcho the asked page, echoed @returns {Buffer} the frame bytes
     */
    static serialPage(tag, rows, pageEcho) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(rows.length + 1),
            ...rows.flatMap(row => {
                if (row.colours.length !== this.WIRE_COLOURS) throw new RangeError(`${this.name}: ${row.itemClass} has ${row.colours.length} colours`);
                return [
                    this._u8(this.PRESENT),
                    this._str(row.itemClass),
                    this._str(row.subKey),
                    this._u32(row.requiredLevel),
                    this._u32(row.listingCount),
                    this._u64(BigInt(row.minPrice)),
                    this._u32(row.rarity),
                    ...row.colours.map(colour => this._u32(colour >>> 0)),
                ];
            }),
            this._u32(pageEcho),
            this._u32(this.ROWS_FOUND),
        ]));
    }

    /**
     * the trade board category page without rows: [01][cp 1][u32 page][u32 0]
     * @param {number} tag the packet's wire code @param {number} pageEcho the asked page, echoed @returns {Buffer} the frame bytes
     */
    static serialEmptyPage(tag, pageEcho) {
        return this._frame(tag, Buffer.concat([this._u8(1), this._cp(this.EMPTY_LIST), this._u32(pageEcho), this._u32(this.EMPTY_PAGE_TAIL)]));
    }

    /**
     * @param {number} tag the packet's wire code
     * @param {{ code: string, head: string, coloursHex: string }[]} dyes one held dye code with its entry head and palette colours
     * @param {number} actionSeq the request's action sequence, echoed
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, dyes, actionSeq) {
        return this._frame(tag, Buffer.concat([
            this._u8(1),
            this._cp(dyes.length + 1),
            ...dyes.flatMap(dye => [
                this._u8(1),
                this._str(dye.code),
                Buffer.from(dye.head + dye.coloursHex, "hex"),
            ]),
            Buffer.alloc(this.TAIL_ZEROS),
            this._u32le(actionSeq),
            this._u8(0),
        ]));
    }

    /** @param {number} value @returns {Buffer} little-endian, the tail's echo form */
    static _u32le(value) {
        const bytes = Buffer.alloc(4);
        bytes.writeUInt32LE(this._whole(value, 0, 0xFFFFFFFF));
        return bytes;
    }
}
