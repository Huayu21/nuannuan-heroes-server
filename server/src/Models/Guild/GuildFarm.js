/** @import { GuildFarmPlotsTable } from "../../Repos/Char/Tables/GuildFarmPlotsTable.js" */
/** @import { GuildFarmCropTable } from "../../Repos/Db3/Tables/GuildFarmCropTable.js" */
/** @import { GuildFarmHelpTable } from "../../Repos/Db3/Tables/GuildFarmHelpTable.js" */

/*
 * The guild farm: a plot's crop is ripe at its ready time; harvesting a ripe plot gives the crop and starts the crop's growth
 * again (db3 GuildFarmCropInfo of the plot's type); watering a growing plot spends one watering token, brings the ready time
 * forward by the watering item's help time (db3 GuildFarmHelpInfo), counts as the waterer's farm-water contribution and
 * gives the helper's rewards. A guild member's watering tokens come back up to DAILY_WATERING_TOKENS once a day at the
 * daily reset (09:00 UTC+8).
 */
export class GuildFarm {
    static STATE_GROWING = 1;
    static STATE_READY = 2;
    static NO_SECONDS_LEFT = 0;
    static MS_PER_SECOND = 1000;
    static MS_PER_HOUR = 3600000;
    static MS_PER_DAY = 86400000;
    static CROP_CLASS = "gathering_orb_lvl0";
    static CROP_QUANTITY = 2;
    static WATER_ITEM_COUNT = 1;
    static WATER_CONTRIBUTION = 1n;
    static HELP_REWARDS = Object.freeze([
        Object.freeze({ itemClass: "decomposition_catalyst", quantity: 1 }),
        Object.freeze({ itemClass: "coupon_guild", quantity: 1 }),
    ]);
    static HELP_REWARD_KEY = "GameUI_Heroes_GuildHouse_Farm_HelpReward";
    static IS_BOUND = false;
    static WATERING_TOKEN_CLASS = "watering_can_token";
    static DAILY_WATERING_TOKENS = 5;
    static WATERING_TOKEN_RESET_UTC_HOUR = 1;

    /** @param {GuildFarmPlotsTable} plot @param {number} nowMs @returns {boolean} */
    static isReady(plot, nowMs) {
        return BigInt(plot.ready_at) <= BigInt(nowMs);
    }

    /**
     * the plot as the client is told it
     * @param {GuildFarmPlotsTable} plot @param {number} nowMs
     * @returns {{ plot_id: number, plot_type: number, plot_state: number, secondsLeft: number }}
     */
    static shown(plot, nowMs) {
        if (GuildFarm.isReady(plot, nowMs)) return { plot_id: plot.plot_id, plot_type: plot.plot_type, plot_state: GuildFarm.STATE_READY, secondsLeft: GuildFarm.NO_SECONDS_LEFT };
        // seconds left = floor((ready at - now) / 1000) + 1
        const secondsLeft = Math.floor((Number(plot.ready_at) - nowMs) / GuildFarm.MS_PER_SECOND) + 1;
        return { plot_id: plot.plot_id, plot_type: plot.plot_type, plot_state: GuildFarm.STATE_GROWING, secondsLeft };
    }

    /** @param {GuildFarmPlotsTable} plot @param {GuildFarmCropTable[]} crops @returns {GuildFarmCropTable | null} */
    static cropOf(plot, crops) {
        return crops.find(crop => crop.crop_id === plot.plot_type) ?? null;
    }

    /** @param {GuildFarmPlotsTable} plot @param {GuildFarmCropTable} crop @param {number} nowMs @returns {GuildFarmPlotsTable} */
    static harvested(plot, crop, nowMs) {
        // ready at = now + the crop's growth time
        return { ...plot, plot_state: GuildFarm.STATE_GROWING, ready_at: BigInt(nowMs + Math.round(crop.growth_seconds * GuildFarm.MS_PER_SECOND)) };
    }

    /** @param {GuildFarmPlotsTable} plot @param {GuildFarmHelpTable} help @returns {GuildFarmPlotsTable} */
    static watered(plot, help) {
        // ready at = ready at - the watering item's help time
        return { ...plot, ready_at: BigInt(plot.ready_at) - BigInt(Math.round(help.growth_help_seconds * GuildFarm.MS_PER_SECOND)) };
    }

    /** @param {number} nowMs @returns {number} the last daily reset at or before now, unix ms */
    static latestWateringTokenResetMs(nowMs) {
        // reset of today = midnight UTC + reset hour; before it, yesterday's
        const todayReset = Math.floor(nowMs / GuildFarm.MS_PER_DAY) * GuildFarm.MS_PER_DAY + GuildFarm.WATERING_TOKEN_RESET_UTC_HOUR * GuildFarm.MS_PER_HOUR;
        return todayReset <= nowMs ? todayReset : todayReset - GuildFarm.MS_PER_DAY;
    }

    /**
     * the watering tokens a guild member gets back on entering the world: up to the daily count, once per daily reset
     * @param {bigint | null} lastLogoutAtMs @param {number} heldTokens @param {number} nowMs @returns {number}
     */
    static wateringTokenRefill(lastLogoutAtMs, heldTokens, nowMs) {
        const isRefillDue = lastLogoutAtMs === null || Number(lastLogoutAtMs) < GuildFarm.latestWateringTokenResetMs(nowMs);
        // refill = daily count - held, not below 0
        return isRefillDue ? Math.max(0, GuildFarm.DAILY_WATERING_TOKENS - heldTokens) : 0;
    }
}
