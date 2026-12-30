import { CharacterRows } from "../Models/Char/CharacterRows.js";
import { TagManager } from "../Models/TagManager.js";
import { ItemAttributes } from "../Models/Item/ItemAttributes.js";
import { ItemUse } from "../Models/Item/ItemUse.js";
import { ApCapsule } from "../Models/Item/ApCapsule.js";
import { GainedItems } from "../Models/Item/GainedItems.js";
import { Db3Repo } from "../Repos/Db3/Db3Repo.js";
import { CharHandler } from "./CharHandler.js";
/** @import { CharRepo } from "../Repos/Char/CharRepo.js" */
/** @import { QuickBulkBoxTable } from "../Repos/Db3/Tables/QuickBulkBoxTable.js" */
/** @import { GainedItem } from "../Models/Item/GainedItems.js" */
import { InventoryRows } from "../Models/Item/InventoryRows.js";
import { ItemPlacement } from "../Models/Item/ItemPlacement.js";
import { ItemRows } from "../Models/Item/ItemRows.js";
/** @import { ItemRepo } from "../Repos/Item/ItemRepo.js" */
/** @import { Trans } from "../Repos/Db/Db.js" */
/** @import { HeldItemTable } from "../Repos/Item/Tables/HeldItemTable.js" */
/** @import { InventoryRowTable } from "../Repos/Item/Tables/InventoryRowTable.js" */
/** @import { ItemGrant } from "../Models/Item/ItemPlacement.js" */
/** @import { MallGrant } from "../Models/Shop/MallPurchase.js" */
/** @import { UsersHasMallItemsTable } from "../Repos/Item/Tables/UsersHasMallItemsTable.js" */

/**
 * @typedef {object} AddedCharItems the grants placed, not yet written
 * @property {null} refusal
 * @property {bigint} charId
 * @property {number} classId
 * @property {object[]} stacks held stacks with their new quantity
 * @property {InventoryRowTable[]} stackRows their item rows
 * @property {object[]} newItems the new items with their tab and slot
 * @property {UsersHasMallItemsTable[]} mallItems the mall storage rows, order_no left undefined
 * @property {(trans: Trans) => Promise<InventoryRowTable[]>} writeAsync writes them all: the mall storage rows, the stacks, the new
 *   items; returns the stacks' rows, then the new items' rows
 */

export class ItemHandler {
    static REFUSAL = Object.freeze({ NO_ROOM: "NO_ROOM" });

    /**
     * the one way a char gains items (normal, costume, boxed and cash-shop items alike): the bag grants (GainedItems.grantsOf,
     * ItemGrants, MailTake.grantsOf) placed on what the char holds (ItemPlacement: stacks first, then free slots of the open tabs,
     * the wallet tab for currencies); a mall grant (MallPurchase: a bought product) goes to the account's mall storage as one row.
     * Everything is read now; the returned writeAsync writes inside the caller's transaction (one database backend: no read while a
     * transaction is open). No room = refused, nothing to write
     * @param {ItemRepo} itemRepo
     * @param {{ charId: bigint, classId: number, now: bigint, heldAfter: HeldItemTable[] | null }} char heldAfter = what the char
     *   holds after the caller's own changes in the same action (a used box, paid stacks), null = as stored
     * @param {(ItemGrant | MallGrant)[]} grants
     * @returns {Promise<{ refusal: string } | AddedCharItems>}
     */
    static async addCharItemsAsync(itemRepo, { charId, classId, now, heldAfter }, grants) {
        const mallItems = grants.filter(ItemHandler.isMallGrant).map(grant => ({ ...grant.mall, purchased_at: now }));
        const bagGrants = grants.filter(grant => !ItemHandler.isMallGrant(grant));
        const placement = bagGrants.length === 0 ? { stacks: [], newItems: [] } : await ItemHandler._placeAsync(itemRepo, { charId, now, heldAfter }, bagGrants);
        if (placement === null) return { refusal: ItemHandler.REFUSAL.NO_ROOM };
        const { stacks, newItems } = placement;
        const stackRows = stacks.length === 0 ? [] : InventoryRows.withVals(ItemRows.fromRows(await itemRepo.selectInventoryRowsAsync(stacks.map(item => item.id))), stacks);
        return {
            refusal: null, charId, classId, stacks, stackRows, newItems, mallItems,
            writeAsync: async trans => {
                for (const mallItem of mallItems) await itemRepo.insertMallItemAsync(trans, mallItem);
                return await ItemHandler.writePlacedItemsAsync(trans, itemRepo, { charId, classId, stacks, stackRows, newItems });
            },
        };
    }

