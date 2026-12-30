// The account currencies of the wallet (users columns): by the payment type a product is priced or paid with (db3
// HeroesPaymentInfo NexonPaymentType: 13001 NPoint; 80132 / 80134 / 80136, HeroesPaymentTypeInt 2 GAMECOIN = hero coin, whose
// ItemClassEx is Gold_2nd; the zh-TW client pays hero coin as 80132, also for the catalog's 90136 rows, which db3 does not list)
// and by the item class that charges one (ItemClassEx Gold_2nd, compared in lower case). The mileage currency is not earned:
// no payment type reaches it.
export class AccountCurrencies {
    static NPOINT = "nexon_cash";
    static GOLD_2ND = "gold_2nd";
    static COLUMN_BY_PAYMENT_TYPE = Object.freeze({
        13001: AccountCurrencies.NPOINT,
        80132: AccountCurrencies.GOLD_2ND, 80134: AccountCurrencies.GOLD_2ND, 80136: AccountCurrencies.GOLD_2ND, 90136: AccountCurrencies.GOLD_2ND,
    });
    static COLUMN_BY_ITEM_CLASS = Object.freeze({ gold_2nd: AccountCurrencies.GOLD_2ND });

    /** @param {number} paymentType @returns {string | null} the users column, null = no wallet currency */
    static columnOfPaymentType(paymentType) {
        return Object.hasOwn(AccountCurrencies.COLUMN_BY_PAYMENT_TYPE, paymentType) ? AccountCurrencies.COLUMN_BY_PAYMENT_TYPE[paymentType] : null;
    }

    /** @param {string} itemClass @returns {string | null} the users column the item charges, null = an ordinary item */
    static columnOfItemClass(itemClass) {
        const key = itemClass.toLowerCase();
        return Object.hasOwn(AccountCurrencies.COLUMN_BY_ITEM_CLASS, key) ? AccountCurrencies.COLUMN_BY_ITEM_CLASS[key] : null;
    }
}
