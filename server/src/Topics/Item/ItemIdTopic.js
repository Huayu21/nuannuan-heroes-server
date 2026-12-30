import crypto from "node:crypto";

// Item ids for items the player's data does not hold (settlement reward rows and the like): a random id, kept in RAM
// only: the stored id form (u64, first byte 0x08) with 56 random low bits, unique against every id in the items table and
// every id handed out since boot; never written to a file.
export class ItemIdTopic {
    static HIGH_BYTE = 0x08n;
    static RANDOM_BYTES = 7;

    constructor() {
        this._takenIds = new Set();
    }

    reserve(itemIds) {
        for (const itemId of itemIds) this._takenIds.add(String(itemId));
    }

    newItemId() {
        for (;;) {
            const low = BigInt(`0x${crypto.randomBytes(ItemIdTopic.RANDOM_BYTES).toString("hex")}`);
            const itemId = String((ItemIdTopic.HIGH_BYTE << 56n) | low);
            if (this._takenIds.has(itemId)) continue;
            this._takenIds.add(itemId);
            return itemId;
        }
    }
}
