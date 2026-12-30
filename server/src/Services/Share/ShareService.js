import { StaticContent } from "../../Models/Share/StaticContent.js";
import { MallPurchase } from "../../Models/Shop/MallPurchase.js";
import { ItemHandler } from "../../Handlers/ItemHandler.js";
/** @import { ShareRepo } from "../../Repos/Share/ShareRepo.js" */
/** @import { CashShopProduct } from "../../Models/Shop/CashShopCatalog.js" */

export class ShareService {
    constructor({ db, shareRepo, staticContents, resources, language, version, runtime, userRepo, charRepo, itemRepo, cashShopProducts }) {
        this._db = db;
        this._shareRepo = shareRepo;
        this._staticContents = staticContents;
        this._resources = resources;
        this._runtime = runtime;
        this._userRepo = userRepo;
        this._charRepo = charRepo;
        this._itemRepo = itemRepo;
        /** @type {Map<number, CashShopProduct>} */
        this._cashShopProducts = cashShopProducts;
        const files = [...resources.entries()]
            .map(([path, { size, sha256, isGzip }]) => ({ path, size, sha256, gzip: isGzip }))
            .sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
        this._manifest = { version, language, files };
    }

    manifest() {
        return this._manifest;
    }

    /** P2-02/P2-03: the wire bytes are no longer held in memory; the descriptor opens them on demand, optionally a byte range @param {string} pathname a resource's dst @returns {{ isGzip: boolean, sha256: string, wireSizeAsync: () => Promise<number>, openWireAsync: (range: { start: number, end: number } | null) => Promise<import("node:stream").Readable> } | null} null = not a resource */
    resourceFile(pathname) {
        return this._resources.get(pathname) ?? null;
    }

    async staticContentAsync(pathname) {
        return this._staticContents.get(pathname) ?? null;
    }

    /** @returns {Promise<Buffer>} */
    async localizedTextFileAsync() {
        return StaticContent.localizedTextFile(await this._shareRepo.selectLocalizedTextsAsync());
    }

    /** the pg result of each statement: { command, rowCount, rows }, an array of them for several statements @param {string} sql */
    async runSqlAsync(sql) {
        const result = await this._db.queryAsync(sql);
        return [result].flat().map(({ command, rowCount, rows }) => ({ command, rowCount, rows }));
    }

    /**
     * a web shop purchase (Purchase.aspx): the product's price taken from the currency of its payment type and the product put in
     * the account's mall storage (ItemHandler.addCharItemsAsync), in one transaction; a refusal writes nothing
     * @param {{ sn: string, productNo: number, quantity: number, characterId: bigint, giftCharacterId: bigint, paymentType: number }} purchase
     * @returns {Promise<boolean>} true = bought
     */
    async purchaseAsync(purchase) {
        const user = await this._userRepo.selectUserBySnAsync(purchase.sn);
        const buyer = await this._userRepo.selectUserCharAsync(purchase.characterId);
        const plan = MallPurchase.planOf({ product: this._cashShopProducts.get(purchase.productNo) ?? null, purchase, user, buyer });
        if (plan.refusal !== null) return false;
        const char = await this._charRepo.selectCharAsync(null, purchase.characterId);
        const now = BigInt(this._runtime.nowUnixMs());
        const added = await ItemHandler.addCharItemsAsync(this._itemRepo, { charId: purchase.characterId, classId: char.class_id, now, heldAfter: null }, [plan.mallGrant]);
        if (added.refusal !== null) return false;
        const trans = await this._db.beginAsync();
        try {
            await this._userRepo.updateUserAsync(trans, { ...user, [plan.column]: BigInt(user[plan.column]) - plan.cost });
            await added.writeAsync(trans);
            await trans.commitAsync();
        } catch (error) {
            await trans.rollbackAsync();
            throw error;
        }
        return true;
    }
}
