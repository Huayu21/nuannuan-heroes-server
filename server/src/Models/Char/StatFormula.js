/*
 * Character stat formula — the one source of truth for stat computation.
 *
 *   preBonus = derive( base + Σ worn items (equip row + quality + enhance + selected enchants + selected spirit stone + gems + refine)
 *                      + set / avatar-set bonuses + stat skills + armor skills + Suicide Squad goals + titles + character extras )
 *   total    = preBonus + status-effect stat_adder sums + hero-path stat_adder_with_limit (capped)
 *   SKILL_RANK_SUM = Σ skill ranks + rank gains of this session
 *
 * Entry point: computeCharacterStats(tables, character); tables = the db3 rows it reads (StatTables).
 * Formula input "character" (plain data, no file access):
 *   { classId, base {STR, DEX, INT, WILL, LUCK, HP, STAMINA}, skills {skillId: rank | {rank}}, worn [{part (equip part number), item}],
 *     statusEffects [{type, level}], suicideSquadClears {questId: clearCount}, titleIds [titleId], sessionRankGain, extras [{source, stats {stat: value}}] }
 * item = the core item shape: class, enhance {kind, level}, headEnchant / tailEnchant / spiritStone {slot1, slot2, selected},
 * gems {stones [{gemstoneInfoId, stats [{stat, value}]}]}, refine {order, <stat>: value}, otherAttributes (QUALITY meta1 = grade).
 */
import { avatarSetBonus, featureOn } from "../Rules/StatRules.js";
import { classInGroup } from "../Rules/ClassRestriction.js";
import { EQUIP_PART_NAMES } from "./PartNames.js";

export const COMPUTED_STATS = ["ATK", "MATK", "DEF", "STR", "DEX", "INT", "WILL", "LUCK", "HP", "STAMINA", "ATK_Speed", "ATK_Absolute",
    "Critical", "CritFactor", "Res_Critical", "Balance", "PVP_ATK", "PVP_MATK", "PVP_DEF", "TOWN_SPEED",
    "ATK_LimitOver", "DamageReflect", "Immunity", "SKILL_RANK_SUM"];
export const ITEM_COLUMNS = ["ATK", "ATK_Speed", "Critical", "Balance", "MATK", "DEF", "Res_Critical", "PVP_ATK", "PVP_MATK", "PVP_DEF",
    "STR", "DEX", "INT", "WILL", "LUCK", "HP", "STAMINA", "TOWN_SPEED", "ATK_LimitOver", "ATK_Absolute", "Immunity", "DamageReflect"];
// stat -> the column of an equipment class (StatTables.equipItem) and a gem stone (StatTables.gemstone); the PVP stats have none
const STAT_COLUMNS = {
    ATK: "atk", ATK_Speed: "atk_speed", Critical: "critical", Balance: "balance", MATK: "matk", DEF: "def", Res_Critical: "res_critical",
    STR: "str", DEX: "dex", INT: "int", WILL: "will", LUCK: "luck", HP: "hp", STAMINA: "stamina", TOWN_SPEED: "town_speed",
    ATK_LimitOver: "atk_limit_over", ATK_Absolute: "atk_absolute", Immunity: "immunity", DamageReflect: "damage_reflect",
};
// skill keyword -> stat; values = SkillArgumentInfo at the skill rank
const STAT_SKILL_ARGUMENTS = [
    ["skill_str_mastery", "str_max_bonus", "STR"], ["skill_dex_mastery", "dex_max_bonus", "DEX"], ["skill_int_mastery", "int_max_bonus", "INT"],
    ["skill_will_mastery", "will_max_bonus", "WILL"], ["skill_stamina_mastery", "stamina_max_bonus", "STAMINA"],
    ["skill_defence_mastery", "def_bonus", "DEF"], ["skill_hp_mastery", "hp_max_bonus", "HP"],
    ["skill_critical_hit", "frequency_bonus", "Critical"], ["skill_critical_hit", "dmg_bonus", "CritFactor"],
];
// TitleStatInfo stats (TitleTable bonus_<stat>)
const TITLE_STATS = ["STR", "DEX", "INT", "WILL", "HP", "ATK", "MATK", "Balance", "Critical"];
const ARMOR_CLASSES = new Set(["CLOTH", "LIGHT_ARMOR", "HEAVY_ARMOR", "PLATE_ARMOR"]);
const ARMOR_PART_COUNT = 5;
/*
 * Parts counted for the avatar set bonus: the five costume pieces 54-58 only (a worn hair item, part 21, is not counted)
 *. Avatar weapon 59 / sub weapon 62: not counted.
 */
