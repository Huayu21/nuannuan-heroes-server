// The level potion: the char jumps to its level; each apply after the use is answered by its wave of the char's records.
export class LevelPotion {
    static TARGET_LEVEL = 125;
    static APPLY_ONE = 1;
    static APPLY_TWO = 2;
    static APPLY_THREE = 3;
    static APPLY_FOUR = 4;
    static MEMBER = Object.freeze({
        SIGNBOARDS: "signboards",
        STAT_ROWS: "statRows",
        TITLE_PROGRESS: "titleProgress",
        RECORD: "record",
        FLAG: "flag",
        COMPANIONS: "companions",
        USED: "used",
        CHAIN_END: "chainEnd",
        TOWN_GUIDE_TARGET: "townGuideTarget",
        ACTION_POINTS: "actionPoints",
        SKILLS: "skills",
        POTION_REMOVED: "potionRemoved",
        BUFFS_BLESS: "buffsBless",
        BUFFS_EXPEDITION: "buffsExpedition",
        BUFFS_FATIGUE: "buffsFatigue",
        STAT_BONUSES: "statBonuses",
        GROWTH_COMPLETES_1: "growthCompletes1",
        GROWTH_COMPLETES_2: "growthCompletes2",
        GROWTH_COMPLETES_3: "growthCompletes3",
        GROWTH_COMPLETES_4: "growthCompletes4",
        GROWTH_COMPLETES_5: "growthCompletes5",
        GROWTH_MISSIONS: "growthMissions",
        EQUIP_TABS: "equipTabs",
        ACCOUNT_EXPEDITION: "accountExpedition",
        ALL_TITLES: "allTitles",
        QUEST_RECORDS: "questRecords",
        STORYLINES: "storylines",
        TUTORIAL_GUIDES: "tutorialGuides",
        POTION_SEQ_1: "potionSeq1",
        POTION_SEQ_2: "potionSeq2",
        POTION_SEQ_3: "potionSeq3",
        POTION_SEQ_4: "potionSeq4",
        DAILY_MAIL_MESSAGE: "dailyMailMessage",
        STAMP_ITEMS: "stampItems",
        PLAYGUIDE_REWARD: "playguideReward",
        STAT_RANK_SCORE: "statRankScore",
        STATS: "stats",
        AVATAR_SYNTHESIS: "avatarSynthesis",
        MISSION_GUIDE: "missionGuide",
        MAILS: "mails",
        EQUAL_QUEST_FLAGS: "equalQuestFlags",
    });

    // the growth missions each wave reports completed: [mission group, mission id]
    static GROWTH_COMPLETES = Object.freeze({
        growthCompletes1: Object.freeze([
            [1, 0x01], [1, 0x02], [1, 0x12], [1, 0x13], [1, 0x04], [1, 0x2B], [1, 0x05], [1, 0x06], [1, 0x07], [1, 0x08], [1, 0x09],
            [1, 0x0A], [1, 0x0B], [1, 0x0C], [1, 0x0D], [1, 0x0E], [1, 0x0F], [1, 0x10], [1, 0x11], [1, 0x14], [1, 0x15], [1, 0x16],
        ]),
        growthCompletes2: Object.freeze([[2, 1], [2, 2]]),
        growthCompletes3: Object.freeze([[2, 3]]),
        growthCompletes4: Object.freeze([[2, 4], [2, 5]]),
        growthCompletes5: Object.freeze([[2, 6]]),
    });
    // the potion row's apply sequence each time it is re-sent
    static POTION_SEQS = Object.freeze({ potionSeq1: "19", potionSeq2: "34", potionSeq3: "60", potionSeq4: "80" });
    static DAILY_MAIL_MESSAGE_KEY = "GameUI_Heroes_DailyItemProcess_Mail_SystemMessage";
    static DAILY_MAIL_MESSAGE_ARGS = Object.freeze(["coupon_welcome_strangecat", "1"]);
    // [item class, quantity] granted with the third wave
    static STAMP_ITEMS = Object.freeze([
        Object.freeze(["slayer_stamp_limit", 20]),
        Object.freeze(["journey_stamp_limit", 15]),
        Object.freeze(["equalquest_stamp_limit", 20]),
    ]);
    static STAMP_ITEMS_BOUND = false;

