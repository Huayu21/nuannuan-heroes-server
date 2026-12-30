import { CharHandler } from "./CharHandler.js";
import { ActivityManager } from "../Models/Activity/ActivityManager.js";
import { ActivityPeriod } from "../Models/Activity/ActivityPeriod.js";
/** @import { Db3Repo } from "../Repos/Db3/Db3Repo.js" */
/** @import { EventRepo } from "../Repos/Event/EventRepo.js" */

export class StartupHandler {
    static async loadDb3Async(db3Repo) {
        try {
            await db3Repo.selectNewCharBodyColorsAsync();
            await db3Repo.selectCostumeTypesAsync();
            await db3Repo.selectEquipCostumePartsAsync();
            await db3Repo.selectQualityStatsAsync();
            await db3Repo.selectGemstonesAsync();
            await db3Repo.selectSetEffectsAsync();
            await db3Repo.selectSkillArgumentsAsync();
            await db3Repo.selectVocationSkillRanksAsync();
            await db3Repo.selectSuicideSquadGroupsAsync();
            await db3Repo.selectSuicideSquadGoalStatsAsync();
            await db3Repo.selectCoreBoostsAsync();
            await db3Repo.selectTodayMissionsAsync();
            await db3Repo.selectPeriodicMissionsAsync();
            await db3Repo.selectInteractionsAsync();
            await db3Repo.selectManufactureGradesAsync();
            await db3Repo.selectPetBookBuffsAsync();
            await db3Repo.selectTalkTopicsAsync();
            await db3Repo.selectHeroPathProgressesAsync();
            await db3Repo.selectHeroPathPresetsAsync();
            await db3Repo.selectHeroPathSkillRankUpsAsync();
            await db3Repo.selectHeroPathStatusEffectsAsync();
            await db3Repo.selectEquipPartsAsync();
            await db3Repo.selectEmotionsAsync();
            await db3Repo.selectItemClassesAsync();
            await db3Repo.selectConsumableClassesAsync();
            await db3Repo.selectNpcRepairEquipClassesAsync();
            await db3Repo.selectNpcRepairEnhancesAsync();
            await db3Repo.selectNpcRepairQualitiesAsync();
            await db3Repo.selectNpcRepairEnchantsAsync();
            await db3Repo.selectFeedingEventsAsync();
            await db3Repo.selectFeedingDialoguesAsync();
            await db3Repo.selectFeedingGradesAsync();
            await db3Repo.selectAttendanceRaceVersionsAsync();
            await db3Repo.selectAttendanceRaceRewardsAsync();
            await db3Repo.selectEventNotifiesAsync();
            await db3Repo.selectEventNotifyItemsAsync();
            await db3Repo.selectVvipInnersAsync();
            await db3Repo.selectEquipItemsAsync();
            await db3Repo.selectEnhanceStatsAsync();
            await db3Repo.selectEnchantLinesAsync();
            await db3Repo.selectTuningStatsAsync();
            await db3Repo.selectSkillRanksAsync();
            await db3Repo.selectClassSkillsAsync();
            await CharHandler.classBaseLooksAsync(db3Repo);
            await CharHandler.statTablesAsync(db3Repo);
            await db3Repo.selectStatusEffectStatsAsync();
            await db3Repo.selectEqualQuestTitlesAsync();
            await db3Repo.selectSuicideSquadGoalsAsync();
            await db3Repo.selectEqualQuestsAsync();
            await db3Repo.selectEqualQuestDifficultyQuestsAsync();
            await db3Repo.selectGuaranteedDropQuestsAsync();
            await db3Repo.selectCoreBoostQuestsAsync();
            await db3Repo.selectCoreBoostQuestDifficultiesAsync();
            await db3Repo.selectGrowthMissionsAsync();
            await db3Repo.selectWeeklyAchievementsAsync();
            await db3Repo.selectPetBookConditionsAsync();
            await CharHandler.dressPointsAsync(db3Repo);
            await db3Repo.selectDressSkillsAsync();
            await db3Repo.selectNpcShopItemsAsync();
            await db3Repo.selectNpcShopItemAttributesAsync();
            await db3Repo.selectNpcShopLimitsAsync();
            await db3Repo.selectLevelExpsAsync();
            await db3Repo.selectTitlesAsync();
            await db3Repo.selectPetsAsync();
            await db3Repo.selectQuestInfosAsync();
            await db3Repo.selectQuestsAsync();
            await db3Repo.selectQuestGoalsAsync();
            await db3Repo.selectSuicideSquadQuestsAsync();
            await db3Repo.selectVendingMissionsAsync();
            await db3Repo.selectBattlePassMainsAsync();
            await db3Repo.selectBattlePassGoalsAsync();
            await db3Repo.selectBattlePassLinesAsync();
            await db3Repo.selectBattlePassLineRewardsAsync();
            await db3Repo.selectCombinePartsAsync();
            await db3Repo.selectPetLevelsAsync();
            await db3Repo.selectMatesAsync();
            await db3Repo.selectMateSkillsAsync();
            await db3Repo.selectMateSkillRanksAsync();
            await db3Repo.selectEnchantsAsync();
            await db3Repo.selectFeaturesAsync();
            await db3Repo.selectAccessoryEnhanceTypesAsync();
            await db3Repo.selectEquipItemInfosAsync();
            await db3Repo.selectEquipItemInfosByClassAsync();
            await db3Repo.selectBaseLookColorByClassAsync();
            await db3Repo.selectDyeablePartByClassAsync();
            await db3Repo.selectCustomizeDefaultInfosAsync();
            await db3Repo.selectItemClassInfosAsync();
            await db3Repo.selectPackageContentsAsync();
            await db3Repo.selectQuickBulkBoxesAsync();
            await db3Repo.selectSelectGachasAsync();
            await db3Repo.selectColourAmpleMakesAsync();
        } finally {
            db3Repo.close();
        }
    }

    static async loadShareAsync(shareRepo) {
        shareRepo.clearCache();
        await shareRepo.selectLevelStatsAsync();
        await shareRepo.selectCashShopCategoriesAsync();
        await shareRepo.selectCombinePartStatsAsync();
        await shareRepo.selectLocalizedTextsAsync();
    }

    static async loadEventsAsync(eventRepo) {
        eventRepo.clearCache();
        await eventRepo.selectActivityPeriodsAsync();
    }

    /**
     * the keys of the activities a cfg_activity_periods period of which runs at now: an activity with a class by its class's rule, any
     * other by its periods. Reads only what loadDb3Async and loadEventsAsync cached
     * @param {{ db3Repo: Db3Repo, eventRepo: EventRepo }} repos @param {number} now unix ms @returns {Promise<string[]>} in ActivityManager.PERIOD_KEYS order
     */
    static async enabledActivityKeysAsync(repos, now) {
        const periods = await repos.eventRepo.selectActivityPeriodsAsync();
        const keys = [];
        for (const key of ActivityManager.PERIOD_KEYS) {
            const activity = ActivityManager.of(key);
            const isRunning = activity === null ? ActivityPeriod.runningOf(periods, key, now).length > 0 : await activity.isRunningAtAsync(repos, now);
            if (isRunning) keys.push(key);
        }
        return keys;
    }

    static async loadBattlesAsync(battleRepo) {
        battleRepo.clearCache();
        await battleRepo.selectBattlesAsync();
    }
}
