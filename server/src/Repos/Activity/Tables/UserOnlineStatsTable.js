// one row of activity_day.user_online_stats: an account's time in the world today
export class UserOnlineStatsTable {
    /** @type {number} */ user_id;
    /** @type {bigint} the real time the account's chars were in the world today */ online_ms;
}