    static WAVE_ONE = (M => Object.freeze([
        M.SIGNBOARDS, M.STAT_ROWS, M.TITLE_PROGRESS, M.RECORD, M.FLAG, M.COMPANIONS, M.USED, M.BUFFS_BLESS, M.STAT_BONUSES, M.BUFFS_EXPEDITION,
        M.GROWTH_COMPLETES_1, M.GROWTH_MISSIONS, M.EQUIP_TABS,
    ]))(this.MEMBER);

    static WAVE_TWO = (M => Object.freeze([
        M.BUFFS_FATIGUE, M.BUFFS_EXPEDITION, M.ACCOUNT_EXPEDITION, M.BUFFS_EXPEDITION, M.USED,
        M.GROWTH_COMPLETES_2, M.GROWTH_MISSIONS, M.GROWTH_COMPLETES_3, M.GROWTH_MISSIONS, M.GROWTH_COMPLETES_4, M.GROWTH_MISSIONS, M.GROWTH_COMPLETES_5, M.GROWTH_MISSIONS,
        M.ALL_TITLES, M.QUEST_RECORDS, M.STORYLINES, M.SIGNBOARDS, M.TUTORIAL_GUIDES,
    ]))(this.MEMBER);

    static WAVE_THREE = (M => Object.freeze([
        M.POTION_SEQ_1, M.DAILY_MAIL_MESSAGE, M.STAT_RANK_SCORE, M.STATS, M.AVATAR_SYNTHESIS, M.STAMP_ITEMS, M.PLAYGUIDE_REWARD, M.MISSION_GUIDE,
        M.ALL_TITLES, M.QUEST_RECORDS, M.STORYLINES, M.SIGNBOARDS, M.TUTORIAL_GUIDES, M.STATS, M.AVATAR_SYNTHESIS, M.POTION_SEQ_2,
        M.ALL_TITLES, M.QUEST_RECORDS, M.STORYLINES, M.SIGNBOARDS, M.TUTORIAL_GUIDES, M.STAT_RANK_SCORE, M.STATS, M.AVATAR_SYNTHESIS, M.POTION_SEQ_3,
        M.MAILS, M.ALL_TITLES, M.USED, M.QUEST_RECORDS, M.STORYLINES, M.SIGNBOARDS, M.TUTORIAL_GUIDES, M.STATS, M.AVATAR_SYNTHESIS, M.POTION_SEQ_4,
        M.STAT_RANK_SCORE, M.EQUAL_QUEST_FLAGS,
    ]))(this.MEMBER);

    // the closing apply: no used notice, the chain's end twice, the jump's grants, the potion leaving the bag
    static WAVE_FOUR = (M => Object.freeze([
        M.EQUAL_QUEST_FLAGS, M.CHAIN_END, M.TOWN_GUIDE_TARGET, M.ACTION_POINTS, M.SKILLS, M.STORYLINES, M.SIGNBOARDS, M.RECORD, M.SKILLS,
        M.QUEST_RECORDS, M.ALL_TITLES, M.QUEST_RECORDS, M.STORYLINES, M.SIGNBOARDS, M.TUTORIAL_GUIDES, M.CHAIN_END, M.STAT_RANK_SCORE, M.STATS,
        M.AVATAR_SYNTHESIS, M.POTION_REMOVED,
    ]))(this.MEMBER);

    /** @param {number} applyNo @returns {readonly string[] | null} the wave's members in order, null = no answer */
    static waveOf(applyNo) {
        if (applyNo === this.APPLY_ONE) return this.WAVE_ONE;
        if (applyNo === this.APPLY_TWO) return this.WAVE_TWO;
        if (applyNo === this.APPLY_THREE) return this.WAVE_THREE;
        if (applyNo === this.APPLY_FOUR) return this.WAVE_FOUR;
        return null;
    }
}
