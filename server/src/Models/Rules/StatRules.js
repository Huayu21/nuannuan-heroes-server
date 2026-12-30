// Stat rules that db3 settles for zh-TW into a handful of values.

// db3 AvatarSetBonusInfo avatar_parts_bonus<n>_def_atk (FeatureMatrix Avatar_parts_bonus_def_atk is the variant on for zh-TW):
// the bonus by worn avatar parts (index), added to ATK, DEF and MATK alike
export const AVATAR_SET_BONUS_BY_WORN_PARTS = Object.freeze([0, 10, 25, 45, 75, 150]);
export const AVATAR_SET_BONUS_STATS = Object.freeze(["ATK", "DEF", "MATK"]);
// db3 AvatarSetBonusInfo stat columns
const AVATAR_SET_BONUS_COLUMNS = Object.freeze(["STR", "DEX", "INT", "WILL", "LUCK", "HP", "STAMINA", "ATK", "DEF", "MATK"]);
// db3 FeatureMatrix ZH-TW cells of the three avatar bonus variants (the other two are off)
export const AVATAR_SET_FEATURE = "Avatar_parts_bonus_def_atk";
export const AVATAR_SET_FEATURE_CELLS = Object.freeze({ [AVATAR_SET_FEATURE]: "4.42.00", Avatar_parts_bonus_atk: null, Avatar_parts_bonus_def: null });

// FeatureMatrix: a feature is on when its ZH-TW cell is not empty; only the avatar bonus features are asked (the cfg rows carry no Feature)
export const featureOn = name => {
    if (!Object.hasOwn(AVATAR_SET_FEATURE_CELLS, name)) throw new Error(`feature ${name} is settled at import, not in the cfg`);
    const cell = AVATAR_SET_FEATURE_CELLS[name];
    return cell !== null && String(cell) !== "";
};

// AvatarSetBonusInfo row of the zh-TW feature and worn parts 1..5; null otherwise
export const avatarSetBonus = (feature, partsCount) => {
    if (feature !== AVATAR_SET_FEATURE || !(partsCount >= 1 && partsCount < AVATAR_SET_BONUS_BY_WORN_PARTS.length)) return null;
    const bonus = AVATAR_SET_BONUS_BY_WORN_PARTS[partsCount];
    return {
        Feature: feature, PartsCount: partsCount,
        ...Object.fromEntries(AVATAR_SET_BONUS_COLUMNS.map(column => [column, AVATAR_SET_BONUS_STATS.includes(column) ? bonus : 0])),
    };
};

// db3 CharacterRestrictionInfo 'int' (439755524): evy, arisha, hagie, miul, tessa, danah, latiya, czern, neamhain, lumielle, kara.
// 'str' holds exactly the other classes.
export const MAGIC_ATTACK_CLASS_IDS = Object.freeze([2, 8, 9, 13, 17, 18, 20, 21, 25, 27, 28]);

export const usesMagicAttack = classId => MAGIC_ATTACK_CLASS_IDS.includes(classId);

// db3 CharacterRestrictionInfo 'all' 536870911: 29 classes (bit = class id)
export const CLASS_COUNT = 29;
const maskOf = classIds => classIds.reduce((mask, classId) => mask + 2 ** classId, 0);
const ALL_CLASS_IDS = Array.from({ length: CLASS_COUNT }, (_, classId) => classId);
export const CLASS_GROUP_MASKS = Object.freeze({
    all: maskOf(ALL_CLASS_IDS),
    int: maskOf(MAGIC_ATTACK_CLASS_IDS),
    str: maskOf(ALL_CLASS_IDS.filter(classId => !usesMagicAttack(classId))),
});

const rankStat = (stats, name) => Math.max(0, stats[name] ?? 0);

/*
 * db3 CharacterStatRankFormula STAT, the zh-TW rows (S4EP4 on), over the pre-bonus stats; a negative stat counts as 0:
 * mainAttack + DEF + (ATK_LimitOver + ATK_Absolute) * 8 + (ATK_Speed + Balance + Critical) * 300 + Res_Critical * 125 + Immunity * 50,
 * mainAttack = MATK for a magic-attack class, else ATK
 */
export function statRankStatTerm(stats, classId) {
    const mainAttack = rankStat(stats, usesMagicAttack(classId) ? "MATK" : "ATK");
    return mainAttack + rankStat(stats, "DEF")
        + (rankStat(stats, "ATK_LimitOver") + rankStat(stats, "ATK_Absolute")) * 8
        + (rankStat(stats, "ATK_Speed") + rankStat(stats, "Balance") + rankStat(stats, "Critical")) * 300
        + rankStat(stats, "Res_Critical") * 125
        + rankStat(stats, "Immunity") * 50;
}

// db3 CharacterStatRankFormula TITLE
export const statRankTitleTerm = acquiredTitleCount => acquiredTitleCount * 5;

// the stat rank score = STAT + TITLE
export const statRankScore = (stats, classId, acquiredTitleCount) => statRankStatTerm(stats, classId) + statRankTitleTerm(acquiredTitleCount);
