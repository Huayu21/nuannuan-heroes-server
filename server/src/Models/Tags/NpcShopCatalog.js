import { Tag } from "./Tag.js";

// (an NPC shop's purchase restrictions: per restricted entry, the purchases left this period)
export class NpcShopCatalog extends Tag {
    static GUID = "34C867D00CBD355FBE7AB169A8B9B29D";
    static PRESENT = 1;
    static UNNAMED_ENTRY_WORD = 0xFFFFFFFFFFFFFFFFn;

    /**
     * [01][str shopKey][cp n+1] n x [u16 entry order][01][u32 purchases left][u64]
     * @param {number} tag the packet's wire code
     * @param {string} shopKey
     * @param {{ order: number, purchasesLeft: number }[]} entries
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, shopKey, entries) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._str(shopKey),
            this._cp(entries.length + 1),
            ...entries.flatMap(entry => [this._u16(entry.order), this._u8(this.PRESENT), this._u32(entry.purchasesLeft), this._u64(this.UNNAMED_ENTRY_WORD)]),
        ]));
    }
}
