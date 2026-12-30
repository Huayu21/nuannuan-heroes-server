/** @import { BattleActivity } from "./Battle/BattleActivity.js" */
import { VendingBattleActivity } from "./Battle/VendingBattleActivity.js";
import { FeedingBattleActivity } from "./Battle/FeedingBattleActivity.js";
import { BattlePassBattleActivity } from "./Battle/BattlePassBattleActivity.js";
import { AttendanceRaceBattleActivity } from "./Battle/AttendanceRaceBattleActivity.js";

const activityByKey = new Map([VendingBattleActivity, FeedingBattleActivity, BattlePassBattleActivity, AttendanceRaceBattleActivity]
    .map(Activity => [Activity.KEY, Activity]));

// the battle activity classes by key: an activity key string -> its class, null for a key no class takes; and every key a
// cfg_activity_periods row may name
export class ActivityManager {
    static TIME_SHOP_KEY = "time_shop";
    static ON_TIME_EVENT_KEY = "on_time_event";
    static EMOTION_ACTION_KEY = "emotion_action";
    static TODAY_MISSION_KEY = "today_mission";
    static PERIODIC_MISSION_KEY = "periodic_mission";
    static GUILD_MISSION_KEY = "guild_mission";
    static KEYS = Object.freeze([...activityByKey.keys()]);
    static PERIOD_KEYS = Object.freeze([...ActivityManager.KEYS, ActivityManager.TIME_SHOP_KEY, ActivityManager.ON_TIME_EVENT_KEY, ActivityManager.EMOTION_ACTION_KEY,
        ActivityManager.TODAY_MISSION_KEY, ActivityManager.PERIODIC_MISSION_KEY, ActivityManager.GUILD_MISSION_KEY]);
    // the keys whose period names a db3 row/version in db3_id (pass ID, race AttendanceEventVer, vending EventID, feeding event ID, time
    // shop ShopVer, on-time event id); a period of any other key has db3_id null
    static DB3_ID_KEYS = Object.freeze([BattlePassBattleActivity.KEY, AttendanceRaceBattleActivity.KEY, VendingBattleActivity.KEY, FeedingBattleActivity.KEY,
        ActivityManager.TIME_SHOP_KEY, ActivityManager.ON_TIME_EVENT_KEY]);

    /** @param {string} key @returns {typeof BattleActivity | null} */
    static of(key) {
        return activityByKey.get(key) ?? null;
    }
}
