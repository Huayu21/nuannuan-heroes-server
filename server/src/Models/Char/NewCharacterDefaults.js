import { NewCharacter } from "./NewCharacter.js";
import { ClassType } from "./ClassType.js";
import { CharsHasSkillsTable } from "../../Repos/Char/Tables/CharsHasSkillsTable.js";
import { CharsHasQuestsTable } from "../../Repos/Char/Tables/CharsHasQuestsTable.js";
/** @import { ClassBaseLookTable } from "../../Repos/Db3/Tables/ClassBaseLookTable.js" */
/** @import { NewCharBodyColorTable } from "../../Repos/Db3/Tables/NewCharBodyColorTable.js" */
/** @import { ClassSkillTable } from "../../Repos/Db3/Tables/ClassSkillTable.js" */
/** @import { SkillRankTable } from "../../Repos/Db3/Tables/SkillRankTable.js" */
/** @import { QuestTable } from "../../Repos/Db3/Tables/QuestTable.js" */

const BASE_PARTS = ["hair", "eyebrow", "inner"];
const BASE_LOOK_COLOR_COLUMNS = ["color1", "color2", "color3", "color4", "color5"];
const NO_BASE_LOOK_COLOR = 0;
const DEFAULT_BODY = Object.freeze({ face_shininess: 3, body_shininess: -1, beard_brightness: -1 });
const BODY_COLOR_CATEGORIES = Object.freeze(["skin", "skin_sss", "eye"]);
// a hair / eyebrow colour set: the three colours the screen picks, then -1 twice (NewCharacterPick)
const PICKED_COLOURS = 3;
const NO_COLOUR = -1;
// the three equipment set tabs every seeded char has; the first one is in use
const EQUIP_SET_NAMES = Object.freeze(["\u88dd\u5099 1", "\u88dd\u5099 2", "\u88dd\u5099 3"]);

const row = (Table, values) => Object.assign(new Table(), values);

// What a char made without the character creation screen gets from the cfg (pure): base looks, equipment sets, skills, quests.
export class NewCharacterDefaults {
    static baseLookRows({ items, costumeTypes, colors, costumes }) {
        const firstOf = (category, className) => items.find(item => item.category === category && item.class_restriction === className)?.item_class_key ?? null;
        const lookByItem = new Map(costumeTypes.map(item => [item.item_class, item.costume_type ?? 0]));
        const colorsByItem = new Map(colors.map(item => [item.item_class_key, BASE_LOOK_COLOR_COLUMNS.map(column => item[column] ?? NO_BASE_LOOK_COLOR)]));
        const costumeByClass = new Map(costumes.map(item => [item.class_id, item.item_class_key]));
        const rows = [];
        for (const [className, classId] of Object.entries(ClassType)) {
            const itemClassByPart = { hair: firstOf("HAIR", className), eyebrow: firstOf("EYEBROW", className), inner: costumeByClass.get(classId) ?? null };
            for (const part of BASE_PARTS) {
                const itemClass = itemClassByPart[part];
                if (itemClass === null) continue;
                rows.push({
                    class_id: classId, base_part: part, item_class_key: itemClass, look: lookByItem.get(itemClass) ?? 0,
                    colors: colorsByItem.get(itemClass) ?? BASE_LOOK_COLOR_COLUMNS.map(() => NO_BASE_LOOK_COLOR),
                });
            }
        }
        return rows.toSorted((a, b) => a.class_id - b.class_id || a.base_part.localeCompare(b.base_part));
    }

    /** the classes with every base part, ascending @param {ClassBaseLookTable[]} baseLookRows @returns {number[]} */
    static classIds(baseLookRows) {
        const partsByClass = Map.groupBy(baseLookRows, lookRow => lookRow.class_id);
        return [...partsByClass].filter(([, parts]) => BASE_PARTS.every(part => parts.some(lookRow => lookRow.base_part === part))).map(([classId]) => classId)
            .toSorted((a, b) => a - b);
    }

