// one row of event_battle_pass.stats: an account's mission of a pass
export class EventBattlePassStatsTable {
    /** @type {number} */ user_id;
    /** @type {number} */ pass_id;
    /** @type {number} */ mission_id;
    /** @type {number} cumulative */ progress;
    /** @type {number} cumulative */ cleared_count;
    /** @type {number} periods opened for the account */ period_count;
}