    /** @param {ItemGrant | MallGrant} grant @returns {boolean} true = a product into the mall storage */
    static isMallGrant(grant) {
        return Object.hasOwn(grant, "mall");
    }

    static async _placeAsync(itemRepo, { charId, now, heldAfter }, grants) {
        const held = heldAfter ?? ItemRows.fromRows(await itemRepo.selectHeldItemsAsync(charId));
        const tabs = await itemRepo.selectOpenItemTabsAsync(charId, now);
        return ItemPlacement.plan(grants, held, tabs.map(tab => tab.tab_no));
    }

    /**
     * placed items written: the stacks updated, the new items inserted and given to the char (a trade that places its own
     * items, ShopTrade, writes through here)
     * @param {Trans} trans @param {ItemRepo} itemRepo
     * @param {{ charId: bigint, classId: number, stacks: object[], stackRows: InventoryRowTable[], newItems: { category: string, val: object, tabNo: number, slotIdx: number | null }[] }} placed
     * @returns {Promise<InventoryRowTable[]>} the stacks' rows, then the new items' rows
     */
    static async writePlacedItemsAsync(trans, itemRepo, { charId, classId, stacks, stackRows, newItems }) {
        for (const item of stacks) await itemRepo.updateItemAsync(trans, ItemRows.toRow(item));
        const added = [];
        for (const { category, val, tabNo, slotIdx } of newItems) {
            const stored = await itemRepo.insertItemAsync(trans, ItemRows.toRow({ category, val }));
            await itemRepo.insertCharItemAsync(trans, { item_id: stored.id, char_id: charId, tab_no: tabNo, slot_idx: slotIdx });
            added.push(InventoryRows.ofNew({ ...ItemRows.fromRow(stored), tab_no: tabNo, slot_idx: slotIdx }, classId));
        }
        return [...stackRows, ...added];
    }