    /**
     * the char-creation template of a class, what a new char of it gets: its base items and its body; null when it lacks a base part
     * @param {number} classId
     * @param {ClassBaseLookTable[]} baseLookRows
     * @param {NewCharBodyColorTable[]} bodyColorRows
     */
    static templateOf(classId, baseLookRows, bodyColorRows) {
        const looks = NewCharacterDefaults.looks(classId, baseLookRows, bodyColorRows);
        if (looks === null) return null;
        const itemClassOf = part => baseLookRows.find(lookRow => lookRow.class_id === classId && lookRow.base_part === part).item_class_key;
        const partOf = part => ({ itemClass: itemClassOf(part), ...looks[part] });
        return { classId, body: looks.body, hair: partOf("hair"), eyebrow: partOf("eyebrow"), inner: partOf("inner") };
    }

    /**
     * the looks of a char made on the creation screen without a change; hair and eyebrow end -1, -1 as a 910 sends them; null
     * without every base part or body colour
     * @param {number} classId
     * @param {ClassBaseLookTable[]} baseLookRows
     * @param {NewCharBodyColorTable[]} bodyColorRows
     */
    static looks(classId, baseLookRows, bodyColorRows) {
        const own = baseLookRows.filter(lookRow => lookRow.class_id === classId);
        const lookOf = part => own.find(lookRow => lookRow.base_part === part) ?? null;
        if (BASE_PARTS.some(part => lookOf(part) === null)) return null;
        const colorOf = category => bodyColorRows.find(colorRow => colorRow.category === category)?.color ?? null;
        if (BODY_COLOR_CATEGORIES.some(category => colorOf(category) === null)) return null;
        const body = { skin: colorOf("skin") >>> 0, skin_sss: colorOf("skin_sss") >>> 0, eye: colorOf("eye") >>> 0, ...DEFAULT_BODY };
        const lookWith = (part, colours) => ({ look: lookOf(part).look, color_sets: [colours.map(color => color >>> 0)], color_set_idx: 0 });
        const picked = part => lookWith(part, [...lookOf(part).colors.slice(0, PICKED_COLOURS), NO_COLOUR, NO_COLOUR]);
        return { body, hair: picked("hair"), eyebrow: { ...picked("eyebrow"), eyebrow_brightness: -1 }, inner: lookWith("inner", lookOf("inner").colors) };
    }

    /** the three sets, in tab order: the first shows the weapon's own level, the others no effect */
    static equipSets() {
        return EQUIP_SET_NAMES.map(setName => NewCharacter.equipSet(setName));
    }

    /**
     * every class skill at the highest rank (F or above, not disabled) whose min_level the level reaches; a skill without such a
     * rank has no row; char_id is left for the repo (the char's id comes from the insert)
     * @param {number} classId
     * @param {number} level
     * @param {ClassSkillTable[]} classSkillRows
     * @param {SkillRankTable[]} skillRankRows
     * @returns {CharsHasSkillsTable[]}
     */
    static skills(classId, level, classSkillRows, skillRankRows) {
        const rankBySkill = new Map();
        for (const rank of skillRankRows) {
            if (rank.skill_rank < 1 || rank.min_level > level || rank.is_disabled) continue;
            rankBySkill.set(rank.skill_key, Math.max(rankBySkill.get(rank.skill_key) ?? 0, rank.skill_rank));
        }
        return classSkillRows.filter(skill => skill.class_id === classId && rankBySkill.has(skill.skill_key))
            .map(skill => row(CharsHasSkillsTable, { skill_key: skill.skill_key, skill_rank: rankBySkill.get(skill.skill_key) }));
    }

    /**
     * every quest with a QuestInfo row (quest_set), unlocked and revealed, never played; char_id is left for the repo
     * @param {QuestTable[]} questRows
     * @returns {CharsHasQuestsTable[]}
     */
    static quests(questRows) {
        return questRows.filter(quest => quest.quest_set !== null).map(quest => row(CharsHasQuestsTable, {
            quest_key: quest.quest_key, clear_count: 0, newbie_support_buff_count: 0, is_unlocked: true, is_revealed: true, last_played_at: null,
        }));
    }
}
