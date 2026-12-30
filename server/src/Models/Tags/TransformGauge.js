import { Tag } from "./Tag.js";

// (the char's transform gauge, kept full: three transforms of 100 each)
export class TransformGauge extends Tag {
    static GUID = "752A2B2733FC30C5804BDAD62BDD7AE0";
    static PRESENT = 1;
    static FULL_GAUGE = 300;
    static NO_NEXT_QUERY = 0xFFFFFFFFFFFFFFFFn;

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(this.FULL_GAUGE), this._u64(this.NO_NEXT_QUERY)]));
    }
}
