/** @import { HotSpringPotionTable } from "../../Repos/Db3/Tables/HotSpringPotionTable.js" */
/** @import { HotSpringPowder } from "../../Topics/Village/HotSpringTopic.js" */

export class HotSpringPour {
    // result: 0 nothing shown, 1..6 these UsePotion_Fail texts, any other _Unknown
    static RESULT = Object.freeze({
        SUCCESS: 0,
        NOT_USABLE_CHANNEL: 1,
        NO_ITEM: 2,
        NO_POTION_INFO: 3,
        BEFORE_CHANGE_TIME: 4,
        LOWER_POTION_LEVEL: 5,
        OTHER_PLAYER_USE_IN_TIME: 6,
    });
    static TOWN = 0;
    // a powder of the same level replaces the running one only in its last 15 minutes
    static SAME_LEVEL_REPLACE_WINDOW_MS = 15 * 60 * 1000;
    // HotSpringPotionInfo.AllAnnounce of a potion whose pour every player in the world is told of
    static ALL_ANNOUNCE = 1;
    static NOTICE_KEY_PREFIX = "GameUI_Heroes_HotSpring_HighClassPotion_Notify_";

    /** the town's high-class potion notice key ({1} poured {2} in channel {0} of the town's spring) @param {number} town @returns {string} */
    static noticeKeyOf(town) {
        return `${HotSpringPour.NOTICE_KEY_PREFIX}${town}`;
    }

    /**
     * no potion row: NO_POTION_INFO; against a powder still in the spring (an ended one counts as none, HotSpringPotionInfo.Level
     * compared): a lower level LOWER_POTION_LEVEL, the same level before the running one's last SAME_LEVEL_REPLACE_WINDOW_MS
     * BEFORE_CHANGE_TIME; a higher level replaces it
     * @param {HotSpringPotionTable | undefined} potion @param {HotSpringPowder | null} running the spring's powder that has not ended
     * @param {number} now unix ms
     * @returns {number | null} a RESULT, null = it may be poured
     */
    static refusalOf(potion, running, now) {
        if (potion === undefined) return HotSpringPour.RESULT.NO_POTION_INFO;
        if (running === null) return null;
        if (potion.effect_level < running.effect_level) return HotSpringPour.RESULT.LOWER_POTION_LEVEL;
        if (potion.effect_level === running.effect_level && now < running.ends_at - HotSpringPour.SAME_LEVEL_REPLACE_WINDOW_MS) return HotSpringPour.RESULT.BEFORE_CHANGE_TIME;
        return null;
    }

    /**
     * ends_at = now + BathTimeSec, replaceable_at = now + OverlapMinSec
     * @param {HotSpringPotionTable} potion @param {{ channel: number, town: number, ownerName: string, now: number }} where
     * @returns {HotSpringPowder}
     */
    static powderOf(potion, { channel, town, ownerName, now }) {
        return {
            channel_no: channel, town_no: town, powder_item_class_key: potion.item_class_key, owner_name: ownerName, effect_level: potion.effect_level,
            poured_at: now, replaceable_at: now + potion.overlap_min_sec * 1000, ends_at: now + potion.bath_time_sec * 1000,
        };
    }

    /** expires_at = now + the effect's Duration @param {HotSpringPotionTable} potion @param {number} now unix ms @returns {number} unix ms */
    static effectEndsAt(potion, now) {
        return now + (potion.effect_duration_sec ?? 0) * 1000;
    }
}
