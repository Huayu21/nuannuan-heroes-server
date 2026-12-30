import { BattleActivity } from "../Models/Activity/Battle/BattleActivity.js";
import { MailType } from "../Models/Mail/MailType.js";
import { ShopTrade } from "../Models/Shop/ShopTrade.js";
/** @import { CharRepo } from "../Repos/Char/CharRepo.js" */
/** @import { ItemRepo } from "../Repos/Item/ItemRepo.js" */
/** @import { Db3Repo } from "../Repos/Db3/Db3Repo.js" */

/*
 * What changes the rewards a char gets: its VVIP, its luck stone, the running events, its bonus, its AP stone and its EXP stone.
 * The events are the reward modifier contributions the caller passes; the settlement passes none (the activities follow a won battle
 * through the scheduler). Their rules are not wired yet: every modifier is the neutral one, and a reward is applied unchanged.
 * A win's gold goes into the account gold up to its max (ItemRepo.addGoldAsync, AccountGold.MAX); what does not fit is mailed to the char.
 */
export class RewardHandler {
    static NO_VVIP = null;
    static NO_LUCK_STONE = null;
    static NO_BONUS = null;
    static NO_AP_STONE = null;
    static NO_EXP_STONE = null;
    static WIN_GOLD_IS_BOUND = true;
    static WIN_GOLD_OVERFLOW_MAIL_TITLE = "#GameUI_Heroes_GoldMarket_Buy_give_Mail_Title";
    static WIN_GOLD_OVERFLOW_MAIL_BODY = "";
    static NO_CHARGE_GOLD = 0;
    static NO_MAIL_EXPIRY = null;

    /**
     * the modifiers of a char's rewards at now
     * @param {{ charRepo: CharRepo, itemRepo: ItemRepo, db3Repo: Db3Repo }} deps @param {bigint} charId @param {number} now unix ms
     * @param {(object | null)[]} activityRewardModifiers the rewardModifier of every running battle activity's result, BattleActivity.NO_REWARD_MODIFIER = none
     * @returns {Promise<{ vvip: object | null, luckStone: object | null, events: object[], bonus: object | null, apStone: object | null, expStone: object | null }>}
     */
    static async rewardModifiersAsync(deps, charId, now, activityRewardModifiers) {
        return {
            vvip: RewardHandler.NO_VVIP,
            luckStone: RewardHandler.NO_LUCK_STONE,
            events: activityRewardModifiers.filter(modifier => modifier !== BattleActivity.NO_REWARD_MODIFIER),
            bonus: RewardHandler.NO_BONUS,
            apStone: RewardHandler.NO_AP_STONE,
            expStone: RewardHandler.NO_EXP_STONE,
        };
    }

    /**
     * the rewards record a char gets from a planned one (Runtime.questRewards form: the goals' exp / gold / ap, the result lines, the drops)
     * @param {object} plannedRewards @param {{ vvip: object | null, luckStone: object | null, events: object[], bonus: object | null, apStone: object | null, expStone: object | null }} modifiers
     * @returns {object}
     */
    static applyModifiers(plannedRewards, modifiers) {
        return plannedRewards;
    }

    /**
     * the gold item a win's gold is added to (ItemRepo.addGoldAsync, the account gold): its db3 category and max stack, and the binding of the overflow mail's gold
     * @param {Db3Repo} db3Repo @returns {Promise<{ category: string, maxStack: number, isBound: boolean }>}
     */
    static async winGoldClassAsync(db3Repo) {
        const goldClass = (await db3Repo.selectItemClassesAsync()).find(row => row.item_class_key === ShopTrade.GOLD);
        if (goldClass === undefined) throw new Error(`item class ${ShopTrade.GOLD} is not in ItemClassInfo`);
        return { category: goldClass.category, maxStack: goldClass.max_stack, isBound: RewardHandler.WIN_GOLD_IS_BOUND };
    }

    /**
     * the mail that carries a win's gold overflow (the gold ItemRepo.addGoldAsync could not add) to the char: a system mail, its attachment
     * one gold item of the overflow
     * @param {{ category: string, isBound: boolean }} goldClass winGoldClassAsync @param {number} overflow @param {number} now unix ms
     * @returns {{ mail: object, items: { category: string, val: object }[] }}
     */
    static winGoldOverflowMail({ category, isBound }, overflow, now) {
        return {
            mail: {
                mail_type: MailType.SYSTEM, from_char_id: null, mail_title: RewardHandler.WIN_GOLD_OVERFLOW_MAIL_TITLE, mail_body: RewardHandler.WIN_GOLD_OVERFLOW_MAIL_BODY,
                charge_gold: RewardHandler.NO_CHARGE_GOLD, sent_at: BigInt(now), expires_at: RewardHandler.NO_MAIL_EXPIRY, is_read: false, is_received: false,
            },
            items: [{ category, val: { item_class_key: ShopTrade.GOLD, quantity: overflow, is_bound: isBound } }],
        };
    }
}
