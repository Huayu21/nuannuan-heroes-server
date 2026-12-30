import { ItemRows } from "../Models/Item/ItemRows.js";
import { ItemTab } from "../Models/Item/ItemTab.js";
import { AccountGold } from "../Models/Wallet/AccountGold.js";
/** @import { CharRepo } from "../Repos/Char/CharRepo.js" */
/** @import { UserRepo } from "../Repos/User/UserRepo.js" */
/** @import { Db3Repo } from "../Repos/Db3/Db3Repo.js" */
/** @import { ItemRepo } from "../Repos/Item/ItemRepo.js" */
/** @import { Trans } from "../Repos/Db/Db.js" */
/** @import { ItemsTable } from "../Repos/Item/Tables/ItemsTable.js" */
/** @import { MailsTable } from "../Repos/Char/Tables/MailsTable.js" */

export class UserHandler {
    /**
     * a new account: the user row, the shared tab 30 and the account gold at 0 (AccountGold)
     * @param {Trans} trans @param {{ userRepo: UserRepo, itemRepo: ItemRepo }} repos
     * @param {{ sn: string, secondPassword: string, createdAt: bigint, goldCategory: string }} account goldCategory = accountGoldCategoryAsync
     */
    static async addAccountAsync(trans, { userRepo, itemRepo }, { sn, secondPassword, createdAt, goldCategory }) {
        const stored = await userRepo.insertUserAsync(trans, {
            id: Number(sn), sn, family_id: undefined, family_name: null, second_password: secondPassword,
            wallet_gold: 0n, nexon_cash: 0n, gold_2nd: 0n, payment_mileage: 0n,
            expedition_level: 1, expedition_exp: 0n, relic_points: 0, relic_points_today: 0,
            created_at: createdAt, last_login_at: null, returned_at: null, cafe_type: 0,
        });
        await userRepo.insertUserItemTabAsync(trans, { user_id: stored.id, tab_no: ItemTab.userTab30.no, expires_at: null });
        const gold = await itemRepo.insertItemAsync(trans, ItemRows.toRow({ category: goldCategory, val: AccountGold.newVal(AccountGold.CREATED_AMOUNT) }));
        await itemRepo.insertUserItemAsync(trans, { item_id: gold.id, user_id: stored.id, tab_no: AccountGold.TAB_NO, slot_idx: AccountGold.SLOT_IDX });
        return stored;
    }

    /** @param {Db3Repo} db3Repo @returns {Promise<string>} the db3 ItemClassInfo Category of gold, read before addAccountAsync's transaction */
    static async accountGoldCategoryAsync(db3Repo) {
        const goldClass = (await db3Repo.selectItemClassesAsync()).find(row => row.item_class_key === AccountGold.ITEM_CLASS);
        if (goldClass === undefined) throw new Error(`item class ${AccountGold.ITEM_CLASS} is not in ItemClassInfo`);
        return goldClass.category;
    }

    /**
     * a mail in the receiver's mailbox with its attachments: each item gets its row (ItemRepo.insertItemAsync) and is linked to the mail
     * @param {Trans} trans @param {CharRepo} charRepo @param {ItemRepo} itemRepo @param {bigint} toCharId @param {MailsTable} mail
     * @param {ItemsTable[]} items new rows, ids left undefined
     * @returns {Promise<MailsTable>} the stored mail
     */
    static async sendMailAsync(trans, charRepo, itemRepo, toCharId, mail, items) {
        const stored = await charRepo.insertMailAsync(trans, mail);
        await charRepo.insertCharMailAsync(trans, { mail_id: stored.id, char_id: toCharId });
        await UserHandler.attachMailItemsAsync(trans, charRepo, itemRepo, stored, items);
        return stored;
    }

    /**
     * a mail in the account's mailbox with its attachments, as sendMailAsync
     * @param {Trans} trans @param {CharRepo} charRepo @param {UserRepo} userRepo @param {ItemRepo} itemRepo @param {number} toUserId
     * @param {MailsTable} mail @param {ItemsTable[]} items new rows, ids left undefined
     * @returns {Promise<MailsTable>} the stored mail
     */
    static async sendUserMailAsync(trans, charRepo, userRepo, itemRepo, toUserId, mail, items) {
        const stored = await charRepo.insertMailAsync(trans, mail);
        await userRepo.insertUserMailAsync(trans, { mail_id: stored.id, user_id: toUserId });
        await UserHandler.attachMailItemsAsync(trans, charRepo, itemRepo, stored, items);
        return stored;
    }

    static async attachMailItemsAsync(trans, charRepo, itemRepo, stored, items) {
        for (const [sortOrder, item] of items.entries()) {
            const attached = await itemRepo.insertItemAsync(trans, ItemRows.toRow(item));
            await charRepo.insertMailItemAsync(trans, { item_id: attached.id, mail_id: stored.id, sort_order: sortOrder });
        }
    }
}
