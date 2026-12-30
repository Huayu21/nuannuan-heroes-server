import { TimeUtil } from "../../Utils/TimeUtil.js";
/** @import { QuestTable } from "../../Repos/Db3/Tables/QuestTable.js" */

/*
 * the quest rules of the records.
 */

export const CORE_QUEST_CONSTANTS = Object.freeze({
    // flag08: quest sets with one today quest each (plus one per season3_today_group_key)
    todayQuestSets: Object.freeze([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 20, 21, 22, 23, 24]),
    // day 0 of the today pick (A1) and of the farming rotation (A3); the day starts 01:00 UTC
    firstTodayQuestDay: TimeUtil.utc(2026, 1, 1, 1, 0, 0),
    firstFarmingDay: TimeUtil.utc(2026, 9, 29, 1, 0, 0),
    farmingQuestSet: 10000,
    farmingRotation: 4,
});

const K = CORE_QUEST_CONSTANTS;
const positiveModulo = (value, divisor) => ((value % divisor) + divisor) % divisor;
const dayIndexOf = (now, firstDay) => Math.floor((now - firstDay) / TimeUtil.days(1));

/** playLimit by db3 QuestInfo.QuestSet (Elach 4000 = FeatureMatrix EqualQuest_PlayCountLimit) */
export function playLimitOf(questKey, questSet) {
    if (questKey === "quest_mirage_tower") return 7;
    if ([5020, 6000, 8000, 12000].includes(questSet)) return -1;
    if ((questSet >= 41 && questSet <= 47) || [2000, 2001, 3000, 10000].includes(questSet)) return 1;
    if ([9000, 9900].includes(questSet)) return 2;
    if ([5000, 7000, 11000].includes(questSet)) return 3;
    if (questSet === 4000) return 10;
    return 5;
}

export class CoreQuests {
    // HOME VIP (the char's own) or HOME VVIP (any char of the account): one more play on a quest with a play limit, except the
    // 絕命戰 (QuestSet 9000) and 時空扭曲 (QuestSet 9900) quests (the HOME VIP / VVIP item text)
    static VIP_PLAY_BONUS = Object.freeze({
        charStatusEffectKey: "homecafe_bonus_v2",
        accountStatusEffectKey: "account_homecafe_bonus_v2",
        extraPlays: 1,
        excludedQuestSets: Object.freeze([9000, 9900]),
    });

    /** @param {string} questKey @param {number} questSet @param {boolean} hasVipPlayBonus @returns {number} */
    static playLimitWithVipOf(questKey, questSet, hasVipPlayBonus) {
        const limit = playLimitOf(questKey, questSet);
        const bonus = CoreQuests.VIP_PLAY_BONUS;
        return hasVipPlayBonus && limit > 0 && !bonus.excludedQuestSets.includes(questSet) ? limit + bonus.extraPlays : limit;
    }

    /**
     * the day's today quests (987 flag08): per today group (season3_today_group_key, else a today quest set) the group's
     * is_today_quest rows by quest_no, index = day mod group size (A1)
     * @param {QuestTable[]} cfgQuests
     * @param {number} now unix ms
     * @returns {Set<string>}
     */
    static todayQuestKeys(cfgQuests, now) {
        const groups = new Map();
        for (const quest of cfgQuests.filter(row => row.is_today_quest)) {
            const group = quest.season3_today_group_key ?? (K.todayQuestSets.includes(quest.quest_set) ? `set ${quest.quest_set}` : null);
            if (group === null) continue;
            if (!groups.has(group)) groups.set(group, []);
            groups.get(group).push(quest);
        }
        const day = dayIndexOf(now, K.firstTodayQuestDay);
        return new Set([...groups.values()].map(members => members.toSorted((a, b) => a.quest_no - b.quest_no)[positiveModulo(day, members.length)].quest_key));
    }

    /** whether a record is sent: a farming quest (quest_set 10000) only when it is the day's `_farming_0N` (A3) @param {string} questKey @param {number | null} questSet @param {number} now */
    static isSent(questKey, questSet, now) {
        if (questSet !== K.farmingQuestSet) return true;
        const n = positiveModulo(dayIndexOf(now, K.firstFarmingDay), K.farmingRotation) + 1;
        return questKey.endsWith(`_farming_0${n}`);
    }
}
