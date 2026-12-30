import { ItemTab } from "../Item/ItemTab.js";
import { GainedItems } from "../Item/GainedItems.js";
import { GivenEquipmentColours } from "../Item/GivenEquipmentColours.js";
import { GearSelectSlots } from "../Item/GearSelectSlots.js";
import { BraceletGems } from "../Item/BraceletGems.js";
import { AccountGold } from "../Wallet/AccountGold.js";
/** @import { HeldItemTable } from "../../Repos/Item/Tables/HeldItemTable.js" */
/** @import { NpcShopItemTable } from "../../Repos/Db3/Tables/NpcShopItemTable.js" */
/** @import { NpcShopItemAttributeTable } from "../../Repos/Db3/Tables/NpcShopItemAttributeTable.js" */
/** @import { NpcShopLimitTable } from "../../Repos/Db3/Tables/NpcShopLimitTable.js" */
/** @import { ItemClassTable } from "../../Repos/Db3/Tables/ItemClassTable.js" */
/** @import { EquipItemTable } from "../../Repos/Db3/Tables/EquipItemTable.js" */
/** @import { ItemPlacement } from "../Item/ItemPlacement.js" */

const GOLD = "gold";
const BIND_ATTRIBUTE = "BIND";

/*
 * Shop trades of one char over its item rows (pure): what a buy or a sell changes. Gold = the account gold row (AccountGold), which
 * every char of the account holds. A price is paid with the char's items of the cost class in any tab, worn items left out. The
 * bought pieces go where the slot rule the caller passes (ItemPlacement.placementOf) puts them. A limited entry (db3 ShopInfo.ID) is bought while the
 * char's purchases of the limit plus the count stay within limit_count.
 */
export class ShopTrade {
    static GOLD = GOLD;

    /**
     * whether the entry's attributes give a bound item; null for an attribute other than BIND and VALUE (the bought item's stored_value)
     * @param {NpcShopItemAttributeTable[]} attributes
     */
    static isBoundOf(attributes) {
        let isBound = false;
        for (const { attribute_key: key, attribute_value: value } of attributes) {
            if (key === GainedItems.VALUE_ATTRIBUTE) continue;
            if (key !== BIND_ATTRIBUTE) return null;
            isBound = value !== "0";
        }
        return isBound;
    }

    /** the class with its [KEY:value] parts as db3 writes it ("box" + BIND 1 -> "box[BIND:1]") @param {NpcShopItemAttributeTable[]} attributes */
    static itemClassText(itemClass, attributes) {
        return `${itemClass}${attributes.map(({ attribute_key: key, attribute_value: value }) => `[${key}:${value}]`).join("")}`;
    }

    static goldOf(held) {
        return AccountGold.of(held);
    }

    /** @param {ItemClassTable[]} items @param {string} itemClass @returns {ItemClassTable | null} */
    static _itemOf(items, itemClass) {
        return items.find(row => row.item_class_key === itemClass) ?? null;
    }