const AVATAR_SET_PARTS = new Set(["avatarHelm", "avatarTunic", "avatarPants", "avatarGloves", "avatarBoots"]);
// AvatarSetBonusInfo variants; the one whose feature is on for zh-TW applies (FeatureMatrix: Avatar_parts_bonus_def_atk on since 4.42)
const AVATAR_SET_FEATURES = ["Avatar_parts_bonus_def_atk", "Avatar_parts_bonus_atk", "Avatar_parts_bonus_def"];
// the equip parts the armor maps count (the weapons and the armor pieces), each keyed by its worn item's costume part
const ARMOR_MAP_EQUIP_PARTS = [1, 2, 5, 6, 4, 8, 7];

const add = (target, stat, value) => { if (value) target[stat] = (target[stat] ?? 0) + value; };
const addAll = (target, source) => { for (const [stat, value] of Object.entries(source)) add(target, stat, value); };
const sumOfTerms = terms => { const sum = {}; for (const stats of Object.values(terms)) addAll(sum, stats); return sum; };

// Python int(round(x)): round half to even
export const roundHalfEven = value => {
    const floor = Math.floor(value);
    if (Math.abs(value - floor - 0.5) < 1e-9) return floor % 2 === 0 ? floor : floor + 1;
    return Math.round(value);
};

const filled = slot => (slot !== undefined && slot !== null && slot !== "EMPTY" ? slot : null);
// the selected slot of a two-slot group: selected 1 and a placed slot 2 -> slot 2, else slot 1
export const selectedSlot = group => (group?.selected === 1 && filled(group.slot2) ? group.slot2 : filled(group?.slot1));
const qualityOf = item => (item.otherAttributes ?? []).find(attribute => attribute.name === "QUALITY")?.meta1 ?? null;

// stat contributions of one worn item, by term
export function itemTerms(tables, item) {
    const terms = { equip: {}, quality: {}, enhance: {}, enchant: {}, spiritStone: {}, gems: {}, refine: {} };
    const row = tables.equipItem(item.class);
    if (!row) return { terms, row: null };
    for (const column of ITEM_COLUMNS) add(terms.equip, column, row[STAT_COLUMNS[column]]);
    // QUALITY meta1 grade x QualityStatInfo (a multiple of the row's same stat); grade 2 has
    // no rows; the fraction is summed unrounded and rounded once at the end
    const quality = qualityOf(item);
    if (quality !== null && row.quality_type_key) {
        for (const line of tables.qualityStats(row.quality_type_key, quality)) {
            if (ITEM_COLUMNS.includes(line.stat_key)) add(terms.quality, line.stat_key, line.multiplier * (row[STAT_COLUMNS[line.stat_key]] ?? 0));
        }
    }
    for (const line of enhanceLines(tables, row, item.enhance)) {
        if (ITEM_COLUMNS.includes(line.stat_key) && line.base_stat_key === null) add(terms.enhance, line.stat_key, line.stat_value);
    }
    for (const group of [item.headEnchant, item.tailEnchant]) {
        const name = selectedSlot(group);
        if (!name) continue;
        for (const line of tables.enchantLines(name)) {
            if (ITEM_COLUMNS.includes(line.stat_key)) add(terms.enchant, line.stat_key, line.stat_value);
        }
    }
    // spirit stone: the selected slot's stat and value, added as is (a value may be negative)
    const spirit = selectedSlot(item.spiritStone);
    if (spirit && ITEM_COLUMNS.includes(spirit.stat)) add(terms.spiritStone, spirit.stat, spirit.value);
    for (const stone of item.gems?.stones ?? []) {
        const gem = tables.gemstone(stone.gemstoneInfoId);
        if (gem) for (const column of ITEM_COLUMNS) add(terms.gems, column, gem[STAT_COLUMNS[column]] ?? 0);
        for (const { stat, value } of stone.stats ?? []) if (ITEM_COLUMNS.includes(stat)) add(terms.gems, stat, value);
    }
    addRefine(tables, row, item, terms.refine);
    return { terms, row };
}

