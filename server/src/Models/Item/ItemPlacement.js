import { isDeepStrictEqual } from "node:util";
import { ItemTab } from "./ItemTab.js";
import { AccountGold } from "../Wallet/AccountGold.js";
/** @import { HeldItemTable } from "../../Repos/Item/Tables/HeldItemTable.js" */

const FASHION_TAB = ItemTab.charTab80.no;
const CASH_TAB = ItemTab.charTab100.no;
const WALLET_TAB = ItemTab.charTab101.no;
const bagTabNos = Object.entries(ItemTab)
    .filter(([name, { no, pages }]) => name.startsWith("charTab") && pages !== undefined && no !== FASHION_TAB && no !== CASH_TAB)
    .map(([, tab]) => tab.no).toSorted((a, b) => a - b);
const stackValuesOf = ({ quantity, is_bound: isBound, expires_at: expiresAt, ...values }) => ({
    ...values, is_bound: isBound ?? false, expires_at: expiresAt ?? null,
});

/**
 * @typedef {object} ItemGrant pieces of one item class given to a char
 * @property {string} itemClass
 * @property {number} quantity pieces
 * @property {boolean} isBound
 * @property {string} category items.category of a new item
 * @property {number} maxStack pieces in one slot (1 for equipment)
 * @property {number | null} durability max durability of equipment, null for any other item
 * @property {number} storage the item class's storage: where the pieces go (ItemPlacement.STORAGE); any other value = the bags; gold
 *   goes to the account gold whatever its storage, up to AccountGold.MAX
 * @property {object} [val] the item the pieces copy (a mail attachment): its class, values and expiry
 */

export class ItemPlacement {
    static STORAGE = Object.freeze({ BAG: 1, CASH: 2, WALLET: 3 });
    static FASHION_CATEGORIES = Object.freeze(["HAIR", "INNERARMOR", "BODYSHAPE", "MAKEUP", "FACEPAINTING", "LENS", "BEARD"]);

    static isFashion(category) {
        return category.startsWith("AVATAR_") || ItemPlacement.FASHION_CATEGORIES.includes(category);
    }

    static freeSlots(held, openTabNos, needed) {
        return ItemPlacement._freeSlots(held, bagTabNos.filter(tabNo => openTabNos.includes(tabNo)), needed);
    }

    static _freeSlots(held, tabNos, needed) {
        const taken = new Set(held.map(({ tab_no: tabNo, slot_idx: slotIdx }) => `${tabNo}|${slotIdx}`));
        const slots = [];
        for (const tabNo of tabNos) {
            const capacity = ItemTab.slotsOf(tabNo);
            for (let slotIdx = 0; slotIdx < capacity && slots.length < needed; slotIdx += 1) {
                if (!taken.has(`${tabNo}|${slotIdx}`)) slots.push({ tabNo, slotIdx });
            }
            if (slots.length === needed) return slots;
        }
        return needed === 0 ? slots : null;
    }

    static plan(grants, held, openTabNos) {
        const placement = ItemPlacement.placementOf(grants, held, openTabNos);
        if (placement === null) return null;
        const heldById = new Map(held.map(item => [item.id, item]));
        const stacks = placement.changes.map(({ itemId, quantity }) => {
            const item = heldById.get(itemId);
            return { ...item, val: { ...item.val, quantity } };
        });
        return { stacks, newItems: placement.newItems };
    }

