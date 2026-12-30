/** @import { ExpeditionMemberBonusTable } from "../../Repos/Db3/Tables/ExpeditionMemberBonusTable.js" */

// the account expedition's level as shown, and the expedition buff's level by the account's qualified chars
export class ExpeditionBonus {
    static BUFF_KEY = "expedition_one_buff_for_4";
    static NO_BUFF = null;
    static SHOW_MAX_LEVEL = true;
    // the top level of db3's expedition level table (ExpeditionLevelUpExpInfo)
    static MAX_LEVEL = 60;
    static MAX_LEVEL_EXP = 0n;

    /**
     * @param {ExpeditionMemberBonusTable[]} bonuses by member count
     * @param {number} qualifiedCount the account's chars at the expedition's required level
     * @returns {number | null} the buff level of the row of that count (the last row past it), NO_BUFF below the first row
     */
    static buffLevelOf(bonuses, qualifiedCount) {
        const eligible = bonuses.filter(bonus => bonus.member_count <= qualifiedCount);
        if (eligible.length === 0) return this.NO_BUFF;
        const [key, level] = eligible.at(-1).real_bonus_status_effect.split(" ");
        if (key !== this.BUFF_KEY) throw new Error(`expedition bonus of ${qualifiedCount}: ${key} is not ${this.BUFF_KEY}`);
        return Number(level);
    }

    /**
     * @param {{ expedition_level: number, expedition_exp: bigint }} user
     * @returns {{ expedition_level: number, expedition_exp: bigint }} SHOW_MAX_LEVEL = MAX_LEVEL with MAX_LEVEL_EXP, else the account's own
     */
    static shownLevelOf(user) {
        if (!this.SHOW_MAX_LEVEL) return { expedition_level: user.expedition_level, expedition_exp: user.expedition_exp };
        return { expedition_level: this.MAX_LEVEL, expedition_exp: this.MAX_LEVEL_EXP };
    }
}