const enhanceLines = (tables, row, enhance) => (enhance && row.enhance_type_key ? tables.enhanceStats(row.enhance_type_key, enhance.level) : []);

/*
 * Refine (TUNING_*): ItemTuningInfo rows of the item's tuning group come in orders 0 and 1. The item lists the stats of its current
 * order (TUNING_<stat>); TUNING_ORDER n (n >= 1) means every lower order is finished = each lower-order stat at its IncreaseValueMax and
 * not listed. A stat whose DisplayStatName is ATK_MATK (TUNING_ATK, is_atk_and_matk) adds to ATK and
 * MATK (the display name).
 */
function addRefine(tables, row, item, out) {
    if (!item.refine) return;
    const rows = tables.tuningStats(row.tuning_group_key);
    const targets = stat => (rows.find(entry => entry.stat_key === stat && entry.is_atk_and_matk) ? ["ATK", "MATK"] : [stat]);
    const order = item.refine.order ?? 0;
    const finished = new Set();
    for (const entry of rows) {
        if (entry.sort_order >= order) continue;
        const key = `${entry.stat_key}|${entry.sort_order}`;
        if (finished.has(key)) continue;
        finished.add(key);
        for (const stat of targets(entry.stat_key)) if (ITEM_COLUMNS.includes(stat)) add(out, stat, entry.increase_value_max);
    }
    for (const [key, value] of Object.entries(item.refine)) {
        if (key === "order") continue;
        for (const stat of targets(key)) if (ITEM_COLUMNS.includes(stat)) add(out, stat, value);
    }
}

export const skillRank = skill => (typeof skill === "number" ? skill : skill?.rank ?? 0);
const skillArgumentsOf = (tables, skills) => Object.fromEntries(Object.entries(skills ?? {}).map(([skillId, skill]) => [skillId,
    Object.fromEntries(tables.skillArguments(skillId, skillRank(skill)).map(row => [row.argument_key, row.argument_value]))]));

// every additive term before the derivation, by source (each a stat map)
export function additiveTerms(tables, character) {
    const terms = { base: { ...(character.base ?? {}) }, equip: {}, quality: {}, enhance: {}, enchant: {}, spiritStone: {}, gems: {}, refine: {}, sets: {}, avatarSet: {}, skills: {}, armorSkills: {} };
    let avatarParts = 0;
    let armorPieces = 0;
    const setCounts = new Map();
    for (const { part, item } of character.worn ?? []) {
        if (AVATAR_SET_PARTS.has(EQUIP_PART_NAMES[part])) avatarParts += 1;
        const { terms: itemPart, row } = itemTerms(tables, item);
        if (row && ARMOR_CLASSES.has(row.equip_class_key)) armorPieces += 1;
        for (const [term, stats] of Object.entries(itemPart)) addAll(terms[term], stats);
        const setId = row?.set_key ?? null;
        if (setId !== null) setCounts.set(setId, (setCounts.get(setId) ?? 0) + 1);
    }
    const args = skillArgumentsOf(tables, character.skills);
    for (const [skillId, keyword, stat] of STAT_SKILL_ARGUMENTS) add(terms.skills, stat, args[skillId]?.[keyword] ?? 0);
    const perPiece = args.skill_common_armor_mastery?.def_bonus ?? 0;
    add(terms.armorSkills, "DEF", perPiece * armorPieces);
    const stoneSkin = args.skill_stone_skin?.def_bonus ?? 0;
    if (armorPieces < ARMOR_PART_COUNT) add(terms.armorSkills, "DEF", stoneSkin * (ARMOR_PART_COUNT - armorPieces));
    for (const [setId, count] of setCounts) for (const effect of tables.setEffects(setId, count)) if (ITEM_COLUMNS.includes(effect.stat_key)) add(terms.sets, effect.stat_key, effect.stat_value);
    if (avatarParts) {
        const feature = AVATAR_SET_FEATURES.find(name => featureOn(name));
        const bonus = feature ? avatarSetBonus(feature, avatarParts) : null;
        if (bonus) for (const column of ["STR", "DEX", "INT", "WILL", "LUCK", "HP", "STAMINA", "ATK", "DEF", "MATK"]) add(terms.avatarSet, column, bonus[column]);
    }
    terms.suicideSquad = suicideSquadStats(tables, character.suicideSquadClears);
    terms.titles = titleStats(tables, character.titleIds);
    for (const extra of character.extras ?? []) terms[`extra:${extra.source}`] = { ...extra.stats };
    return terms;
}