    /**
     * where the grants go, one after the other: a later grant also stacks onto the new items of an earlier one and takes the
     * slots after them. Nothing is read or written: the caller reads held and openTabNos first and writes the result
     * @param {ItemGrant[]} grants
     * @param {HeldItemTable[]} held in place order
     * @param {number[]} openTabNos
     * @returns {{ changes: { itemId: bigint, quantity: number }[], newItems: { category: string, val: object, tabNo: number, slotIdx: number | null }[] } | null}
     *   changes = held stacks with their new quantity (one entry per item); null = not enough room (or gold past the account gold max)
     */
    static placementOf(grants, held, openTabNos) {
        const quantityById = new Map();
        const newItems = [];
        for (const grant of grants) {
            if (grant.itemClass === AccountGold.ITEM_CLASS) {
                if (!ItemPlacement._placeAccountGold(grant, held, quantityById)) return null;
                continue;
            }
            const maxStack = Math.max(1, grant.maxStack);
            const val = ItemPlacement._newItemVal(grant, grant.quantity);
            const stackValues = stackValuesOf(val);
            let left = grant.quantity;
            for (const item of held) {
                if (left === 0 || maxStack === 1) break;
                if (!ItemPlacement._stacksOnto(grant, stackValues, item.val, item.tab_no)) continue;
                const quantity = quantityById.get(item.id) ?? item.val.quantity;
                const added = Math.min(left, maxStack - quantity);
                if (added <= 0) continue;
                left -= added;
                quantityById.set(item.id, quantity + added);
            }
            for (const { val: stack, tabNo } of newItems) {
                if (left === 0 || maxStack === 1) break;
                if (!ItemPlacement._stacksOnto(grant, stackValues, stack, tabNo)) continue;
                const added = Math.min(left, maxStack - stack.quantity);
                if (added <= 0) continue;
                left -= added;
                stack.quantity += added;
            }
            if (left === 0) continue;
            const placed = newItems.map(item => ({ tab_no: item.tabNo, slot_idx: item.slotIdx, val: item.val }));
            const slots = ItemPlacement._slotsFor(grant, [...held, ...placed], openTabNos, Math.ceil(left / maxStack));
            if (slots === null) return null;
            for (const slot of slots) {
                const quantity = Math.min(left, maxStack);
                newItems.push({ category: grant.category, val: { ...val, quantity }, ...slot });
                left -= quantity;
            }
        }
        return { changes: [...quantityById].map(([itemId, quantity]) => ({ itemId, quantity })), newItems };
    }

    // gold onto the account gold row the char holds; false = past AccountGold.MAX
    static _placeAccountGold(grant, held, quantityById) {
        const heldGold = AccountGold.of(held);
        const after = (quantityById.get(heldGold.id) ?? heldGold.val.quantity) + grant.quantity;
        if (after > AccountGold.MAX) return false;
        quantityById.set(heldGold.id, after);
        return true;
    }

    static _tabOf(grant) {
        switch (grant.storage) {
            case ItemPlacement.STORAGE.CASH: return ItemPlacement.isFashion(grant.category) ? FASHION_TAB : CASH_TAB;
            case ItemPlacement.STORAGE.WALLET: return WALLET_TAB;
            default: return null;
        }
    }

    static _stacksOnto(grant, stackValues, val, tabNo) {
        if (val.item_class_key !== grant.itemClass) return false;
        const targetTab = ItemPlacement._tabOf(grant);
        if (targetTab === null ? !bagTabNos.includes(tabNo) : tabNo !== targetTab) return false;
        return targetTab === WALLET_TAB || isDeepStrictEqual(stackValuesOf(val), stackValues);
    }

    static _newItemVal(grant, quantity) {
        if (grant.val !== undefined) return { ...grant.val, quantity, is_bound: grant.isBound };
        return {
            item_class_key: grant.itemClass, quantity, is_bound: grant.isBound,
            ...(grant.durability === null ? {} : { durability: grant.durability, durability_max: grant.durability }),
        };
    }

    static _slotsFor(grant, taken, openTabNos, needed) {
        const tabNo = ItemPlacement._tabOf(grant);
        if (tabNo === WALLET_TAB) {
            const hasRow = taken.some(row => row.tab_no === tabNo && row.val.item_class_key === grant.itemClass);
            return needed === 1 && !hasRow ? [{ tabNo, slotIdx: null }] : null;
        }
        return tabNo === null ? ItemPlacement.freeSlots(taken, openTabNos, needed) : ItemPlacement._freeSlots(taken, [tabNo], needed);
    }
}
