import { Tag } from "./Tag.js";

export class SkillEnhances extends Tag {
    static GUID = "2CAC1A6E13E63A95B79D8A1EAFB42755";
    static PRESENT = 1;
    static UNKNOWN_U64 = 0n;

    static HELD_UNKNOWN_U64 = 0x0000000C00000000n;

    /**
     * [01][lst([str skill key][01][u32 enhance group][u32 enhance key][01][u64 0])]
     * @param {number} tag the packet's wire code
     * @param {{ skillKey: string, enhanceGroup: number, enhanceKey: number }[]} enhances
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, enhances) {
        return this._frame(tag, this._body(enhances, this.UNKNOWN_U64));
    }

    /**
     * @param {number} tag the packet's wire code
     * @param {{ skillKey: string, enhanceGroup: number, enhanceKey: number }[]} enhances
     * @returns {Buffer} the frame bytes
     */
    static serialHeld(tag, enhances) {
        return this._frame(tag, this._body(enhances, this.HELD_UNKNOWN_U64));
    }

    static _body(enhances, unknownU64) {
        return Buffer.concat([
            this._u8(this.PRESENT),
            this._cp(enhances.length + 1),
            ...enhances.flatMap(({ skillKey, enhanceGroup, enhanceKey }) => [
                this._str(skillKey),
                this._u8(this.PRESENT), this._u32(enhanceGroup), this._u32(enhanceKey),
                this._u8(this.PRESENT), this._u64(unknownU64),
            ]),
        ]);
    }
}
