import { AccountCurrencies } from "../Wallet/AccountCurrencies.js";
/** @import { CashShopProduct } from "./CashShopCatalog.js" */
/** @import { UsersTable } from "../../Repos/User/Tables/UsersTable.js" */
/** @import { UserCharTable } from "../../Repos/User/Tables/UserCharTable.js" */

/**
 * @typedef {object} MallGrant a product into the account's mall storage (bought, not yet taken): ItemHandler.addCharItemsAsync
 * writes it as a users_has_mall_items row
 * @property {{ user_id: number, product_no: number, item_class_key: string, quantity: number, price: number, payment_type: number, char_id: bigint }} mall
 */

/*
 * A web shop purchase (pure): the product paid in the currency of its payment type, then kept in the mall storage until a take.
 * The storage row's quantity is the catalog quantity times the bought count, its price what was paid.
 */
export class MallPurchase {
    static REFUSAL = Object.freeze({
        UNKNOWN_PRODUCT: "unknown product", NO_CURRENCY: "not a wallet currency",
        NO_COUNT: "no count", NO_ACCOUNT: "no account", NOT_ACCOUNT_CHAR: "not a char of the account", GIFT: "gift", NO_FUNDS: "too little currency",
    });
    static NO_GIFT = 0n;
    // a catalog entry of quantity 0 gives this many pieces (placeholder: what the client shows for 0 is not known)
    static ZERO_QUANTITY_PIECES = 1;
    static NO_EXPIRY_DAYS = Object.freeze([0, 65535]);
    // a product taken from the storage is not bound (assumption: its bind flag is not known)
    static IS_BOUND = false;
    static DAY_MS = 86_400_000;

    /**
     * @param {{ product: CashShopProduct | null, purchase: { quantity: number, characterId: bigint, giftCharacterId: bigint, paymentType: number },
     *   user: UsersTable | null, buyer: UserCharTable | null }} order buyer = the account row of the buying char, null = none
     * @returns {{ refusal: string } | { refusal: null, column: string, cost: bigint, mallGrant: MallGrant }}
     */
    static planOf({ product, purchase, user, buyer }) {
        const { REFUSAL } = MallPurchase;
        if (product === null) return { refusal: REFUSAL.UNKNOWN_PRODUCT };
        // the order is paid in the currency the client paid with (it offers only the currencies the product allows)
        const column = AccountCurrencies.columnOfPaymentType(purchase.paymentType);
        if (column === null) return { refusal: REFUSAL.NO_CURRENCY };
        if (purchase.quantity < 1) return { refusal: REFUSAL.NO_COUNT };
        if (purchase.giftCharacterId !== MallPurchase.NO_GIFT) return { refusal: REFUSAL.GIFT };
        if (user === null) return { refusal: REFUSAL.NO_ACCOUNT };
        if (buyer === null || buyer.user_id !== user.id) return { refusal: REFUSAL.NOT_ACCOUNT_CHAR };
        // cost = price x count
        const cost = BigInt(product.price) * BigInt(purchase.quantity);
        if (BigInt(user[column]) < cost) return { refusal: REFUSAL.NO_FUNDS };
        return {
            refusal: null, column, cost,
            mallGrant: {
                mall: {
                    user_id: user.id, product_no: product.productNo, item_class_key: product.itemClassKey,
                    quantity: MallPurchase.piecesOf(product, purchase.quantity), price: Number(cost), payment_type: purchase.paymentType, char_id: purchase.characterId,
                },
            },
        };
    }

    /** @param {CashShopProduct} product @param {number} count bought @returns {number} catalog quantity x count */
    static piecesOf(product, count) {
        return (product.quantity === 0 ? MallPurchase.ZERO_QUANTITY_PIECES : product.quantity) * count;
    }

    /** @param {CashShopProduct} product @param {number} now unix ms @returns {number | null} now + days x 86,400,000; null = no expiry */
    static expiresAtOf(product, now) {
        if (MallPurchase.NO_EXPIRY_DAYS.includes(product.durationDays)) return null;
        return now + product.durationDays * MallPurchase.DAY_MS;
    }
}