/*
 * Suicide Squad passive goal rewards: per squad group, points = Σ clearCount × SuicideSquadInfo.ClearPoint over the group's
 * quests; every passive goal (SuicideSquadGoalInfo IsPassive 1, feature variant of
 * zh-TW) with GoalCount <= points adds its SuicideSquadStatInfo stats. clears = {questId: clearCount} (987 quest records).
 */
export function suicideSquadStats(tables, clears) {
    const points = new Map();
    for (const [questId, count] of Object.entries(clears ?? {})) {
        const quest = tables.suicideSquadQuest(questId);
        if (quest && count > 0) points.set(quest.group_id, (points.get(quest.group_id) ?? 0) + count * quest.clear_points);
    }
    const out = {};
    for (const [groupId, value] of points) {
        for (const goal of tables.suicideSquadGroupGoals(groupId)) {
            if (!goal.is_passive || goal.goal_count > value) continue;
            for (const line of tables.suicideSquadGoalStats(goal.goal_id)) if (ITEM_COLUMNS.includes(line.stat_key)) add(out, line.stat_key, line.stat_value);
        }
    }
    return out;
}

// title stats: Σ TitleStatInfo Amount over the counted titles (own acquired + account titles whose RequiredLevel is reached)
export function titleStats(tables, titleIds) {
    const out = {};
    for (const titleId of titleIds ?? []) {
        const title = tables.title(titleId);
        if (title) for (const stat of TITLE_STATS) add(out, stat, title[`bonus_${stat.toLowerCase()}`] ?? 0);
    }
    return out;
}

/*
 * Derivation laws; CritFactor main stat = INT for the 'int' class group. The capped terms are single-precision
 * (int)(min(1, X / 2000) * N): float32 ratio, float32 product, truncation (e.g. WILL 1515 -> HP term
 * 909; double arithmetic would give 908).
 */
export const cappedTerm = (value, scale) => Math.trunc(Math.fround(Math.fround(Math.min(1, Math.fround(Math.fround(value) / 2000))) * scale));
export function derive(sum, usesInt) {
    const v = stat => sum[stat] ?? 0;
    return {
        ...sum,
        ATK: v("ATK") + Math.floor((v("STR") + 180) * 2.7),
        MATK: v("MATK") + (v("INT") + 350) * 2,
        DEF: v("DEF") + cappedTerm(v("DEX"), 1000),
        HP: v("HP") + cappedTerm(v("WILL"), 1200),
        Critical: v("Critical") + 3 + cappedTerm(v("WILL"), 15),
        CritFactor: v("CritFactor") + 100 + cappedTerm(usesInt ? v("INT") : v("STR"), 30),
    };
}

// stat_adder sums of the active status effects: the lines without a limit
export function statusEffectBonus(tables, effects) {
    const out = {};
    for (const { type, level } of effects ?? []) {
        for (const line of tables.statusEffectStats(type, level)) {
            if (line.stat_limit === null && COMPUTED_STATS.includes(line.stat_key)) add(out, line.stat_key, line.stat_value);
        }
    }
    return out;
}

