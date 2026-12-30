import { ReviveEffectsModel } from "../Item/ReviveEffectsModel.js";

// the revives of a battle: a member's down state, the kinds of revive, the guild feather results and their message keys, the death motions
export class BattleRevives {
    static DOWN_STATE = Object.freeze({
        ALIVE: "ALIVE",
        DOWN_REVIVABLE: "DOWN_REVIVABLE",
        DOWN_IN_COOLTIME: "DOWN_IN_COOLTIME",
        DOWN_REVIVE_LIMIT_REACHED: "DOWN_REVIVE_LIMIT_REACHED",
    });

    static REVIVE_KIND = Object.freeze({
        SOLO_SELF_REVIVE: "SOLO_SELF_REVIVE",
        PARTY_REVIVE: "PARTY_REVIVE",
        REVIVE_FEATHER: "REVIVE_FEATHER",
        PARTY_FEATHER: "PARTY_FEATHER",
        GUILD_ADVANCED_FEATHER: "GUILD_ADVANCED_FEATHER",
        GUILD_HIGHEST_FEATHER: "GUILD_HIGHEST_FEATHER",
        PRACTICE_REVIVE: "PRACTICE_REVIVE",
        VVIP_REVIVE: "VVIP_REVIVE",
    });

    // the end of a guild feather's message key, after its feather's prefix
    static FEATHER_RESULT = Object.freeze({
        SUCCESS: "Success",
        NO_SUCH_CHARACTER: "Fail_NoSuchCharacter",
        OFFLINE: "Fail_Offline",
        NOT_IN_MICRO_PLAY: "Fail_NotInMicroPlay",
        NO_SUCH_MICRO_PLAYER: "Fail_NoSuchMicroPlayer",
        NOT_ENABLE_MICRO_PLAY: "Fail_NotEnableMicroPlay",
        THIS_QUEST_ENABLE: "Fail_ThisQuestEnable",
        NOT_DEAD: "Fail_NotDead",
        UNKNOWN: "Fail_Unknown",
        HARDCORE_ENABLE: "Fail_HardcoreEnable",
        INVALID_GUILD_LEVEL: "Fail_InvalidGuildLevel",
    });

    static FEATHER_RECEIVED = "Received";
    static ADVANCED_ONLY_RESULTS = Object.freeze([BattleRevives.FEATHER_RESULT.HARDCORE_ENABLE, BattleRevives.FEATHER_RESULT.INVALID_GUILD_LEVEL]);
    static FEATHER_KEY_PREFIX = Object.freeze({
        [ReviveEffectsModel.GUILD_ADVANCED_FEATHER]: "GameUI_Heroes_AdvancedFeather_",
        [ReviveEffectsModel.GUILD_HIGHEST_FEATHER]: "GameUI_Heroes_HighestFeather_",
    });
    static GUILD_FEATHER_KIND = Object.freeze({
        [ReviveEffectsModel.GUILD_ADVANCED_FEATHER]: BattleRevives.REVIVE_KIND.GUILD_ADVANCED_FEATHER,
        [ReviveEffectsModel.GUILD_HIGHEST_FEATHER]: BattleRevives.REVIVE_KIND.GUILD_HIGHEST_FEATHER,
    });

    static DEAD_MOTION_PREFIX = "dead_";
    static DEAD_MOTIONS = Object.freeze(["dead_front"]);
    static REVIVAL_MOTION = "revival";
    // the revive item classes of each kind (the practice revive's is its service key); REVIVE_FEATHER has none
    static ITEM_CLASSES_OF_KIND = Object.freeze({
        SOLO_SELF_REVIVE: Object.freeze(["cash_revive_solo", "cash_revive_solo_gift", "cash_revive_solo_gift_noshare", "cash_revive_solo_pccafe", "cash_revive_newbiefree", "cash_revive_solo_heropath", "cash_revive_equal_quest", "miri_cash_revive_solo", "miri_cash_revive_solo_t1"]),
        PARTY_REVIVE: Object.freeze(["cash_revive_party", "cash_revive_party_exchange", "cash_revive_party_exchange_noshare"]),
        PARTY_FEATHER: Object.freeze(["party_resurrection_feather", "party_resurrection_feather_gift", "party_resurrection_feather_gift2", "party_resurrection_feather_pvp", "party_resurrection_feathers", "guild_resurrection_feather_event"]),
        GUILD_ADVANCED_FEATHER: Object.freeze([ReviveEffectsModel.GUILD_ADVANCED_FEATHER]),
        GUILD_HIGHEST_FEATHER: Object.freeze([ReviveEffectsModel.GUILD_HIGHEST_FEATHER]),
        VVIP_REVIVE: Object.freeze(["cash_revive_solo_homevip_kr", "cash_revive_solo_homevip_cn"]),
        PRACTICE_REVIVE: Object.freeze(["cash_revive_practice"]),
    });
    // a revive counts toward the quest's revive count when its service key is of the goddess family (the feathers count none)
    static COUNTED_SERVICE_MARK = "cash_revive";
    static UNLIMITED_REVIVES = -1;
    static NO_REVIVE = 0;
    static MS_PER_SECOND = 1000;

