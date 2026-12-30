// a char bought items from an NPC shop (its buy's write committed)
export class ItemBoughtEv {
    /**
     * @param {{ charId: string, occurredAt: number, itemClass: string, count: number }} fields charId = the topic char id; occurredAt = unix ms
     * of the buy; itemClass and count = what was bought
     */
    constructor({ charId, occurredAt, itemClass, count }) {
        if (charId === undefined || occurredAt === undefined || itemClass === undefined || count === undefined) throw new Error("ItemBoughtEv needs charId, occurredAt, itemClass and count");
        this.charId = charId;
        this.occurredAt = occurredAt;
        this.itemClass = itemClass;
        this.count = count;
        Object.freeze(this);
    }
}
