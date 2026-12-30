import { Tag } from "./Tag.js";
import { CharStats } from "./CharStats.js";

// (what the status effects add on the stats, non-zero ones only, in the stats order)
export class StatBonuses extends Tag {
    static GUID = "7A1DE2DE0A193C6D817D51999C157A75";
    static PRESENT = 1;
    static NO_BONUS = Object.freeze({});

    /** @param {number} tag the packet's wire code @param {Record<string, number>} bonus by stat @returns {Buffer} the frame bytes */
    static serial(tag, bonus) {
        const stats = CharStats.STAT_ORDER.filter(stat => (bonus[stat] ?? 0) !== 0);
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._statList(stats.map(stat => [stat, bonus[stat]])),
        ]));
    }
}