    /**
     * the member's down state in its battle: not down = ALIVE; down in a quest of no revive, or with every revive of the quest used =
     * DOWN_REVIVE_LIMIT_REACHED (UNLIMITED_REVIVES never); down for less than the quest's cooltime = DOWN_IN_COOLTIME; else DOWN_REVIVABLE.
     * null = a revive count outside -1, 0, N
     * @param {{ revive_count: number, revive_cooltime_seconds: number }} rules QuestReviveRuleTable
     * @param {{ downAt: number | null, revivesUsed: number }} member @param {number} nowMs unix ms
     * @returns {string | null} a DOWN_STATE
     */
    static downStateOf(rules, member, nowMs) {
        const { DOWN_STATE } = BattleRevives;
        if (member.downAt === null) return DOWN_STATE.ALIVE;
        const reviveCount = rules.revive_count;
        if (!Number.isInteger(reviveCount) || reviveCount < BattleRevives.UNLIMITED_REVIVES) return null;
        if (reviveCount === BattleRevives.NO_REVIVE) return DOWN_STATE.DOWN_REVIVE_LIMIT_REACHED;
        if (reviveCount !== BattleRevives.UNLIMITED_REVIVES && member.revivesUsed >= reviveCount) return DOWN_STATE.DOWN_REVIVE_LIMIT_REACHED;
        // down for = now - down at; the cooltime runs from the moment the member went down
        if (nowMs - member.downAt < rules.revive_cooltime_seconds * BattleRevives.MS_PER_SECOND) return DOWN_STATE.DOWN_IN_COOLTIME;
        return DOWN_STATE.DOWN_REVIVABLE;
    }

    /** @param {string} serviceKey a revive's item class or service key @returns {boolean} the revive counts toward the quest's revive count */
    static countsTowardReviveCount(serviceKey) {
        return serviceKey.includes(BattleRevives.COUNTED_SERVICE_MARK);
    }

    /** @param {string} featherClass a guild feather @param {string} result a FEATHER_RESULT, or FEATHER_RECEIVED @returns {string} its message key */
    static featherKeyOf(featherClass, result) {
        return BattleRevives.FEATHER_KEY_PREFIX[featherClass] + result;
    }

    /**
     * a guild feather's result when its target is in the caster's battle and online: a hardcore quest = HARDCORE_ENABLE (the advanced
     * feather) or THIS_QUEST_ENABLE (the highest); ALIVE = NOT_DEAD; in the cooltime or past the revive limit = THIS_QUEST_ENABLE;
     * DOWN_REVIVABLE = SUCCESS
     * @param {string} featherClass @param {boolean} isHardcore @param {string} downState DOWN_STATE @returns {string} a FEATHER_RESULT
     */
    static featherResultOf(featherClass, isHardcore, downState) {
        const { FEATHER_RESULT, DOWN_STATE } = BattleRevives;
        if (isHardcore) return featherClass === ReviveEffectsModel.GUILD_ADVANCED_FEATHER ? FEATHER_RESULT.HARDCORE_ENABLE : FEATHER_RESULT.THIS_QUEST_ENABLE;
        if (downState === DOWN_STATE.ALIVE) return FEATHER_RESULT.NOT_DEAD;
        if (downState === DOWN_STATE.DOWN_REVIVABLE) return FEATHER_RESULT.SUCCESS;
        return FEATHER_RESULT.THIS_QUEST_ENABLE;
    }

    /** @param {string} itemClass @returns {string | null} the REVIVE_KIND whose item classes list it, null = none */
    static kindOfItem(itemClass) {
        const kind = Object.keys(BattleRevives.ITEM_CLASSES_OF_KIND).find(candidate => BattleRevives.ITEM_CLASSES_OF_KIND[candidate].includes(itemClass));
        return kind === undefined ? null : BattleRevives.REVIVE_KIND[kind];
    }

    /**
     * the motions of a report against the death motions: DEATH (a listed death motion), REVIVAL, UNLISTED_DEATHS the dead_ motions not listed
     * @param {(string | null)[]} stateNames @returns {{ hasDeath: boolean, hasRevival: boolean, unlistedDeaths: string[] }}
     */
    static motionsOf(stateNames) {
        const names = stateNames.filter(name => name !== null);
        const deaths = names.filter(name => name.startsWith(BattleRevives.DEAD_MOTION_PREFIX));
        return {
            hasDeath: deaths.some(name => BattleRevives.DEAD_MOTIONS.includes(name)),
            hasRevival: names.includes(BattleRevives.REVIVAL_MOTION),
            unlistedDeaths: deaths.filter(name => !BattleRevives.DEAD_MOTIONS.includes(name)),
        };
    }
}
