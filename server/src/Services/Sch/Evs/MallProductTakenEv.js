// a char took a product out of the account's mall storage into its bags (the take's write committed)
export class MallProductTakenEv {
    /** @param {{ charId: string, occurredAt: number, itemClass: string }} fields charId = the topic char id; occurredAt = unix ms of the take; itemClass = the product's item class */
    constructor({ charId, occurredAt, itemClass }) {
        if (charId === undefined || occurredAt === undefined || itemClass === undefined) throw new Error("MallProductTakenEv needs charId, occurredAt and itemClass");
        this.charId = charId;
        this.occurredAt = occurredAt;
        this.itemClass = itemClass;
        Object.freeze(this);
    }
}
