import { CharStatsModel } from "../Char/CharStatsModel.js";
import { Tag } from "./Tag.js";

export class CharStats extends Tag {
    static GUID = "FFA739F458F23C6D9FFCBFEF352EBE80";
    static PRESENT = 1;
    static STAT_ORDER = [
        "ATK", "MATK", "DEF", "STR", "DEX", "INT", "WILL", "LUCK", "HP", "STAMINA", "HEAVY_LOAD", "LOAD_PENALTY", "MEDIUM_LOAD", "TOTAL_LOAD",
        "ATK_Speed", "ATK_Absolute", "Critical", "CritFactor", "Res_Critical", "Balance", "PVP_ATK", "PVP_MATK", "PVP_DEF", "TOWN_SPEED",
        "SKILL_RANK_SUM", "ATK_LimitOver", "DamageReflect", "ResistHitMotion", "Immunity", "QUEST_ATK_LIMITOVER", "QUEST_ATK_ABSOLUTE", "ORDER",
    ];
    // stats the formula does not compute
    static NOT_COMPUTED = { HEAVY_LOAD: 89522, LOAD_PENALTY: 0, MEDIUM_LOAD: 74602, TOTAL_LOAD: 0, ResistHitMotion: 0, QUEST_ATK_LIMITOVER: 0, QUEST_ATK_ABSOLUTE: 0, ORDER: 0 };

    /**
     * @param {number} tag the packet's wire code
     * @param {{ total: Record<string, number>, preBonus: Record<string, number>, base: Record<string, number> }} stats
     * @returns {Buffer} the frame bytes
     */
    static serial(tag, { total, preBonus, base }) {
        const valueOf = (sheet, stat) => (stat === "QUEST_ATK_LIMITOVER" ? (sheet.ATK_LimitOver ?? 0) : (sheet[stat] ?? this.NOT_COMPUTED[stat]));
        return this._frame(tag, Buffer.concat([
            this._u8(this.PRESENT),
            this._statList(this.STAT_ORDER.map(stat => [stat, valueOf(total, stat)])),
            this._statList(this.STAT_ORDER.map(stat => [stat, valueOf(preBonus, stat)])),
            this._statList(Object.entries(base)),
        ]));
    }

    static Model = CharStatsModel;
}
