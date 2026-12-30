import { Tag } from "./Tag.js";

// (the pets of the day of the farming dungeon)
export class DungeonPets extends Tag {
    static GUID = "CC92CDE78ACC323DA4911980FCA2C223";
    static PRESENT = 1;
    static ENABLED = 1;
    static PET_IDS = Object.freeze([1058, 1078, 1079, 1080]);

    /** @param {number} tag the packet's wire code @returns {Buffer} the frame bytes */
    static serial(tag) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._u8(this.ENABLED),
            this._cp(this.PET_IDS.length + 1),
            ...this.PET_IDS.map(petId => this._u32(petId)),
        ]));
    }
}
