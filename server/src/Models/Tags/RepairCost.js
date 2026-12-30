import { Tag } from "./Tag.js";

// (the price of repairing the worn equipment, asked between two fights)
export class RepairCost extends Tag {
    static GUID = "ED9F0DA8D3D53F8399FDE968357C9EB8";
    static PRESENT = 1;

    /** @param {number} tag the packet's wire code @param {number} price gold @returns {Buffer} the frame bytes */
    static serial(tag, price) {
        return this._frame(tag, Buffer.concat([this._u8(this.PRESENT), this._u32(price)]));
    }
}