    /**
     * quantity - count. A bag use (BAG) gives the box's db3 contents (Db3Repo.selectPackageContentsAsync, a FIXED recipe: count
     * boxes opened one after the other) or, without them, ItemUse.effectOf; a quick bulk use (QUICK_BULK) gives the
     * QuickBulkRandomItemInfo box's recipe count times (an item of no such box = NOT_USABLE); a select package choice
     * (SELECT_PACKAGE) gives its SelectPackageRecipe row of ItemNo choiceNo once per box (none for the char's class = NOT_USABLE). The gained items are placed by
     * ItemHandler.addCharItemsAsync on the held items after the use
     * @param {CharRepo} charRepo @param {ItemRepo} itemRepo @param {Db3Repo} db3Repo @param {bigint} charId
     * @param {{ kind: string, itemId?: bigint, itemClasses?: string[], count?: number, isUsableClass?: (itemClass: string) => boolean,
     *   isInQuest?: boolean, shownClasses?: string[], consumedClasses?: string[], now: bigint,
     *   isPracticeMode?: boolean, pickOne?: <T>(list: T[]) => T, choiceNo?: number }} request now unix ms; isPracticeMode = a practice fight (no titles); consumedClasses = the
     *   classes a QUICK_SLOT use may take (ItemUse.consumedClassesOf); pickOne = the random pick of a recipe's pick rows (BAG, QUICK_BULK)
     * @returns {Promise<{ refusal: string, itemClass: string | null } | { charId: bigint, kind: string, count: number, itemClass: string,
     *   used: object, usedRow: InventoryRowTable, gained: GainedItem[], quickBulkBox: QuickBulkBoxTable | null, changed: object[],
     *   rows: InventoryRowTable[], usedUp: bigint[], added: object | null, titleEvent: object }>} added = ItemHandler.addCharItemsAsync, null = nothing gained
     */
    static async planItemUseAsync(charRepo, itemRepo, db3Repo, charId, request) {
        const { kind, itemId = null, itemClasses = [], count = 1, isUsableClass = () => true, isInQuest = false, shownClasses = [], consumedClasses = [], now, isPracticeMode = false, pickOne, choiceNo } = request;
        const { KIND, REFUSAL } = ItemUse;
        const items = await db3Repo.selectItemClassesAsync();
        const held = itemId !== null
            ? ItemRows.fromRow(await itemRepo.selectHeldItemAsync(charId, itemId))
            : (ItemRows.fromRows(await itemRepo.selectHeldItemsOfClassesAsync(charId, itemClasses))).find(item => item.val.quantity > 0) ?? null;
        if (held === null || !(held.val.quantity > 0)) {
            const isItem = itemId !== null || items.some(row => itemClasses.includes(row.item_class_key));
            return { refusal: isItem ? REFUSAL.NOT_HELD : REFUSAL.NOT_ITEM, itemClass: held?.val.item_class_key ?? null };
        }
        const itemClass = held.val.item_class_key;
        const info = items.find(row => row.item_class_key === itemClass);
        const refusal = isUsableClass(itemClass) ? ItemUse.refusalOf(kind, itemClass, info, isInQuest, consumedClasses) : REFUSAL.NOT_USABLE;
        if (refusal !== null) return { refusal, itemClass };
        if (!Number.isInteger(count) || count < 1 || count > held.val.quantity) return { refusal: REFUSAL.COUNT, itemClass };

        const used = { ...held, val: { ...held.val, quantity: held.val.quantity - count } };
        const isBoxUse = kind === KIND.BAG || kind === KIND.QUICK_BULK || kind === KIND.SELECT_PACKAGE;
        const char = isBoxUse ? CharacterRows.fromRow(await charRepo.selectCharAsync(null, charId)) : null;
        const classId = char === null ? null : char.class_id;
        const capsuleAp = kind === KIND.BAG && info?.category === ApCapsule.CATEGORY ? ApCapsule.apOf(held.val) : null;
        // AP after = AP before + capsule AP x capsules used
        const apAfter = capsuleAp === null ? null : char.ap + capsuleAp * count;
        let gained = [];
        let quickBulkBox = null;
        if (isBoxUse) {
            const opener = { classId, now: Number(now), pickOne, itemClasses: items };
            if (kind === KIND.SELECT_PACKAGE) {
                const contents = (await db3Repo.selectPackageContentsAsync()).get(itemClass);
                const choices = contents?.kind === Db3Repo.PACKAGE_KIND.SELECT ? contents.rows.filter(row => row.item_no === choiceNo) : [];
                gained = GainedItems.ofBoxes(choices, opener, count);
                if (gained.length === 0) return { refusal: REFUSAL.NOT_USABLE, itemClass };
            } else if (kind === KIND.QUICK_BULK) {
                quickBulkBox = (await db3Repo.selectQuickBulkBoxesAsync()).get(itemClass) ?? null;
                if (quickBulkBox === null) return { refusal: REFUSAL.NOT_USABLE, itemClass };
                gained = GainedItems.ofBoxes(quickBulkBox.rows, opener, count);
            } else if (capsuleAp === null) {
                const contents = (await db3Repo.selectPackageContentsAsync()).get(itemClass);
                const fromDb3 = contents?.kind === Db3Repo.PACKAGE_KIND.FIXED ? GainedItems.ofBoxes(contents.rows, opener, count) : [];
                gained = fromDb3.length > 0 ? fromDb3 : ItemUse.effectOf(kind, itemClass, count).grants.map(GainedItems.plain);
            }
        }
        let added = null;
        if (gained.length > 0) {
            const grants = GainedItems.grantsOf(gained, items, await db3Repo.selectEquipItemsAsync());
            const heldAfter = (ItemRows.fromRows(await itemRepo.selectHeldItemsAsync(charId)))
                .map(item => (item.id === used.id ? { ...item, val: used.val } : item))
                .filter(item => item.id !== used.id || used.val.quantity > 0);
            added = await ItemHandler.addCharItemsAsync(itemRepo, { charId, classId, now, heldAfter }, grants);
            if (added.refusal !== null) return { refusal: REFUSAL.NO_ROOM, itemClass };
        }
        const stacks = added === null ? [] : added.stacks;
        const isStacked = stacks.some(item => item.id === used.id);
        const changed = [...(isStacked ? [] : [used]), ...stacks];
        const [usedRow] = InventoryRows.withVals(ItemRows.fromRows(await itemRepo.selectInventoryRowsAsync([used.id])), changed);
        let rows;
        let usedUp = [];
        if (isBoxUse) {
            rows = used.val.quantity > 0 && !isStacked ? [usedRow] : [];
            usedUp = used.val.quantity === 0 ? [used.id] : [];
        } else {
            const shown = shownClasses.length === 0 ? [] : (ItemRows.fromRows(await itemRepo.selectHeldItemsOfClassesAsync(charId, shownClasses))).map(item => item.id);
            const ids = [...shown, ...changed.map(item => item.id).filter(id => !shown.includes(id))];
            rows = ids.length === 1 && ids[0] === used.id ? [usedRow] : InventoryRows.withVals(ItemRows.fromRows(await itemRepo.selectInventoryRowsAsync(ids)), changed);
        }
        // a practice fight (isPracticeMode) counts no titles
        const titleEvent = isPracticeMode ? { counts: [], questKey: null }
            : await CharHandler.titleEventAsync(charRepo, db3Repo, charId, "use_" + itemClass, null, count);
        return { charId, kind, count, itemClass, isThrown: info?.category === ItemUse.THROWN_CATEGORY, used, usedRow, gained, quickBulkBox, changed, rows, usedUp, added, titleEvent, apAfter };
    }

