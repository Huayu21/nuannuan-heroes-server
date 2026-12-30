/*
 * The on-time (online-time) events: rewards ride the account's accumulated online seconds of the game day (activity_day.user_online_stats),
 * reward k of the day at (k - 1) x levelUpPeriod online seconds, every reward paid at rewardsMax x levelUpPeriod.
 */
export class OnTimeEvents {
    static CONFIG_BY_EVENT_ID = new Map([
        [1076, Object.freeze({
            rewards_max: 3, level_up_period_seconds: 1200, end_accum_item_count: 80,
            reward: Object.freeze({ kind: 3, item_key: "randomitem_golden_lucky_2607_kokr[EXPIRE:2030/01/01/00/0/0]", count: 1 }),
        })],
        [1081, Object.freeze({
            rewards_max: 2, level_up_period_seconds: 900, end_accum_item_count: 0,
            reward: Object.freeze({ kind: 3, item_key: "randomitem_halloween_202610_kokr[EXPIRE:2026/11/10/1/0/0]", count: 1 }),
        })],
    ]);
    static SPLIT_COUNT = 1;
    static LIVE_REWARD_COUNT = 0;
    static PAID_REWARD_COUNT = 0xFFFFFFFF;
    static PAID_CURRENT_LEVEL = 0xFFFFFFFF;
    static PAID_ACCUMULATE_TIME = 0;
    static PAID_LEVEL_UP_PERIOD = 0;
    static EVENT_STATE = Object.freeze({ LIVE: 1, PAID: 3 });
    static NO_ORDER_LIMIT = 0;
    static NO_ACCUM_ITEMS = 0;
    static FIRST_LEVEL = 1;
    // no activity_day.user_online_stats row = no time in the world today
    static NO_ONLINE_SECONDS = 0;

    /** @param {number} eventId @returns {object | null} the event's config, null = not configured */
    static configOf(eventId) {
        return OnTimeEvents.CONFIG_BY_EVENT_ID.has(eventId) ? OnTimeEvents.CONFIG_BY_EVENT_ID.get(eventId) : null;
    }

    /**
     * the event's state for the account's online seconds today: the live form until every reward is paid, then the all-paid form
     * @param {{ rewards_max: number, level_up_period_seconds: number, end_accum_item_count: number }} config @param {number} onlineSeconds
     * @returns {{ accumulate_time: number, total_accumulate_time: number, current_level: number, split_count: number, reward_count: number,
     *   level_up_period: number, rewards_max: number, event_state: number, accum_item_count: number, end_accum_item_count: number }}
     */
    static stateOf(config, onlineSeconds) {
        const O = OnTimeEvents;
        const period = config.level_up_period_seconds;
        // every reward paid at rewardsMax x levelUpPeriod online seconds
        const paidAt = config.rewards_max * period;
        const isPaid = onlineSeconds >= paidAt;
        // currentLevel = min(rewardsMax, 1 + floor(online / levelUpPeriod))
        const currentLevel = Math.min(config.rewards_max, O.FIRST_LEVEL + Math.floor(onlineSeconds / period));
        // the grants paid before this one: currentLevel - 1 live, every reward when all are paid
        const paidBefore = isPaid ? config.rewards_max : currentLevel - O.FIRST_LEVEL;
        return {
            // accumulateTime = online mod levelUpPeriod
            accumulate_time: isPaid ? O.PAID_ACCUMULATE_TIME : onlineSeconds % period,
            total_accumulate_time: isPaid ? paidAt : onlineSeconds,
            current_level: isPaid ? O.PAID_CURRENT_LEVEL : currentLevel,
            split_count: O.SPLIT_COUNT,
            reward_count: isPaid ? O.PAID_REWARD_COUNT : O.LIVE_REWARD_COUNT,
            level_up_period: isPaid ? O.PAID_LEVEL_UP_PERIOD : period,
            rewards_max: config.rewards_max,
            event_state: isPaid ? O.EVENT_STATE.PAID : O.EVENT_STATE.LIVE,
            accum_item_count: config.end_accum_item_count === O.NO_ORDER_LIMIT ? O.NO_ACCUM_ITEMS : paidBefore,
            end_accum_item_count: config.end_accum_item_count,
        };
    }
}
