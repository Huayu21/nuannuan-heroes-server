import { AccountGold } from "../Wallet/AccountGold.js";
/** @import { RecipeMaterialTable } from "../../Repos/Db3/Tables/RecipeMaterialTable.js" */

/*
 * What a craft ask pays (pure): every crafted unit lists the held stacks it takes pieces of; a stack listed by several units pays
 * their pieces together. The paid pieces of each item class are the recipe's pieces of one craft times the crafts.
 */
export class CraftPayment {
    /**
     * the stacks paid, each once with the pieces of every unit that lists it, in the order they are first listed
     * @param {{ uid: bigint, pieces: number }[][]} crafts @returns {{ uid: bigint, pieces: number }[]}
     */
    static paidStacksOf(crafts) {
        const piecesByUid = new Map();
        for (const stacks of crafts) {
            for (const { uid, pieces } of stacks) piecesByUid.set(uid, (piecesByUid.has(uid) ? piecesByUid.get(uid) : 0) + pieces);
        }
        return [...piecesByUid].map(([uid, pieces]) => ({ uid, pieces }));
    }

    /**
     * each paid stack with the held item it names, null = not held
     * @template {{ id: bigint }} T
     * @param {{ uid: bigint, pieces: number }[]} paidStacks @param {T[]} held @returns {[T | null, number][]}
     */
    static usesOf(paidStacks, held) {
        return paidStacks.map(({ uid, pieces }) => [held.find(item => item.id === uid) ?? null, pieces]);
    }

    /** @param {[{ val: { quantity: number } } | null, number][]} uses @returns {boolean} every stack held, with at least its pieces */
    static isHeld(uses) {
        return uses.length > 0 && uses.every(([item, pieces]) => item !== null && pieces > 0 && item.val.quantity >= pieces);
    }

    /**
     * whether the paid pieces of each item class are the recipe's pieces of one craft times the crafts, no class more or less
     * @param {[{ val: { item_class_key: string } }, number][]} uses @param {RecipeMaterialTable[]} unitMaterials @param {number} craftCount
     * @returns {boolean}
     */
    static matchesRecipe(uses, unitMaterials, craftCount) {
        const paidByClass = new Map();
        for (const [item, pieces] of uses) {
            const itemClass = item.val.item_class_key;
            paidByClass.set(itemClass, (paidByClass.has(itemClass) ? paidByClass.get(itemClass) : 0) + pieces);
        }
        const neededByClass = new Map();
        for (const { item_class_key: itemClass, count } of unitMaterials) {
            // needed = Num of one craft x crafts
            neededByClass.set(itemClass, (neededByClass.has(itemClass) ? neededByClass.get(itemClass) : 0) + count * craftCount);
        }
        return paidByClass.size === neededByClass.size && [...neededByClass].every(([itemClass, needed]) => paidByClass.get(itemClass) === needed);
    }

    /**
     * the item update of a craft: each paid stack in paid order (its row after the pay, or used up; the account gold stays at 0), then
     * the made rows
     * @template {{ id: bigint }} R
     * @param {[{ id: bigint, val: { quantity: number } }, number][]} uses @param {R[]} leftRows the rows of the stacks left after the pay
     * @param {R[]} madeRows
     * @returns {({ usedUpItemId: bigint } | { row: R })[]}
     */
    static answerEntriesOf(uses, leftRows, madeRows) {
        const paid = uses.map(([item, pieces]) => (item.val.quantity <= pieces && AccountGold.isDeletedAtZero(item) ? { usedUpItemId: item.id } : { row: leftRows.find(row => row.id === item.id) }));
        return [...paid, ...madeRows.map(row => ({ row }))];
    }
}
