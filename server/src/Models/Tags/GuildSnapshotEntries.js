import { Tag } from "./Tag.js";

// (the guild snapshot's entry list)
export class GuildSnapshotEntries extends Tag {
    static GUID = "8039B0F852DC34D9885DA18E9A251BEB";
    static PRESENT = 1;
    static NO_ENTRIES = Object.freeze([]);
    static UNKNOWN_6 = 0xFFFFFFFF;

    /**
     * @param {number} tag the packet's wire code
     * @param {{ unknown2: number, unknown3: string | null, unknown4: string | null, unknown5: bigint }[]} entries
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, entries) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(entries.length + 1),
            ...entries.flatMap(entry => [
                this._u8(this.PRESENT),
                this._u32(entry.unknown2),
                this._str(entry.unknown3),
                this._str(entry.unknown4),
                this._u64(entry.unknown5),
                this._u32(this.UNKNOWN_6),
            ]),
        ]));
    }
}
