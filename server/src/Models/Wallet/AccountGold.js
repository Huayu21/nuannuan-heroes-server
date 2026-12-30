import { ItemTab } from "../Item/ItemTab.js";

/*
 * The account's gold (pure): one items row of class gold that every char of the account holds (users_has_items, ItemTab.userTab52,
 * slot 0), bound, up to ItemTab.ACCOUNT_GOLD_MAX. Made with the account at 0 and never deleted: spent to 0 it stays at 0.
 */
export class AccountGold {
    static ITEM_CLASS = "gold";
    static TAB_NO = ItemTab.userTab52.no;
    static SLOT_IDX = 0;
    static IS_BOUND = true;
    static MAX = ItemTab.ACCOUNT_GOLD_MAX;
    static CREATED_AMOUNT = 0;

    /** @param {{ tab_no?: number, val: { item_class_key: string } }} item @returns {boolean} the account's gold row */
    static isAccountGold(item) {
        return item.tab_no === AccountGold.TAB_NO && item.val.item_class_key === AccountGold.ITEM_CLASS;
    }

    /** @template {{ tab_no?: number, val: object }} T @param {T[]} held @returns {T} the account's gold row among what a char holds */
    static of(held) {
        const gold = held.find(AccountGold.isAccountGold);
        if (gold === undefined) throw new Error("the char's account has no account gold row");
        return gold;
    }

    /** @param {{ tab_no?: number, val: { item_class_key: string } }} item @returns {boolean} the row is deleted at quantity 0: every item but the account gold, which stays at 0 */
    static isDeletedAtZero(item) {
        return !AccountGold.isAccountGold(item);
    }

    /** @param {number} amount @returns {{ item_class_key: string, quantity: number, is_bound: boolean }} a new gold row's val */
    static newVal(amount) {
        return { item_class_key: AccountGold.ITEM_CLASS, quantity: amount, is_bound: AccountGold.IS_BOUND };
    }
}
