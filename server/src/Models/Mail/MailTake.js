import { MailsTable } from "../../Repos/Char/Tables/MailsTable.js";
import { ItemGrants } from "../Item/ItemGrants.js";
import { AccountCurrencies } from "../Wallet/AccountCurrencies.js";
/** @import { ItemsTable } from "../../Repos/Item/Tables/ItemsTable.js" */
/** @import { ItemClassTable } from "../../Repos/Db3/Tables/ItemClassTable.js" */
/** @import { EquipItemTable } from "../../Repos/Db3/Tables/EquipItemTable.js" */
/** @import { ItemGrant } from "../Item/ItemPlacement.js" */
/** @import { HeldItemTable } from "../../Repos/Item/Tables/HeldItemTable.js" */

const BAG_STORAGE = 1;

/*
 * Taking the attachments of one mail (pure). Each attachment becomes new pieces for the char that copy its val, always bound;
 * the attachment item stays with the mail; a gold attachment goes to the account gold. A letter with a cash-on-delivery charge
 * (charge_gold) is taken by paying it from the account gold; too little gold refuses it (CHARGED). Result codes are the client's (856, 200): 856 has no
 * Expired code, an expired char mail answers NoItem.
 */
export class MailTake {
    static BOX = Object.freeze({ CHAR: "char", ACCOUNT: "account" });
    static REFUSAL = Object.freeze({ MISSING: "missing", TAKEN: "taken", EXPIRED: "expired", CHARGED: "charged", NO_ROOM: "no room" });
    static TAKEN = 0;
    static CHAR_RESULT = Object.freeze({ missing: 1, taken: 1, expired: 1, charged: 4, "no room": 2 });
    static ACCOUNT_RESULT = Object.freeze({ missing: 1, taken: 1, expired: 8, charged: 1, "no room": 3 });
    // placeholder: the arguments of the currency charge notice (the notice's arguments are not readable)
    static CHARGE_NOTICE_ARGS = Object.freeze([]);

    /**
     * why the mail cannot be taken now; null = it can
     * @param {MailsTable | null} mail the mail found in the box (null = not there)
     * @param {number | bigint} now unix ms
     */
    static refusalOf(mail, now) {
        if (mail === null) return MailTake.REFUSAL.MISSING;
        if (mail.is_received) return MailTake.REFUSAL.TAKEN;
        if (mail.expires_at !== null && BigInt(mail.expires_at) <= BigInt(now)) return MailTake.REFUSAL.EXPIRED;
        return null;
    }

    /**
     * the taker's account gold row after paying the letter's charge; null = too little gold
     * @template {{ val: { quantity: number } }} T
     * @param {T} gold the taker's account gold row @param {number} chargeGold the mail's charge_gold, above 0
     * @returns {T | null}
     */
    static goldAfterChargeOf(gold, chargeGold) {
        if (gold.val.quantity < chargeGold) return null;
        // gold after = gold before - charge_gold
        return { ...gold, val: { ...gold.val, quantity: gold.val.quantity - chargeGold } };
    }

    /** @param {number} quantity @returns {string[]} the gold toast's argument: the amount with a comma every three digits */
    static goldToastArgsOf(quantity) {
        return [String(quantity).replace(/\B(?=(\d{3})+(?!\d))/g, ",")];
    }

    /** the result byte of the answer; refusal null = taken @param {string} box MailTake.BOX @param {string | null} refusal */
    static resultOf(box, refusal) {
        if (refusal === null) return MailTake.TAKEN;
        return (box === MailTake.BOX.CHAR ? MailTake.CHAR_RESULT : MailTake.ACCOUNT_RESULT)[refusal];
    }

    /**
     * one bound grant per attachment, in attachment order, copying its val; a class that is not an item class goes to the bags as
     * one stack of the attachment's count
     * @param {ItemsTable[]} attachments
     * @param {{ items: ItemClassTable[], equipItems: EquipItemTable[] }} tables the db3 rows it reads
     * @returns {ItemGrant[]}
     */
    static grantsOf(attachments, { items, equipItems }) {
        return attachments.map(({ category, val }) => {
            const info = items.find(row => row.item_class_key === val.item_class_key);
            const quantity = val.quantity ?? 1;
            const equipment = equipItems.find(row => row.item_class_key === val.item_class_key);
            const grant = ItemGrants.ofClass({ itemClass: val.item_class_key, quantity, isBound: true }, {
                category, max_stack: info?.max_stack ?? quantity, storage: info?.storage ?? BAG_STORAGE,
            }, equipment);
            return { ...grant, val };
        });
    }

    /** @param {ItemGrant} grant @returns {string | null} the account currency a currency item attachment charges, null = an item */
    static currencyColumnOf(grant) {
        return AccountCurrencies.columnOfItemClass(grant.val.item_class_key);
    }

    /**
     * the held currency items the take stacks onto, as held before it: their row is used up with the claimed pieces
     * @param {HeldItemTable[]} held what the char holds before the take @param {{ id: bigint }[]} stacks ItemHandler.addCharItemsAsync stacks
     * @returns {HeldItemTable[]}
     */
    static stackedCurrencyItemsOf(held, stacks) {
        const stackedIds = new Set(stacks.map(item => item.id));
        return held.filter(item => stackedIds.has(item.id) && AccountCurrencies.columnOfItemClass(item.val.item_class_key) !== null);
    }

    /**
     * what the take charges into the account: per users column the VALUE times the count of every currency item attachment and of
     * every held currency item it stacks onto (that row is used up whole)
     * @param {ItemGrant[]} grants @param {HeldItemTable[]} stackedCurrencyItems MailTake.stackedCurrencyItemsOf
     * @returns {Map<string, bigint>}
     */
    static chargesOf(grants, stackedCurrencyItems) {
        const charges = new Map();
        const charge = (column, val, pieces) => {
            if (val.stored_value === undefined) throw new Error(`currency item ${val.item_class_key} without a VALUE`);
            // charge = VALUE x count
            const amount = BigInt(val.stored_value) * BigInt(pieces);
            charges.set(column, (charges.has(column) ? charges.get(column) : 0n) + amount);
        };
        for (const grant of grants) {
            const column = MailTake.currencyColumnOf(grant);
            if (column !== null) charge(column, grant.val, grant.quantity);
        }
        for (const item of stackedCurrencyItems) charge(AccountCurrencies.columnOfItemClass(item.val.item_class_key), item.val, item.val.quantity);
        return charges;
    }

    /** the mail after the take: read and received @param {MailsTable} mail @returns {MailsTable} */
    static takenMail(mail) {
        return Object.assign(new MailsTable(), mail, { is_read: true, is_received: true });
    }
}