/*
 * stat_adder_with_limit (hero path status_heropath_S1..S3): the lines with a limit. The amount is added only up to the
 * limit, counted on the value after the plain stat_adders: add = max(0, min(amount, limit − (preBonus + stat_adder bonus)))
 */
export function limitedBonus(tables, effects, current) {
    const out = {};
    for (const { type, level } of effects ?? []) {
        for (const line of tables.statusEffectStats(type, level)) {
            if (line.stat_limit === null || !COMPUTED_STATS.includes(line.stat_key)) continue;
            const room = line.stat_limit - ((current[line.stat_key] ?? 0) + (out[line.stat_key] ?? 0));
            add(out, line.stat_key, Math.max(0, Math.min(line.stat_value, room)));
        }
    }
    return out;
}

export function computeCharacterStats(tables, character) {
    const terms = additiveTerms(tables, character);
    const sum = sumOfTerms(terms);
    const usesInt = classInGroup("int", character.classId);
    const calc = derive(sum, usesInt);
    // SKILL_RANK_SUM = Σ ranks + the rank gains trained in this session (session value; 0 at login)
    calc.SKILL_RANK_SUM = Object.values(character.skills ?? {}).reduce((total, skill) => total + skillRank(skill), 0) + (character.sessionRankGain ?? 0);
    const preBonus = Object.fromEntries(COMPUTED_STATS.map(stat => [stat, roundHalfEven(calc[stat] ?? 0)]));
    const bonus = statusEffectBonus(tables, character.statusEffects);
    const afterAdders = Object.fromEntries(COMPUTED_STATS.map(stat => [stat, preBonus[stat] + (bonus[stat] ?? 0)]));
    const limited = limitedBonus(tables, character.statusEffects, afterAdders);
    const total = Object.fromEntries(COMPUTED_STATS.map(stat => [stat, roundHalfEven((calc[stat] ?? 0) + (bonus[stat] ?? 0) + (limited[stat] ?? 0))]));
    return { terms, sum, preBonus, bonus, limited, total, usesInt };
}

// armor DEF / HP per costume part
export function armorMaps(tables, character) {
    const args = skillArgumentsOf(tables, character.skills);
    const mastery = args.skill_common_armor_mastery ?? {};
    const stoneSkin = args.skill_stone_skin?.def_bonus ?? 0;
    const wornByPart = new Map(character.worn.map(worn => [worn.part, worn]));
    const armorDef = {};
    const armorHp = {};
    for (const equipPart of ARMOR_MAP_EQUIP_PARTS) {
        const worn = wornByPart.get(equipPart);
        if (!worn) continue;
        const costumePart = tables.costumePart(equipPart, worn.category);
        if (costumePart === null) continue;
        const item = worn.item;
        const { terms, row } = itemTerms(tables, item);
        if (!row) continue;
        const armor = ARMOR_CLASSES.has(row.equip_class_key);
        let maxDurability = row.max_durability;
        let destroyed = 0;
        for (const line of enhanceLines(tables, row, item.enhance)) {
            if (line.stat_key === "MaxDurability" && line.base_stat_key === null) maxDurability += line.stat_value;
            if (line.stat_key === "DEF_Destroyed" && line.base_stat_key !== null) destroyed = Math.trunc(line.stat_value * row[STAT_COLUMNS[line.base_stat_key]]);
        }
        let def = (sumOfTerms(terms).DEF ?? 0) + (armor ? mastery.def_bonus ?? 0 : 0) - destroyed;
        if (armor) def = Math.max(def - stoneSkin, 0);
        const hp = row.armor_hp * (1 + (armor ? (mastery.durability_bonus ?? 0) / 100 : 0)) + Math.trunc(0.4 * Math.max(0, maxDurability - 10000));
        armorDef[costumePart] = Math.trunc(def);
        armorHp[costumePart] = roundHalfEven(hp);
    }
    return { armorDef, armorHp };
}
