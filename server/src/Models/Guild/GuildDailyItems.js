/** @import { GuildDailySkillRankTable } from "../../Repos/Db3/Tables/GuildDailySkillRankTable.js" */

// The daily guild items of a char with a guild, once a day at login: each daily-item guild skill tops its item up to the
// skill rank's arg (notice 1055), and the guild mission gives its medals (535 each, then the item rows 1065).
// Off for now: nothing is granted or sent while IS_ENABLED is false.
export class GuildDailyItems {
    static IS_ENABLED = false;
    static SKILL_RANK = 3;
    // db3 GuildSkillInfo ID of each daily-item skill -> the item it gives
    static ITEM_OF_SKILL = Object.freeze({ 7: "coupon_cash_raid_1_guild", 8: "guild_highest_feather", 9: "guild_advanced_feather" });
    static SUCCESS_KEY = "GameUI_Heroes_GuildSkillItemProcess_Sucess";
    static ALREADY_ENOUGH_KEY = "GameUI_Heroes_GuildSkillItemProcess_Already_Enough";
    static ALREADY_ENOUGH_UNKNOWN_2 = "2";
    static ITEMS_BOUND = true;
    // the guild mission's medals: MEDAL_INFORMS informs, each giving MEDAL_QUANTITY
    static MEDAL_ITEM_CLASS = "coupon_guild";
    static MEDAL_QUANTITY = 3;
    static MEDAL_INFORMS = 2;
    static INFORM_KEY = "GameUI_Heroes_IngameGuildDialog_V2_GuildMission";
    static INFORM_MESSAGE = "GameUI_Heroes_GiveItem_Popup_Msg";

    /** @param {boolean} hasGuild @returns {boolean} true = the char gets its daily guild items */
    static isGrantedFor(hasGuild) {
        return this.IS_ENABLED && hasGuild;
    }

    /**
     * @param {GuildDailySkillRankTable[]} ranks the daily-item skills' ranks
     * @param {(itemClass: string) => number} heldOf the pieces of an item the char holds
     * @returns {{ itemClass: string, given: number, held: number }[]} each daily item, by skill id
     */
    static topUpsOf(ranks, heldOf) {
        return ranks.filter(rank => rank.skill_rank === this.SKILL_RANK).map(rank => {
            const itemClass = this.ITEM_OF_SKILL[rank.skill_id];
            if (itemClass === undefined) throw new Error(`guild daily item skill ${rank.skill_id} has no item`);
            const held = heldOf(itemClass);
            // given = arg − held, not below 0
            return { itemClass, given: Math.max(0, rank.arg - held), held };
        });
    }

    /** @param {{ itemClass: string, given: number, held: number }} topUp @returns {[string, string[]]} the 1055 notice's key and args */
    static noticeOf({ itemClass, given, held }) {
        if (given > 0) return [this.SUCCESS_KEY, [itemClass, String(given), String(held + given)]];
        return [this.ALREADY_ENOUGH_KEY, [itemClass, this.ALREADY_ENOUGH_UNKNOWN_2, String(held)]];
    }

    /** @returns {string[]} a medal inform's args */
    static medalInformArgs() {
        return [this.MEDAL_ITEM_CLASS, String(this.MEDAL_QUANTITY)];
    }
}