    /**
     * @param {Trans} trans @param {CharRepo} charRepo @param {ItemRepo} itemRepo @param {object} use planItemUseAsync @param {bigint} now unix ms
     * @returns {Promise<{ rows: InventoryRowTable[], usedUp: bigint[], moved: { row: object, change: string }[] }>}
     */
    static async writeItemUseAsync(trans, charRepo, itemRepo, use, now) {
        const { charId, used, count, added, titleEvent, apAfter } = use;
        // the repo uses the pieces up and says what is left; any other answer than the planned quantity is a failure for the service
        const left = await itemRepo.updateConsumedItemAsync(trans, used.id, count);
        if (left !== used.val.quantity) throw new Error(`item ${used.id}: using ${count} left ${left}, ${used.val.quantity} planned`);
        const gainedRows = added === null ? [] : await added.writeAsync(trans);
        if (apAfter !== null) await charRepo.updateCharApAsync(trans, charId, apAfter);
        const moved = await CharHandler.writeTitlesAsync(trans, charRepo, charId, titleEvent, now);
        return { rows: [...use.rows, ...gainedRows], usedUp: use.usedUp, moved };
    }

    /**
     * @param {Db3Repo} db3Repo @param {{ rows: InventoryRowTable[], usedUp: bigint[] }} written writeItemUseAsync @param {string} nowTicks
     * @returns {Promise<Buffer>}
     */
    static async itemUseRowsAnswerAsync(db3Repo, { rows, usedUp }, nowTicks) {
        return TagManager.UpsertItems.serialize(await ItemHandler.withEnchantLinesAsync(db3Repo, rows), nowTicks, usedUp);
    }

    /**
     * the rows as the item Tags encode them: each with the stat line count of its prefix and suffix in use (db3 EnchantInfo)
     * @param {Db3Repo} db3Repo @param {InventoryRowTable[]} rows
     * @returns {Promise<(InventoryRowTable & { prefix_line_count: number, suffix_line_count: number })[]>}
     */
    static async withEnchantLinesAsync(db3Repo, rows) {
        const linesByEnchant = Map.groupBy(await db3Repo.selectEnchantLinesAsync(), line => line.enchant_key);
        return rows.map(row => ({
            ...row,
            prefix_line_count: ItemAttributes.enchantLineCount(row.val.prefix_slots, row.val.prefix_idx, linesByEnchant),
            suffix_line_count: ItemAttributes.enchantLineCount(row.val.suffix_slots, row.val.suffix_idx, linesByEnchant),
        }));
    }
}
