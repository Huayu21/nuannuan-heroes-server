import { armorMaps, computeCharacterStats } from "./StatFormula.js";
import { statRankScore, usesMagicAttack } from "../Rules/StatRules.js";
/** @import { ActiveEffectTable } from "../../Repos/Char/Tables/ActiveEffectTable.js" */
/** @import { CharLevelTable } from "../../Repos/Char/Tables/CharLevelTable.js" */
/** @import { QuestClearTable } from "../../Repos/Char/Tables/QuestClearTable.js" */
/** @import { WornItemTable } from "../../Repos/Item/Tables/WornItemTable.js" */
/** @import { CharsHasSkillsTable } from "../../Repos/Char/Tables/CharsHasSkillsTable.js" */
/** @import { CharsHasTitlesTable } from "../../Repos/Char/Tables/CharsHasTitlesTable.js" */
/** @import { CfgLevelStatsTable } from "../../Repos/Share/Tables/CfgLevelStatsTable.js" */
/** @import { StatTables } from "./StatTables.js" */

export class CharStatsModel {
    static BASE_COLUMNS = Object.freeze({ STR: "base_str", DEX: "base_dex", INT: "base_int", WILL: "base_will", LUCK: "base_luck", HP: "base_hp", STAMINA: "base_stamina" });
    static ACHIEVED_TITLE = 2;
    // base = sheet head + level base + sheet tail, in the base list order
    static BASE_SHEET_HEAD = Object.freeze({ ATK: 4400, MATK: 4400, DEF: 200 });
    static BASE_SHEET_TAIL = Object.freeze({ Critical: 33, Balance: 5 });

    /**
     * @param {StatTables} tables the db3 rows the formula reads
     * @param {CfgLevelStatsTable | null} levelStats the base stats of the char's level
     * @param {CharLevelTable} char
     * @param {WornItemTable[]} wornItems
     * @param {CharsHasSkillsTable[]} skills
     * @param {QuestClearTable[]} clears
     * @param {Set<number>} statRankExcludedTitleIds the titles that do not count in the stat ranking
     * @param {Iterable<number>} titleIds the titles whose stats apply (TitleCount.countedTitleIds)
     */
    constructor(tables, levelStats, char, wornItems, skills, clears, statRankExcludedTitleIds, titleIds) {
        this._tables = tables;
        this._statRankExcludedTitleIds = statRankExcludedTitleIds;
        this.classId = char.class_id;
        this.wornItems = wornItems;
        this._character = {
            classId: char.class_id,
            base: {
                ...CharStatsModel.BASE_SHEET_HEAD,
                ...Object.fromEntries(Object.entries(CharStatsModel.BASE_COLUMNS).map(([stat, column]) => [stat, levelStats?.[column] ?? 0])),
                ...CharStatsModel.BASE_SHEET_TAIL,
            },
            skills: Object.fromEntries(skills.filter(skill => !tables.isVocationSkill(skill.skill_key)).map(skill => [skill.skill_key, skill.skill_rank])),
            worn: wornItems.map(({ part, category, val }) => ({ part, category, item: CharStatsModel._item(val) })),
            suicideSquadClears: Object.fromEntries(clears.map(clear => [clear.quest_key, clear.clear_count])),
            titleIds: [...titleIds],
        };
    }

    /**
     * @param {ActiveEffectTable[]} effects
     * @returns {{ total: Record<string, number>, preBonus: Record<string, number>, bonus: Record<string, number>, base: Record<string, number>, mainAttack: number }}
     */
    compute(effects) {
        const { total, preBonus, bonus } = computeCharacterStats(this._tables, { ...this._character, statusEffects: effects });
        return { total, preBonus, bonus, base: this._character.base, mainAttack: usesMagicAttack(this.classId) ? total.MATK : total.ATK };
    }

    /** the armor def and hp by costume part (901) @returns {{ armorDef: Record<string, number>, armorHp: Record<string, number> }} */
    armor() {
        return armorMaps(this._tables, this._character);
    }

    /** the stat ranking score (419 / 421) @param {CharsHasTitlesTable[]} titles @returns {number} */
    statRankScore(titles) {
        const acquired = titles.filter(title => title.title_state === CharStatsModel.ACHIEVED_TITLE && !this._statRankExcludedTitleIds.has(title.title_id));
        return statRankScore(computeCharacterStats(this._tables, this._character).preBonus, this.classId, acquired.length);
    }

    // the formula's item from items.val
    static _item(val) {
        return {
            class: val.item_class_key,
            enhance: val.enhance_level === undefined ? null : { level: val.enhance_level },
            otherAttributes: val.quality === undefined ? [] : [{ name: "QUALITY", meta1: val.quality }],
            headEnchant: { slot1: val.prefix_slots?.[0], slot2: val.prefix_slots?.[1], selected: val.prefix_idx },
            tailEnchant: { slot1: val.suffix_slots?.[0], slot2: val.suffix_slots?.[1], selected: val.suffix_idx },
            spiritStone: { slot1: CharStatsModel._statOf(val.spirit_slots?.[0]), slot2: CharStatsModel._statOf(val.spirit_slots?.[1]), selected: val.spirit_idx },
            gems: { stones: (val.gem_stones ?? []).map(stone => ({ gemstoneInfoId: stone.gemstone_info_id, stats: stone.stats.map(CharStatsModel._statOf) })) },
            refine: { order: val.refine_order, ...val.refine_stats },
        };
    }

    static _statOf(line) {
        return line === undefined ? undefined : { stat: line.stat, value: line.amount };
    }
}
