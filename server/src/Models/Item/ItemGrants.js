export class ItemGrants {
    static ofClass({ itemClass, quantity, isBound }, { category, max_stack: maxCount, storage }, equipment) {
        return {
            itemClass, quantity, isBound, category, storage,
            maxStack: equipment == null ? Math.max(1, maxCount) : 1,
            durability: equipment?.max_durability ?? null,
        };
    }

    static fromClasses(grant, items, equipItems) {
        const { itemClass } = grant;
        const info = items.find(row => row.item_class_key === itemClass);
        if (info === undefined) throw new Error(`item grant ${itemClass} is not in ItemClassInfo`);
        return ItemGrants.ofClass(grant, info, equipItems.find(row => row.item_class_key === itemClass));
    }
}