    /**
     * @param {{ entry: NpcShopItemTable, attributes: NpcShopItemAttributeTable[], limit: NpcShopLimitTable | null, boughtCount: number,
     *   count: number, held: HeldItemTable[], wornItemIds: Set<string>, openTabNos: number[],
     *   items: ItemClassTable[], equipItems: EquipItemTable[], placementOf: typeof ItemPlacement.placementOf }} input
     *   boughtCount = the char's chars_has_shop_infos.bought_count of the limit in its activity schema (0 without a row)
     * @returns {{ refusal: string } | { itemClass: string, itemCount: number, totalPrice: number, boughtCount: number, purchasesLeft: number | null,
     *   changes: { itemId: bigint, quantity: number }[], newItems: { category: string, val: object, tabNo: number, slotIdx: number | null }[] }}
     *   boughtCount = the limit's purchases after this buy, purchasesLeft = limit_count - boughtCount (null without a limit);
     *   changes: quantity 0 = the item is used up
     */
    static buy({ entry, attributes, limit, boughtCount, count, held, wornItemIds, openTabNos, items, equipItems, placementOf }) {
        const boundByAttribute = ShopTrade.isBoundOf(attributes);
        if (boundByAttribute === null) return { refusal: `item ${ShopTrade.itemClassText(entry.item_class_key, attributes)} has an attribute this server does not give` };
        const info = ShopTrade._itemOf(items, entry.item_class_key);
        if (info === null) return { refusal: `item ${entry.item_class_key} is not an item class` };
        const boughtAfter = limit === null ? 0 : boughtCount + count;
        if (limit !== null && boughtAfter > limit.limit_count) return { refusal: `limit ${limit.shop_info_id}: ${boughtCount} + ${count} bought of ${limit.limit_count}` };
        const totalPrice = entry.cost_quantity * count;
        const itemCount = entry.quantity * count;
        const payers = held.filter(item => item.val.item_class_key === entry.cost_item_class_key && !wornItemIds.has(String(item.id)));
        if (payers.reduce((sum, item) => sum + item.val.quantity, 0) < totalPrice) return { refusal: `not enough ${entry.cost_item_class_key} for ${totalPrice}` };
        const changes = [];
        let due = totalPrice;
        for (const item of payers) {
            if (due === 0) break;
            const taken = Math.min(due, item.val.quantity);
            due -= taken;
            changes.push({ itemId: item.id, quantity: item.val.quantity - taken });
        }
        const itemClass = entry.item_class_key;
        // the bought item as a gained one is made: equipment with its look (CostumeType) and the entry's colours as its colour set
        const grant = GainedItems.grantOf({
            itemKey: ShopTrade.itemClassText(itemClass, attributes), quantity: itemCount, isBound: boundByAttribute || entry.is_char_bound,
            colours: entry.colors === null ? GivenEquipmentColours.ofCraftedOrTraded(info.category) : entry.colors, expiresAt: null,
        }, items, equipItems);
        // gear (an EquipItemInfo row) comes with slot 1 selected on each line
        const isGear = equipItems.some(row => row.item_class_key === itemClass);
        // a bracelet comes with its gem sockets (BraceletGems.withEmptySockets)
        const gearVal = info.category === BraceletGems.BRACELET_CATEGORY ? BraceletGems.withEmptySockets(GearSelectSlots.withSelection(grant.val)) : GearSelectSlots.withSelection(grant.val);
        const placement = placementOf([isGear ? { ...grant, val: gearVal } : grant], held, openTabNos);
        if (placement === null) return { refusal: "no free inventory slot" };
        return {
            itemClass: ShopTrade.itemClassText(itemClass, attributes), itemCount, totalPrice,
            boughtCount: boughtAfter, purchasesLeft: limit === null ? null : limit.limit_count - boughtAfter, changes: [...changes, ...placement.changes], newItems: placement.newItems,
        };
    }

    /**
     * @param {{ itemId: bigint, count: number, held: HeldItemTable[], wornItemIds: Set<string>, items: ItemClassTable[] }} input
     * @returns {{ refusal: string } | { itemClass: string, quantityLeft: number, gold: number, goldItemId: bigint, goldQuantity: number }}
     */
    static sell({ itemId, count, held, wornItemIds, items }) {
        const sold = held.find(item => item.id === itemId) ?? null;
        if (sold === null) return { refusal: `item ${itemId} is not the char's` };
        const { val } = sold;
        if (sold.tab_no === ItemTab.charTab101.no || sold.tab_no === AccountGold.TAB_NO || wornItemIds.has(String(itemId))) return { refusal: `item ${itemId} cannot be sold from tab ${sold.tab_no}` };
        const quantity = val.quantity ?? 1; // an item without quantity counts as one
        if (count < 1 || count > quantity) return { refusal: `count ${count} of ${quantity}` };
        const gold = (ShopTrade._itemOf(items, val.item_class_key)?.sell_price ?? 0) * count;
        const goldHeld = ShopTrade.goldOf(held);
        if (goldHeld.val.quantity + gold > AccountGold.MAX) return { refusal: `gold ${goldHeld.val.quantity} + ${gold} past ${AccountGold.MAX}` };
        return {
            itemClass: val.item_class_key,
            quantityLeft: quantity - count,
            gold,
            goldItemId: goldHeld.id,
            goldQuantity: goldHeld.val.quantity + gold,
        };
    }
}
