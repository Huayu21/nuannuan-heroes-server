import { Tag } from "./Tag.js";

// (a guild supper served in the guild house: the supper item, the char who used it, the unix seconds its bath time and its overlap minimum end)
export class GuildSupperServed extends Tag {
    static GUID = "958952FC55603A4EA193C50E4B2A383A";
    static PRESENT = 1;
    static UNKNOWN_1 = 1;

    /**
     * @param {number} tag the packet's wire code @param {string} supperItemClass @param {string} charName
     * @param {number} bathTimeEndsAt unix seconds @param {number} overlapMinEndsAt unix seconds @returns {Buffer} the frame bytes
     */
    static serial(tag, supperItemClass, charName, bathTimeEndsAt, overlapMinEndsAt) {
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT), this._u8(this.UNKNOWN_1), this._str(supperItemClass), this._str(charName), this._u32(bathTimeEndsAt), this._u32(overlapMinEndsAt),
        ]));
    }
}
