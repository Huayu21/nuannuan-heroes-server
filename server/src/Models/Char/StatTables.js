const keyOf = (...parts) => parts.join("|");

// The db3 rows the stat formula reads, as Db3Repo hands them over, found by their keys.
export class StatTables {
    /**
     * @param {{ equipItems: object[], qualityStats: object[], enhanceStats: object[], enchantLines: object[], gemstones: object[],
     *   tuningStats: object[], skillArguments: object[], setEffects: object[], suicideSquadQuests: object[], suicideSquadGoals: object[],
     *   suicideSquadGoalStats: object[], statusEffectStats: object[], vocationSkillRanks: object[], equipCostumeParts: object[], titles?: object[] }} rows
     */
    constructor(rows) {
        this._equipItemByClass = new Map(rows.equipItems.map(row => [row.item_class_key, row]));
        this._qualityStatsByKey = Map.groupBy(rows.qualityStats, row => keyOf(row.quality_type_key, row.quality_grade));
        this._enhanceStatsByKey = Map.groupBy(rows.enhanceStats, row => keyOf(row.enhance_type_key, row.enhance_level));
        this._enchantLinesByEnchant = Map.groupBy(rows.enchantLines, row => row.enchant_key);
        this._gemstoneById = new Map(rows.gemstones.map(row => [row.gemstone_id, row]));
        this._tuningStatsByGroup = Map.groupBy(rows.tuningStats, row => row.tuning_group_key);
        this._skillArgumentsByKey = Map.groupBy(rows.skillArguments, row => keyOf(row.skill_key, row.skill_rank));
        this._setEffectsByKey = Map.groupBy(rows.setEffects, row => keyOf(row.set_key, row.set_count));
        this._suicideSquadQuestByKey = new Map(rows.suicideSquadQuests.map(row => [row.quest_key, row]));
        this._suicideSquadGoalsByGroup = Map.groupBy(rows.suicideSquadGoals, row => row.group_id);
        this._suicideSquadGoalStatsByGoal = Map.groupBy(rows.suicideSquadGoalStats, row => row.goal_id);
        this._statusEffectStatsByKey = Map.groupBy(rows.statusEffectStats, row => keyOf(row.status_effect_key, row.effect_level));
        this._vocationSkillKeys = new Set(rows.vocationSkillRanks.map(row => row.skill_key));
        this._titleById = new Map((rows.titles ?? []).map(row => [row.title_id, row]));
        this._costumePartByKey = new Map(rows.equipCostumeParts.map(row => [keyOf(row.equip_part, row.item_category), row.costume_part]));
    }

    /** the costume part an item of the category shows on when worn on the equip part (EquipPartInfo); null when none */
    costumePart(equipPart, itemCategory) {
        return this._costumePartByKey.get(keyOf(equipPart, itemCategory)) ?? null;
    }

    title(titleId) {
        return this._titleById.get(titleId) ?? null;
    }

    equipItem(itemClass) {
        return this._equipItemByClass.get(itemClass) ?? null;
    }

    qualityStats(qualityType, qualityGrade) {
        return this._qualityStatsByKey.get(keyOf(qualityType, qualityGrade)) ?? [];
    }

    enhanceStats(enhanceType, enhanceLevel) {
        return this._enhanceStatsByKey.get(keyOf(enhanceType, enhanceLevel)) ?? [];
    }

    enchantLines(enchantKey) {
        return this._enchantLinesByEnchant.get(enchantKey) ?? [];
    }

    gemstone(gemstoneId) {
        return this._gemstoneById.get(gemstoneId) ?? null;
    }

    tuningStats(tuningGroupKey) {
        return this._tuningStatsByGroup.get(tuningGroupKey) ?? [];
    }

    skillArguments(skillKey, skillRank) {
        return this._skillArgumentsByKey.get(keyOf(skillKey, skillRank)) ?? [];
    }

    setEffects(setKey, setCount) {
        return this._setEffectsByKey.get(keyOf(setKey, setCount)) ?? [];
    }

    suicideSquadQuest(questKey) {
        return this._suicideSquadQuestByKey.get(questKey) ?? null;
    }

    suicideSquadGroupGoals(groupId) {
        return this._suicideSquadGoalsByGroup.get(groupId) ?? [];
    }

    suicideSquadGoalStats(goalId) {
        return this._suicideSquadGoalStatsByGoal.get(goalId) ?? [];
    }

    statusEffectStats(statusEffectKey, effectLevel) {
        return this._statusEffectStatsByKey.get(keyOf(statusEffectKey, effectLevel)) ?? [];
    }

    isVocationSkill(skillKey) {
        return this._vocationSkillKeys.has(skillKey);
    }
}
